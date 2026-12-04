"use client"

import { useMemo, useState } from "react"
import { PostCard } from "@/components/blog/post-list"
import type { PostSummary } from "@/lib/blog/posts"
import { categoryName } from "@/lib/blog/schema"

const PAGE = 8

export function Explorer({ posts, tags }: { posts: PostSummary[]; tags: string[] }) {
  const [query, setQuery] = useState("")
  const [tag, setTag] = useState("")
  const [shown, setShown] = useState(PAGE)

  const matches = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean)
    return posts.filter((p) => {
      if (tag && !p.tags.includes(tag)) return false
      const text = [p.title, p.excerpt, categoryName(p.category), ...p.tags].join(" ").toLowerCase()
      return words.every((w) => text.includes(w))
    })
  }, [posts, query, tag])

  return (
    <section aria-labelledby="latest-title">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b pb-5">
        <h2 id="latest-title" className="section-title">Latest articles</h2>
        <div className="flex w-full flex-wrap gap-3 sm:w-auto">
          <label className="grow">
            <span className="sr-only">Search articles</span>
            <input type="search" className="field" placeholder="Search articles" value={query} onChange={(e) => { setQuery(e.target.value); setShown(PAGE) }} />
          </label>
          <label>
            <span className="sr-only">Filter by tag</span>
            <select className="field h-full bg-paper" value={tag} onChange={(e) => { setTag(e.target.value); setShown(PAGE) }}>
              <option value="">All tags</option>
              {tags.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
        </div>
      </div>
      <p role="status" className="sr-only">{matches.length} articles</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">{matches.slice(0, shown).map((p) => <PostCard key={p.slug} post={p} />)}</div>
      {matches.length === 0 && (
        <div className="py-12">
          <p className="text-lg">No articles match your search.</p>
          <button type="button" className="link mt-2" onClick={() => { setQuery(""); setTag("") }}>Clear search and tag</button>
        </div>
      )}
      {matches.length > shown && (
        <button type="button" className="btn btn-quiet mt-8" onClick={() => setShown(shown + PAGE)}>Load more articles</button>
      )}
    </section>
  )
}
