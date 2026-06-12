import Link from 'next/link'

const LINKS_COL1 = [
  { href: '/que-es', label: 'Qué es el Canotaje' },
  { href: '/tecnicas', label: 'Técnicas y Aprendizaje' },
  { href: '/modalidades', label: 'Modalidades' },
  { href: '/historia', label: 'Historia en Argentina' },
]

const LINKS_COL2 = [
  { href: '/seguridad', label: 'Seguridad y Preparación' },
  { href: '/equipamiento', label: 'Equipamiento' },
  { href: '/curiosidades', label: 'Curiosidades' },
  { href: '/guia-principiantes', label: 'Guía para Principiantes' },
]

const LINKS_COL3 = [
  { href: '/entornos', label: 'Entornos Acuáticos' },
  { href: '/blog', label: 'Blog' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/privacidad', label: 'Política de Privacidad' },
  { href: '/cookies', label: 'Política de Cookies' },
]

export default function Footer() {
  return (
    <footer className="relative bg-ocean-deep border-t border-border/40 overflow-hidden" style={{ backgroundColor: '#010810' }}>
      {/* Decorative SVG wave top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Water ripple decorative lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg viewBox="0 0 1440 400" className="w-full h-full" preserveAspectRatio="none">
          {[0, 60, 120, 180, 240, 300].map((y, i) => (
            <path
              key={i}
              d={`M0 ${y} Q360 ${y - 30} 720 ${y} Q1080 ${y + 30} 1440 ${y}`}
              stroke="#00c9b1"
              strokeWidth="1"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 relative z-10">
        {/* Brand row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-12 mb-16">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-3 mb-5 group" aria-label="Inicio">
              <span className="w-9 h-9 flex-shrink-0">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M2 22 Q8 10 16 16 Q24 22 30 10" stroke="#00c9b1" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                  <path d="M16 16 L16 28" stroke="#c4a96c" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="16" cy="28" r="1.5" fill="#c4a96c"/>
                </svg>
              </span>
              <span className="font-serif text-xl font-bold text-foreground">
                Argentina<span className="text-primary">Remo</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              El portal de referencia sobre canotaje en Argentina. Conocimiento, pasión y el espíritu libre del agua.
            </p>
            <p className="mt-4 text-xs text-muted-foreground/60">
              <a href="mailto:info@argentinaremo.com" className="hover:text-primary transition-colors">
                info@argentinaremo.com
              </a>
            </p>
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-5">Conocimiento</p>
              <ul className="flex flex-col gap-3">
                {LINKS_COL1.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-5">Práctica</p>
              <ul className="flex flex-col gap-3">
                {LINKS_COL2.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-5">Más</p>
              <ul className="flex flex-col gap-3">
                {LINKS_COL3.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/50">
            © {new Date().getFullYear()} ArgentinaRemo.com — Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacidad" className="text-xs text-muted-foreground/50 hover:text-primary transition-colors">
              Privacidad
            </Link>
            <Link href="/cookies" className="text-xs text-muted-foreground/50 hover:text-primary transition-colors">
              Cookies
            </Link>
            <Link href="/nosotros" className="text-xs text-muted-foreground/50 hover:text-primary transition-colors">
              Contacto
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
