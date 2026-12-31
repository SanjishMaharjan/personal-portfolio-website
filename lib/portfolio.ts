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
  { group: "Security", items: ["Reverse engineering"] },
  { group: "Tools", items: ["Git", "Docker", "Linux", "CI/CD", "GitHub Actions", "Vercel"] },
]

export const experience = [
  {
    role: "Mid-Level Developer",
    company: "Midas Health Services",
    period: "January 2026 to present",
    points: [
      "Build and maintain frontend modules for Midas HIMS, a hospital management system used by hospitals across Nepal.",
      "Work across patient administration, pharmacy, inventory, investigation, and clinical modules.",
    ],
  },
  {
    role: "Junior Developer",
    company: "Midas Health Services",
    period: "2024 to December 2025",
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
  /** Text for the demo link, when "Live demo" does not fit (an app download, for example). */
  demoLabel?: string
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
    name: "DocuMind",
    description:
      "Document intelligence for finance teams. It reads uploaded invoices with OCR, extracts fields and line items with Claude, matches every value back to the page as evidence, runs validation and duplicate checks, and gives reviewers an approval workflow with an audit trail and Excel export.",
    stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Celery", "Redis", "OCR", "Claude API"],
    note: "Private repository",
  },
  {
    name: "Lyra",
    description:
      "An Android music player for the songs already on your phone. It finds synced lyrics for the whole library and highlights each line as it is sung, with background playback, a queue, crossfade and a sleep timer.",
    stack: ["React Native", "Expo", "TypeScript", "LRCLIB"],
    github: "https://github.com/SanjishMaharjan/lyra-music-player",
    demo: "https://github.com/SanjishMaharjan/lyra-music-player/releases/latest",
    demoLabel: "Download APK",
  },
  {
    name: "Uni Finder",
    description:
      "Finds professors by research topic, drafts tailored research and teaching assistant emails with Claude from your CV, and sends them from your Gmail. Sending starts paused, so every draft can be checked first.",
    stack: ["Python", "FastAPI", "Claude API", "Jinja"],
    note: "Private repository",
  },
  {
    name: "Healthcare Management Systems",
    description:
      "Midas HIMS, a hospital management system used across Nepal. I work on its patient administration, pharmacy, inventory, investigation, and clinical modules: complex forms, API integrations, and performance.",
    stack: ["React", "TypeScript", "Ant Design", "Redux"],
    note: "Private codebase",
  },
  {
    name: "StudyDigest",
    description:
      "A daily digest of news, scholarships and rule changes for international students. It reads live RSS feeds, tags each story, marks what is new since the last run, and rebuilds every morning with GitHub Actions and Vercel.",
    stack: ["Python", "RSS", "GitHub Actions", "Vercel"],
    demo: "https://studydigest-sigma.vercel.app",
    note: "Private repository",
  },
  {
    name: "TapShade",
    description:
      "An Android app that runs an action when you triple tap your earbuds: pull down notifications, take a screenshot or photo, start a timer, or read notifications aloud when the phone is locked. Built with no Gradle and no third-party libraries.",
    stack: ["Android", "Java", "Accessibility services", "Bluetooth"],
    github: "https://github.com/SanjishMaharjan/tap-shade",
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
    name: "Lyrics Finder",
    description: "Android app that saves synced lyrics next to your songs",
    stack: ["React Native", "Expo"],
    github: "https://github.com/SanjishMaharjan/lyrics-finder",
  },
  {
    name: "Go job scraper",
    description: "Concurrent scraper for Nepali job boards",
    stack: ["Go", "goroutines"],
    github: "https://github.com/SanjishMaharjan/go-concurrent-job-scrapper",
  },
  {
    name: "HomeHub",
    description: "Real estate buyer portal with JWT sign-in and favourites",
    stack: ["React", "Express", "PostgreSQL", "Drizzle"],
    github: "https://github.com/SanjishMaharjan/Buyer-portal-full-stack",
  },
  {
    name: "FlowCode",
    description: "Flowchart editor that turns diagrams into code",
    stack: ["React Flow", "TypeScript"],
    github: "https://github.com/SanjishMaharjan/FlowCoder",
  },
  {
    name: "Paint app",
    description: "Browser drawing app with shapes, pen, eraser and PNG export",
    stack: ["React", "TypeScript", "Canvas"],
    github: "https://github.com/SanjishMaharjan/PaintJS",
  },
  {
    name: "Link shortener",
    description: "URL shortening service",
    stack: ["Go", "Fiber", "PostgreSQL", "Redis"],
    note: "Private repository",
  },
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
