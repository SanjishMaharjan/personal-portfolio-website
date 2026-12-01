import { notFound } from "next/navigation"
import { ogImage, ogSize } from "@/lib/blog/og"
import { getPost, getPosts } from "@/lib/blog/posts"
import { site } from "@/lib/site"

export const dynamicParams = false
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }))
export const size = ogSize
export const contentType = "image/png"
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  return ogImage(post.title, site.name, post.slug)
}
