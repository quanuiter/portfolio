import { Code2, Globe, Database, Wrench, Network, Lightbulb } from 'lucide-react'

export function SkillsSection() {
  const skillCategories = [
    {
      category: "Lập Trình",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      skills: ["JavaScript/TypeScript", "Python", "Java", "SQL", "C++"]
    },
    {
      category: "Web Development",
      icon: Globe,
      color: "from-purple-500 to-pink-500",
      skills: ["React", "Next.js", "HTML/CSS", "Tailwind CSS", "Node.js"]
    },
    {
      category: "Database",
      icon: Database,
      color: "from-green-500 to-emerald-500",
      skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Database Design"]
    },
    {
      category: "Tools & Platforms",
      icon: Wrench,
      color: "from-orange-500 to-red-500",
      skills: ["Git/GitHub", "Docker", "AWS", "Linux", "VS Code"]
    },
    {
      category: "Hệ Thống & Network",
      icon: Network,
      color: "from-indigo-500 to-blue-500",
      skills: ["System Design", "Networking", "APIs REST", "Microservices", "Cybersecurity Basics"]
    },
    {
      category: "Soft Skills",
      icon: Lightbulb,
      color: "from-yellow-500 to-orange-500",
      skills: ["Teamwork", "Communication", "Problem Solving", "Project Management", "English"]
    }
  ]

  return (
    <section id="skills" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-4">
            Skills &amp; <span className="font-medium text-primary">Expertise</span>
          </h2>
          <div className="w-12 h-1 bg-accent mb-8"></div>
          <p className="text-muted-foreground font-light max-w-xl">
            Technologies and skills developed through academic study and practical experience.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <div 
                key={index}
                className="bg-card border-l-2 border-primary hover:border-accent transition-colors p-8 space-y-6 group"
              >
                {/* Icon */}
                <div className="text-primary group-hover:text-accent transition-colors">
                  <IconComponent size={28} strokeWidth={1.5} />
                </div>

                {/* Category Title */}
                <h3 className="text-lg font-light text-foreground group-hover:text-primary transition-colors">
                  {category.category}
                </h3>

                {/* Skills */}
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex}
                      className="text-sm font-light text-muted-foreground hover:text-primary transition-colors"
                    >
                      • {skill}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
