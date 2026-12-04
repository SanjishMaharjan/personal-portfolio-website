import type { ReactNode } from "react"

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap section-grid">
        <h2 id={`${id}-title`} className="section-title reveal">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}
