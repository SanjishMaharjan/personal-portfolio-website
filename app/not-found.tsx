import Link from "next/link"

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <h1 className="text-5xl font-bold">Page not found</h1>
      <p className="mt-4 text-lg text-muted">The address may be wrong, or the page may have moved.</p>
      <p className="mt-6 flex gap-6"><Link className="link" href="/">Home</Link><Link className="link" href="/blog">Blog</Link></p>
    </div>
  )
}
