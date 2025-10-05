"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, Github, Linkedin } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("[v0] Form submitted:", formData)
  }

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 py-20 bg-muted/20">
      <div className="max-w-4xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center glow-text-cyan">Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              Feel free to reach out!
            </p>

            <div className="space-y-4">
              <a
                href="mailto:nikhil13578@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <div className="p-2 rounded-lg border border-border/50 group-hover:glow-border-cyan transition-all">
                  <Mail className="h-5 w-5" />
                </div>
                <span>nikhil13578@gmail.com</span>
              </a>

              <a
                href="tel:+917092633049"
                className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <div className="p-2 rounded-lg border border-border/50 group-hover:glow-border-cyan transition-all">
                  <Phone className="h-5 w-5" />
                </div>
                <span>+91 7092633049</span>
              </a>

              <a
                href="https://github.com/Nikhil211205t"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <div className="p-2 rounded-lg border border-border/50 group-hover:glow-border-cyan transition-all">
                  <Github className="h-5 w-5" />
                </div>
                <span>github.com/Nikhil211205t</span>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <div className="p-2 rounded-lg border border-border/50 group-hover:glow-border-cyan transition-all">
                  <Linkedin className="h-5 w-5" />
                </div>
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-background/50 border-border/50 focus:glow-border-cyan transition-all"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-background/50 border-border/50 focus:glow-border-cyan transition-all"
              />
            </div>
            <div>
              <Textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={6}
                className="bg-background/50 border-border/50 focus:glow-border-cyan transition-all resize-none"
              />
            </div>
            <Button type="submit" className="w-full glow-border hover:glow-border-cyan transition-all">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
