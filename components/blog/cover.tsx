import type { ReactNode } from "react"
import { coverTopic, seeded, type CoverTopic } from "@/lib/blog/cover"

/*
  Generated cover. Each article gets a small vector drawing of its topic (a
  chip for GPU news, a shield for security, a cloud of containers for DevOps),
  laid out with a seeded offset and highlight so no two covers match.
  Drawn with theme tokens so it follows light and dark mode. Static on purpose:
  a page can hold dozens of these, so nothing animates and every drawing is a
  few dozen shapes.
*/

type Rand = () => number
const W = 320
const H = 180

const pick = <T,>(rand: Rand, list: readonly T[]) => list[Math.floor(rand() * list.length)]

function Network({ rand }: { rand: Rand }) {
  const layers = [[50, 90, 130], [34, 72, 108, 146], [62, 118]].map((ys, l) => ys.map((y) => ({ x: 100 + l * 60, y })))
  const path = layers.map((ys) => Math.floor(rand() * ys.length))
  return (
    <>
      <g className="stroke-muted" strokeWidth="1" opacity=".45">
        {layers.slice(0, -1).flatMap((from, l) => from.flatMap((a, i) => layers[l + 1].map((b, j) => <line key={`${l}${i}${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />)))}
      </g>
      <path d={`M${path.map((n, l) => `${layers[l][n].x} ${layers[l][n].y}`).join("L")}`} className="stroke-marigold" strokeWidth="3.5" />
      {layers.flatMap((ns, l) => ns.map((n, i) => (
        <circle key={`${l}${i}`} cx={n.x} cy={n.y} r="9" className={path[l] === i ? "fill-marigold stroke-ink" : "fill-card stroke-ink"} strokeWidth="2.5" />
      )))}
    </>
  )
}

function Chart({ rand }: { rand: Rand }) {
  const dots = Array.from({ length: 14 }, (_, i) => {
    const a = i % 2 === 0
    return { a, x: (a ? 108 : 168) + rand() * 62, y: (a ? 82 : 40) + rand() * 46 }
  })
  return (
    <>
      <path d="M92 30V146H246" className="stroke-ink" strokeWidth="2.5" />
      <path d="M96 138C140 128 160 72 240 40" className="stroke-ink" strokeWidth="2" strokeDasharray="6 6" />
      {dots.map((d, i) => d.a
        ? <circle key={i} cx={d.x} cy={d.y} r="4.5" className="fill-ink" />
        : <rect key={i} x={d.x - 4.5} y={d.y - 4.5} width="9" height="9" rx="1.5" className="fill-marigold stroke-ink" strokeWidth="1.5" />)}
    </>
  )
}

function Layers({ rand }: { rand: Rand }) {
  const hot = Math.floor(rand() * 4)
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const x = 96 + i * 34
        const h = 104 - i * 18
        const y = 90 - h / 2
        return <path key={i} d={`M${x} ${y + 14}L${x + 22} ${y}V${y + h - 14}L${x} ${y + h}Z`} className={i === hot ? "fill-marigold stroke-ink" : "fill-card stroke-ink"} strokeWidth="2.5" />
      })}
      <path d="M232 90H258M250 82L258 90L250 98" className="stroke-ink" strokeWidth="2.5" />
      <circle cx="268" cy="90" r="6" className="fill-ink" />
    </>
  )
}

function Vision({ rand }: { rand: Rand }) {
  const bx = 110 + Math.floor(rand() * 3) * 35
  const by = 30 + Math.floor(rand() * 2) * 40
  return (
    <>
      <rect x="110" y="30" width="140" height="120" rx="8" className="fill-card stroke-ink" strokeWidth="2.5" />
      <circle cx="218" cy="58" r="11" className="fill-marigold" />
      <path d="M112 140L156 84L184 116L204 96L248 140" className="fill-surface stroke-ink" strokeWidth="2.5" />
      <g className="stroke-ink" strokeWidth="1" opacity=".3">
        {[145, 180, 215].map((x) => <line key={x} x1={x} y1="30" x2={x} y2="150" />)}
        {[70, 110].map((y) => <line key={y} x1="110" y1={y} x2="250" y2={y} />)}
      </g>
      <rect x={bx + 3} y={by + 3} width="64" height="74" rx="3" className="stroke-marigold" strokeWidth="3" strokeDasharray="8 5" />
      <rect x={bx + 3} y={by - 12} width="30" height="13" rx="3" className="fill-marigold" />
    </>
  )
}

function Flow({ rand }: { rand: Rand }) {
  const hot = Math.floor(rand() * 3)
  const boxes = [{ x: 70, y: 70 }, { x: 196, y: 34 }, { x: 196, y: 106 }]
  return (
    <>
      <path d="M124 90H140M140 90V54H196M140 90V126H196" className="stroke-ink" strokeWidth="2.5" />
      <path d="M190 48L196 54L190 60M190 120L196 126L190 132" className="stroke-ink" strokeWidth="2.5" />
      <path d="M140 76L154 90L140 104L126 90Z" className="fill-card stroke-ink" strokeWidth="2.5" />
      {boxes.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={b.y} width="54" height="40" rx="8" className={i === hot ? "fill-marigold stroke-ink" : "fill-card stroke-ink"} strokeWidth="2.5" />
          <path d={`M${b.x + 12} ${b.y + 16}H${b.x + 42}M${b.x + 12} ${b.y + 25}H${b.x + 32}`} className="stroke-ink" strokeWidth="2.5" opacity=".6" />
        </g>
      ))}
    </>
  )
}

function Browser({ rand }: { rand: Rand }) {
  const hot = Math.floor(rand() * 3)
  return (
    <>
      <rect x="80" y="26" width="160" height="128" rx="10" className="fill-card stroke-ink" strokeWidth="2.5" />
      <path d="M80 48H240" className="stroke-ink" strokeWidth="2.5" />
      {[94, 106, 118].map((x) => <circle key={x} cx={x} cy="37" r="3.5" className="fill-ink" />)}
      <rect x="132" y="32" width="96" height="10" rx="5" className="fill-surface" />
      <rect x="94" y="60" width="132" height="34" rx="5" className="fill-surface stroke-ink" strokeWidth="1.5" />
      <path d="M104 72H170M104 82H146" className="stroke-ink" strokeWidth="3" />
      {[0, 1, 2].map((i) => <rect key={i} x={94 + i * 46} y="104" width="40" height="38" rx="5" className={i === hot ? "fill-marigold stroke-ink" : "fill-card stroke-ink"} strokeWidth="1.5" />)}
    </>
  )
}

function Code({ rand }: { rand: Rand }) {
  const lines = Array.from({ length: 6 }, (_, i) => ({ indent: [0, 1, 2, 2, 1, 0][i] * 12, w: 24 + Math.floor(rand() * 44), hot: rand() > 0.65 }))
  return (
    <>
      <path d="M92 50L64 90L92 130M228 50L256 90L228 130" className="stroke-marigold" strokeWidth="6" />
      <rect x="106" y="34" width="108" height="112" rx="8" className="fill-card stroke-ink" strokeWidth="2.5" />
      {lines.map((l, i) => (
        <g key={i}>
          <path d={`M118 ${52 + i * 16}H${118 + 10}`} className="stroke-muted" strokeWidth="3" opacity=".5" />
          <path d={`M${136 + l.indent} ${52 + i * 16}H${Math.min(204, 136 + l.indent + l.w)}`} className={l.hot ? "stroke-marigold" : "stroke-ink"} strokeWidth="4" />
        </g>
      ))}
    </>
  )
}

function Branch({ rand }: { rand: Rand }) {
  const hot = Math.floor(rand() * 5)
  const main = [72, 116, 160, 204, 248]
  return (
    <>
      <path d="M72 110H248" className="stroke-ink" strokeWidth="3" />
      <path d="M116 110C116 66 140 62 160 62H204C228 62 248 72 248 110" className="stroke-marigold" strokeWidth="3" />
      <path d="M160 110C160 136 176 146 196 146" className="stroke-muted" strokeWidth="3" strokeDasharray="5 6" />
      {main.map((x, i) => <circle key={x} cx={x} cy="110" r="9" className={i === hot ? "fill-marigold stroke-ink" : "fill-card stroke-ink"} strokeWidth="2.5" />)}
      {[160, 204].map((x) => <circle key={x} cx={x} cy="62" r="8" className="fill-marigold stroke-ink" strokeWidth="2.5" />)}
      <circle cx="204" cy="146" r="7" className="fill-card stroke-ink" strokeWidth="2.5" />
    </>
  )
}

function Shield({ rand }: { rand: Rand }) {
  const bits = Array.from({ length: 12 }, () => rand() > 0.5)
  return (
    <>
      <g strokeWidth="3" className="stroke-muted" opacity=".5">
        {bits.map((b, i) => {
          const x = i < 6 ? 62 : 222
          const y = 44 + (i % 6) * 18
          return <path key={i} d={b ? `M${x} ${y}H${x + 36}` : `M${x} ${y}H${x + 14}M${x + 22} ${y}H${x + 36}`} />
        })}
      </g>
      <path d="M160 26L208 44V88C208 118 188 140 160 154C132 140 112 118 112 88V44Z" className="fill-card stroke-ink" strokeWidth="3" />
      <path d="M160 40L196 54V88C196 110 182 128 160 138Z" className="fill-marigold" />
      <rect x="142" y="82" width="36" height="30" rx="5" className="fill-ink" />
      <path d="M149 82V74C149 60 171 60 171 74V82" className="stroke-ink" strokeWidth="4" />
      <circle cx="160" cy="95" r="4" className="fill-card" />
      <path d="M160 98V104" className="stroke-card" strokeWidth="3" />
    </>
  )
}

function Cloud({ rand }: { rand: Rand }) {
  const hot = Math.floor(rand() * 3)
  return (
    <>
      <path d="M118 78C104 78 96 68 98 58C100 46 112 40 124 44C128 30 142 22 158 24C174 26 184 36 186 48C200 44 216 52 216 64C216 74 208 78 198 78Z" className="fill-card stroke-ink" strokeWidth="2.5" />
      <path d="M126 78V104M157 78V104M188 78V104" className="stroke-muted" strokeWidth="2" strokeDasharray="4 4" />
      {[0, 1, 2].map((i) => {
        const x = 108 + i * 34
        return (
          <g key={i}>
            <rect x={x} y="104" width="38" height="40" rx="4" className={i === hot ? "fill-marigold stroke-ink" : "fill-card stroke-ink"} strokeWidth="2.5" transform={`translate(${i * -3} 0)`} />
            <path d={`M${x - i * 3 + 8} 114V134M${x - i * 3 + 19} 114V134M${x - i * 3 + 30} 114V134`} className="stroke-ink" strokeWidth="2" opacity=".55" />
          </g>
        )
      })}
    </>
  )
}

function Terminal({ rand }: { rand: Rand }) {
  const ws = Array.from({ length: 4 }, () => 30 + Math.floor(rand() * 70))
  return (
    <>
      <rect x="76" y="30" width="168" height="120" rx="10" className="fill-ink" />
      {[92, 104, 116].map((x) => <circle key={x} cx={x} cy="44" r="3.5" className="fill-paper" opacity=".5" />)}
      <path d="M92 70L102 78L92 86" className="stroke-marigold" strokeWidth="3" />
      <path d={`M112 78H${112 + ws[0]}`} className="stroke-paper" strokeWidth="4" />
      {ws.slice(1).map((w, i) => <path key={i} d={`M92 ${98 + i * 14}H${92 + w}`} className="stroke-paper" strokeWidth="3" opacity=".45" />)}
      <rect x="92" y="134" width="10" height="5" className="fill-marigold" />
      <circle cx="244" cy="140" r="20" className="fill-marigold stroke-ink" strokeWidth="2.5" />
      <path d="M236 140L242 146L253 134" className="stroke-ink" strokeWidth="3" />
    </>
  )
}

function News({ rand }: { rand: Rand }) {
  const ws = Array.from({ length: 5 }, () => 30 + Math.floor(rand() * 26))
  return (
    <>
      <rect x="88" y="28" width="132" height="124" rx="6" className="fill-card stroke-ink" strokeWidth="2.5" />
      <path d="M102 46H190" className="stroke-ink" strokeWidth="7" />
      <rect x="102" y="62" width="50" height="42" rx="4" className="fill-marigold" />
      {ws.map((w, i) => <path key={i} d={`M${i < 3 ? 162 : 102} ${68 + i * 14}H${(i < 3 ? 162 : 102) + w}`} className="stroke-ink" strokeWidth="3" opacity=".6" />)}
      <path d="M102 138H180" className="stroke-ink" strokeWidth="3" opacity=".6" />
      <g className="stroke-marigold" strokeWidth="3.5">
        <path d="M236 64A14 14 0 0 1 236 92" />
        <path d="M246 54A28 28 0 0 1 246 102" />
        <path d="M256 44A42 42 0 0 1 256 112" />
      </g>
      <circle cx="230" cy="78" r="5" className="fill-ink" />
    </>
  )
}

function Chip({ rand }: { rand: Rand }) {
  const pins = [0, 1, 2, 3, 4]
  const lit = pins.filter(() => rand() > 0.5)
  return (
    <>
      <g className="stroke-ink" strokeWidth="2.5">
        {pins.map((i) => <path key={i} d={`M${124 + i * 18} 36V50M${124 + i * 18} 130V144M106 ${54 + i * 18}H120M200 ${54 + i * 18}H214`} />)}
      </g>
      <g className="stroke-marigold" strokeWidth="2.5">
        {lit.map((i) => <path key={i} d={`M214 ${54 + i * 18}H${236 + i * 6}V${36 + i * 10}`} />)}
        <path d="M106 72H84V52M106 108H70" />
      </g>
      {lit.map((i) => <circle key={i} cx={236 + i * 6} cy={36 + i * 10} r="4" className="fill-marigold" />)}
      <circle cx="84" cy="48" r="4" className="fill-ink" />
      <circle cx="66" cy="108" r="4" className="fill-ink" />
      <rect x="120" y="50" width="80" height="80" rx="8" className="fill-ink" />
      <rect x="138" y="68" width="44" height="44" rx="4" className="fill-marigold" />
      <path d="M150 80H170V100H150Z" className="stroke-ink" strokeWidth="2" />
    </>
  )
}

function Key({ rand }: { rand: Rand }) {
  const linked = Array.from({ length: 4 }, () => [Math.floor(rand() * 4), Math.floor(rand() * 4)])
  const dot = (c: number, r: number) => ({ x: 192 + c * 22 + r * 8, y: 42 + r * 28 })
  return (
    <>
      <g className="fill-muted" opacity=".55">
        {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={dot(c, r).x} cy={dot(c, r).y} r="3" />))}
      </g>
      <path d={linked.map(([c, r], i) => `${i ? "L" : "M"}${dot(c, r).x} ${dot(c, r).y}`).join("")} className="stroke-marigold" strokeWidth="2.5" />
      {linked.map(([c, r], i) => <circle key={i} cx={dot(c, r).x} cy={dot(c, r).y} r="5" className="fill-marigold stroke-ink" strokeWidth="1.5" />)}
      <circle cx="98" cy="90" r="28" className="fill-marigold stroke-ink" strokeWidth="3" />
      <circle cx="90" cy="90" r="8" className="fill-surface stroke-ink" strokeWidth="2.5" />
      <path d="M126 90H184M164 90V106M176 90V102" className="stroke-ink" strokeWidth="6" />
    </>
  )
}

function Document({ rand }: { rand: Rand }) {
  const hot = Array.from({ length: 6 }, () => rand() > 0.6)
  return (
    <>
      <path d="M84 26H150L172 48V154H84Z" className="fill-card stroke-ink" strokeWidth="2.5" />
      <path d="M150 26V48H172" className="stroke-ink" strokeWidth="2.5" />
      {hot.map((h, i) => (
        <g key={i}>
          {h && <rect x="94" y={58 + i * 15} width="64" height="10" rx="2" className="fill-marigold" opacity=".7" />}
          <path d={`M98 ${63 + i * 15}H${i % 3 === 2 ? 132 : 154}`} className="stroke-ink" strokeWidth="3" opacity=".7" />
        </g>
      ))}
      <path d="M172 92C196 92 196 70 216 70" className="stroke-ink" strokeWidth="2" strokeDasharray="5 5" />
      <rect x="216" y="50" width="54" height="40" rx="6" className="fill-card stroke-ink" strokeWidth="2.5" />
      <path d="M226 64H258M226 76H246" className="stroke-ink" strokeWidth="3" opacity=".6" />
      <circle cx="172" cy="92" r="11" className="fill-ink" />
      <text x="172" y="98" textAnchor="middle" fontSize="16" fontWeight="700" className="fill-marigold">"</text>
    </>
  )
}

const art: Record<CoverTopic, (p: { rand: Rand }) => ReactNode> = {
  network: Network, chart: Chart, layers: Layers, vision: Vision, flow: Flow, browser: Browser, code: Code,
  branch: Branch, shield: Shield, cloud: Cloud, terminal: Terminal, news: News, chip: Chip, key: Key, document: Document,
}

export function CoverArt({ seed, topic }: { seed: string; topic: CoverTopic }) {
  const rand = seeded(seed)
  const Art = art[topic]
  const dx = Math.round((rand() - 0.5) * 36)
  const dy = Math.round((rand() - 0.5) * 12)
  // A few loose patches in the margins, the site's signature mark.
  const patches = Array.from({ length: 6 }, (_, i) => ({
    x: (i % 2 ? 268 : 12) + Math.floor(rand() * 4) * 10,
    y: 12 + Math.floor(rand() * 15) * 10,
    o: pick(rand, [0.25, 0.45, 0.7, 1]),
  }))
  return (
    <>
      <rect width={W} height={H} className="fill-surface" />
      <g className="stroke-line" strokeWidth="1">
        {[40, 80, 120, 160, 200, 240, 280].map((x) => <line key={x} x1={x} y1="0" x2={x} y2={H} />)}
        {[45, 90, 135].map((y) => <line key={y} x1="0" y1={y} x2={W} y2={y} />)}
      </g>
      {patches.map((p, i) => <rect key={i} x={p.x} y={p.y} width="9" height="9" rx="1.5" className="fill-marigold" opacity={p.o} />)}
      <g transform={`translate(${dx} ${dy})`} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <Art rand={rand} />
      </g>
    </>
  )
}

export function Cover({ slug, src, category, keywords, className = "" }: { slug: string; src?: string; category?: string; keywords?: string[]; className?: string }) {
  if (src) return <img src={src} alt="" loading="lazy" decoding="async" className={`aspect-[16/9] w-full object-cover ${className}`} />
  return (
    <svg viewBox={`0 0 ${W} ${H}`} aria-hidden preserveAspectRatio="xMidYMid slice" className={`block aspect-[16/9] w-full bg-surface ${className}`}>
      <CoverArt seed={slug} topic={coverTopic(slug, category, keywords)} />
    </svg>
  )
}
