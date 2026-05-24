import { Github, Facebook, Mail, Phone } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Github, href: "https://github.com/quanuiter", label: "GitHub" },
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Mail, href: "mailto:ngonhatquan27@gmail.com", label: "Email" },
    { icon: Phone, href: "tel:+84xxxxxxxxx", label: "Phone" },
  ]

  return (
    <footer className="border-t border-border py-16 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-lg font-light text-foreground uppercase tracking-widest">Ngô Nhật Quân</h3>
            <p className="text-muted-foreground text-sm font-light">
              Systems Information Student • Developer • Problem Solver
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-light text-foreground uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">About</a></li>
              <li><a href="#projects" className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">Work</a></li>
              <li><a href="#skills" className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">Skills</a></li>
              <li><a href="#contact" className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-sm font-light text-foreground uppercase tracking-widest">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:ngonhatquan27@gmail.com" className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">
                  ngonhatquan27@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+84348214118" className="text-sm font-light text-muted-foreground hover:text-primary transition-colors">
                  +84 34 821 4118
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-light text-foreground uppercase tracking-widest">Connect</h4>
            <div className="grid grid-cols-2 gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <a
                    key={index}
                    href={social.href}
                    target={social.label !== "Email" && social.label !== "Phone" ? "_blank" : undefined}
                    rel={social.label !== "Email" && social.label !== "Phone" ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                    aria-label={social.label}
                  >
                    <Icon size={16} />
                    <span className="text-xs font-light">{social.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-light text-muted-foreground">
            <p>© {currentYear} Ngô Nhật Quân. All rights reserved.</p>
            <p>Crafted with care using Next.js, React & Tailwind CSS</p>
          </div>
        </div>
      </div>
    </footer>
  )
}