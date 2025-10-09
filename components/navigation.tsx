"use client"

import { ThemeToggle } from "./theme-toggle"
import { Button } from "./ui/button"

export function Navigation() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <button
          onClick={() => scrollToSection("hero")}
          className="text-lg font-semibold hover:text-primary transition-colors"
        >
          NO
        </button>
        <div className="flex items-center gap-1">
          <Button variant="ghost" onClick={() => scrollToSection("about")} className="hidden md:inline-flex">
            About
          </Button>
          <Button variant="ghost" onClick={() => scrollToSection("experience")} className="hidden md:inline-flex">
            Experience
          </Button>
          <Button variant="ghost" onClick={() => scrollToSection("projects")} className="hidden md:inline-flex">
            Projects
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}
