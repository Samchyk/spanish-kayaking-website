import Link from 'next/link'
import SectionReveal from '@/components/ui/SectionReveal'
import { BLOG_ARTICLES } from '@/lib/blog-data'

export default function HomeBlog() {
  const featured = BLOG_ARTICLES.slice(0, 3)

  return (
    <section className="py-28 bg-surface/20 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Blog</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Últimas lecturas
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-primary flex items-center gap-2 group/link self-start md:self-auto"
            >
              Ver todos los artículos
              <span className="w-6 h-px bg-primary group-hover/link:w-10 transition-all duration-300" />
            </Link>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((article, i) => (
            <SectionReveal key={article.slug} delay={i * 100}>
              <Link href={`/blog/${article.slug}`} className="group block">
                <div className="mb-5 overflow-hidden">
                  <div className="h-56 bg-surface-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 group-hover:opacity-80 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-transparent" />
                    <p className="absolute inset-0 flex items-center justify-center font-serif text-6xl font-bold text-foreground/5 select-none">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                  </div>
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
                  {article.category}
                </p>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                  {article.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                  Leer artículo
                  <span className="w-4 h-px bg-current group-hover:w-7 transition-all duration-300" />
                </span>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
