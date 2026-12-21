import type { ReactNode } from "react"

/*
  Hand-drawn SVG illustrations, one per project. They use the theme tokens
  (fill-card, stroke-ink, fill-marigold...) so they follow light and dark mode.
  Classes starting with "art-" animate in globals.css and stop for reduced motion.
*/

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="art block h-full w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <rect width="400" height="300" className="fill-surface" />
      <g className="stroke-line" strokeWidth="1" opacity=".9">
        {Array.from({ length: 9 }, (_, i) => <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="300" />)}
        {Array.from({ length: 7 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 50} x2="400" y2={i * 50} />)}
      </g>
      {children}
    </svg>
  )
}

function DeFaceLab() {
  return (
    <Frame label="Illustration: a phone scanning a face for signs of a deepfake">
      <rect x="140" y="28" width="120" height="244" rx="22" className="fill-card stroke-ink" strokeWidth="3" />
      <rect x="182" y="40" width="36" height="6" rx="3" className="fill-ink" />
      <clipPath id="dfl-screen"><rect x="152" y="56" width="96" height="150" rx="8" /></clipPath>
      <g clipPath="url(#dfl-screen)">
        <rect x="152" y="56" width="96" height="150" className="fill-marigold" opacity=".25" />
        <circle cx="200" cy="118" r="30" className="fill-card stroke-ink" strokeWidth="2.5" />
        <path d="M160 206c4-34 20-50 40-50s36 16 40 50" className="fill-card stroke-ink" strokeWidth="2.5" />
        <circle cx="190" cy="114" r="3" className="fill-ink" /><circle cx="210" cy="114" r="3" className="fill-ink" />
        <path d="M191 130c6 4 12 4 18 0" className="stroke-ink" strokeWidth="2.5" />
        <g className="stroke-ink" strokeWidth=".75" opacity=".35">
          {[176, 200, 224].map((x) => <line key={x} x1={x} y1="56" x2={x} y2="206" />)}
          {[80, 104, 128, 152, 176].map((y) => <line key={y} x1="152" y1={y} x2="248" y2={y} />)}
        </g>
        <rect className="art-scan fill-marigold" x="152" y="56" width="96" height="4" />
      </g>
      <rect x="160" y="220" width="80" height="30" rx="15" className="fill-ink" />
      <text x="200" y="240" textAnchor="middle" className="fill-paper" fontSize="12" fontWeight="700">Real · 97%</text>
      <g className="art-float">
        <rect x="282" y="78" width="78" height="54" rx="10" className="fill-card stroke-ink" strokeWidth="2" />
        <path d="M296 112l12-14 10 10 14-18 14 22" className="stroke-marigold" strokeWidth="3" />
      </g>
      <g className="art-float [animation-delay:-2s]">
        <rect x="40" y="160" width="74" height="74" rx="10" className="fill-card stroke-ink" strokeWidth="2" />
        <g className="fill-marigold">
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={50 + c * 19} y={170 + r * 19} width="15" height="15" rx="2" opacity={[.25, .6, 1, .4, .9, .3, 1, .5, .2][r * 3 + c]} />))}
        </g>
      </g>
    </Frame>
  )
}

