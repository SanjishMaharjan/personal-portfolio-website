import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import "katex/dist/katex.min.css"
import { Cover } from "@/components/blog/cover"
import { PostMetaLine } from "@/components/blog/post-list"
import { Share } from "@/components/blog/share"
import { formatDate } from "@/lib/blog/format"
import { renderMarkdown } from "@/lib/blog/markdown"
import { getPost, getPosts, getRelated, tagSlug } from "@/lib/blog/posts"
import { jsonLd } from "@/lib/json-ld"
import { site } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const url = `/blog/${post.slug}`
  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    alternates: { canonical: url },
    robots: post.status === "draft" ? { index: false } : undefined,
    openGraph: {
      type: "article", url, title: post.title, description: post.excerpt, siteName: site.name,
      publishedTime: post.date, modifiedTime: post.updated ?? post.date, tags: post.tags,
    },
  }
}

export default async function ArticlePage({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const { html, toc } = await renderMarkdown(post.body)
  const all = getPosts()
  const i = all.findIndex((p) => p.slug === post.slug)
  const newer = all[i - 1]
  const older = all[i + 1]
  const related = getRelated(post)
  const url = `${site.url}/blog/${post.slug}`
  const article = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt,
    datePublished: post.date, dateModified: post.updated ?? post.date, url, mainEntityOfPage: url,
    author: { "@type": "Person", name: post.author, url: site.url }, keywords: post.tags.join(", "),
    citation: post.sources.map((s) => s.url),
  }

  return (
    <article className="wrap py-12 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article) }} />
      <header className="max-w-[52rem]">
        <PostMetaLine post={post} />
        <h1 className="mt-4 text-[clamp(2.25rem,5.5vw,4rem)] font-bold leading-[1.04] tracking-[-0.035em]">{post.title}</h1>
        <p className="mt-5 max-w-[42rem] font-serif text-[clamp(1.2rem,2vw,1.45rem)] leading-normal text-muted">{post.excerpt}</p>
        <p className="mt-6 text-[0.9375rem]">
          By {post.author}
          {post.updated && <span className="text-muted">, updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>}
        </p>
        {post.origin === "ai-assisted" && (
          <p className="mt-3 max-w-[42rem] text-[0.9375rem] text-muted">This article was drafted with AI from the sources listed at the end.</p>
        )}
      </header>
      <Cover slug={post.slug} src={post.cover} className="mt-10 max-h-[26rem]" />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,42rem)_15rem] lg:justify-between">
        {toc.length > 1 && (
          <nav aria-labelledby="toc-title" className="lg:order-2">
            <div className="border-l-2 pl-5 lg:sticky lg:top-24">
              <h2 id="toc-title" className="font-bold">In this article</h2>
              <ul className="mt-3 space-y-2 text-[0.9375rem] text-muted">
                {toc.map((t) => <li key={t.id} className={t.depth === 3 ? "pl-4" : ""}><a className="headline-link" href={`#${t.id}`}>{t.text}</a></li>)}
              </ul>
            </div>
          </nav>
        )}
        <div className="min-w-0">
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

          {post.sources.length > 0 && (
            <section className="mt-14 border-t pt-8">
              <h2 className="text-lg font-bold">Sources</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                {post.sources.map((s) => <li key={s.url}><a className="link" href={s.url} rel="noopener">{s.title}</a>, <span className="text-muted">{s.publisher}</span></li>)}
              </ol>
            </section>
          )}
          <footer className="mt-14 space-y-6 border-t pt-8">
            {post.tags.length > 0 && (
              <p className="flex flex-wrap gap-x-5 gap-y-2"><span className="text-muted">Tagged</span>{post.tags.map((t) => <Link key={t} className="link" href={`/blog/tag/${tagSlug(t)}`}>{t}</Link>)}</p>
            )}
            <Share url={url} title={post.title} />
          </footer>
        </div>
      </div>

      {(newer || older) && (
        <nav aria-label="More articles" className="mt-16 grid gap-8 border-t pt-8 sm:grid-cols-2">
          {older ? <Link href={`/blog/${older.slug}`} className="headline-link"><span className="block text-sm text-muted">Previous article</span><span className="text-lg font-bold leading-snug">{older.title}</span></Link> : <span />}
          {newer && <Link href={`/blog/${newer.slug}`} className="headline-link sm:text-right"><span className="block text-sm text-muted">Next article</span><span className="text-lg font-bold leading-snug">{newer.title}</span></Link>}
        </nav>
      )}
      {related.length > 0 && (
        <section className="mt-16 border-t pt-8">
          <h2 className="section-title">Related articles</h2>
          <div className="mt-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <div key={p.slug}>
                <Cover slug={p.slug} src={p.cover} />
                <h3 className="mt-4 text-lg font-bold leading-snug"><Link href={`/blog/${p.slug}`} className="headline-link">{p.title}</Link></h3>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
