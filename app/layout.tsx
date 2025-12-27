import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Portfolio | Sanjish Maharjan",
  description: "Modern developer portfolio with terminal-inspired design",
    icons: {
    icon: "/brackets.png",        // regular favicon
    apple: "/brackets.png",       // for Apple devices
    shortcut: "/brackets.png",    // shortcut icon
  },

  // Open Graph (for social previews)
  openGraph: {
    title: "Portfolio | Sanjish Maharjan",
    description: "Modern developer portfolio with terminal-inspired design",
    url: "https://sanjishmaharjan.com.np",
    siteName: "Sanjish Maharjan Portfolio",
    images: [
      {
        url: "/brackets.png",  
        width: 1200,
        height: 630,
        alt: "Sanjish Maharjan Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
