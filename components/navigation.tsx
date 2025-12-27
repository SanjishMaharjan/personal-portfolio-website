"use client"

import { scrollToSection } from "@/helpers/scroll-to-section"


export default function Navigation({  activeSection, setActiveSection }: { activeSection: string, setActiveSection: (section: string) => void }) {
  const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
  ]

  const handleScrollToSection = (id: string) => {
    scrollToSection(id)
    setActiveSection(id)
  }


  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="command-prompt">$</span>
          <span className="text-xl font-bold">portfolio</span>
        </div>

        <div className="flex gap-8">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleScrollToSection(section.id)}
              className={`text-sm font-medium transition-colors ${activeSection === section.id ? "text-green-600" : "text-gray-600 hover:text-gray-900"
                }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
