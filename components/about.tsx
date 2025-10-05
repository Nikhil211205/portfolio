export function About() {
  return (
    <section id="about" className="min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 glow-text-cyan">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-pretty">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm a passionate developer and data scientist currently pursuing my M.Sc in Decision and Computing
              Sciences at Coimbatore Institute of Technology with a CGPA of 7.44.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              My expertise lies in building intelligent applications that leverage machine learning and data analytics
              to solve real-world problems. I enjoy working on projects that combine full-stack development with
              advanced data science techniques.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm proficient in multiple programming languages including Python, Java, C, and SQL, and have experience
              with modern web technologies like React and Flask. I'm always eager to learn new technologies and take on
              challenging projects.
            </p>
            <div className="pt-4">
              <h3 className="text-xl font-semibold mb-4 text-accent">Education</h3>
              <div className="space-y-2">
                <p className="text-foreground font-medium">M.Sc Decision and Computing Sciences</p>
                <p className="text-muted-foreground">Coimbatore Institute of Technology</p>
                <p className="text-sm text-muted-foreground">2023 - Present | CGPA: 7.44</p>
              </div>
            </div>
            <div className="pt-4">
              <h3 className="text-xl font-semibold mb-4 text-accent">Certifications</h3>
              <p className="text-muted-foreground">NPTEL: Database Management System (DBMS)</p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-primary to-accent glow-border animate-pulse" />
              <div className="absolute inset-4 rounded-full bg-background flex items-center justify-center">
                <span className="text-6xl font-bold glow-text">NR</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
