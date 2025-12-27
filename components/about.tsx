"use client"

import CodeBlock from "./ui/code-block"

export default function About() {
  return (
    <section id="about" className="min-h-screen pt-20 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-start">
        {/* Left side - Text content */}
        <div className="space-y-8">
          <div>
            <p className="text-green-600 font-mono text-sm mb-4">
              <span className="command-prompt">$</span> cat about.md
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">About Me</h2>
          </div>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              I'm a full-stack developer with 2+ years of experience building web applications. My
              journey started with curiosity about how things work, evolving into a passion for creating seamless
              digital experiences.
            </p>
            <p>
              Specializing in React, Next.js, and modern backend technologies, I focus on writing clean, maintainable
              code that prioritizes performance and accessibility. I believe great software comes from understanding
              both user needs and technical excellence.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to open source, or sharing
              what I've learned with the developer community.
            </p>
          </div>

          <div className="pt-4">
            <p className="text-green-600 font-mono text-sm mb-4">
              <span className="command-prompt">$</span> cat experience.md
            </p>
            <div className="space-y-4">
              <div className="border-l-2 border-slate-600 pl-4">
                <h3 className="font-semibold text-gray-900">Junior Developer</h3>
                <p className="text-sm text-gray-600">Midas Health Services · 2024 - Present</p>
              </div>
              <div className="border-l-2 border-slate-600 pl-4">
                <h3 className="font-semibold text-gray-900">Intern Developer</h3>
                <p className="text-sm text-gray-600">Midas Health Services · 2024</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Code blocks */}
        <div className="space-y-6">
          <CodeBlock title="experience.ts">
            {
              `interface Experience {
  yearsActive: 2,
  specialization: [
    "React",
    "Next.js",
    "Node.js"
  ],
  approach: "Clean Code"
}`
            }
          </CodeBlock>

          <CodeBlock title="values.ts">
             {`const values = [
  "Performance",
  "Accessibility",
  "Maintainability",
  "User Experience"
  ];`}
          </CodeBlock>
  </div>
      </div>
    </section>
  )
}
