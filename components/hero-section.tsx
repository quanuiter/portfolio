'use client'

import { DecorativeCircles } from './decorative-elements'

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden relative bg-background pt-32">
      {/* Background pattern */}
      <div className="absolute inset-0 pattern-dots opacity-30"></div>
      <DecorativeCircles />
      
      <div className="max-w-7xl w-full relative z-10">
        {/* Asymmetric grid layout */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 items-center">
          {/* Left side - Main content (3 columns) */}
          <div className="lg:col-span-3 space-y-12 animate-fade-in-up">
            {/* Small label with animation */}
            <div className="text-xs md:text-sm font-light tracking-[0.2em] text-primary uppercase animate-slide-in-left">
              Creative Developer &amp; Systems Thinker
            </div>

            {/* Main heading - artistic typography with more visual weight */}
            <div className="space-y-3">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-foreground leading-none animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
                Ngô
              </h1>
              <div className="space-y-0">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-primary leading-none animate-slide-in-left" style={{ animationDelay: '0.2s' }}>
                  Nhật
                </h1>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-primary leading-none animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
                  Quân
                </h1>
              </div>
            </div>

            {/* Decorative line with animation */}
            <div className="w-32 h-1 bg-gradient-to-r from-primary to-accent animate-fade-scale" style={{ animationDelay: '0.4s' }}></div>

            {/* Description */}
            <p className="text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed font-light animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
              Year 3 Systems Information student passionate about building thoughtful technical solutions. I combine code, design thinking, and systems architecture to create meaningful digital experiences.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-6 pt-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <a
                href="#projects"
                className="group px-8 py-4 text-foreground font-semibold text-sm uppercase tracking-wide border-b-2 border-primary hover:border-accent hover:text-primary transition-all duration-300"
              >
                View Work
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wide hover:bg-accent transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right side - Artistic visual element (2 columns) */}
          <div className="hidden lg:flex lg:col-span-2 items-center justify-end h-96 relative animate-slide-in-right" style={{ animationDelay: '0.3s' }}>
            {/* Decorative circles and shapes */}
            <div className="absolute inset-0">
              {/* Animated outer circle */}
              <div className="absolute top-0 right-0 w-80 h-80 border-2 border-secondary rounded-full opacity-50 animate-float"></div>
              {/* Middle decorative circle */}
              <div className="absolute bottom-12 left-0 w-56 h-56 border-2 border-muted rounded-full opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
              {/* Gradient blur circles */}
              <div className="absolute top-20 right-32 w-40 h-40 bg-accent rounded-full opacity-10 blur-3xl animate-float" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute -bottom-10 right-0 w-48 h-48 bg-primary rounded-full opacity-8 blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
              {/* Accent line */}
              <div className="absolute top-1/3 right-1/4 w-32 h-0.5 bg-gradient-to-r from-primary to-transparent opacity-30"></div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-24 flex justify-center">
          <div className="animate-bounce">
            <svg className="w-5 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
