"use client"

import { useEffect, useMemo, useState } from "react"

const COLS = 8
const ROWS = 10

function seeded(seed: number) {
  return () => {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822507)
    seed = Math.imul(seed ^ (seed >>> 13), 3266489909)
    return ((seed ^= seed >>> 16) >>> 0) / 4294967296
  }
}

/**
 * Each patch attends strongly to its neighbourhood and to a couple of distant,
 * fixed partners, as attention heads in a Vision Transformer often do.
 */
function useAttention() {
  return useMemo(() => {
    const rand = seeded(20240617)
    const n = COLS * ROWS
    const partners = Array.from({ length: n }, () => [0, 1].map(() => Math.floor(rand() * n)))
    const noise = Array.from({ length: n }, () => rand())
    const dist = (i: number, x: number, y: number) => (i % COLS - x) ** 2 + (Math.floor(i / COLS) - y) ** 2
    return (query: number) => {
      const weights = noise.map((r, i) => Math.exp(-dist(i, query % COLS, Math.floor(query / COLS)) / 4) + 0.15 * r)
      for (const p of partners[query]) {
        weights.forEach((_, i) => { weights[i] += 0.7 * Math.exp(-dist(i, p % COLS, Math.floor(p / COLS)) / 2) })
      }
      return weights.map((w) => Math.min(1, w))
    }
  }, [])
}

/** The profile photo, cut into the patches a Vision Transformer would read. */
export function PortraitPatches({ src, alt }: { src: string; alt: string }) {
  const attention = useAttention()
  const [query, setQuery] = useState(3 * COLS + 3)
  const [touched, setTouched] = useState(false)

  // Until someone points at it, the query drifts slowly so the idea is visible.
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rand = seeded(11)
    const id = setInterval(() => {
      if (!document.hidden) setQuery(Math.floor(rand() * COLS * ROWS))
    }, 2800)
    return () => clearInterval(id)
  }, [touched])

  const weights = attention(query)
  const pick = (i: number) => {
    setTouched(true)
    setQuery(i)
  }

  return (
    <figure className="w-full">
      <div className="relative">
        <div
          className="portrait"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
          onPointerLeave={() => setTouched(false)}
          aria-hidden
        >
          {weights.map((w, i) => {
            const x = i % COLS
            const y = Math.floor(i / COLS)
            const fromCentre = Math.hypot(x - (COLS - 1) / 2, y - (ROWS - 1) / 2)
            return (
              <div
                key={i}
                className="portrait-patch patch-in"
                data-query={i === query ? "" : undefined}
                style={{
                  backgroundImage: `url(${src})`,
                  backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                  backgroundPosition: `${(x / (COLS - 1)) * 100}% ${(y / (ROWS - 1)) * 100}%`,
                  ["--veil" as string]: (0.72 * (1 - w)).toFixed(2),
                  animationDelay: `${150 + fromCentre * 70}ms`,
                }}
                onPointerEnter={() => pick(i)}
                onPointerDown={() => pick(i)}
              />
            )
          })}
        </div>
        <img src={src} alt={alt} className="sr-only" />
      </div>
      <figcaption className="mt-4 max-w-[26rem] text-sm text-muted md:sr-only">
        This portrait, split into the patches a Vision Transformer reads. Point at one to see which others it pays attention to.
      </figcaption>
    </figure>
  )
}
