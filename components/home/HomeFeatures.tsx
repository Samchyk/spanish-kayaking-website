import Link from 'next/link'
import SectionReveal from '@/components/ui/SectionReveal'

const FEATURES = [
  {
    href: '/tecnicas',
    eyebrow: 'Aprendizaje',
    title: 'Técnicas y Paladas',
    desc: 'Desde la palada básica hasta las maniobras más avanzadas. Aprende a moverte con el agua, no contra ella.',
  },
  {
    href: '/historia',
    eyebrow: 'Cultura',
    title: 'Historia en Argentina',
    desc: 'Un viaje desde los pueblos canoeros originarios hasta la actualidad. El canotaje argentino tiene raíces profundas.',
  },
  {
    href: '/seguridad',
    eyebrow: 'Preparación',
    title: 'Seguridad y Preparación',
    desc: 'Las aguas respetan a quien las respeta. Equipamiento, planificación y las normas esenciales para salir y regresar.',
  },
  {
    href: '/equipamiento',
    eyebrow: 'Material',
    title: 'Equipamiento',
    desc: 'Guía educativa sobre embarcaciones, palas, protecciones y accesorios. Todo lo que necesitas saber sin nombres de marcas.',
  },
  {
    href: '/entornos',
    eyebrow: 'Naturaleza',
    title: 'Entornos Acuáticos',
    desc: 'Ríos andinos, lagos, costas y esteros. Los escenarios más fascinantes del canotaje a lo largo de la Argentina.',
  },
  {
    href: '/curiosidades',
    eyebrow: 'Fascinante',
    title: 'Curiosidades',
    desc: 'Datos sorprendentes, récords, ciencia del agua y todo lo que hace del canotaje una disciplina única.',
  },
]

export default function HomeFeatures() {
  return (
    <section className="py-28 max-w-[1400px] mx-auto px-6 md:px-10">
      <SectionReveal>
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
            Explorar
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground max-w-xl">
            Todo sobre el canotaje
          </h2>
        </div>
      </SectionReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/20">
        {FEATURES.map((f, i) => (
          <SectionReveal key={f.href} delay={i * 80}>
            <Link
              href={f.href}
              className="group block bg-background hover:bg-surface transition-colors duration-300 p-8 h-full min-h-[220px] flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                  {f.eyebrow}
                </p>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {f.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
              <span className="inline-flex items-center gap-2 mt-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                Leer más
                <span className="w-4 h-px bg-current group-hover:w-8 transition-all duration-300" />
              </span>
            </Link>
          </SectionReveal>
        ))}
      </div>
    </section>
  )
}
