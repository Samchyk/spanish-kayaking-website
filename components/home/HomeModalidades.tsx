import Link from 'next/link'
import Image from 'next/image'
import SectionReveal from '@/components/ui/SectionReveal'

const MODALIDADES = [
  {
    title: 'Kayak',
    desc: 'La embarcación más versátil del canotaje. El palista propulsa con una pala de dos hojas y va sentado con las piernas estiradas.',
    image: '/images/hero-main.png',
    href: '/modalidades',
    accent: 'text-primary',
  },
  {
    title: 'Aguas Bravas',
    desc: 'La disciplina más técnica y adrenalínica. El descenso de ríos de montaña exige dominar la lectura del agua y reacciones instintivas.',
    image: '/images/aguas-bravas.png',
    href: '/modalidades',
    accent: 'text-accent',
  },
  {
    title: 'Aguas Tranquilas',
    desc: 'Largas travesías en aguas en calma, ya sean ríos, lagos o la costa. Una meditación en movimiento, entre naturaleza y silencio.',
    image: '/images/aguas-tranquilas.png',
    href: '/modalidades',
    accent: 'text-sand',
  },
]

export default function HomeModalidades() {
  return (
    <section className="py-24 bg-surface/30 relative overflow-hidden">
      {/* Decorative back lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg viewBox="0 0 1440 600" className="w-full h-full" preserveAspectRatio="none">
          {[100, 200, 300, 400, 500].map((y, i) => (
            <path
              key={i}
              d={`M0 ${y} Q360 ${y - 40} 720 ${y} Q1080 ${y + 40} 1440 ${y}`}
              stroke="#00c9b1"
              strokeWidth="1"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <SectionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
                Modalidades
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Cada agua, <em className="italic text-primary">su disciplina</em>
              </h2>
            </div>
            <Link
              href="/modalidades"
              className="text-sm font-semibold text-primary flex items-center gap-2 group/link self-start md:self-auto"
            >
              Ver todas las modalidades
              <span className="w-6 h-px bg-primary group-hover/link:w-10 transition-all duration-300" />
            </Link>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-px bg-border/20">
          {MODALIDADES.map((mod, i) => (
            <SectionReveal key={mod.title} delay={i * 120}>
              <Link
                href={mod.href}
                className="group block bg-background hover:bg-surface transition-colors duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={mod.image}
                    alt={mod.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="p-8">
                  <h3 className={`font-serif text-2xl font-bold mb-3 ${mod.accent} group-hover:opacity-80 transition-opacity`}>
                    {mod.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{mod.desc}</p>
                  <span className="inline-flex items-center gap-2 mt-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                    Explorar
                    <span className="w-4 h-px bg-current group-hover:w-8 transition-all duration-300" />
                  </span>
                </div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
