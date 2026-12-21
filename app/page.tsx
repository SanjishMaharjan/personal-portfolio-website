import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Cover } from "@/components/blog/cover"
import { ContactForm } from "@/components/home/contact-form"
import { PortraitPatches } from "@/components/home/portrait-patches"
import { Section } from "@/components/home/section"
import { formatDate } from "@/lib/blog/format"
import { getPosts } from "@/lib/blog/posts"
import { about, experience, moreProjects, projects, skills, type Project } from "@/lib/portfolio"
import { site } from "@/lib/site"
import { jsonLd } from "@/lib/json-ld"

export const metadata = { alternates: { canonical: "/" } }

const ribbon = ["Frontend engineering", "Hospital software", "Computer vision", "Vision Transformers", "Writing about AI"]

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
  const latest = getPosts().slice(0, 4)
  const story = [...experience].reverse()
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    image: `${site.url}${site.portrait}`,
    jobTitle: "Software Engineer",
    address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
    sameAs: [site.github, site.linkedin, site.twitter],
  }
  const [first, ...rest] = site.name.split(" ")

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(person) }} />

      {/* Hero: the name either side of the portrait, a ribbon of what I work on across it. */}
      <section id="top" className="relative overflow-hidden pt-[clamp(2rem,6vw,4.5rem)]">
        <div className="wrap">
          {site.availability && (
            <p className="rise mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-sm">
              <span className="size-2 rounded-full bg-marigold" aria-hidden />{site.availability}
            </p>
          )}

          <div className="relative grid items-center justify-items-center md:block">
            <h1 className="display rise pointer-events-none relative z-20 w-full text-center text-[clamp(3.75rem,17vw,6rem)] md:absolute md:inset-x-0 md:top-[34%] md:flex md:justify-between md:text-[clamp(4.5rem,8.6vw,8.25rem)]">
              <span className="block">{first}</span>
              <span className="block">{rest.join(" ")}</span>
            </h1>
            <div className="relative z-10 mt-6 w-[min(100%,22rem)] md:mx-auto md:mt-0 md:w-[clamp(15rem,30vw,24rem)]">
              <PortraitPatches src={site.portrait} alt={`Portrait of ${site.name}`} />
            </div>
          </div>
        </div>

        <div className="ribbon rise relative z-30 mt-10 [animation-delay:300ms] md:-mt-24" aria-hidden>
          <div className="ribbon-track">
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0 items-center">
                {ribbon.map((r) => <span key={r} className="flex items-center gap-[1.25em] pr-[1.25em]">{r}<span className="ribbon-dot" /></span>)}
              </span>
            ))}
          </div>
        </div>

        <div className="wrap grid gap-8 pb-[clamp(4rem,9vw,7rem)] pt-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div className="rise [animation-delay:200ms]">
            <p className="text-lg font-semibold">{site.role} <span className="font-normal text-muted">in {site.location}</span></p>
            <p className="mt-3 max-w-[36rem] font-serif text-[clamp(1.2rem,2vw,1.5rem)] leading-snug text-muted">
              I build hospital software used across Nepal and AI tools that read images and documents. I also write about the ideas behind them.
            </p>
          </div>
          <div className="rise flex flex-col gap-4 [animation-delay:280ms] md:items-end">
            <p className="hidden max-w-[19rem] text-sm text-muted md:block md:text-right" aria-hidden>Point at my photo to see which patches a Vision Transformer links together.</p>
            <div className="flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-primary">See my work</a>
            <Link href="/blog" className="btn btn-quiet">Read the blog</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Work: cards stack on top of each other as you scroll. */}
      <section id="work" className="section border-t" aria-labelledby="work-title">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <h2 id="work-title" className="section-title">Selected work</h2>
            <p className="text-muted">{projects.length} projects</p>
          </div>
          <ol className="mt-10 md:mt-14">
            {projects.map((project, i) => (
              <li key={project.name} className="stack-card" style={{ ["--i" as string]: i }}>
                <article className="card grid overflow-hidden md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
                  <div className="flex flex-col p-6 sm:p-9">
                    <p className="text-sm text-muted"><span className="text-ink">{String(i + 1).padStart(2, "0")}</span> of {String(projects.length).padStart(2, "0")}</p>
                    <h3 className="display mt-4 text-[clamp(2.25rem,5vw,3.75rem)] leading-[.95]">{project.name}</h3>
                    <p className="mt-4 max-w-[34rem] text-muted">{project.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">{project.stack.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                    <p className="mt-auto flex flex-wrap gap-5 pt-8"><ProjectLinks project={project} /></p>
                  </div>
                  <div className="order-first min-h-[12rem] overflow-hidden border-b md:order-none md:border-b-0 md:border-l">
                    {project.image
                      ? <img src={project.image} alt="" className="h-full w-full object-cover" />
                      : <Cover slug={project.name} className="h-full md:aspect-auto" />}
                  </div>
                </article>
              </li>
            ))}
          </ol>

          <h3 className="mt-20 text-lg font-bold">Smaller projects</h3>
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

      <Section id="about" title="About me">
        <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="max-w-[40rem] space-y-5 font-serif text-[clamp(1.125rem,1.6vw,1.3rem)] leading-relaxed">
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <figure className="reveal">
            <img src={site.candid} alt="Placeholder: my desk" className="aspect-[4/3] w-full rounded-[20px] object-cover xl:aspect-[3/4]" />
            <dl className="mt-5 grid grid-cols-2 gap-4 text-sm xl:grid-cols-1">
              <div><dt className="text-muted">Based in</dt><dd className="font-semibold">{site.location}</dd></div>
              <div><dt className="text-muted">Works at</dt><dd className="font-semibold">{experience[0].company}</dd></div>
            </dl>
          </figure>
        </div>
      </Section>

      <Section id="experience" title="The story so far">
        <ol className="ladder">
          {story.map((job, i) => {
            const now = i === story.length - 1
            return (
              <li key={job.role} className="reveal relative pb-14 pl-10 last:pb-0">
                <span className="ladder-dot" data-now={now ? "" : undefined} aria-hidden />
                <p className="text-sm text-muted">{now ? `Now, since ${job.period.replace(" to present", "")}` : job.period}</p>
                <h3 className="mt-1 text-[clamp(1.375rem,2.4vw,1.75rem)] font-bold">{job.role}</h3>
                <p className="text-muted">{job.company}</p>
                <ul className="mt-4 max-w-[38rem] space-y-2">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            )
          })}
        </ol>
      </Section>

      <Section id="skills" title="What I work with">
        <dl>
          {skills.map((s) => (
            <div key={s.group} className="reveal grid gap-3 border-b py-6 first:pt-0 sm:grid-cols-[12rem_minmax(0,1fr)]">
              <dt className="font-semibold">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">{s.items.map((item) => <span key={item} className="chip">{item}</span>)}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {latest.length > 0 && (
        <Section id="writing" title="Latest writing">
          <ul className="border-t">
            {latest.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="row-link">
                  <time dateTime={post.date} className="text-sm text-muted">{formatDate(post.date)}</time>
                  <span className="text-lg font-semibold leading-snug">{post.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8"><Link href="/blog" className="btn btn-quiet">All articles</Link></p>
        </Section>
      )}

      <section id="contact" className="section border-t" aria-labelledby="contact-title">
        <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 id="contact-title" className="display text-[clamp(3rem,9vw,7rem)]">Let&rsquo;s work together.</h2>
            <p className="mt-6 max-w-[30rem] font-serif text-xl text-muted">Have a project, a role, or an idea to talk through? Send me a message and I&rsquo;ll reply by email.</p>
            <a className="mt-8 inline-block break-all text-[clamp(1.25rem,2.6vw,1.75rem)] font-bold underline decoration-marigold decoration-2 underline-offset-[.3em] transition-colors hover:text-accent" href={`mailto:${site.email}`}>{site.email}</a>
            <ul className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3 sm:w-fit">
              <li><a className="arrow-link" href={site.github}>GitHub<ArrowUpRight size={16} aria-hidden /></a></li>
              <li><a className="arrow-link" href={site.linkedin}>LinkedIn<ArrowUpRight size={16} aria-hidden /></a></li>
              <li><a className="arrow-link" href={site.twitter}>Twitter<ArrowUpRight size={16} aria-hidden /></a></li>
              <li><a className="arrow-link" href={`tel:${site.phone.replace(/-/g, "")}`}>{site.phone}</a></li>
            </ul>
          </div>
          <div className="card p-6 sm:p-9"><ContactForm /></div>
        </div>
      </section>
    </>
  )
}
