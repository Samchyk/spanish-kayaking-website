import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Modalidades de Canotaje',
  description:
    'Conoce todas las modalidades del canotaje: aguas bravas, kayak de mar, slalom, velocidad, kayak polo, Dragon Boat, travesía y más.',
}

const MODALIDADES = [
  {
    slug: 'aguas-bravas',
    title: 'Descenso de Aguas Bravas',
    subtitle: 'La disciplina de la adrenalina',
    image: '/images/aguas-bravas.png',
    level: 'Intermedio — Avanzado',
    terrain: 'Ríos de montaña',
    description:
      'El descenso de ríos de montaña es la modalidad más técnica y visceral del canotaje. El palista navega tramos de agua rápida y turbulenta, leyendo la corriente en tiempo real y ejecutando maniobras de precisión milimétrica.',
    details: [
      'Ríos clasificados del grado I al VI',
      'Equipamiento específico de seguridad obligatorio',
      'El roll es habilidad imprescindible a partir del grado III',
      'Argentina: Manso, Aluminé, Juramento y muchos más',
    ],
    accentColor: 'border-l-primary',
    badgeColor: 'bg-primary/10 text-primary',
  },
  {
    slug: 'kayak-mar',
    title: 'Kayak de Mar',
    subtitle: 'La travesía del horizonte',
    image: '/images/entornos.png',
    level: 'Todos los niveles',
    terrain: 'Litoral, estuarios',
    description:
      'Largas travesías por la costa, entre islas, bordeando acantilados o explorando estuarios. El kayak de mar combina la autosuficiencia del viajero con la habilidad técnica del palista. Península Valdés, el Canal Beagle y los grandes lagos patagónicos son destinos emblemáticos.',
    details: [
      'Kayaks largos (4.5-6m) y estrechos para eficiencia',
      'Equipo de seguridad marino imprescindible',
      'Gestión de mareas, viento y corrientes',
      'Posibilidad de travesías de varios días con acampada',
    ],
    accentColor: 'border-l-accent',
    badgeColor: 'bg-accent/10 text-accent',
  },
  {
    slug: 'slalom',
    title: 'Slalom',
    subtitle: 'Precisión a alta velocidad',
    image: '/images/aguas-bravas.png',
    level: 'Competición',
    terrain: 'Canal artificial / río',
    description:
      'El slalom olímpico combina velocidad y precisión: el palista debe atravesar entre 18 y 25 puertas suspendidas sobre el agua —algunas en la dirección de la corriente, otras contra ella— en el menor tiempo posible sin tocarlas.',
    details: [
      'Incluido en los Juegos Olímpicos desde 1972',
      'Cuatro categorías: K1 y C1, masculino y femenino',
      'Los contactos con las puertas suman 2 segundos de penalización',
      'Argentina compite en la modalidad a nivel internacional',
    ],
    accentColor: 'border-l-sand',
    badgeColor: 'bg-sand/10 text-sand',
  },
  {
    slug: 'velocidad',
    title: 'Canotaje de Velocidad',
    subtitle: 'Potencia pura sobre el agua',
    image: '/images/aguas-tranquilas.png',
    level: 'Todos los niveles',
    terrain: 'Canal de regatas',
    description:
      'En aguas planas y tranquilas, los palistas de velocidad alcanzan grandes velocidades sobre canoas y kayaks de diseño hidrodinámico extremo. Es una de las dos modalidades olímpicas originales del canotaje.',
    details: [
      'Distancias de 200m a 5.000m',
      'Individual y equipos (K2, K4, C2)',
      'Los kayaks de élite pesan menos de 8 kg',
      'La modalidad más extendida en los clubes argentinos',
    ],
    accentColor: 'border-l-primary',
    badgeColor: 'bg-primary/10 text-primary',
  },
  {
    slug: 'dragon-boat',
    title: 'Dragon Boat',
    subtitle: '2.000 años de historia en equipo',
    image: '/images/blog-hero.png',
    level: 'Todos los niveles',
    terrain: 'Aguas tranquilas',
    description:
      'Veinte palistas sincronizados al ritmo de un tambor en embarcaciones decoradas con dragones. El Dragon Boat es la modalidad más social y festiva del canotaje, con dos milenios de historia en China y una comunidad global creciente.',
    details: [
      '20 palistas + tamborilero + timonel',
      'La sincronización es más importante que la fuerza individual',
      'Festivales de Dragon Boat en crecimiento en todo el país',
      'Alta inclusividad: cualquier nivel puede participar',
    ],
    accentColor: 'border-l-accent',
    badgeColor: 'bg-accent/10 text-accent',
  },
  {
    slug: 'kayak-polo',
    title: 'Kayak Polo',
    subtitle: 'Táctica, contacto y velocidad',
    image: '/images/aguas-bravas.png',
    level: 'Intermedio',
    terrain: 'Piscina o lago',
    description:
      'Cinco contra cinco, embarcaciones ultracortas y maniobrables, y una portería elevada sobre el agua. El kayak polo combina la destreza técnica del canotaje con la inteligencia táctica del deporte de equipo.',
    details: [
      'Kayaks de menos de 3m, muy maniobrables',
      'Pasos con mano y lanzamientos con pala',
      'El volteo del adversario con el balón es legal',
      'Comunidad activa en Argentina con ligas federadas',
    ],
    accentColor: 'border-l-sand',
    badgeColor: 'bg-sand/10 text-sand',
  },
]

