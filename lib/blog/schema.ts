import { z } from "zod"
import { parse, stringify } from "yaml"

export const categories = [
  { slug: "artificial-intelligence", name: "Artificial Intelligence" },
  { slug: "machine-learning", name: "Machine Learning" },
  { slug: "deep-learning", name: "Deep Learning" },
  { slug: "computer-vision", name: "Computer Vision" },
  { slug: "software-engineering", name: "Software Engineering" },
  { slug: "web-development", name: "Web Development" },
  { slug: "programming-languages", name: "Programming Languages" },
  { slug: "open-source", name: "Open Source" },
  { slug: "cybersecurity", name: "Cybersecurity" },
  { slug: "cloud-devops", name: "Cloud Computing & DevOps" },
  { slug: "developer-tools", name: "Developer Tools" },
  { slug: "technology-news", name: "Technology News" },
] as const

export type CategorySlug = (typeof categories)[number]["slug"]
export const categorySlugs = categories.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]]
export const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug

export const slugify = (s: string) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")

const httpUrl = z.string().url().refine((u) => /^https?:\/\//.test(u), "Must be an http(s) URL")
const isoDate = z.string().refine((d) => !Number.isNaN(Date.parse(d)), "Must be an ISO date")

export const postMetaSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  date: isoDate,
  updated: isoDate.optional(),
  author: z.string().default("Sanjish Maharjan"),
  category: z.enum(categorySlugs),
  tags: z.array(z.string().min(1)).default([]),
  cover: z.string().startsWith("/").optional(),
  featured: z.boolean().default(false),
  status: z.enum(["draft", "published"]),
  origin: z.enum(["written", "ai-assisted"]),
  sources: z.array(z.object({ title: z.string(), url: httpUrl, publisher: z.string() })).default([]),
})

export type PostMeta = z.infer<typeof postMetaSchema>

export function parsePost(raw: string, file = "post"): { meta: PostMeta; body: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!match) throw new Error(`${file}: missing frontmatter`)
  const result = postMetaSchema.safeParse(parse(match[1]))
  if (!result.success) {
    throw new Error(`${file}: ${result.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`)
  }
  return { meta: result.data, body: match[2].trim() }
}

export const serializePost = (meta: PostMeta, body: string) => `---\n${stringify(meta)}---\n\n${body.trim()}\n`
