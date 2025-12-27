"use client"

import type React from "react"

interface CodeBlockProps {
  children: React.ReactNode
  title?: string
}

export default function CodeBlock({ children, title }:CodeBlockProps) {
  return (
    <div className="code-block">
      <div className="code-header">
        <div className="flex gap-2">
          <div className="code-dot bg-red-500"></div>
          <div className="code-dot bg-yellow-500"></div>
          <div className="code-dot bg-green-500"></div>
        </div>
        <span className="text-gray-400 text-xs ml-4">{title}</span>
      </div>
      <div className="code-content">
        <pre className="text-sm font-mono whitespace-pre-wrap">{children}</pre>
      </div>
    </div>
  )
}