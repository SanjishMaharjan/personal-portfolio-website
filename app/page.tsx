"use client"

import Hero from "@/components/hero"
import About from "@/components/about"
import Projects from "@/components/projects"
import Skills from "@/components/skills"
import Contact from "@/components/contact"
import Navigation from "@/components/navigation"
import { useState } from "react"
import { motion } from "framer-motion"

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero")

  const bounceVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
  }

  return (
    <main className="min-h-screen bg-white">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />

      <motion.section
        id="hero"
        variants={bounceVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Hero setActiveSection={setActiveSection} />
      </motion.section>

      <motion.section
        id="about"
        variants={bounceVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <About />
      </motion.section>

      <motion.section
        id="projects"
        variants={bounceVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Projects />
      </motion.section>

      <motion.section
        id="skills"
        variants={bounceVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Skills />
      </motion.section>

      <motion.section
        id="contact"
        variants={bounceVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <Contact />
      </motion.section>
    </main>
  )
}
