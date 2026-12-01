"use client"

import { useState } from "react"

export function Share({ url, title }: { url: string; title: string }) {
  const [label, setLabel] = useState("Copy link")
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.9375rem]">
      <a className="link" href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener">Share on LinkedIn</a>
      <a className="link" href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} target="_blank" rel="noopener">Share on X</a>
      <button
        type="button"
        className="link"
        onClick={() => navigator.clipboard.writeText(url).then(() => setLabel("Link copied"), () => setLabel("Copying was blocked"))}
      >
        <span aria-live="polite">{label}</span>
      </button>
    </div>
  )
}
