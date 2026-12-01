import fs from "node:fs"
import path from "node:path"
import { postMetaSchema, serializePost, slugify } from "../../lib/blog/schema.ts"
import type { Ai, Draft, Triage } from "./ai.ts"
import type { Config } from "./config.ts"
import type { Item } from "./feed.ts"

export type Pick = { item: Item; triage: Triage }

/** Highest importance first. Items with too little source text are never drafted. */
export function select(items: Item[], triage: Triage[], config: Config): Pick[] {
  const byId = new Map(items.map((i) => [i.id, i]))
  return triage
    .flatMap((t) => {
      const item = byId.get(t.id)
      return item && t.relevant && t.importance >= config.minImportance && item.text.length >= config.minSourceChars ? [{ item, triage: t }] : []
    })
    .sort((a, b) => b.triage.importance - a.triage.importance || (b.item.points ?? 0) - (a.item.points ?? 0))
    .slice(0, config.postsPerRun)
}

export function toPost(draft: Draft, pick: Pick, config: Config, now: Date) {
  const meta = postMetaSchema.parse({
    title: draft.title.trim(),
    excerpt: draft.excerpt.trim(),
    date: now.toISOString(),
    author: config.author,
    category: pick.triage.category,
    tags: draft.tags.filter((t) => slugify(t)).slice(0, 5),
    status: config.postStatus,
    origin: "ai-assisted",
    sources: [{ title: pick.item.title, url: pick.item.url, publisher: pick.item.publisher }],
  })
  const slug = slugify(meta.title).slice(0, 80).replace(/-+$/, "")
  if (!slug) throw new Error("The title has no usable slug")
  return { slug, content: serializePost(meta, draft.body) }
}

/** Never overwrites: an article that already exists is left as it is. */
export function writePost(dir: string, slug: string, content: string) {
  fs.mkdirSync(dir, { recursive: true })
  try {
    fs.writeFileSync(path.join(dir, `${slug}.md`), content, { flag: "wx" })
    return true
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") return false
    throw error
  }
}

export async function run({ items, ai, config, dir, now }: { items: Item[]; ai: Ai; config: Config; dir: string; now: Date }) {
  const written: { slug: string; pick: Pick }[] = []
  const log: string[] = []
  if (items.length === 0) return { written, log: ["No recent items."] }

  for (const pick of select(items, await ai.triage(items), config)) {
    try {
      const draft = await ai.draft(pick.item, pick.triage.category, config.maxSourceChars)
      if (!draft.supported) {
        log.push(`Skipped, source too thin: ${pick.item.title}`)
        continue
      }
      const { slug, content } = toPost(draft, pick, config, now)
      if (writePost(dir, slug, content)) written.push({ slug, pick })
      else log.push(`Skipped, file already exists: ${slug}`)
    } catch (error) {
      log.push(`Failed: ${pick.item.title} (${error instanceof Error ? error.message : error})`)
    }
  }
  return { written, log }
}
