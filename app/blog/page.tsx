import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'
import { BLOG_ARTICLES } from '@/lib/blog-data'

export const metadata: Metadata = {
  title: 'Blog de Canotaje',
  description:
    'Artículos sobre técnica, historia, modalidades, entornos y cultura del canotaje en Argentina. Escritos en profundidad para palistas de todos los niveles.',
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

function getCategoryColor(category: string) {
  return CATEGORY_COLORS[category] ?? 'bg-muted/30 text-muted-foreground'
}

// Split articles: featured (first 3), rest
const featuredArticles = BLOG_ARTICLES.slice(0, 3)
const restArticles = BLOG_ARTICLES.slice(3)

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Del agua, para el agua"
        subtitle="Artículos en profundidad sobre técnica, historia, entornos y cultura del canotaje. Para leer antes de salir al río."
        image="/images/blog-hero.png"
        alt="Vista aérea de kayaks sobre agua azul"
      />

      {/* Featured 3 */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="flex items-end justify-between mb-16">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Destacados</p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                  Lectura recomendada
                </h2>
              </div>
              <p className="text-sm text-muted-foreground hidden md:block">{BLOG_ARTICLES.length} artículos</p>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-3 gap-px bg-border/20">
            {featuredArticles.map((article, i) => (
              <SectionReveal key={article.slug} delay={i * 80}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group block bg-background hover:bg-surface/50 transition-colors duration-300 h-full"
                >
                  <div className="p-10 flex flex-col h-full">
                    <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 w-fit mb-6 ${getCategoryColor(article.category)}`}>
                      {article.category}
                    </span>
                    <h2 className="font-serif text-2xl font-bold text-foreground mb-4 leading-snug group-hover:text-primary transition-colors duration-200">
                      {article.title}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{article.excerpt}</p>
                    <div className="flex items-center gap-2 mt-8 text-xs font-semibold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                      Leer artículo
                      <span className="w-4 h-px bg-current group-hover:w-8 transition-all duration-300" />
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* All articles */}
      <section className="py-10 pb-32 bg-surface/20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Todos los artículos</p>
              <h2 className="font-serif text-3xl font-bold text-foreground">Archivo completo</h2>
            </div>
          </SectionReveal>

          <div className="flex flex-col gap-px bg-border/20">
            {restArticles.map((article, i) => (
              <SectionReveal key={article.slug} delay={i * 40}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex items-start gap-8 bg-background hover:bg-surface/50 transition-colors duration-300 p-8"
                >
                  {/* Category */}
                  <span className={`hidden md:inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 flex-shrink-0 mt-1 ${getCategoryColor(article.category)}`}>
                    {article.category}
                  </span>

                  {/* Title + excerpt */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors duration-200">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
                  </div>

                  {/* Arrow */}
                  <span className="flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors mt-1">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
