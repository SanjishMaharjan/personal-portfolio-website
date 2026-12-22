import Link from "next/link"
import { Cover } from "@/components/blog/cover"
import { formatDate } from "@/lib/blog/format"
import type { PostSummary } from "@/lib/blog/posts"
import { categoryName } from "@/lib/blog/schema"

export function PostMetaLine({ post }: { post: PostSummary }) {
  return (
    <p className="relative z-10 flex flex-wrap gap-x-4 text-sm text-muted">
      <Link href={`/blog/category/${post.category}`} className="text-accent hover:underline">{categoryName(post.category)}</Link>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{post.minutes} min read</span>
      {post.status === "draft" && <span className="text-danger">Draft</span>}
    </p>
  )
}

export function FeaturedPost({ post }: { post: PostSummary }) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-[1.25fr_1fr] md:gap-12">
      <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden className="card card-link block overflow-hidden"><Cover slug={post.slug} src={post.cover} category={post.category} keywords={[post.title, ...post.tags]} className="cover-zoom" /></Link>
      <div>
        <PostMetaLine post={post} />
        <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold leading-[1.08]">
          <Link href={`/blog/${post.slug}`} className="headline-link">{post.title}</Link>
        </h2>
        <p className="mt-4 font-serif text-lg text-muted">{post.excerpt}</p>
        <p className="mt-4 text-sm">By {post.author}</p>
      </div>
    </article>
  )
}

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="card card-link group relative flex flex-col overflow-hidden">
      <div className="overflow-hidden border-b"><Cover slug={post.slug} src={post.cover} category={post.category} keywords={[post.title, ...post.tags]} className="cover-zoom" /></div>
      <div className="flex grow flex-col p-5">
        <PostMetaLine post={post} />
        <h3 className="mt-2 text-xl font-bold leading-snug">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-accent">{post.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-muted">{post.excerpt}</p>
      </div>
    </article>
  )
}
