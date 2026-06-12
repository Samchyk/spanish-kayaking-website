import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import SectionReveal from '@/components/ui/SectionReveal'
import { BLOG_ARTICLES } from '@/lib/blog-data'

interface Params {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const article = BLOG_ARTICLES.find((a) => a.slug === slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.excerpt,
  }
}

const CATEGORY_COLORS: Record<string, string> = {
  Técnica: 'bg-primary/10 text-primary',
  Entornos: 'bg-accent/10 text-accent',
  Preparación: 'bg-sand/10 text-sand',
  Historia: 'bg-primary/10 text-primary',
  Iniciación: 'bg-accent/10 text-accent',
  Modalidades: 'bg-sand/10 text-sand',
  Cultura: 'bg-primary/10 text-primary',
}

// Pick a hero image per category
const CATEGORY_IMAGES: Record<string, string> = {
  Técnica: '/images/tecnicas.png',
  Entornos: '/images/entornos.png',
  Preparación: '/images/seguridad.png',
  Historia: '/images/historia.png',
  Iniciación: '/images/aguas-tranquilas.png',
  Modalidades: '/images/aguas-bravas.png',
  Cultura: '/images/hero-main.png',
}

/**
 * Renders the article content string as simple HTML sections.
 * Supports ## headings and **bold** within paragraphs.
 */
function ArticleContent({ content }: { content: string }) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i].trim()

    if (line.startsWith('## ')) {
      elements.push(
        <h2
          key={i}
          className="font-serif text-2xl md:text-3xl font-bold text-foreground mt-12 mb-5"
        >
          {line.replace('## ', '')}
        </h2>
      )
    } else if (line.length > 0) {
      // Process inline bold (**text**)
      const parts = line.split(/\*\*(.*?)\*\*/g)
      const rendered = parts.map((part, pi) =>
        pi % 2 === 1 ? (
          <strong key={pi} className="text-foreground font-semibold">
            {part}
          </strong>
        ) : (
          part
        )
      )
      elements.push(
        <p key={i} className="text-muted-foreground leading-relaxed mb-5">
          {rendered}
        </p>
      )
    }
    i++
  }

  return <div className="max-w-2xl">{elements}</div>
}

export default async function BlogArticlePage({ params }: Params) {
  const { slug } = await params
  const article = BLOG_ARTICLES.find((a) => a.slug === slug)
  if (!article) notFound()

  const heroImage = CATEGORY_IMAGES[article.category] ?? '/images/blog-hero.png'
  const categoryColor = CATEGORY_COLORS[article.category] ?? 'bg-muted/30 text-muted-foreground'

  // Related articles: same category, exclude current
  const related = BLOG_ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  ).slice(0, 3)
  const suggestions = related.length >= 2 ? related : BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <>
      {/* Article hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 scale-105">
          <Image
            src={heroImage}
            alt={article.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" className="w-full" preserveAspectRatio="none">
            <path d="M0 20 Q360 5 720 20 Q1080 35 1440 20 L1440 40 L0 40 Z" fill="var(--color-background, #060d16)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pb-16 w-full">
          <div
            className="opacity-0"
            style={{ animation: 'float-up 0.9s ease forwards 0.2s' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 ${categoryColor}`}>
                {article.category}
              </span>
              <Link href="/blog" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                ← Volver al blog
              </Link>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight max-w-4xl">
              {article.title}
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Article body */}
      <article className="py-16 pb-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-[1fr_300px] gap-16">
            {/* Main content */}
            <SectionReveal>
              <ArticleContent content={article.content} />
            </SectionReveal>

            {/* Sidebar */}
            <aside className="hidden md:block">
              <div className="sticky top-28 flex flex-col gap-8">
                {/* Category badge */}
                <div className="border border-border/40 p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Categoría</p>
                  <span className={`text-sm font-semibold px-3 py-1 ${categoryColor}`}>{article.category}</span>
                </div>

                {/* Related navigation */}
                {suggestions.length > 0 && (
                  <div className="border border-border/40 p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-5">También te puede interesar</p>
                    <div className="flex flex-col gap-4">
                      {suggestions.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/blog/${s.slug}`}
                          className="group block"
                        >
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-snug mb-1">
                            {s.title}
                          </p>
                          <p className="text-xs text-muted-foreground">{s.category}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Back to blog */}
                <Link
                  href="/blog"
                  className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Todos los artículos
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* More articles */}
      <section className="py-16 pb-24 bg-surface/20 border-t border-border/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-12">Más artículos</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-px bg-border/20">
            {suggestions.map((s, i) => (
              <SectionReveal key={s.slug} delay={i * 80}>
                <Link
                  href={`/blog/${s.slug}`}
                  className="group block bg-background hover:bg-surface/50 transition-colors duration-300 p-8 h-full"
                >
                  <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 w-fit mb-5 block ${
                    CATEGORY_COLORS[s.category] ?? 'bg-muted/30 text-muted-foreground'
                  }`}>
                    {s.category}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">{s.excerpt}</p>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