export default function ModalidadesPage() {
  return (
    <>
      <PageHero
        eyebrow="Modalidades"
        title="Cada agua, su disciplina"
        subtitle="Del slalom olímpico al Dragon Boat, del kayak de mar al polo. El canotaje es un universo de experiencias distintas bajo el mismo cielo."
        image="/images/blog-hero.png"
        alt="Vista aérea de kayaks formando patrones sobre el agua"
      />

      {/* Intro stats */}
      <section className="py-16 border-b border-border/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                ['2', 'Modalidades olímpicas'],
                ['+10', 'Disciplinas reconocidas'],
                ['+50.000', 'Clubes en el mundo'],
                ['1936', 'En los JJOO desde'],
              ].map(([n, l]) => (
                <div key={l} className="border-l-2 border-primary/40 pl-5">
                  <p className="font-serif text-4xl font-bold text-primary">{n}</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Modalidades grid */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex flex-col gap-16">
            {MODALIDADES.map((mod, i) => (
              <SectionReveal key={mod.slug} delay={i * 60}>
                <article
                  className={`grid md:grid-cols-2 gap-0 border border-border/30 overflow-hidden ${
                    i % 2 === 1 ? 'md:[&>*:first-child]:order-last' : ''
                  }`}
                >
                  {/* Image */}
                  <div className="relative h-72 md:h-auto min-h-[320px] overflow-hidden">
                    <Image
                      src={mod.image}
                      alt={mod.title}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className={`bg-card p-10 md:p-14 flex flex-col justify-center border-l-4 ${mod.accentColor}`}>
                    <div className="flex items-center gap-3 mb-6">
                      <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 ${mod.badgeColor}`}>
                        {mod.level}
                      </span>
                      <span className="text-xs text-muted-foreground/60">{mod.terrain}</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">{mod.title}</h2>
                    <p className="text-muted-foreground text-sm italic mb-5">{mod.subtitle}</p>
                    <p className="text-muted-foreground leading-relaxed mb-8">{mod.description}</p>
                    <ul className="flex flex-col gap-2 border-t border-border/30 pt-6">
                      {mod.details.map((d) => (
                        <li key={d} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0 mt-2" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-center">
          <SectionReveal>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              ¿Cuál es tu modalidad?
            </h2>
            <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
              Si todavía no lo sabes, empieza por la guía para principiantes. Si ya lo sabes, profundiza en las técnicas.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/guia-principiantes"
                className="ripple-btn inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-7 py-3.5 hover:bg-primary/90 transition-colors"
              >
                Guía para principiantes
              </Link>
              <Link
                href="/tecnicas"
                className="inline-flex items-center gap-2 border border-border/60 text-foreground font-medium text-sm px-7 py-3.5 hover:border-primary hover:text-primary transition-colors"
              >
                Técnicas
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
