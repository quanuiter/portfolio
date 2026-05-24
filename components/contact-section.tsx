import { Mail, Linkedin, Github, Facebook, Phone } from 'lucide-react'

export function ContactSection() {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: "ngonhatquan27@gmail.com",
      link: "mailto:ngonhatquan27@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+84 34 821 4118",
      link: "tel:+84348214118"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "/quanuiter",
      link: "https://github.com/quanuiter"
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "Ngô Nhật Quân",
      link: "https://facebook.com"
    }
  ]

  return (
    <section id="contact" className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-4">
            Let&apos;s <span className="font-medium text-primary">Connect</span>
          </h2>
          <div className="w-12 h-1 bg-accent mb-8"></div>
          <p className="text-muted-foreground font-light max-w-xl">
            I&apos;m always interested in hearing about new opportunities, exciting projects, or just having a conversation about technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact methods — 2x2 grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              return (
                <a
                  key={index}
                  href={method.link}
                  target={method.label !== "Email" && method.label !== "Phone" ? "_blank" : undefined}
                  rel={method.label !== "Email" && method.label !== "Phone" ? "noopener noreferrer" : undefined}
                  className="group border-l-2 border-primary hover:border-accent pl-4 py-3 transition-all hover:pl-6"
                >
                  <div className="flex items-start gap-3">
                    <Icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors mt-0.5 shrink-0" />
                    <div>
                      <h3 className="text-base font-light text-foreground group-hover:text-primary transition-colors">
                        {method.label}
                      </h3>
                      <p className="text-xs font-light text-muted-foreground mt-0.5 break-all">
                        {method.value}
                      </p>
                    </div>
                  </div>
                </a>
              )
            })}
          </div>

          {/* CTA */}
          <div className="border-l-2 border-accent pl-6 py-8 space-y-6">
            <div>
              <h3 className="text-lg font-light text-foreground mb-3">
                Ready to work together?
              </h3>
              <p className="text-sm font-light text-muted-foreground">
                Feel free to reach out through email or any of my social channels. I&apos;m always open to discussing new projects and opportunities.
              </p>
            </div>
            
              <a
                href="mailto:ngonhatquan27@gmail.com"
                className="inline-block px-6 py-3 bg-primary text-primary-foreground font-light text-sm uppercase tracking-wide hover:bg-accent transition-colors"
              >
                Send Email
              </a>
          </div>
        </div>
      </div>
    </section>
  )
}