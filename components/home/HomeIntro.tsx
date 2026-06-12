import Link from 'next/link'
import SectionReveal from '@/components/ui/SectionReveal'

const STATS = [
  { value: '7.000+', label: 'km de ríos navegables' },
  { value: '12', label: 'modalidades reconocidas' },
  { value: '3', label: 'grandes cuencas hidrográficas' },
  { value: 'Siglos', label: 'de tradición canoera' },
]

export default function HomeIntro() {
  return (
    <section className="py-28 md:py-36 max-w-[1400px] mx-auto px-6 md:px-10">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: text */}
        <div>
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-6">
              Sobre el canotaje
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-8">
              Donde el agua<br />
              <em className="italic text-primary">define</em> el camino
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6">
              El canotaje es mucho más que un deporte. Es una conversación silenciosa entre el palista y la corriente, una disciplina que requiere técnica, fuerza y la capacidad de leer el agua como un texto vivo.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-10">
              Argentina, con sus ríos andinos, sus lagos patagónicos, el laberinto del Delta del Paraná y una extensa costa atlántica, ofrece un escenario incomparable para explorar todas las facetas de esta disciplina milenaria.
            </p>
            <Link
              href="/que-es"
              className="inline-flex items-center gap-3 text-sm font-semibold text-primary group/link"
            >
              <span>Conocer más sobre el canotaje</span>
              <span className="w-8 h-px bg-primary group-hover/link:w-12 transition-all duration-300" />
            </Link>
          </SectionReveal>
        </div>

        {/* Right: stats grid */}
        <SectionReveal direction="right" delay={200}>
          <div className="grid grid-cols-2 gap-px bg-border/30">
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="bg-surface p-8 flex flex-col justify-between min-h-[160px] group hover:bg-surface-2 transition-colors"
              >
                <span className="font-serif text-4xl md:text-5xl font-bold text-primary">
                  {stat.value}
                </span>
                <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground mt-4">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
