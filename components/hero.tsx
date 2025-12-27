"use client"

import { scrollToSection } from "@/helpers/scroll-to-section"
import CodeBlock from "./ui/code-block"


export default function Hero({ setActiveSection }: { setActiveSection: (section: string) => void }) {

  const handleScrollToSection = (id: string) => {
    scrollToSection(id)
    setActiveSection(id)
  }
  return (
    <section id="hero" className="min-h-screen pt-5 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-green-600 font-mono text-sm">
              <span className="command-prompt">$</span> whoami
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">Sanjish Maharjan</h1>
            <p className="text-xl text-gray-600">Fullstack Developer, ML Engineer & Problem Solver</p>
          </div>

          <p className="text-gray-700 leading-relaxed text-lg max-w-lg">
            Software Developer with 2+ years of experience. Specializing in React, Next.js, and LLM integration.
          </p>

          <div className="flex gap-4 pt-4">
            <button
              onClick={() =>
                handleScrollToSection("projects")}
              className="px-6 py-3 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors"
            >
              View projects
            </button>
            <button
              onClick={() =>
                handleScrollToSection("contact")
              }
              className="px-6 py-3 border border-gray-300 text-gray-900 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              Get in touch
            </button>
          </div>

          {/* Skills preview */}
          {/* <div className="pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-600 font-mono mb-3">
              <span className="command-prompt">$</span> skills --list
            </p>
            <div className="flex flex-wrap gap-2">
              {["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "Golang", "Python", "AI/LLM"].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-mono">
                  {skill}
                </span>
              ))}
            </div>
          </div> */}
        </div>

        {/* Right side - Code block */}
        <div className="hidden md:block">
          <CodeBlock title="developer.ts">
            {`const developer = {
  name: "Sanjish Maharjan",
  role: "Fullstack Developer",
  focus: ["React", "Next.js", "AI"],
  passion: "Building & Mentoring",
  location: "Kathmandu, Nepal"
};`}
          </CodeBlock>
        </div>
      </div>
    </section>
  )
}
