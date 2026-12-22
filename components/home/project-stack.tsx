"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { Cover } from "@/components/blog/cover"
import { ProjectArt, hasProjectArt } from "@/components/home/illustrations"
import type { Project } from "@/lib/portfolio"

const FILTERS = 7

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.github && <a className="arrow-link" href={project.github}>GitHub<span className="sr-only"> for {project.name}</span><ArrowUpRight size={16} aria-hidden /></a>}
      {project.demo && <a className="arrow-link" href={project.demo}>{project.demoLabel ?? "Live demo"}<span className="sr-only"> for {project.name}</span><ArrowUpRight size={16} aria-hidden /></a>}
      {project.note && <span className="text-muted">{project.note}</span>}
    </>
  )
}

/** Project cards that stack as you scroll, with a filter by technology. */
export function ProjectStack({ projects }: { projects: Project[] }) {
  const [tech, setTech] = useState<string | null>(null)

  // Technologies shared by more than one project make the filter list.
  const techs = useMemo(() => {
    const counts = new Map<string, number>()
    projects.forEach((p) => p.stack.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)))
    return [...counts].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, FILTERS).map(([t]) => t)
  }, [projects])

  const shown = tech ? projects.filter((p) => p.stack.includes(tech)) : projects

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by technology">
        {[null, ...techs].map((t) => (
          <button key={t ?? "all"} type="button" className="filter-chip" aria-pressed={tech === t} onClick={() => setTech(t)}>
            {t ?? "All projects"}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{tech ? `${shown.length} projects use ${tech}` : `Showing all ${projects.length} projects`}</p>

      <ol className="mt-10 md:mt-12" key={tech ?? "all"}>
        {shown.map((project, i) => (
          <li key={project.name} className="stack-card swap-in" style={{ ["--i" as string]: i }}>
            <article className="card grid overflow-hidden md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
              <div className="flex flex-col p-6 sm:p-9">
                <p className="text-sm text-muted"><span className="text-ink">{String(i + 1).padStart(2, "0")}</span> of {String(shown.length).padStart(2, "0")}</p>
                <h3 className="display mt-4 text-[clamp(2.25rem,5vw,3.75rem)] leading-[.95]">{project.name}</h3>
                <p className="mt-4 max-w-[34rem] text-muted">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.stack.map((t) => <li key={t} className="chip" data-match={t === tech ? "" : undefined}>{t}</li>)}
                </ul>
                <p className="mt-auto flex flex-wrap gap-5 pt-8"><ProjectLinks project={project} /></p>
              </div>
              <div className="order-first aspect-[4/3] overflow-hidden border-b md:order-none md:aspect-auto md:border-b-0 md:border-l">
                {project.image
                  ? <img src={project.image} alt="" className="h-full w-full object-cover" />
                  : hasProjectArt(project.name)
                    ? <ProjectArt name={project.name} />
                    : <Cover slug={project.name} keywords={[project.name, project.description, ...project.stack]} className="h-full md:aspect-auto" />}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </>
  )
}
