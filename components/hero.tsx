"use client"

import { useEffect, useState } from "react"
import { Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const [text, setText] = useState("")
  const fullText = "Full Stack Developer | Machine Learning Enthusiast"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 py-20 particle-bg relative overflow-hidden"
    >
      <div className="max-w-6xl w-full relative z-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-balance glow-text">Nikhil R</h1>
            <p className="text-2xl md:text-3xl text-accent font-light min-h-[2.5rem]">
              {text}
              <span className="animate-pulse">|</span>
            </p>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Passionate about building intelligent solutions at the intersection of data science and software
            engineering. Currently pursuing M.Sc in Decision and Computing Sciences at Coimbatore Institute of
            Technology.
          </p>

          <div className="flex items-center gap-4 pt-4">
            <Button variant="ghost" size="icon" asChild className="hover:glow-border-cyan transition-all duration-300">
              <a href="https://github.com/Nikhil211205t" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild className="hover:glow-border-cyan transition-all duration-300">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild className="hover:glow-border-cyan transition-all duration-300">
              <a href="mailto:nikhil13578@gmail.com" aria-label="Email">
                <Mail className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
