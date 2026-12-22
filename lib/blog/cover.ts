export const COVER_COLS = 16
export const COVER_ROWS = 9

export function seeded(text: string) {
  let h = 2166136261
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    h ^= h >>> 16
    return (h >>> 0) / 4294967296
  }
}

/** Same slug, same picture: attention falls off around a few seeded centres. Used by the social card. */
export function coverCells(slug: string) {
  const rand = seeded(slug)
  const at = () => ({ x: rand() * COVER_COLS, y: rand() * COVER_ROWS, r: 1.6 + rand() * 2.6 })
  const centres = [at(), at(), at(), at()]
  const q = { x: Math.floor(rand() * COVER_COLS), y: Math.floor(rand() * COVER_ROWS) }
  const cells: { x: number; y: number; opacity: number; query: boolean }[] = []
  for (let y = 0; y < COVER_ROWS; y++) {
    for (let x = 0; x < COVER_COLS; x++) {
      const heat = centres.reduce((sum, c) => sum + Math.exp(-((x - c.x) ** 2 + (y - c.y) ** 2) / (c.r * c.r)), 0)
      const query = x === q.x && y === q.y
      const opacity = query ? 1 : Math.round(Math.min(1, heat * (0.65 + rand() * 0.35)) * 6) / 6
      if (opacity > 0) cells.push({ x, y, opacity: Math.round(opacity * 100) / 100, query })
    }
  }
  return cells
}

export const coverTopics = [
  "network", "chart", "layers", "vision", "flow", "browser", "code", "branch",
  "shield", "cloud", "terminal", "news", "chip", "key", "document",
] as const
export type CoverTopic = (typeof coverTopics)[number]

/** Words in the title or tags that point to a more specific picture than the category. */
const keywordTopics: [RegExp, CoverTopic][] = [
  [/\b(gpus?|cuda|nvidia|nccl|chips?|silicon|shaders?|simt|hardware)\b/, "chip"],
  [/(quantum|cryptograph|encrypt|signatures?\b|signing)/, "key"],
  [/(kubernetes|containers?\b|docker|serverless|\bcloud\b)/, "cloud"],
  [/(\brag\b|citation|anonymi|provenance|unstructured text)/, "document"],
  [/(vulnerab|jailbreak|zero-day|exploit|attack|malware|misalign|security)/, "shield"],
  [/(\bproofs?\b|\blean\b|verifier|compil|typescript|\brust\b|type system)/, "code"],
  [/(vision|image|pixel|camera|glasses)/, "vision"],
  [/(routing|mixture-of-experts|\bmoe\b|agents?\b|agentic|language models?|\bllms?\b)/, "network"],
  [/(open[- ]source|linux foundation|donat)/, "branch"],
]

const categoryTopics: Record<string, CoverTopic> = {
  "artificial-intelligence": "network",
  "machine-learning": "chart",
  "deep-learning": "layers",
  "computer-vision": "vision",
  "software-engineering": "flow",
  "web-development": "browser",
  "programming-languages": "code",
  "open-source": "branch",
  cybersecurity: "shield",
  "cloud-devops": "cloud",
  "developer-tools": "terminal",
  "technology-news": "news",
}

/** Picks the picture for a cover: keywords first, then the category, then the seed. */
export function coverTopic(seed: string, category?: string, keywords: string[] = []): CoverTopic {
  const text = keywords.join(" ").toLowerCase()
  for (const [pattern, topic] of keywordTopics) if (pattern.test(text)) return topic
  if (category && categoryTopics[category]) return categoryTopics[category]
  return coverTopics[Math.floor(seeded(seed)() * coverTopics.length)]
}
