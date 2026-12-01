import { notFound } from "next/navigation"
import { Archive } from "@/components/blog/archive"
import { getPosts, tagSlug } from "@/lib/blog/posts"

type Props = { params: Promise<{ tag: string }> }
export const dynamicParams = false
export const generateStaticParams = () =>
  [...new Set(getPosts().flatMap((p) => p.tags.map(tagSlug)))].map((tag) => ({ tag }))

const find = (tag: string) => {
  const posts = getPosts().filter((p) => p.tags.some((t) => tagSlug(t) === tag))
  return { posts, name: posts[0]?.tags.find((t) => tagSlug(t) === tag) }
}

export async function generateMetadata({ params }: Props) {
  const { tag } = await params
  const { name } = find(tag)
  return { title: name, description: `Articles tagged ${name}.`, alternates: { canonical: `/blog/tag/${tag}` } }
}

export default async function TagPage({ params }: Props) {
  const { posts, name } = find((await params).tag)
  if (!name) notFound()
  return <Archive title={name} posts={posts} />
}
