"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/80 backdrop-blur-lg border-b border-border/50" : "bg-transparent",
      )}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => scrollToSection("hero")} className="text-xl font-bold glow-text">
            NR
          </button>
          <div className="flex items-center gap-8">
            <button onClick={() => scrollToSection("about")} className="text-sm hover:text-accent transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection("skills")} className="text-sm hover:text-accent transition-colors">
              Skills
            </button>
            <button onClick={() => scrollToSection("projects")} className="text-sm hover:text-accent transition-colors">
              Projects
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm hover:text-accent transition-colors">
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
