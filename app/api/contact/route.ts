import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { contactSchema, createRateLimiter, escapeHtml, explainMailError, looksLikeSpam, normalizeAppPassword } from "@/lib/contact"

const allow = createRateLimiter(5, 10 * 60 * 1000)

const fail = (status: number, message: string, errors?: Record<string, string[] | undefined>) =>
  NextResponse.json({ success: false, message, errors }, { status })

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body || typeof body !== "object") return fail(400, "The request was not valid JSON.")

  // Answer as if it worked so bots get no signal to adapt to.
  if (looksLikeSpam(body)) return NextResponse.json({ success: true, message: "Message sent." })

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) return fail(400, "Check the highlighted fields.", parsed.error.flatten().fieldErrors)

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"
  if (!allow(ip)) return fail(429, "Too many messages. Try again in 10 minutes, or email me directly.")

  const { EMAIL_USER, EMAIL_PASS } = process.env
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Contact API: EMAIL_USER and EMAIL_PASS are not set")
    return fail(503, "The form is unavailable right now. Email me directly instead.")
  }

  const { name, email, message } = parsed.data
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER.trim(), pass: normalizeAppPassword(EMAIL_PASS) },
      // Fail well inside the serverless time limit instead of hanging.
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    })
    await transporter.sendMail({
      from: { name, address: EMAIL_USER.trim() },
      to: EMAIL_USER.trim(),
      replyTo: { name, address: email },
      subject: `Portfolio message from ${name}`,
      text: `${name} <${email}>\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    })
    return NextResponse.json({ success: true, message: "Message sent." })
  } catch (error) {
    console.error(`Contact API error: ${explainMailError(error)}`)
    return fail(502, "Your message was not sent. Try again, or email me directly.")
  }
}
