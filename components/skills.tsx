"use client"

import { useState } from "react"

const skillCategories = {
  Languages: ["Python", "C", "Java", "SQL", "HTML"],
  Database: ["MySQL", "Oracle"],
  "Developer Tools": ["VS Code", "MS Excel"],
  "Soft Skills": ["Flexible", "Collaborative", "Efficient Scheduling"],
}

export function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section id="skills" className="min-h-screen px-6 py-20 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 glow-text-cyan">Skills</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skillCategories).map(([category, skills]) => (
            <div key={category} className="space-y-4">
              <h3 className="text-2xl font-semibold text-accent mb-6">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={`
                      px-4 py-2 rounded-lg border border-border/50 
                      transition-all duration-300 cursor-default
                      ${hoveredSkill === skill ? "glow-border scale-105" : ""}
                    `}
                  >
                    <span className="text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