function DocuMind() {
  return (
    <Frame label="Illustration: an invoice with fields highlighted and extracted into checked cards">
      <path d="M60 36h130l30 30v200H60z" className="fill-card stroke-ink" strokeWidth="3" />
      <path d="M190 36v30h30" className="stroke-ink" strokeWidth="3" />
      <g className="stroke-line" strokeWidth="6">
        <line x1="80" y1="70" x2="150" y2="70" /><line x1="80" y1="150" x2="196" y2="150" />
        <line x1="80" y1="170" x2="180" y2="170" /><line x1="80" y1="190" x2="196" y2="190" />
      </g>
      <rect x="74" y="90" width="90" height="22" rx="4" className="fill-marigold" opacity=".35" />
      <rect x="74" y="90" width="90" height="22" rx="4" className="stroke-marigold" strokeWidth="2" />
      <rect x="130" y="222" width="72" height="24" rx="4" className="fill-marigold" opacity=".35" />
      <rect x="130" y="222" width="72" height="24" rx="4" className="stroke-marigold" strokeWidth="2" />
      <path className="art-dash stroke-marigold" strokeWidth="2" d="M164 101c40 0 50-30 90-30" />
      <path className="art-dash stroke-marigold [animation-delay:-1.2s]" strokeWidth="2" d="M202 234c40 0 40-40 52-40" />
      {[{ y: 50, w: 70 }, { y: 120, w: 90 }, { y: 176, w: 60 }].map((f, i) => (
        <g key={f.y} className="art-float" style={{ animationDelay: `${-i * 1.3}s` }}>
          <rect x="254" y={f.y} width="110" height="40" rx="10" className="fill-card stroke-ink" strokeWidth="2" />
          <line x1="268" y1={f.y + 20} x2={268 + f.w * 0.7} y2={f.y + 20} className="stroke-muted" strokeWidth="5" />
          <circle cx="346" cy={f.y + 20} r="9" className="fill-marigold" />
          <path d={`M342 ${f.y + 20}l3 3 6-6`} className="stroke-ink" strokeWidth="2" />
        </g>
      ))}
    </Frame>
  )
}

function Hospital() {
  return (
    <Frame label="Illustration: a hospital dashboard with a heartbeat line and ward charts">
      <rect x="40" y="36" width="320" height="228" rx="14" className="fill-card stroke-ink" strokeWidth="3" />
      <line x1="40" y1="66" x2="360" y2="66" className="stroke-ink" strokeWidth="2" />
      {[58, 74, 90].map((x) => <circle key={x} cx={x} cy="51" r="5" className="fill-line" />)}
      <g transform="translate(316 51)"><rect x="-10" y="-3" width="20" height="6" rx="1" className="fill-marigold" /><rect x="-3" y="-10" width="6" height="20" rx="1" className="fill-marigold" /></g>
      <rect x="58" y="82" width="190" height="96" rx="8" className="fill-surface" />
      <path className="art-pulse stroke-marigold" strokeWidth="3" d="M64 136h40l10-26 14 52 12-40 8 14h40l8-10 8 10h40" />
      <g className="fill-surface">
        <rect x="262" y="82" width="80" height="44" rx="8" /><rect x="262" y="134" width="80" height="44" rx="8" />
      </g>
      <text x="274" y="110" className="fill-ink" fontSize="16" fontWeight="800">72</text>
      <text x="300" y="110" className="fill-muted" fontSize="10">bpm</text>
      <text x="274" y="162" className="fill-ink" fontSize="16" fontWeight="800">98%</text>
      <text x="312" y="162" className="fill-muted" fontSize="10">SpO₂</text>
      <g>
        {[40, 64, 30, 76, 52, 88, 60].map((h, i) => (
          <rect key={i} className="art-bar fill-ink" style={{ animationDelay: `${i * 90}ms` }} x={62 + i * 26} y={248 - h * .6} width="16" height={h * .6} rx="3" opacity={i === 5 ? 1 : .25} />
        ))}
      </g>
      <g className="stroke-line" strokeWidth="6">
        <line x1="262" y1="200" x2="342" y2="200" /><line x1="262" y1="218" x2="320" y2="218" /><line x1="262" y1="236" x2="334" y2="236" />
      </g>
    </Frame>
  )
}

function TapShade() {
  return (
    <Frame label="Illustration: an earbud being triple tapped, opening the notification shade on a phone">
      <g transform="translate(120 150)">
        {[0, 1, 2].map((i) => <circle key={i} r="40" className="art-ripple stroke-marigold" strokeWidth="3" style={{ animationDelay: `${i * .5}s` }} />)}
        <path d="M-16-32c26-10 46 6 46 30 0 22-18 34-34 30v40c0 10-20 10-20 0v-52c-14-10-12-40 8-48z" className="fill-card stroke-ink" strokeWidth="3" />
        <circle cx="6" cy="-2" r="9" className="fill-ink" />
      </g>
      <text x="120" y="262" textAnchor="middle" className="fill-muted" fontSize="13" fontWeight="600">tap, tap, tap</text>
      <rect x="236" y="34" width="120" height="232" rx="20" className="fill-card stroke-ink" strokeWidth="3" />
      <clipPath id="ts-screen"><rect x="248" y="50" width="96" height="200" rx="8" /></clipPath>
      <g clipPath="url(#ts-screen)">
        <g className="art-shade">
          <rect x="248" y="50" width="96" height="120" className="fill-ink" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="256" y={62 + i * 34} width="80" height="26" rx="6" className="fill-paper" opacity=".14" />
              <circle cx="268" cy={75 + i * 34} r="6" className="fill-marigold" />
              <line x1="280" y1={75 + i * 34} x2={326 - i * 8} y2={75 + i * 34} className="stroke-paper" strokeWidth="4" opacity=".6" />
            </g>
          ))}
          <rect x="282" y="160" width="28" height="4" rx="2" className="fill-paper" opacity=".5" />
        </g>
      </g>
      <path d="M176 150c20-6 34-6 52-2" className="art-dash stroke-ink" strokeWidth="2" />
    </Frame>
  )
}

