"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

/** Both icons render and CSS picks one, so the server and client markup always match. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-ink"
    >
      <Moon size={18} className="dark:hidden" aria-hidden />
      <Sun size={18} className="hidden dark:block" aria-hidden />
    </button>
  )
}
