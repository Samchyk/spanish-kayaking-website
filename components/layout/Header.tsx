'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { href: '/que-es', label: 'Qué es' },
  { href: '/tecnicas', label: 'Técnicas' },
  { href: '/modalidades', label: 'Modalidades' },
  { href: '/historia', label: 'Historia' },
  { href: '/seguridad', label: 'Seguridad' },
  { href: '/equipamiento', label: 'Equipamiento' },
  { href: '/curiosidades', label: 'Curiosidades' },
  { href: '/guia-principiantes', label: 'Para Principiantes' },
  { href: '/entornos', label: 'Entornos' },
  { href: '/blog', label: 'Blog' },
  { href: '/nosotros', label: 'Nosotros' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastY = useRef(0)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setVisible(y < 80 || y < lastY.current)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border/40'
            : 'bg-transparent',
          visible ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Wordmark */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="Argentina Remo — inicio">
            <span className="relative w-8 h-8 flex-shrink-0">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path d="M2 22 Q8 10 16 16 Q24 22 30 10" stroke="#00c9b1" strokeWidth="2.5" strokeLinecap="round" fill="none" className="transition-all duration-700 group-hover:stroke-[#1faa7c]"/>
                <path d="M16 16 L16 28" stroke="#c4a96c" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="16" cy="28" r="1.5" fill="#c4a96c"/>
              </svg>
            </span>
            <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
              Argentina<span className="text-primary">Remo</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_ITEMS.slice(0, 6).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium tracking-wide transition-colors duration-200 relative group/link',
                  pathname === item.href
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
                <span className={cn(
                  'absolute -bottom-0.5 left-0 h-px bg-primary transition-all duration-300',
                  pathname === item.href ? 'w-full' : 'w-0 group-hover/link:w-full'
                )} />
              </Link>
            ))}
            {/* More dropdown */}
            <NavDropdown items={NAV_ITEMS.slice(6)} pathname={pathname} />
          </nav>

          {/* Mobile burger */}
          <button
            className="lg:hidden p-2 -mr-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile overlay nav */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-500',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div
          className="absolute inset-0 bg-background/98 backdrop-blur-xl"
          onClick={() => setOpen(false)}
        />
        <nav
          className={cn(
            'relative h-full flex flex-col justify-center px-8 gap-1 transition-transform duration-500',
            open ? 'translate-x-0' : '-translate-x-8'
          )}
          aria-label="Menú móvil"
        >
          {NAV_ITEMS.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
              className={cn(
                'text-3xl font-serif font-bold py-3 border-b border-border/30 transition-all duration-300',
                open ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4',
                pathname === item.href ? 'text-primary' : 'text-foreground hover:text-primary'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}

function NavDropdown({ items, pathname }: { items: typeof NAV_ITEMS; pathname: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-sm font-medium tracking-wide text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
      >
        Más
        <span className={cn('text-xs transition-transform duration-200', open ? 'rotate-180' : '')}>▾</span>
      </button>
      <div className={cn(
        'absolute top-8 right-0 min-w-[180px] bg-card border border-border/60 shadow-2xl shadow-black/50 transition-all duration-200 origin-top-right',
        open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
      )}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={cn(
              'block px-5 py-3 text-sm font-medium transition-colors border-b border-border/30 last:border-0',
              pathname === item.href
                ? 'text-primary bg-primary/5'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
