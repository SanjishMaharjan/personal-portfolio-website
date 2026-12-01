import { XMLParser } from "fast-xml-parser"

export type Item = {
  id: string
  title: string
  url: string
  publisher: string
  published: string
  text: string
  /** Hacker News points, when the same link is on its front page. */
  points?: number
}

// Entity processing stays off in the parser so a hostile feed cannot expand entities.
const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", processEntities: false, parseTagValue: false, trimValues: true })

const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", "#39": "'", hellip: "…", mdash: "—", ndash: "–", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”" }

export const decode = (s: string) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (whole, e: string) => {
    if (named[e]) return named[e]
    const code = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : e[0] === "#" ? parseInt(e.slice(1), 10) : NaN
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole
  })

/** Feed HTML to plain text. Decoded first, because most feeds escape their markup. */
export const toText = (s: string) =>
  decode(decode(s).replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ").replace(/<\/(p|div|li|h\d)>|<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, " "))
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim()

const str = (v: unknown): string => {
  if (typeof v === "string") return v
  if (Array.isArray(v)) return str(v[0])
  if (v && typeof v === "object" && "#text" in v) return str((v as Record<string, unknown>)["#text"])
  return ""
}
const list = <T>(v: T | T[] | undefined): T[] => (v === undefined ? [] : Array.isArray(v) ? v : [v])

type Node = Record<string, unknown>

function atomLink(entry: Node) {
  const links = list(entry.link as Node | Node[] | undefined)
  const link = links.find((l) => typeof l === "object" && (l["@rel"] ?? "alternate") === "alternate") ?? links[0]
  return link && typeof link === "object" ? str(link["@href"]) : str(link)
}

export function parseFeed(xml: string, publisher: string): Item[] {
  const doc = parser.parse(xml) as { rss?: { channel?: Node }; feed?: Node }
  const rss = list(doc.rss?.channel?.item as Node | Node[] | undefined)
  const atom = list(doc.feed?.entry as Node | Node[] | undefined)

  return [...rss, ...atom].flatMap((e) => {
    const url = decode(str(e.link) || atomLink(e))
    const date = new Date(str(e.pubDate) || str(e["dc:date"]) || str(e.published) || str(e.updated))
    const title = toText(str(e.title))
    if (!title || !/^https?:\/\//.test(url) || Number.isNaN(date.getTime())) return []
    const summary = toText(str(e.description) || str(e.summary))
    const full = toText(str(e["content:encoded"]) || str(e.content))
    return [{ id: "", title, url, publisher, published: date.toISOString(), text: full.length > summary.length ? full : summary }]
  })
}
