import { ImageResponse } from "next/og"
import { coverCells, COVER_COLS } from "@/lib/blog/cover"

export const ogSize = { width: 1200, height: 630 }

export function ogImage(title: string, footer: string, seed: string) {
  const cell = ogSize.width / COVER_COLS
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f7f8fa", position: "relative" }}>
        {coverCells(seed).filter((c) => c.x >= 11).map((c) => (
          <div key={`${c.x}-${c.y}`} style={{ position: "absolute", left: c.x * cell, top: c.y * cell, width: cell, height: cell, background: c.query ? "#14171f" : "#3a44b8", opacity: c.opacity }} />
        ))}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 800, height: "100%", padding: 64, color: "#14171f" }}>
          <div style={{ display: "flex", fontSize: title.length > 70 ? 48 : 64, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 28, color: "#565d6d" }}>{footer}</div>
        </div>
      </div>
    ),
    ogSize,
  )
}
