import Link from "next/link"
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
      {project.github && <a className="link" href={project.github}>GitHub<span className="sr-only"> for {project.name}</span></a>}
      {project.demo && <a className="link" href={project.demo}>Live demo<span className="sr-only"> of {project.name}</span></a>}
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

      <section id="hero" className="wrap py-[clamp(4rem,11vw,9rem)]">
        <h1 className="text-[clamp(3rem,10.5vw,8.25rem)] font-bold leading-[0.92] tracking-[-0.045em]">{site.name}</h1>
        <div className="mt-[clamp(2rem,5vw,4rem)] grid gap-10 md:grid-cols-[1fr_1.35fr] md:gap-16">
          <div>
            <p className="text-xl font-semibold">{site.role}</p>
            <p className="text-muted">{site.location}</p>
            {site.availability && <p className="mt-3 text-accent">{site.availability}</p>}
          </div>
          <div>
            <p className="max-w-[38rem] font-serif text-[clamp(1.25rem,2vw,1.5rem)] leading-normal">
              I build scalable web applications, healthcare software used in hospitals across Nepal, and AI-powered
              tools. I also write about the ideas behind them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
              <a href="#projects" className="btn btn-primary">Explore My Work</a>
              <Link href="/blog" className="btn btn-quiet">Read My Blog</Link>
              <span className="flex gap-5 sm:ml-4">
                <a className="link" href={site.github}>GitHub</a>
                <a className="link" href={site.linkedin}>LinkedIn</a>
              </span>
            </div>
          </div>
        </div>
      </section>

      <Section id="about" title="About">
        <div className="max-w-[42rem] space-y-5 font-serif text-[1.1875rem] leading-relaxed">
          {about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-12">
          {experience.map((job) => (
            <li key={job.role} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <p className="text-muted sm:pt-0.5">{job.period}</p>
              <div className="max-w-[40rem]">
                <h3 className="text-xl font-bold">{job.role}</h3>
                <p>{job.company}</p>
                <ul className="mt-4 space-y-2 text-muted">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <section id="projects" className="section" aria-labelledby="projects-title">
        <div className="wrap">
          <h2 id="projects-title" className="section-title">Featured work</h2>
          <div className="mt-10 grid gap-x-16 gap-y-14 md:grid-cols-2">
            {projects.map((project, i) => (
              <article key={project.name} className="flex flex-col">
                {project.image && <img src={project.image} alt="" className="mb-6 w-full" />}
                <h3 className={`font-bold ${i < 2 ? "text-[clamp(1.75rem,3vw,2.375rem)]" : "text-2xl"}`}>{project.name}</h3>
                <p className="mt-4 max-w-[34rem] text-muted">{project.description}</p>
                <p className="mt-4 max-w-[34rem]">{project.stack.join(", ")}</p>
                <p className="mt-4 flex gap-5"><ProjectLinks project={project} /></p>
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
        <dl className="border-t">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-1 border-b py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-semibold">{s.group}</dt>
              <dd className="text-muted">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {latest.length > 0 && (
        <Section id="writing" title="Latest writing">
          <ul className="border-t">
            {latest.map((post) => (
              <li key={post.slug} className="grid gap-1 border-b py-5 sm:grid-cols-[1fr_auto] sm:gap-8">
                <Link href={`/blog/${post.slug}`} className="headline-link text-lg font-semibold leading-snug">{post.title}</Link>
                <time dateTime={post.date} className="text-muted">{formatDate(post.date)}</time>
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
