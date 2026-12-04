import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Cover } from "@/components/blog/cover"
import { AttentionGrid } from "@/components/home/attention-grid"
import { ContactForm } from "@/components/home/contact-form"
import { Section } from "@/components/home/section"
import { formatDate } from "@/lib/blog/format"
import { getPosts } from "@/lib/blog/posts"
import { about, experience, moreProjects, projects, skills, type Project } from "@/lib/portfolio"
import { site } from "@/lib/site"
import { jsonLd } from "@/lib/json-ld"

export const metadata = { alternates: { canonical: "/" } }

function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.github && <a className="arrow-link" href={project.github}>GitHub<span className="sr-only"> for {project.name}</span><ArrowUpRight size={16} aria-hidden /></a>}
      {project.demo && <a className="arrow-link" href={project.demo}>Live demo<span className="sr-only"> of {project.name}</span><ArrowUpRight size={16} aria-hidden /></a>}
      {project.note && <span className="text-muted">{project.note}</span>}
    </>
  )
}

export default function Home() {
  const latest = getPosts().slice(0, 3)
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: "Software Engineer",
    address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
    sameAs: [site.github, site.linkedin, site.twitter],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(person) }} />

      <section id="hero" className="wrap grid items-center gap-12 py-[clamp(3.5rem,9vw,7.5rem)] lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div>
          {site.availability && (
            <p className="rise mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
              <span className="size-2 rounded-full bg-accent" aria-hidden />{site.availability}
            </p>
          )}
          <h1 className="rise text-[clamp(3rem,7.5vw,6.25rem)] font-bold leading-[0.95] tracking-[-0.045em]">{site.name}</h1>
          <p className="rise mt-6 text-xl font-semibold [animation-delay:80ms]">
            {site.role} <span className="font-normal text-muted">in {site.location}</span>
          </p>
          <p className="rise mt-5 max-w-[36rem] font-serif text-[clamp(1.2rem,1.9vw,1.45rem)] leading-normal text-muted [animation-delay:160ms]">
            I build scalable web applications, healthcare software used in hospitals across Nepal, and AI-powered
            tools. I also write about the ideas behind them.
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-4 [animation-delay:240ms]">
            <a href="#projects" className="btn btn-primary">Explore My Work</a>
            <Link href="/blog" className="btn btn-quiet">Read My Blog</Link>
            <span className="flex gap-5 sm:ml-4">
              <a className="arrow-link" href={site.github}>GitHub<ArrowUpRight size={16} aria-hidden /></a>
              <a className="arrow-link" href={site.linkedin}>LinkedIn<ArrowUpRight size={16} aria-hidden /></a>
            </span>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[30rem] lg:max-w-none"><AttentionGrid /></div>
      </section>

      <Section id="about" title="About">
        <div className="max-w-[42rem] space-y-5 font-serif text-[1.1875rem] leading-relaxed">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="relative ml-1.5 border-l">
          {experience.map((job, i) => (
            <li key={job.role} className="reveal relative pb-12 pl-8 last:pb-0">
              <span className={`absolute -left-[7px] top-1.5 size-[13px] rounded-full border-2 border-paper ${i === 0 ? "bg-accent" : "bg-line"}`} aria-hidden />
              <p className="text-sm text-muted">{job.period}</p>
              <h3 className="mt-1 text-xl font-bold">{job.role}</h3>
              <p>{job.company}</p>
              <ul className="mt-4 max-w-[40rem] list-disc space-y-2 pl-5 text-muted marker:text-line">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ol>
      </Section>

      <section id="projects" className="section" aria-labelledby="projects-title">
        <div className="wrap">
          <h2 id="projects-title" className="section-title">Featured work</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {projects.map((project, i) => (
              <article key={project.name} className={`reveal card card-link group flex flex-col overflow-hidden ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-[1.1fr_1fr]" : ""}`}>
                <div className={`overflow-hidden ${i === 0 ? "md:h-full" : "h-36"}`}>
                  {project.image
                    ? <img src={project.image} alt="" className="cover-zoom aspect-[16/9] h-full w-full object-cover" />
                    : <Cover slug={project.name} className={`cover-zoom h-full ${i === 0 ? "" : "aspect-auto"}`} />}
                </div>
                <div className={`flex grow flex-col p-6 sm:p-8 ${i === 0 ? "md:justify-center md:border-l" : "border-t"}`}>
                  <h3 className={`font-bold ${i === 0 ? "text-[clamp(1.75rem,3vw,2.5rem)]" : "text-2xl"}`}>{project.name}</h3>
                  <p className="mt-3 text-muted">{project.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">{project.stack.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                  <p className="mt-auto flex gap-5 pt-6"><ProjectLinks project={project} /></p>
                </div>
              </article>
            ))}
          </div>
          <h3 className="mt-16 text-lg font-bold">Smaller projects</h3>
          <ul className="mt-4 border-t">
            {moreProjects.map((project) => (
              <li key={project.name} className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b py-4">
                <span><span className="font-semibold">{project.name}</span> <span className="text-muted">{project.description} in {project.stack.join(", ")}</span></span>
                <span className="flex gap-5"><ProjectLinks project={project} /></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="skills" title="Skills">
        <dl className="grid gap-4 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group} className="reveal card p-6">
              <dt className="font-semibold">{s.group}</dt>
              <dd className="mt-4 flex flex-wrap gap-2">{s.items.map((item) => <span key={item} className="chip">{item}</span>)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {latest.length > 0 && (
        <Section id="writing" title="Latest writing">
          <ul className="grid gap-4 md:grid-cols-3">
            {latest.map((post) => (
              <li key={post.slug} className="reveal card card-link overflow-hidden">
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="overflow-hidden border-b"><Cover slug={post.slug} src={post.cover} className="cover-zoom" /></div>
                  <div className="p-5">
                    <time dateTime={post.date} className="text-sm text-muted">{formatDate(post.date)}</time>
                    <p className="mt-1.5 text-lg font-semibold leading-snug">{post.title}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6"><Link href="/blog" className="link">All articles</Link></p>
        </Section>
      )}

      <Section id="contact" title="Contact">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="font-serif text-xl">Have an interesting project, or want to collaborate? Send me a message.</p>
            <ul className="mt-6 space-y-2">
              <li><a className="link break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a className="link" href={`tel:${site.phone.replace(/-/g, "")}`}>{site.phone}</a></li>
              <li><a className="link" href={site.github}>GitHub</a></li>
              <li><a className="link" href={site.linkedin}>LinkedIn</a></li>
              <li><a className="link" href={site.twitter}>Twitter</a></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  )
}
