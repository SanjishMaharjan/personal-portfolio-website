import rehypeShiki from "@shikijs/rehype"
import type { Element, Root } from "hast"
import { toString } from "hast-util-to-string"
import rehypeKatex from "rehype-katex"
import rehypeSanitize, { defaultSchema } from "rehype-sanitize"
import rehypeSlug from "rehype-slug"
import rehypeStringify from "rehype-stringify"
import remarkGfm from "remark-gfm"
import remarkMath from "remark-math"
import remarkParse from "remark-parse"
import remarkRehype from "remark-rehype"
import { unified } from "unified"
import { visit } from "unist-util-visit"

export type TocItem = { id: string; text: string; depth: 2 | 3 }

/** Drafts are built from third-party feeds, so raw HTML and unsafe URLs never reach the page. */
const schema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [["className", /^language-./, "math-inline", "math-display"] as [string, ...(string | RegExp)[]]],
  },
}

const rehypeCollect = (toc: TocItem[]) => () => (tree: Root) =>
  visit(tree, "element", (node: Element) => {
    if (node.tagName === "h2" || node.tagName === "h3") {
      const id = String(node.properties.id ?? "")
      if (id) toc.push({ id, text: toString(node), depth: node.tagName === "h2" ? 2 : 3 })
    }
    if (node.tagName === "a" && /^https?:/.test(String(node.properties.href))) node.properties.rel = ["noopener"]
    if (node.tagName === "img") node.properties.loading = "lazy"
  })

/** The page owns the only h1, so a stray one in an article becomes an h2. */
const rehypeDemoteH1 = () => (tree: Root) =>
  visit(tree, "element", (node: Element) => {
    if (node.tagName === "h1") node.tagName = "h2"
  })

export async function renderMarkdown(markdown: string) {
  const toc: TocItem[] = []
  const html = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeSanitize, schema)
    .use(rehypeDemoteH1)
    .use(rehypeSlug)
    .use(rehypeCollect(toc))
    .use(rehypeKatex)
    .use(rehypeShiki, {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
      fallbackLanguage: "text",
      lazy: true,
    })
    .use(rehypeStringify)
    .process(markdown)
  return { html: String(html), toc }
}