function ITHub() {
  const nodes = [[90, 90], [200, 60], [310, 96], [140, 190], [260, 200], [200, 130], [340, 220], [60, 220]]
  const edges = [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [2, 6], [3, 7], [0, 1], [4, 6]]
  return (
    <Frame label="Illustration: a network of club members connected around a shared feed">
      {edges.map(([a, b], i) => <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="art-dash stroke-ink" strokeWidth="1.5" opacity=".5" style={{ animationDelay: `${-i * .4}s` }} />)}
      {nodes.map(([x, y], i) => i === 5
        ? <g key={i}><circle cx={x} cy={y} r="30" className="fill-marigold" /><path d={`M${x - 12} ${y - 6}h24M${x - 12} ${y + 2}h24M${x - 12} ${y + 10}h14`} className="stroke-ink" strokeWidth="3" /></g>
        : <g key={i} className="art-float" style={{ animationDelay: `${-i * .7}s` }}><circle cx={x} cy={y} r="16" className="fill-card stroke-ink" strokeWidth="2.5" /><circle cx={x} cy={y - 3} r="5" className="fill-ink" /><path d={`M${x - 8} ${y + 10}c2-6 14-6 16 0`} className="stroke-ink" strokeWidth="2.5" /></g>)}
      <g className="art-float [animation-delay:-1s]">
        <rect x="236" y="118" width="96" height="40" rx="12" className="fill-card stroke-ink" strokeWidth="2" />
        <path d="M252 158l-6 12 16-12" className="fill-card stroke-ink" strokeWidth="2" />
        <line x1="250" y1="134" x2="316" y2="134" className="stroke-muted" strokeWidth="4" /><line x1="250" y1="144" x2="296" y2="144" className="stroke-muted" strokeWidth="4" />
      </g>
    </Frame>
  )
}

function TriviaBot() {
  return (
    <Frame label="Illustration: a chat where a bot asks a trivia question and checks the answer">
      <g transform="translate(70 70)">
        <rect x="-30" y="-24" width="60" height="50" rx="14" className="fill-marigold stroke-ink" strokeWidth="3" />
        <line x1="0" y1="-24" x2="0" y2="-38" className="stroke-ink" strokeWidth="3" /><circle cy="-42" r="5" className="fill-ink" />
        <circle cx="-11" cy="0" r="5" className="fill-ink art-blink" /><circle cx="11" cy="0" r="5" className="fill-ink art-blink" />
        <path d="M-8 14h16" className="stroke-ink" strokeWidth="3" />
      </g>
      <g>
        <rect x="120" y="40" width="200" height="60" rx="16" className="fill-card stroke-ink" strokeWidth="2.5" />
        <text x="138" y="66" className="fill-ink" fontSize="14" fontWeight="700">Which planet has</text>
        <text x="138" y="86" className="fill-ink" fontSize="14" fontWeight="700">the most moons?</text>
        <text x="298" y="80" className="fill-marigold" fontSize="34" fontWeight="800" textAnchor="middle">?</text>
      </g>
      <g className="art-float">
        <rect x="160" y="128" width="170" height="46" rx="16" className="fill-ink" />
        <text x="178" y="157" className="fill-paper" fontSize="14" fontWeight="700">Saturn</text>
        <circle cx="306" cy="151" r="12" className="fill-marigold" /><path d="M300 151l4 4 8-8" className="stroke-ink" strokeWidth="3" />
      </g>
      <g>
        <rect x="120" y="200" width="150" height="46" rx="16" className="fill-card stroke-ink" strokeWidth="2.5" />
        <g className="fill-muted">{[0, 1, 2].map((i) => <circle key={i} className="art-typing" style={{ animationDelay: `${i * .18}s` }} cx={146 + i * 18} cy="223" r="5" />)}</g>
      </g>
      <text x="344" y="268" className="fill-muted" fontSize="12" fontWeight="600" textAnchor="end">+10 points</text>
    </Frame>
  )
}

