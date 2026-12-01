import { notFound } from "next/navigation"
import { Archive } from "@/components/blog/archive"
import { getPosts } from "@/lib/blog/posts"
import { categories, categoryName } from "@/lib/blog/schema"

type Props = { params: Promise<{ category: string }> }
export const dynamicParams = false
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }))

export async function generateMetadata({ params }: Props) {
  const { category } = await params
  const name = categoryName(category)
  const empty = !getPosts().some((p) => p.category === category)
  return {
    title: name,
    description: `Articles on ${name}.`,
    alternates: { canonical: `/blog/category/${category}` },
    ...(empty && { robots: { index: false } }),
  }
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  if (!categories.some((c) => c.slug === category)) notFound()
  return <Archive title={categoryName(category)} posts={getPosts().filter((p) => p.category === category)} />
}
