import Link from "next/link"
import { Explorer } from "@/components/blog/explorer"
import { FeaturedPost } from "@/components/blog/post-list"
import { getPosts, getTrendingTags } from "@/lib/blog/posts"
import { categories } from "@/lib/blog/schema"

export const metadata = {
  title: "Blog",
  description: "Articles on artificial intelligence, computer science, and software engineering.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
}

export default function BlogPage() {
  const posts = getPosts()
  const featured = posts.find((p) => p.featured) ?? posts[0]
  const trending = getTrendingTags()
  const used = new Set(posts.map((p) => p.category))
  const tags = [...new Set(posts.flatMap((p) => p.tags))].sort()

  return (
    <div className="wrap py-12 md:py-16">
      <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.04em]">Blog</h1>
      <p className="mt-4 max-w-[36rem] font-serif text-xl text-muted">Artificial intelligence, computer science, and the craft of building software.</p>

      {!featured ? (
        <p className="mt-16 border-t pt-8 text-lg">The first articles are on their way. <a className="link" href="/blog/rss.xml">Follow by RSS</a> to get them.</p>
      ) : (
        <>
          <nav aria-label="Categories" className="mt-10 border-y py-4">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {categories.filter((c) => used.has(c.slug)).map((c) => (
                <li key={c.slug}><Link className="headline-link" href={`/blog/category/${c.slug}`}>{c.name}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="py-12 md:py-16"><FeaturedPost post={featured} /></div>
          <div className="grid gap-14 lg:grid-cols-[1fr_15rem]">
            <Explorer posts={posts} tags={tags} />
            {trending.length > 0 && (
              <aside aria-labelledby="trending-title">
                <h2 id="trending-title" className="text-lg font-bold">Trending topics</h2>
                <ul className="mt-4 space-y-2">
                  {trending.map((t) => <li key={t.slug}><Link className="link" href={`/blog/tag/${t.slug}`}>{t.tag}</Link></li>)}
                </ul>
              </aside>
            )}
          </div>
        </>
      )}
    </div>
  )
}
