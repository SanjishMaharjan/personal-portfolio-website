"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { site } from "@/lib/site"

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const items = links.map((link) => {
    const current = link.href === "/blog" && pathname.startsWith("/blog")
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={current ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={`py-2 transition-colors hover:text-accent ${current ? "text-accent" : "text-ink"}`}
      >
        {link.label}
      </Link>
    )
  })

  return (
    <header className="sticky top-0 z-40 border-b bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-bold tracking-tight" onClick={() => setOpen(false)}>{site.name}</Link>
        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden items-center gap-7 text-[0.9375rem] md:flex md:mr-3">{items}</nav>
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="wrap flex flex-col border-t py-3 text-lg md:hidden">{items}</nav>
      )}
    </header>
  )
}
