'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function HomeHero() {
  const parallaxRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      aria-label="Portada principal"
    >
      {/* Background image with parallax */}
      <div ref={parallaxRef} className="absolute inset-0 scale-110">
        <Image
          src="/images/hero-main.png"
          alt="Kayakista surcando aguas turquesas en un cañón patagónico"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Multi-layer gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-transparent" />

      {/* Animated water lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
        >
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M0 ${120 + i * 20} Q360 ${80 + i * 15} 720 ${120 + i * 20} Q1080 ${160 + i * 20} 1440 ${120 + i * 20}`}
              stroke="#00c9b1"
              strokeWidth="1"
              fill="none"
              style={{
                strokeDasharray: 1000,
                strokeDashoffset: 1000,
                animation: `draw-line ${2 + i * 0.5}s ease forwards ${0.5 + i * 0.3}s`,
              }}
            />
          ))}
        </svg>
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pb-24 md:pb-32 w-full">
        <div
          className="opacity-0"
          style={{ animation: 'float-up 1s ease forwards 0.3s' }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-6">
            El arte del agua y la palada
          </p>
        </div>

        <div
          className="opacity-0"
          style={{ animation: 'float-up 1s ease forwards 0.5s' }}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[90px] font-bold leading-[0.95] text-foreground max-w-4xl">
            El Río<br />
            <em className="not-italic text-primary">llama</em><br />
            <span className="text-sand">a los valientes.</span>
          </h1>
        </div>

        <div
          className="opacity-0 mt-8"
          style={{ animation: 'float-up 1s ease forwards 0.8s' }}
        >
          <p className="text-base md:text-xl text-muted-foreground max-w-xl leading-relaxed">
            Canotaje y kayak en Argentina — donde el agua esculpe caminos y la palada traza libertad sobre cada corriente.
          </p>
        </div>

        <div
          className="opacity-0 mt-10 flex flex-wrap gap-4"
          style={{ animation: 'float-up 1s ease forwards 1s' }}
        >
          <Link
            href="/que-es"
            className="ripple-btn inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-7 py-3.5 hover:bg-primary/90 transition-colors"
          >
            Descubrir el canotaje
          </Link>
          <Link
            href="/guia-principiantes"
            className="inline-flex items-center gap-2 border border-border/60 text-foreground font-medium text-sm px-7 py-3.5 hover:border-primary hover:text-primary transition-colors"
          >
            Guía para principiantes
          </Link>
        </div>
      </div>

      {/* Asymmetric corner accent */}
      <div className="absolute top-20 right-0 w-px h-40 bg-gradient-to-b from-transparent via-primary/40 to-transparent hidden lg:block" />
      <div className="absolute top-20 right-10 hidden lg:block">
        <p className="text-xs text-muted-foreground/50 rotate-90 tracking-widest uppercase">
          Argentinaremo.com
        </p>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
          <path
            d="M0 30 Q180 10 360 30 Q540 50 720 30 Q900 10 1080 30 Q1260 50 1440 30 L1440 60 L0 60 Z"
            fill="var(--background, #060d16)"
          />
        </svg>
      </div>
    </section>
  )
}