function Lyra() {
  const lines = [
    { w: 120, o: .35 }, { w: 150, o: .35 }, { w: 170, o: 1 }, { w: 130, o: .35 }, { w: 110, o: .2 },
  ]
  return (
    <Frame label="Illustration: a phone playing a song with the current lyric line highlighted">
      <rect x="120" y="24" width="160" height="252" rx="24" className="fill-ink" />
      <rect x="132" y="40" width="136" height="222" rx="14" className="fill-card" />
      <rect x="146" y="54" width="44" height="44" rx="8" className="fill-marigold" />
      <circle cx="168" cy="76" r="12" className="fill-ink" /><circle cx="168" cy="76" r="4" className="fill-marigold" />
      <line x1="200" y1="66" x2="250" y2="66" className="stroke-ink" strokeWidth="5" />
      <line x1="200" y1="82" x2="234" y2="82" className="stroke-line" strokeWidth="5" />
      {lines.map((l, i) => (
        <g key={i}>
          {i === 2 && <rect x="140" y={108 + i * 22 - 10} width="120" height="22" rx="6" className="fill-marigold" opacity=".3" />}
          <line x1="148" y1={108 + i * 22} x2={148 + l.w * .6} y2={108 + i * 22} className={i === 2 ? "stroke-ink art-karaoke" : "stroke-muted"} strokeWidth="5" opacity={l.o} />
        </g>
      ))}
      <line x1="148" y1="226" x2="252" y2="226" className="stroke-line" strokeWidth="4" />
      <line x1="148" y1="226" x2="196" y2="226" className="stroke-marigold" strokeWidth="4" />
      <circle cx="196" cy="226" r="5" className="fill-marigold" />
      <path d="M192 238v14l12-7z" className="fill-ink" />
      <path d="M168 239v12M180 239l-9 6 9 6zM228 239v12M216 239l9 6-9 6z" className="fill-ink stroke-ink" strokeWidth="2.5" strokeLinejoin="round" />
      <g className="art-float">
        <path d="M318 70v48" className="stroke-ink" strokeWidth="3" /><path d="M318 70l26-8v44" className="stroke-ink" strokeWidth="3" />
        <ellipse cx="310" cy="118" rx="10" ry="8" className="fill-marigold stroke-ink" strokeWidth="2.5" />
        <ellipse cx="336" cy="106" rx="10" ry="8" className="fill-marigold stroke-ink" strokeWidth="2.5" />
      </g>
      <g className="art-float [animation-delay:-3s]">
        <path d="M66 180v30" className="stroke-ink" strokeWidth="3" /><path d="M66 180q14 4 18 14" className="stroke-ink" strokeWidth="3" />
        <ellipse cx="58" cy="211" rx="10" ry="8" className="fill-marigold stroke-ink" strokeWidth="2.5" />
      </g>
    </Frame>
  )
}

