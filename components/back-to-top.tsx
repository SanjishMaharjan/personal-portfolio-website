"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

const R = 20
const C = 2 * Math.PI * R

/** Appears once you scroll; the ring around it fills as you read down the page. */
export function BackToTop() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight
        setProgress(max > 0 ? scrollY / max : 0)
      })
    }
    update()
    addEventListener("scroll", update, { passive: true })
    addEventListener("resize", update)
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); cancelAnimationFrame(frame) }
  }, [])

  const visible = progress > 0.08
  return (
    <a href="#content" className="to-top" data-show={visible ? "" : undefined} aria-label="Back to top" tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="24" cy="24" r={R} className="stroke-line" strokeWidth="3" fill="none" />
        <circle cx="24" cy="24" r={R} className="stroke-marigold" strokeWidth="3" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - progress)} />
      </svg>
      <ArrowUp size={18} aria-hidden />
    </a>
  )
}
