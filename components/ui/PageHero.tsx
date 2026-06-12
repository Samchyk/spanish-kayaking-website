'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  title: string
  subtitle?: string
  image: string
  alt: string
  eyebrow?: string
  overlay?: 'dark' | 'medium' | 'light'
  className?: string
}

export default function PageHero({
  title,
  subtitle,
  image,
  alt,
  eyebrow,
  overlay = 'dark',
  className,
}: PageHeroProps) {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (parallaxRef.current) {
        const offset = window.scrollY * 0.35
        parallaxRef.current.style.transform = `translateY(${offset}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      className={cn('relative h-[70vh] min-h-[480px] max-h-[700px] overflow-hidden flex items-end', className)}
      aria-label={`Cabecera: ${title}`}
    >
      <div ref={parallaxRef} className="absolute inset-0 scale-110">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>

      {/* Overlay gradient */}
      <div
        className={cn('absolute inset-0', {
          'bg-gradient-to-t from-background via-background/60 to-background/10': overlay === 'dark',
          'bg-gradient-to-t from-background via-background/40 to-transparent': overlay === 'medium',
          'bg-gradient-to-t from-background/80 via-background/20 to-transparent': overlay === 'light',
        })}
      />

      {/* Left light accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-transparent" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pb-16 w-full">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight max-w-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom water line */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none">
          <path
            d="M0 20 Q180 8 360 20 Q540 32 720 20 Q900 8 1080 20 Q1260 32 1440 20 L1440 40 L0 40 Z"
            fill="var(--color-background, #060d16)"
          />
        </svg>
      </div>
    </section>
  )
}
