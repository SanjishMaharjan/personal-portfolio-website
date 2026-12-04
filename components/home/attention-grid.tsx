"use client"

import { useEffect, useMemo, useState } from "react"

const COLS = 12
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
    const partners = Array.from({ length: COLS * ROWS }, () => [0, 1].map(() => Math.floor(rand() * COLS * ROWS)))
    const noise = Array.from({ length: COLS * ROWS }, () => rand())
    return (query: number) => {
      const qx = query % COLS
      const qy = Math.floor(query / COLS)
      const weights = noise.map((n, i) => {
        const d = (i % COLS - qx) ** 2 + (Math.floor(i / COLS) - qy) ** 2
        return Math.exp(-d / 5) + 0.12 * n
      })
      for (const p of partners[query]) {
        const px = p % COLS
        const py = Math.floor(p / COLS)
        weights.forEach((_, i) => {
          weights[i] += 0.75 * Math.exp(-((i % COLS - px) ** 2 + (Math.floor(i / COLS) - py) ** 2) / 2.5)
        })
      }
      return weights.map((w) => Math.round(Math.min(1, w) * 10) / 10)
    }
  }, [])
}

export function AttentionGrid() {
  const attention = useAttention()
  const [query, setQuery] = useState(Math.floor(COLS * ROWS * 0.45))
  const [touched, setTouched] = useState(false)

  // Until someone points at it, the query drifts slowly so the idea is visible.
  useEffect(() => {
    if (touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rand = seeded(7)
    const id = setInterval(() => {
      if (!document.hidden) setQuery(Math.floor(rand() * COLS * ROWS))
    }, 2600)
    return () => clearInterval(id)
  }, [touched])

  const weights = attention(query)
  const pick = (i: number) => {
    setTouched(true)
    setQuery(i)
  }

  return (
    <figure className="w-full">
      <div className="patch-grid" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }} aria-hidden>
        {weights.map((w, i) => {
          const centre = Math.hypot(i % COLS - COLS / 2, Math.floor(i / COLS) - ROWS / 2)
          return (
            <div
              key={i}
              className="patch patch-in"
              data-query={i === query ? "" : undefined}
              style={{ opacity: Math.max(0.07, w), animationDelay: `${120 + centre * 55}ms` }}
              onPointerEnter={() => pick(i)}
              onPointerDown={() => pick(i)}
            />
          )
        })}
      </div>
      <figcaption className="mt-4 text-sm text-muted">
        Point at a patch to see what a Vision Transformer might attend to from it. DeFaceLab uses one to spot deepfakes.
      </figcaption>
    </figure>
  )
}