function UniFinder() {
  return (
    <Frame label="Illustration: professor profiles matched to a CV, with drafted emails waiting to send">
      {[0, 1, 2].map((i) => (
        <g key={i} className="art-float" style={{ animationDelay: `${-i * 1.5}s` }}>
          <rect x="34" y={40 + i * 76} width="124" height="60" rx="12" className="fill-card stroke-ink" strokeWidth="2" />
          <circle cx="60" cy={70 + i * 76} r="13" className={i === 1 ? "fill-marigold" : "fill-surface"} />
          <path d={`M52 ${80 + i * 76}c3-7 13-7 16 0`} className="stroke-ink" strokeWidth="2" />
          <circle cx="60" cy={66 + i * 76} r="4.5" className="fill-ink" />
          <line x1="82" y1={62 + i * 76} x2="142" y2={62 + i * 76} className="stroke-ink" strokeWidth="4" />
          <line x1="82" y1={76 + i * 76} x2={126 - i * 8} y2={76 + i * 76} className="stroke-line" strokeWidth="4" />
        </g>
      ))}
      <path d="M158 146c30 0 30-10 56-10" className="art-dash stroke-marigold" strokeWidth="2.5" />
      <g transform="translate(214 70)">
        <rect width="150" height="160" rx="14" className="fill-card stroke-ink" strokeWidth="3" />
        <rect x="16" y="16" width="118" height="12" rx="6" className="fill-surface" />
        {[44, 60, 76, 92, 108].map((y, i) => <line key={y} x1="16" y1={y} x2={i === 4 ? 80 : 134 - (i % 2) * 18} y2={y} className="stroke-line" strokeWidth="5" />)}
        <rect x="16" y="124" width="70" height="22" rx="11" className="fill-ink" />
        <path d="M30 135l7 0M40 131l6 4-6 4" className="stroke-paper" strokeWidth="2" />
        <text x="54" y="139" className="fill-paper" fontSize="10" fontWeight="700">Send</text>
        <g transform="translate(124 136)">
          <path d="M0-10L2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5z" className="art-spark fill-marigold" />
        </g>
      </g>
      <g transform="translate(316 34)">
        <rect width="52" height="34" rx="5" className="fill-marigold stroke-ink" strokeWidth="2" />
        <path d="M2 3l24 17 24-17" className="stroke-ink" strokeWidth="2" />
      </g>
    </Frame>
  )
}

function StudyDigest() {
  return (
    <Frame label="Illustration: a news digest page with stories tagged new, built from RSS feeds">
      <g transform="translate(46 54)">
        <circle r="34" className="fill-marigold" />
        <circle cx="-12" cy="12" r="5" className="fill-ink" />
        <path d="M-17-6a24 24 0 0 1 24 24M-17-20a38 38 0 0 1 38 38" className="stroke-ink" strokeWidth="5" />
      </g>
      <path d="M84 70c30 0 40 20 62 20" className="art-dash stroke-ink" strokeWidth="2" opacity=".6" />
      <rect x="146" y="30" width="220" height="244" rx="14" className="fill-card stroke-ink" strokeWidth="3" />
      <text x="166" y="62" className="fill-ink" fontSize="18" fontWeight="800">StudyDigest</text>
      <line x1="166" y1="74" x2="346" y2="74" className="stroke-ink" strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(166 ${90 + i * 44})`}>
          {i < 2 && <rect width="38" height="16" rx="8" className="fill-marigold art-blink-slow" style={{ animationDelay: `${i * .4}s` }} />}
          {i < 2 && <text x="19" y="12" textAnchor="middle" className="fill-ink" fontSize="9" fontWeight="800">NEW</text>}
          <line x1={i < 2 ? 46 : 0} y1="8" x2="180" y2="8" className="stroke-ink" strokeWidth="5" />
          <line x1="0" y1="26" x2={140 - i * 14} y2="26" className="stroke-line" strokeWidth="5" />
        </g>
      ))}
      <g className="art-float">
        <rect x="40" y="170" width="84" height="64" rx="10" className="fill-card stroke-ink" strokeWidth="2" />
        <text x="82" y="196" textAnchor="middle" className="fill-muted" fontSize="10" fontWeight="600">Every day</text>
        <text x="82" y="220" textAnchor="middle" className="fill-ink" fontSize="18" fontWeight="800">07:00</text>
      </g>
    </Frame>
  )
}

const art: Record<string, () => ReactNode> = {
  DeFaceLab,
  DocuMind,
  Lyra,
  "Uni Finder": UniFinder,
  StudyDigest,
  "Healthcare Management Systems": Hospital,
  TapShade,
  "IT Hub": ITHub,
  "Discord trivia bot": TriviaBot,
}

export function ProjectArt({ name }: { name: string }) {
  const Art = art[name]
  return Art ? <Art /> : null
}

export function hasProjectArt(name: string) {
  return name in art
}
