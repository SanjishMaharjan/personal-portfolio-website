import { coverCells, COVER_COLS, COVER_ROWS } from "@/lib/blog/cover"

/**
 * Generated cover. Each article gets its own grid of patches, the unit a Vision
 * Transformer reads, with one query patch and the patches it attends to.
 */
export function Cover({ slug, src, className = "" }: { slug: string; src?: string; className?: string }) {
  if (src) return <img src={src} alt="" className={`aspect-[16/9] w-full object-cover ${className}`} />
  return (
    <svg viewBox={`0 0 ${COVER_COLS} ${COVER_ROWS}`} aria-hidden preserveAspectRatio="xMidYMid slice" className={`block aspect-[16/9] w-full bg-surface ${className}`} shapeRendering="crispEdges">
      {coverCells(slug).map((c) => (
        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={1} height={1} className={c.query ? "fill-ink" : "fill-accent"} opacity={c.opacity} />
      ))}
    </svg>
  )
}
