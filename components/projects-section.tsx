import { ArrowUpRight, Github } from 'lucide-react'
import { ProjectDecorativeShape } from './decorative-elements'

export function ProjectsSection() {
  const projects = [
    {
      title: "Deep Learning for EEG Sleep Stage Classification",
      description: "Automated sleep staging from single-channel EEG signals using deep learning. Redesigned baseline model with ResNet-1D and TCN, reducing training time 8x while improving cross-dataset generalization to clinical data.",
      technologies: ["PyTorch", "ResNet-1D", "TCN", "Signal Processing"],
      link: "#",
      github: "https://github.com/quanuiter/SleepEEG"
    },
    {
      title: "Family Tree Management System",
      description: "Full-stack genealogy platform with interactive family tree visualization using React Flow. Features kinship calculation, lunar calendar integration, and role-based access control for managing family records.",
      technologies: ["React", "Node.js", "Prisma", "MySQL"],
      link: "https://gia-pha-a.vercel.app",
      github: "https://github.com/quanuiter/GiaPhaA"
    },
    {
      title: "Fishing Equipment E-Commerce",
      description: "Complete e-commerce platform for fishing gear with product catalog, shopping cart, checkout flow, and admin dashboard for inventory and order management. Includes community catch-log sharing feature.",
      technologies: ["Laravel", "PHP", "MySQL", "TailwindCSS"],
      link: "#",
      github: "https://github.com/quanuiter/fishshop"
    },
    {
      title: "Job Recruitment Platform",
      description: "Full-stack job matching system connecting recruiters and candidates. Features job posting, applications, candidate profiles with CV upload, and real-time notifications.",
      technologies: ["React.js", "Node.js", "MongoDB", "Express"],
      link: "#",
      github: "https://github.com/quanuiter/TalentHub"
    },
    {
      title: "Ron95 Price Prediction",
      description: "Time-series forecasting of RON-95 petrol prices in Vietnam using ML and deep learning models. Integrated exogenous variables (Brent/WTI crude, CPI, USD/VND rate). Linear Regression achieved best results with 1.70% MAPE across 378 weekly data points.",
      technologies: ["Python", "LSTM", "GRU", "XGBoost", "ARIMAX"],
      link: "#",
      github: "https://github.com/quanuiter/Ron95_Predict"
    },
    {
      title: "666words — Anonymous Sharing Platform",
      description: "Minimalist anonymous publishing platform where users share thoughts in 666 words or fewer — no account, no personal data stored. Each post gets a shareable link. Built as a safe space for candid expression.",
      technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
      link: "#",
      github: "https://github.com/quanuiter/666words"
    }
  ]

  return (
    <section id="projects" className="py-20 px-6 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pattern-lines opacity-40 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-foreground mb-4">
            Selected <span className="text-primary">Projects</span>
          </h2>
          <div className="w-16 h-1.5 bg-gradient-to-r from-primary to-accent mb-8"></div>
          <p className="text-muted-foreground max-w-xl leading-relaxed">
            Full-stack applications built from concept to deployment. Each project demonstrates end-to-end development, system design, and real-world problem solving.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-card/60 backdrop-blur-sm rounded-sm border-l-4 border-primary hover:border-accent transition-all duration-300 p-8 space-y-6 hover:shadow-xl hover:shadow-primary/15 hover:-translate-y-1 animate-fade-scale"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project number */}
              <div className="text-7xl font-black text-secondary opacity-20 absolute -top-8 -right-2 group-hover:opacity-30 transition-opacity">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Decorative top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-3 pt-4">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20 group-hover:bg-primary/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-6 pt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors group/link"
                  >
                    <Github size={16} className="group-hover/link:rotate-12 transition-transform" />
                    Code
                  </a>
                  {project.link !== "#" && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors group/link"
                    >
                      <span>Demo</span>
                      <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}