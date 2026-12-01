import { z } from "zod"

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim()

export const contactSchema = z.object({
  name: z.string().transform(oneLine).pipe(z.string().min(1, "Enter your name.").max(100, "Use 100 characters or fewer.")),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Use 254 characters or fewer."),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(5000, "Use 5,000 characters or fewer."),
})

export type ContactInput = z.infer<typeof contactSchema>

/** Bots fill the hidden field or submit almost instantly. */
export function looksLikeSpam(body: { website?: unknown; elapsed?: unknown }) {
  if (typeof body.website === "string" && body.website !== "") return true
  return typeof body.elapsed !== "number" || body.elapsed < 2000
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;")

/** Best effort: each server instance keeps its own counts. */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>()
  return (key: string, now = Date.now()) => {
    for (const [k, times] of hits) if (times[times.length - 1] <= now - windowMs) hits.delete(k)
    const recent = (hits.get(key) ?? []).filter((t) => t > now - windowMs)
    if (recent.length >= limit) return false
    hits.set(key, [...recent, now])
    return true
  }
}
