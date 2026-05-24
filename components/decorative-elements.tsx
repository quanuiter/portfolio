export function DecorativeCircles() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="blur1">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" />
        </filter>
      </defs>
      
      {/* Large background circles */}
      <circle cx="100" cy="100" r="150" fill="#d4a574" opacity="0.08" filter="url(#blur1)" />
      <circle cx="900" cy="200" r="180" fill="#8b6f47" opacity="0.06" filter="url(#blur1)" />
      <circle cx="850" cy="850" r="200" fill="#d4a574" opacity="0.05" filter="url(#blur1)" />
      <circle cx="200" cy="800" r="160" fill="#8b6f47" opacity="0.07" filter="url(#blur1)" />
      
      {/* Accent lines */}
      <line x1="50" y1="300" x2="250" y2="300" stroke="#8b6f47" strokeWidth="2" opacity="0.15" />
      <line x1="800" y1="400" x2="950" y2="400" stroke="#d4a574" strokeWidth="2" opacity="0.1" />
    </svg>
  )
}

export function DecorativeElements() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Subtle geometric shapes */}
      <path
        d="M100 200 L200 250 L150 350 Z"
        fill="none"
        stroke="#8b6f47"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <path
        d="M800 150 L900 200 L850 300 Z"
        fill="none"
        stroke="#d4a574"
        strokeWidth="1.5"
        opacity="0.2"
      />
      
      {/* Corner accents */}
      <rect x="50" y="50" width="30" height="30" fill="none" stroke="#8b6f47" strokeWidth="1.5" opacity="0.3" />
      <rect x="920" y="920" width="30" height="30" fill="none" stroke="#d4a574" strokeWidth="1.5" opacity="0.2" />
    </svg>
  )
}

export function ProjectDecorativeShape() {
  return (
    <svg
      className="w-full h-full pointer-events-none"
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4a574" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#8b6f47" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      
      {/* Wavy bottom accent */}
      <path
        d="M0,250 Q100,200 200,250 T400,250 L400,300 L0,300 Z"
        fill="url(#grad1)"
      />
      
      {/* Floating dots */}
      <circle cx="50" cy="50" r="3" fill="#8b6f47" opacity="0.3" className="animate-float" style={{ animationDelay: '0s' }} />
      <circle cx="350" cy="80" r="2.5" fill="#d4a574" opacity="0.25" className="animate-float" style={{ animationDelay: '1s' }} />
      <circle cx="100" cy="100" r="2" fill="#8b6f47" opacity="0.2" className="animate-float" style={{ animationDelay: '0.5s' }} />
    </svg>
  )
}

export function SkillsDecorativeShape() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="skillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4a574" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#8b6f47" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      
      {/* Flowing shapes */}
      <path
        d="M0,200 Q250,100 500,200 T1000,200"
        stroke="url(#skillGrad)"
        strokeWidth="2"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M0,400 Q250,300 500,400 T1000,400"
        stroke="#d4a574"
        strokeWidth="1"
        fill="none"
        opacity="0.2"
      />
    </svg>
  )
}
