"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { CommandButton } from "@/components/command-menu"
import { site } from "@/lib/site"

const links = [
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/blog", id: "blog", label: "Blog" },
]

/** Tracks which home page section is in the middle of the viewport. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    if (!enabled) return setActive(null)
    // Sections without a nav link are observed too, so the highlight clears on them.
    const ids = ["top", ...links.map((l) => l.id), "skills", "writing", "contact"]
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [enabled])
  return active
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const active = useActiveSection(pathname === "/")

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const isCurrent = (id: string) => (id === "blog" ? pathname.startsWith("/blog") : active === id)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 pt-3">
      <div className="wrap">
        <div className="nav-pill flex h-14 items-center justify-between gap-3 pl-5 pr-2" data-scrolled={scrolled || open ? "" : undefined}>
          <Link href="/" className="flex min-w-0 items-baseline gap-3" onClick={close}>
            <span className="truncate font-bold tracking-tight">{site.name}</span>
            <span className="hidden text-sm text-muted lg:inline">Software engineer</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center text-[0.9375rem] md:flex">
            {links.map((l) => (
              <Link key={l.id} href={l.href} className="nav-link" aria-current={isCurrent(l.id) ? "true" : undefined}>{l.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <CommandButton />
            <ThemeToggle />
            <Link href="/#contact" className="btn btn-primary hidden min-h-10 px-5 text-sm sm:inline-flex" onClick={close}>Contact me</Link>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" className="mobile-sheet md:hidden" data-open={open ? "" : undefined} inert={!open}>
          <div>
            <nav aria-label="Main" className="nav-pill mt-2 flex flex-col rounded-[24px] p-2 text-lg">
              {[...links, { href: "/#contact", id: "contact", label: "Contact" }].map((l) => (
                <Link key={l.id} href={l.href} className="nav-link px-4 py-3" aria-current={isCurrent(l.id) ? "true" : undefined} onClick={close}>{l.label}</Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
