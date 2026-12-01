import type { Config, Source } from "./config.ts"
import { parseFeed, type Item } from "./feed.ts"

const headers: Record<string, string> = { "User-Agent": "portfolio-blog-reader/1.0" }

async function get(url: string, extra: Record<string, string> = {}) {
  const res = await fetch(url, { headers: { ...headers, ...extra }, signal: AbortSignal.timeout(20_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res
}

async function github(minStars: number, since: Date): Promise<Item[]> {
  const auth: Record<string, string> = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}
  const q = encodeURIComponent(`created:>${since.toISOString().slice(0, 19)}Z stars:>=${minStars}`)
  const res = await get(`https://api.github.com/search/repositories?q=${q}&sort=stars&order=desc&per_page=5`, auth)
  const { items } = (await res.json()) as { items: { full_name: string; html_url: string; description: string | null; created_at: string }[] }
  return Promise.all(
    items.map(async (r) => {
      const readme = await get(`https://api.github.com/repos/${r.full_name}/readme`, { ...auth, Accept: "application/vnd.github.raw+json" })
        .then((x) => x.text())
        .catch(() => "")
      return { id: "", title: `${r.full_name}: ${r.description ?? ""}`, url: r.html_url, publisher: "GitHub", published: r.created_at, text: `${r.description ?? ""}\n\n${readme}`.trim() }
    }),
  )
}

async function hackerNews() {
  const res = await get("https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=50")
  const { hits } = (await res.json()) as { hits: { url?: string; points: number }[] }
  return new Map(hits.flatMap((h) => (h.url ? [[cleanUrl(h.url), h.points] as const] : [])))
}

/** Drops tracking parameters so one link compares equal wherever it was found. */
export function cleanUrl(url: string) {
  const u = new URL(url)
  for (const key of [...u.searchParams.keys()]) if (/^(utm_|ref$|source$)/.test(key)) u.searchParams.delete(key)
  u.hash = ""
  return u.toString().replace(/\/$/, "")
}

export const isRecent = (item: Item, windowHours: number, now: Date) => {
  const age = now.getTime() - Date.parse(item.published)
  return age >= 0 && age <= windowHours * 3_600_000
}

export async function discover(config: Config, now = new Date()) {
  const since = new Date(now.getTime() - config.windowHours * 3_600_000)
  const log: string[] = []
  let points = new Map<string, number>()

  const load = async (source: Source): Promise<Item[]> => {
    try {
      if (source.type === "hackernews") {
        points = await hackerNews()
        return []
      }
      const all = source.type === "rss" ? parseFeed(await (await get(source.url)).text(), source.name) : await github(source.minStars, since)
      const recent = all.filter((i) => isRecent(i, config.windowHours, now))
      const kept = recent.slice(0, config.maxItemsPerSource)
      log.push(`${source.name}: ${recent.length} recent${recent.length > kept.length ? `, kept the first ${kept.length}` : ""}`)
      return kept
    } catch (error) {
      log.push(`${source.name}: failed (${error instanceof Error ? error.message : error})`)
      return []
    }
  }

  const found = (await Promise.all(config.sources.filter((s) => s.enabled).map(load))).flat()
  const items = found
    .map((i, n) => ({ ...i, url: cleanUrl(i.url), id: `item-${n + 1}` }))
    .map((i) => ({ ...i, points: points.get(i.url) }))
  return { items, log }
}
