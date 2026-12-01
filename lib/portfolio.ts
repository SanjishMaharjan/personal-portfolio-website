export const about = [
  "I trained as a computer engineer and have worked professionally since 2024, mostly in React and TypeScript. My day job is healthcare software: the screens that hospital staff use to admit patients, dispense medicine, and record investigations.",
  "That work taught me to care about the unglamorous parts of a frontend. Long forms have to stay fast, API failures have to be recoverable, and a shared component has to survive contact with a dozen different modules.",
  "Outside of that I study artificial intelligence, with a particular interest in machine learning and computer vision. I learn best by building something that solves a real problem, then writing down how it works.",
]

export const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux", "Zustand"] },
  { group: "Backend", items: ["Node.js", "Express", "Python", "FastAPI", "Go", "REST APIs", "GraphQL"] },
  { group: "Database", items: ["PostgreSQL", "MongoDB", "MySQL", "Vector databases"] },
  { group: "AI and machine learning", items: ["Python", "Machine learning", "Deep learning", "Computer vision", "Vision Transformers", "LLM integration", "Prompt engineering", "RAG"] },
  { group: "Tools", items: ["Git", "Docker", "Linux", "CI/CD", "GitHub Actions", "Vercel"] },
]

export const experience = [
  {
    role: "Junior Developer",
    company: "Midas Health Services",
    period: "2024 to present",
    points: [
      "Build frontend modules for Midas HIMS, a hospital management system used by hospitals across Nepal.",
      "Work across patient administration, pharmacy, inventory, investigation, and clinical modules.",
      "Develop complex forms and API integrations, and improve the performance of existing screens.",
    ],
  },
  {
    role: "Intern Developer",
    company: "Midas Health Services",
    period: "2024",
    points: ["Started in healthcare software development, then moved into the junior developer role."],
  },
]

export type Project = {
  name: string
  description: string
  stack: string[]
  github?: string
  demo?: string
  image?: string
  note?: string
}

export const projects: Project[] = [
  {
    name: "DeFaceLab",
    description:
      "A mobile app that detects deepfake media. A Vision Transformer analyses the image and a FastAPI service returns the result to a React Native client.",
    stack: ["React Native", "TypeScript", "FastAPI", "TensorFlow", "Vision Transformer"],
    github: "https://github.com/SanjishMaharjan/DefaceLab",
  },
  {
    name: "Healthcare Management Systems",
    description:
      "Midas HIMS, a hospital management system used across Nepal. I work on its patient administration, pharmacy, inventory, investigation, and clinical modules: complex forms, API integrations, and performance.",
    stack: ["React", "TypeScript", "Ant Design", "Redux"],
    note: "Private codebase",
  },
  {
    name: "IT Hub",
    description:
      "A platform for an IT club with personalised recommendations, discussions, and real-time technology news.",
    stack: ["React", "TypeScript", "Express", "FastAPI", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/SanjishMaharjan/IT-HUB",
  },
  {
    name: "Discord trivia bot",
    description: "A Discord bot that asks trivia questions and checks the answers.",
    stack: ["Go", "discordgo", "PostgreSQL", "WebSocket"],
    github: "https://github.com/SanjishMaharjan/DiscordBot",
  },
]

export const moreProjects: Project[] = [
  {
    name: "Auto Form Filler",
    description: "Browser extension",
    stack: ["JavaScript"],
    github: "https://github.com/SanjishMaharjan/Auto-Form-Filler-Browser-Extension",
  },
  {
    name: "Teen Patti Balance Tracker",
    description: "Web app",
    stack: ["TypeScript"],
    github: "https://github.com/SanjishMaharjan/teen-patti-balance-tracker",
    demo: "https://teen-patti-balance-tracker.vercel.app",
  },
]
