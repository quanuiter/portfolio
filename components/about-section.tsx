import { CheckCircle2, Award, Zap } from 'lucide-react'

export function AboutSection() {
  const highlights = [
    { icon: CheckCircle2, text: "Full-Stack Web Development", color: "text-blue-400" },
    { icon: CheckCircle2, text: "Backend & Database Design", color: "text-cyan-400" },
    { icon: Zap, text: "Machine Learning & Data Analysis", color: "text-purple-400" },
    { icon: Award, text: "System Architecture", color: "text-pink-400" },
  ]

  const achievements = [
    { label: "GPA", value: "8.27/10" },
    { label: "Year", value: "3rd Year" },
  ]

  return (
    <section id="about" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-4">
            About <span className="font-medium text-primary">Me</span>
          </h2>
          <div className="w-12 h-1 bg-accent mb-8"></div>
          <p className="text-muted-foreground font-light max-w-xl">
            Third-year Information Systems student building scalable full-stack applications and exploring backend optimization.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - About text */}
          <div className="space-y-8">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
              I'm a 3rd year student at University of Information Technology – VNU HCM, majoring in <span className="text-primary">Information Systems</span>. I've gained hands-on experience through course projects, internship work, and self-directed learning in full-stack development and data analysis.
            </p>
            
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-light">
              I'm particularly interested in backend systems, database optimization, and scalable architecture design. I enjoy working on problems that require both technical depth and practical thinking—from API design to data pipeline optimization.
            </p>

            {/* Highlights */}
            <div className="space-y-4 pt-8">
              <h3 className="text-sm font-light text-foreground uppercase tracking-wider">Interests</h3>
              {highlights.map((item, index) => {
                const Icon = item.icon
                return (
                  <div key={index} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                    <Icon size={16} />
                    <span className="text-sm font-light">{item.text}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right side - Stats & Expertise */}
          <div className="space-y-8">
            {/* Stats boxes */}
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="border-l-2 border-primary hover:border-accent transition-colors pl-6 py-4 group"
                >
                  <div className="text-2xl font-light text-foreground group-hover:text-primary transition-colors">
                    {achievement.value}
                  </div>
                  <div className="text-xs text-muted-foreground font-light uppercase tracking-wider mt-1">
                    {achievement.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Stack box */}
            <div className="border-l-2 border-accent pl-6 py-8 space-y-4">
              <h3 className="text-sm font-light text-foreground uppercase tracking-wider">Core Skills</h3>
              <ul className="space-y-3">
                <li className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">
                  • Node.js, Express, Laravel
                </li>
                <li className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">
                  • React, TailwindCSS, Vite
                </li>
                <li className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">
                  • PostgreSQL, MySQL, Prisma ORM
                </li>
                <li className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">
                  • PyTorch, Git, REST APIs
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}