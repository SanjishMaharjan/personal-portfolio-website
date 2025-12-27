"use client"

import CodeBlock from "./ui/code-block"

export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Zustand"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL", "REST APIs","Golang" ],
    },
    {
      category: "AI & ML",
      skills: ["LLM Integration", "Prompt Engineering", "RAG", "Vector DB"],
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "Docker", "Vercel", "GitHub Actions", "CI/CD"],
    },
  ]

  return (
    <section id="skills" className="min-h-screen pt-20 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full">
        <div className="mb-12">
          <p className="text-green-600 font-mono text-sm mb-4">
            <span className="command-prompt">$</span> cat skills.json
          </p>
          <h2 className="text-4xl font-bold text-gray-900">Technical Skills</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx}>
              <CodeBlock title={`${category.category.toLowerCase()}.ts`}>
                {`export const ${category.category.toLowerCase()}Skills = [\n${category.skills
                  .map((skill) => `  "${skill}"`)
                  .join(",\n")}\n]`}
              </CodeBlock>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
