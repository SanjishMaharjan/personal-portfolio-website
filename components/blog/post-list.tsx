import Link from "next/link"
import { Cover } from "@/components/blog/cover"
import { formatDate } from "@/lib/blog/format"
import type { PostSummary } from "@/lib/blog/posts"
import { categoryName } from "@/lib/blog/schema"

export function PostMetaLine({ post }: { post: PostSummary }) {
  return (
    <p className="flex flex-wrap gap-x-4 text-sm text-muted">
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
      <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden><Cover slug={post.slug} src={post.cover} /></Link>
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

export function PostRow({ post }: { post: PostSummary }) {
  return (
    <article className="grid gap-5 border-b py-7 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden className="hidden sm:block"><Cover slug={post.slug} src={post.cover} /></Link>
      <div>
        <PostMetaLine post={post} />
        <h3 className="mt-1.5 text-xl font-bold leading-snug"><Link href={`/blog/${post.slug}`} className="headline-link">{post.title}</Link></h3>
        <p className="mt-2 max-w-[40rem] text-muted">{post.excerpt}</p>
      </div>
    </article>
  )
}
