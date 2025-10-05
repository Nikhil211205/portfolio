import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Airline Passenger Prediction",
    description:
      "Forecasted monthly airline passenger volume using ARIMA with ~89% accuracy by capturing trend and seasonality patterns. Applied PCA (92% variance retained) and K-Means clustering (Silhouette score: 0.65) to segment passenger behavior effectively.",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    image: "/airline-data-visualization-dashboard.jpg",
  },
  {
    title: "MediScan AI",
    description:
      "Analyzes prescriptions, tracks medicines, and sends timely alerts for refills and appointments. Detects drug interactions, provides personalized health tips, and maintains a secure digital health history. Helps locate nearby hospitals with map-based directions.",
    tools: ["React", "Python (Flask)", "Pandas", "NumPy"],
    image: "/medical-app-interface-with-prescription-scanning.jpg",
  },
  {
    title: "Secure Password Analyzer",
    description:
      "Uses Selenium to automate password entry and capture UI feedback on strength. Cross-checks entered passwords against rainbow tables to simulate hash cracking. Integrates both tools in a testing pipeline to evaluate password policy and backend security.",
    tools: ["Python", "Selenium", "Security Testing"],
    image: "/password-security-analyzer-interface.jpg",
  },
]

export function Projects() {
  return (
    <section id="projects" className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 glow-text-cyan">Featured Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:glow-border transition-all duration-300 overflow-hidden bg-card/50 backdrop-blur-sm"
            >
              <div className="aspect-video overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center justify-between group-hover:text-accent transition-colors">
                  <span>{project.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded border border-accent/20"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline" className="gap-2 hover:glow-border-cyan bg-transparent" asChild>
                    <a href="https://github.com/Nikhil211205t" target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" className="gap-2 hover:glow-border-cyan bg-transparent">
                    <ExternalLink className="h-4 w-4" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
