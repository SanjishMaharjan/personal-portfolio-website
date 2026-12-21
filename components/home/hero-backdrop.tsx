/**
 * Topographic contour lines, like a survey map of the Kathmandu valley.
 * Each ring is a circle pushed in and out by a few fixed sine waves, so the
 * drawing is the same on every render.
 */
function ring(cx: number, cy: number, r: number, k: number) {
  const pts: string[] = []
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * Math.PI * 2
    const wobble = 1 + 0.09 * Math.sin(3 * a + k * 0.7) + 0.05 * Math.sin(5 * a - k * 0.4) + 0.03 * Math.cos(7 * a + k)
    pts.push(`${(cx + Math.cos(a) * r * wobble * 1.35).toFixed(1)},${(cy + Math.sin(a) * r * wobble).toFixed(1)}`)
  }
  return `M${pts.join("L")}Z`
}

export function HeroBackdrop() {
  const peaks = [
    { x: 260, y: 300, rings: 13, step: 34 },
    { x: 1180, y: 520, rings: 11, step: 36 },
  ]
  return (
    <svg className="hero-backdrop pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden fill="none">
      {peaks.map((p, j) =>
        Array.from({ length: p.rings }, (_, i) => (
          <path key={`${j}-${i}`} d={ring(p.x, p.y, 18 + i * p.step, i + j * 3)} className={i % 4 === 0 ? "stroke-muted" : "stroke-line"} strokeWidth={i % 4 === 0 ? 1.1 : 1} opacity={i % 4 === 0 ? 0.35 : 0.9} />
        )),
      )}
      <circle cx="260" cy="300" r="5" className="fill-marigold" />
      <circle cx="1180" cy="520" r="5" className="fill-marigold" />
    </svg>
  )
}
