"use client"

export default function Projects() {
  const projects = [
    {
      title: "DefaceLab: Deepfake Detection using ViT",
      description: "AI-powered React Native app for deepfake media detection and analysis.",
      tags: ["React Native", "TypeScript", "Fast API", "TensorFlow", "ViT"],
      command: "defacelab",
    },
    {
      title: "IT Hub",
      description: "IT Club platform with personalized recommendations, discussions, and real-time tech news.",
      tags: ["React", "FastAPI", "PostgreSQL", "Tailwind", "TypeScript" ,"Express","AI/ML"],
      command: "it-hub",
    },
    {
      title: "Midas HIMS",
      description: "A hospital management system used by hospitals across Nepal. Includes modules like patient administration, investigation, pharmacy, and more.",
      tags: ["React", "TypeScript", "AntDesign", "Redux"],
      command: "midas-hims",
    },
    {
      title: "Discord Bot with Trivia",
      description: "A Discord bot that provides fun trivia questions and answers.",
      tags: ["Golang", "discordgo","PostgreSQL", "websocket"],
      command: "discord-bot",
    },
  ]

  return (
    <section id="projects" className="min-h-screen pt-20 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full">
        <div className="mb-12">
          <p className="text-green-600 font-mono text-sm mb-4">
            <span className="command-prompt">$</span> ls projects/
          </p>
          <h2 className="text-4xl font-bold text-gray-900">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group border border-gray-200 rounded-lg overflow-hidden hover:border-green-600 transition-all hover:shadow-lg"
            >
              <div className="p-6 space-y-4">
                <p className="text-green-600 font-mono text-xs">
                  <span className="command-prompt">$</span> {project.command}
                </p>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
