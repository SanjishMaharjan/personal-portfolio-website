import fs from "node:fs"
import path from "node:path"
import { cache } from "react"
import { parsePost, slugify, type PostMeta } from "@/lib/blog/schema"

export type PostSummary = PostMeta & { slug: string; minutes: number }
export type Post = PostSummary & { body: string }

const dir = path.join(process.cwd(), "content/posts")
/** Drafts show in `pnpm dev`; production needs SHOW_DRAFTS=1. */
const showDrafts = process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "1"

const loadPosts = cache((): Post[] =>
  (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { meta, body } = parsePost(fs.readFileSync(path.join(dir, file), "utf8"), file)
      return { ...meta, body, slug: file.slice(0, -3), minutes: Math.max(1, Math.round(body.split(/\s+/).length / 220)) }
    })
    .filter((p) => showDrafts || p.status === "published")
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug)),
)

export const getPost = (slug: string) => loadPosts().find((p) => p.slug === slug)
export const getPosts = (): PostSummary[] => loadPosts().map(({ body: _body, ...summary }) => summary)
export const tagSlug = slugify

/** Tags ranked by use, with recent articles counting for more. */
export function getTrendingTags(limit = 8): { tag: string; slug: string }[] {
  const posts = getPosts()
  const newest = posts[0] ? Date.parse(posts[0].date) : 0
  const scores = new Map<string, { tag: string; score: number }>()
  for (const post of posts) {
    const ageDays = (newest - Date.parse(post.date)) / 86_400_000
    for (const tag of post.tags) {
      const entry = scores.get(tagSlug(tag)) ?? { tag, score: 0 }
      entry.score += 1 / (1 + ageDays / 14)
      scores.set(tagSlug(tag), entry)
    }
  }
  return [...scores].sort((a, b) => b[1].score - a[1].score).slice(0, limit).map(([slug, { tag }]) => ({ slug, tag }))
}

export function getRelated(post: PostSummary, limit = 3) {
  const tags = new Set(post.tags.map(tagSlug))
  return getPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({ p, score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => tags.has(tagSlug(t))).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p)
}
