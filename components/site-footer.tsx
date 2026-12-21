import Link from "next/link"
import { site } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t">
      <div className="wrap pt-14">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <p className="max-w-[22rem] font-serif text-lg text-muted">Thanks for stopping by. New articles go up on the blog most weeks.</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link className="link" href="/blog">Blog</Link>
            <a className="link" href="/blog/rss.xml">RSS</a>
            <a className="link" href={site.github}>GitHub</a>
            <a className="link" href={site.linkedin}>LinkedIn</a>
            <a className="link" href="#content">Back to top</a>
          </nav>
        </div>
        <p className="display mt-12 select-none whitespace-nowrap text-[clamp(3rem,16.2vw,15.5rem)] leading-[.8] text-surface" aria-hidden>{site.name}</p>
        <p className="py-6 text-sm text-muted">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  )
}
