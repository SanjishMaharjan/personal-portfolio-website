import { getPosts } from "@/lib/blog/posts"
import { categoryName } from "@/lib/blog/schema"
import { escapeHtml } from "@/lib/contact"
import { site } from "@/lib/site"

export const dynamic = "force-static"

export function GET() {
  const items = getPosts().slice(0, 50).map((p) => {
    const url = `${site.url}/blog/${p.slug}`
    return `<item><title>${escapeHtml(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><category>${escapeHtml(categoryName(p.category))}</category><description>${escapeHtml(p.excerpt)}</description></item>`
  })
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${site.name}</title><link>${site.url}/blog</link><description>Articles on AI, computer science, and software engineering.</description>${items.join("")}</channel></rss>`
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
