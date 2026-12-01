import type { MetadataRoute } from "next"
import { getPosts, tagSlug } from "@/lib/blog/posts"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts().filter((p) => p.status === "published")
  const archives = new Set(posts.flatMap((p) => [`/blog/category/${p.category}`, ...p.tags.map((t) => `/blog/tag/${tagSlug(t)}`)]))
  return [
    { url: site.url },
    { url: `${site.url}/blog`, lastModified: posts[0]?.date },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.updated ?? p.date })),
    ...[...archives].map((path) => ({ url: site.url + path })),
  ]
}
