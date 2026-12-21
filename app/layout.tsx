import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque, Geist_Mono, Newsreader } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BackToTop } from "@/components/back-to-top"
import { CommandMenu } from "@/components/command-menu"
import { Toaster } from "@/components/toast"
import { getPosts } from "@/lib/blog/posts"
import { site } from "@/lib/site"
import "./globals.css"

const grotesk = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-grotesk" })
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-source-serif" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/brackets.png", apple: "/brackets.png", shortcut: "/brackets.png" },
  openGraph: {
    title: `${site.name}, ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@sanjishmaharjan" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#content" className="skip-link">Skip to content</a>
          <SiteHeader />
          <main id="content" tabIndex={-1}>{children}</main>
          <SiteFooter />
          <CommandMenu posts={getPosts().map((p) => ({ title: p.title, slug: p.slug }))} />
          <BackToTop />
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
