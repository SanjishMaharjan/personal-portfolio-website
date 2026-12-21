"use client"

import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { BookOpen, Box, Briefcase, Copy, FileText, Github, Home, Linkedin, Mail, Moon, Search, User, Wrench } from "lucide-react"
import { copyText } from "@/components/toast"
import { projects } from "@/lib/portfolio"
import { site } from "@/lib/site"

type Item = { id: string; label: string; group: string; icon: ReactNode; run: () => void; keywords?: string }

/** A ⌘K / Ctrl+K menu for jumping around the site and doing quick actions. */
export function CommandMenu({ posts }: { posts: { title: string; slug: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()

  const open = () => {
    setQuery("")
    setIndex(0)
    dialog.current?.showModal()
    requestAnimationFrame(() => input.current?.focus())
  }
  const close = () => dialog.current?.close()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        if (dialog.current?.open) close()
        else open()
      }
    }
    const onOpen = () => open()
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-command-menu", onOpen)
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-command-menu", onOpen) }
  }, [])

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => { close(); router.push(href) }
    const out = (href: string) => () => { close(); window.open(href, "_blank", "noopener") }
    return [
      { id: "home", label: "Home", group: "Go to", icon: <Home size={16} />, run: go("/") },
      { id: "work", label: "Selected work", group: "Go to", icon: <Briefcase size={16} />, run: go("/#work"), keywords: "projects" },
      { id: "about", label: "About me", group: "Go to", icon: <User size={16} />, run: go("/#about") },
      { id: "experience", label: "Experience", group: "Go to", icon: <FileText size={16} />, run: go("/#experience"), keywords: "career jobs" },
      { id: "skills", label: "Skills", group: "Go to", icon: <Wrench size={16} />, run: go("/#skills"), keywords: "stack tools" },
      { id: "blog", label: "Blog", group: "Go to", icon: <BookOpen size={16} />, run: go("/blog"), keywords: "articles writing" },
      { id: "contact", label: "Contact", group: "Go to", icon: <Mail size={16} />, run: go("/#contact"), keywords: "email message" },
      { id: "copy", label: "Copy email address", group: "Actions", icon: <Copy size={16} />, run: () => { close(); copyText(site.email, "Email address copied") } },
      { id: "theme", label: "Switch between light and dark theme", group: "Actions", icon: <Moon size={16} />, run: () => { close(); setTheme(resolvedTheme === "dark" ? "light" : "dark") }, keywords: "dark light mode" },
      { id: "github", label: "Open GitHub", group: "Actions", icon: <Github size={16} />, run: out(site.github) },
      { id: "linkedin", label: "Open LinkedIn", group: "Actions", icon: <Linkedin size={16} />, run: out(site.linkedin) },
      ...projects.map((p) => ({ id: `project-${p.name}`, label: p.name, group: "Projects", icon: <Box size={16} />, run: go("/#work"), keywords: `${p.stack.join(" ")} ${p.description}` })),
      ...posts.map((p) => ({ id: p.slug, label: p.title, group: "Articles", icon: <FileText size={16} />, run: go(`/blog/${p.slug}`) })),
    ]
  }, [posts, resolvedTheme, router, setTheme])

  const q = query.trim().toLowerCase()
  const recent = new Set(posts.slice(0, 4).map((p) => p.slug))
  const results = q
    ? items.filter((i) => `${i.label} ${i.keywords ?? ""}`.toLowerCase().includes(q)).slice(0, 14)
    : items.filter((i) => i.group !== "Projects" && (i.group !== "Articles" || recent.has(i.id)))
  const active = Math.min(index, Math.max(0, results.length - 1))

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex((active + 1) % results.length) }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIndex((active - 1 + results.length) % results.length) }
    else if (e.key === "Enter" && results[active]) { e.preventDefault(); results[active].run() }
  }

  let lastGroup = ""
  return (
    <dialog ref={dialog} className="command" aria-label="Command menu" onClick={(e) => e.target === dialog.current && close()}>
      <div className="command-panel" onKeyDown={onKeyDown}>
        <label className="flex items-center gap-3 border-b px-4">
          <Search size={18} className="shrink-0 text-muted" aria-hidden />
          <span className="sr-only">Search pages, projects, articles and actions</span>
          <input
            ref={input}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setIndex(0) }}
            placeholder="Search pages, projects, articles and actions"
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
          />
          <kbd className="kbd">Esc</kbd>
        </label>
        <ul id="command-list" role="listbox" className="max-h-[min(60vh,26rem)] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-8 text-center text-muted">No matches for “{query}”. Try a section name or a topic.</li>}
          {results.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null
            lastGroup = item.group
            return (
              <li key={item.id} role="presentation">
                {header && <p className="px-3 pb-1 pt-3 text-xs font-semibold text-muted">{header}</p>}
                <div
                  id={`cmd-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  className="command-item"
                  onMouseMove={() => setIndex(i)}
                  onClick={item.run}
                >
                  <span className="text-muted" aria-hidden>{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </dialog>
  )
}

export function CommandButton() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-command-menu"))} className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-ink lg:flex lg:w-auto lg:gap-2 lg:px-3" aria-label="Open command menu" aria-keyshortcuts="Control+K Meta+K">
      <Search size={17} aria-hidden />
      <kbd className="kbd hidden lg:inline">⌘K</kbd>
    </button>
  )
}
