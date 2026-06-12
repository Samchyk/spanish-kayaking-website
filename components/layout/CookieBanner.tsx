'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      const t = setTimeout(() => setVisible(true), 1500)
      return () => clearTimeout(t)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setVisible(false)
  }
  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setVisible(false)
  }

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      aria-live="polite"
      className={cn(
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-2xl transition-all duration-500',
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-8 opacity-0 pointer-events-none'
      )}
    >
      <div className="bg-card border border-border/60 shadow-2xl shadow-black/70 p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground mb-1">Este sitio utiliza cookies</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Usamos cookies para mejorar tu experiencia de navegación. Puedes aceptarlas o rechazarlas.{' '}
            <Link href="/cookies" className="text-primary hover:underline">
              Política de cookies
            </Link>
            .
          </p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={decline}
            className="text-xs text-muted-foreground hover:text-foreground transition-colors px-3 py-2 border border-border/40 hover:border-border"
          >
            Rechazar
          </button>
          <button
            onClick={accept}
            className="text-xs font-semibold text-primary-foreground bg-primary hover:bg-primary/90 transition-colors px-4 py-2"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  )
}
