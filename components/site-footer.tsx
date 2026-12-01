import Link from "next/link"
import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="wrap flex flex-col justify-between gap-4 py-10 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="link" href="/blog">Blog</Link>
          <a className="link" href="/blog/rss.xml">RSS</a>
          <a className="link" href={site.github}>GitHub</a>
          <a className="link" href={site.linkedin}>LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}
