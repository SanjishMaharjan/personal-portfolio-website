"use client"

import type React from "react"

import { useState } from "react"
import CodeBlock from "./ui/code-block"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (res.ok) {
      setSubmitted(true)
      setFormData({ name: "", email: "", message: "" })
      setTimeout(() => setSubmitted(false), 3000)
    } else {
      alert("Failed to send message")
    }
  }

  return (
    <section id="contact" className="min-h-screen pt-20 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-start">
        {/* Left side */}
        <div className="space-y-8">
          <div>
            <p className="text-green-600 font-mono text-sm mb-4">
              <span className="command-prompt">$</span> contact --method email
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Get In Touch</h2>
            <p className="text-gray-600">Have an interesting project? Want to collaborate? Let's talk.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-mono text-gray-700 mb-2">
                <span className="command-prompt">$</span> name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-mono text-gray-700 mb-2">
                <span className="command-prompt">$</span> email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-mono text-gray-700 mb-2">
                <span className="command-prompt">$</span> message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-600 focus:outline-none resize-none"
                placeholder="Your message..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors"
            >
              Send Message
            </button>
            {submitted && <p className="text-green-600 text-sm font-mono text-center">✓ Message sent successfully!</p>}
          </form>
        </div>

        <div className="space-y-6">
    <CodeBlock title="contact.ts">
  <>
    const contact = {"{"}<br/>
    &nbsp;&nbsp;email: <a href="mailto:sanjishmaharjan619@gmail.com" className="text-white-600 hover:underline">"sanjishmaharjan619@gmail.com"</a>,<br/>
    &nbsp;&nbsp;phone: <a href="tel:+9779840007629" className="text-white-600 hover:underline">"+977-9840007629"</a>,<br/>
    &nbsp;&nbsp;social: {"{"}<br/>
    &nbsp;&nbsp;&nbsp;&nbsp;github: <a href="https://github.com/SanjishMaharjan" target="_blank" className="text-white-600 hover:underline">"github.com/SanjishMaharjan"</a>,<br/>
    &nbsp;&nbsp;&nbsp;&nbsp;twitter: <a href="https://twitter.com/sanjishmaharjan" target="_blank" className="text-white-600 hover:underline">"@sanjishmaharjan"</a>,<br/>
    &nbsp;&nbsp;&nbsp;&nbsp;linkedin: <a href="https://linkedin.com/in/sanjishmaharjan" target="_blank" className="text-white-600 hover:underline">"linkedin.com/in/sanjishmaharjan"</a><br/>
    &nbsp;&nbsp;{"}"}<br/>
    &nbsp;&nbsp;timezone: "UTC+5:45",<br/>
    &nbsp;&nbsp;responseTime: "24hrs"<br/>
    {"}"};
  </>
</CodeBlock>

        </div>
      </div>
    </section>
  )
}
