"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"

function useKathmanduTime() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

function Clock() {
  const now = useKathmanduTime()
  const parts = now
    ? Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", hour: "numeric", minute: "numeric", second: "numeric", hour12: false }).formatToParts(now).map((p) => [p.type, p.value]))
    : { hour: "10", minute: "10", second: "0" }
  const h = +parts.hour % 12, m = +parts.minute, s = +parts.second
  const label = now ? new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kathmandu", hour: "numeric", minute: "2-digit" }).format(now) : ""
  const hand = (deg: number, len: number, cls: string, w: number) => (
    <line x1="50" y1="50" x2="50" y2={50 - len} className={cls} strokeWidth={w} strokeLinecap="round" style={{ transform: `rotate(${deg}deg)`, transformOrigin: "50px 50px" }} />
  )
  return (
    <div className="flex h-full items-center gap-5">
      <svg viewBox="0 0 100 100" className="size-24 shrink-0" aria-hidden>
        <circle cx="50" cy="50" r="46" className="fill-paper stroke-ink" strokeWidth="2.5" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="50" y1="9" x2="50" y2={i % 3 ? 13 : 16} className="stroke-ink" strokeWidth={i % 3 ? 1.5 : 2.5} style={{ transform: `rotate(${i * 30}deg)`, transformOrigin: "50px 50px" }} />
        ))}
        {hand(h * 30 + m * 0.5, 24, "stroke-ink", 4)}
        {hand(m * 6 + s * 0.1, 34, "stroke-ink", 3)}
        {hand(s * 6, 36, "stroke-marigold", 1.5)}
        <circle cx="50" cy="50" r="3.5" className="fill-marigold" />
      </svg>
      <div>
        <p className="text-sm text-muted">Local time in Kathmandu</p>
        <p className="display mt-1 text-[2.5rem] tabular-nums" aria-live="off">{label || "\u00a0"}</p>
        <p className="text-sm text-muted">UTC+5:45, if you are planning a call</p>
      </div>
    </div>
  )
}

function Himalaya() {
  return (
    <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-32 w-full md:h-[55%]" aria-hidden>
      <circle cx="300" cy="46" r="22" className="fill-marigold" />
      <path d="M0 160V96l40-26 30 20 46-52 34 34 22-18 50 50 40-40 38 30 40-44 36 34 24-18v124z" className="fill-muted" opacity=".35" />
      <path d="M0 160v-38l52-22 38 24 54-38 48 40 36-22 58 34 42-28 72 30v20z" className="fill-ink" opacity=".85" />
    </svg>
  )
}

export function Glance({ latest, count }: { latest?: { title: string; slug: string }; count: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-6">
      <div className="tile md:col-span-3"><Clock /></div>

      <div className="tile relative min-h-[19rem] overflow-hidden md:col-span-3 md:row-span-2 md:min-h-0">
        <p className="relative text-sm text-muted">Based in</p>
        <p className="display relative mt-1 text-[clamp(2.25rem,4vw,3rem)]">Kathmandu, Nepal</p>
        <p className="relative mt-2 max-w-[18rem] text-sm text-muted">Working with teams anywhere, a few hours ahead of Europe.</p>
        <Himalaya />
      </div>

      <a href="#work" className="tile tile-link group md:col-span-3">
        <p className="text-sm text-muted">Now building</p>
        <p className="mt-1 text-xl font-bold">DocuMind <ArrowUpRight size={18} className="inline transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></p>
        <p className="mt-1 text-muted">Invoice reading with OCR and Claude, with every value traced back to the page.</p>
      </a>

      <div className="tile md:col-span-2">
        <p className="text-sm text-muted">Shipping hospital software since</p>
        <div className="mt-1 flex items-end justify-between gap-4">
          <p className="display text-[3rem]">2024</p>
          <svg viewBox="0 0 96 56" className="h-14 w-24 shrink-0" aria-label="Career steps: intern, junior, mid-level" role="img">
            {[0, 1, 2].map((i) => <rect key={i} x={i * 34} y={40 - i * 18} width="28" height={16 + i * 18} rx="5" className={i === 2 ? "fill-marigold" : "fill-surface"} />)}
            <path d="M14 30 L48 12 L82 -4" className="stroke-muted" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
          </svg>
        </div>
      </div>

      <div className="tile md:col-span-2">
        <p className="text-sm text-muted">Day to day</p>
        <ul className="mt-3 flex flex-wrap gap-2">{["React", "TypeScript", "Next.js", "FastAPI"].map((t) => <li key={t} className="chip">{t}</li>)}</ul>
      </div>

      {latest ? (
        <Link href={`/blog/${latest.slug}`} className="tile tile-link group md:col-span-2">
          <p className="text-sm text-muted">Latest of {count} articles</p>
          <p className="mt-1 line-clamp-3 font-semibold leading-snug group-hover:text-accent">{latest.title}</p>
        </Link>
      ) : (
        <div className="tile md:col-span-2"><p className="text-sm text-muted">Blog</p><p className="mt-1 font-semibold">First articles coming soon</p></div>
      )}
    </div>
  )
}
