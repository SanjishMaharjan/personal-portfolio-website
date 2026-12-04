import Link from "next/link"
import { PostCard } from "@/components/blog/post-list"
import type { PostSummary } from "@/lib/blog/posts"

export function Archive({ title, posts }: { title: string; posts: PostSummary[] }) {
  return (
    <div className="wrap py-12 md:py-16">
      <p><Link href="/blog" className="link">All articles</Link></p>
      <h1 className="mt-4 border-b pb-8 text-[clamp(2.25rem,5vw,3.75rem)] font-bold tracking-[-0.035em]">{title}</h1>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      {posts.length === 0 && <p className="py-10 text-lg">Nothing published here yet.</p>}
    </div>
  )
}
