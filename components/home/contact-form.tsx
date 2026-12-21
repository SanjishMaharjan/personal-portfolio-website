"use client"

import { useEffect, useRef, useState } from "react"
import { contactSchema } from "@/lib/contact"
import { copyText } from "@/components/toast"
import { site } from "@/lib/site"

type Errors = Partial<Record<string, string[]>>
const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off" },
] as const

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null)
  const [sending, setSending] = useState(false)
  const openedAt = useRef(0)
  useEffect(() => { openedAt.current = Date.now() }, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const parsed = contactSchema.safeParse(data)
    setStatus(null)
    if (!parsed.success) {
      const next: Errors = parsed.error.flatten().fieldErrors
      setErrors(next)
      const first = fields.find((f) => next[f.name])
      if (first) (form.elements.namedItem(first.name) as HTMLElement).focus()
      return
    }
    setErrors({})
    setSending(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - openedAt.current }),
      })
      const result = await res.json()
      setErrors(result.errors ?? {})
      setStatus({ ok: res.ok, text: res.ok ? "Message sent. I'll reply by email." : result.message })
      if (res.ok) form.reset()
    } catch {
      setStatus({ ok: false, text: "Your message was not sent. Check your connection and try again." })
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      {fields.map((f) => {
        const error = errors[f.name]?.[0]
        const props = {
          id: f.name, name: f.name, autoComplete: f.autoComplete, className: "field", required: true,
          "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${f.name}-error` : undefined,
        }
        return (
          <div key={f.name}>
            <label htmlFor={f.name} className="mb-1.5 block font-semibold">{f.label}</label>
            {f.type === "textarea" ? <textarea rows={5} {...props} /> : <input type={f.type} {...props} />}
            {error && <p id={`${f.name}-error`} className="mt-1 text-sm text-danger">{error}</p>}
          </div>
        )
      })}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="btn btn-primary" disabled={sending}>{sending ? "Sending message" : "Send message"}</button>
      <div role="status">
        {status && <p className={status.ok ? "text-accent" : "text-danger"}>{status.text}</p>}
        {status && !status.ok && (
          <p className="mt-2 text-muted">
            You can write to <a className="link text-ink" href={`mailto:${site.email}`}>{site.email}</a>{" "}
            <button type="button" className="link text-sm" onClick={() => copyText(site.email, "Email address copied")}>Copy address</button>
          </p>
        )}
      </div>
    </form>
  )
}
