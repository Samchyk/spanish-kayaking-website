import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Qué es el Canotaje',
  description:
    'Descubre qué es el canotaje: historia, definición, tipos de embarcaciones y por qué es uno de los deportes acuáticos más completos y apasionantes.',
}

const PILLARS = [
  {
    number: '01',
    title: 'Disciplina de cuerpo y mente',
    body:
      'El canotaje trabaja simultáneamente la fuerza, la resistencia, el equilibrio y la concentración. Ninguna palada es idéntica a la anterior; cada corriente exige una respuesta diferente.',
  },
  {
    number: '02',
    title: 'Conexión con el entorno natural',
    body:
      'La palada silenciosa abre puertas que el motor cierra. Acantilados, marismas, gargantas de montaña: el kayak es la llave a ecosistemas inaccesibles de otra manera.',
  },
  {
    number: '03',
    title: 'Accesible desde el primer día',
    body:
      'Con una introducción guiada, cualquier persona puede estar en el agua en pocas horas. El aprendizaje tiene una curva de entrada suave y un horizonte de perfeccionamiento infinito.',
  },
  {
    number: '04',
    title: 'Un espectro de modalidades',
    body:
      'Desde el slalom de aguas bravas hasta la travesía de mar, desde el Dragon Boat hasta el kayak polo. Existe una modalidad para cada temperamento y cada tipo de agua.',
  },
]

const TYPES = [
  {
    name: 'Kayak',
    desc: 'El palista va sentado con las piernas estiradas y usa una pala de doble hoja (dos palas). Es la embarcación más extendida del canotaje moderno.',
    note: 'Pala de doble hoja',
  },
  {
    name: 'Canoa',
    desc: 'El palista va de rodillas o sentado en posición alta y usa una pala de una sola hoja. Tiene una rica tradición en toda América y en el canotaje olímpico de velocidad.',
    note: 'Pala de una hoja',
  },
  {
    name: 'Stand Up Paddle',
    desc: 'El palista está de pie sobre una tabla ancha y usa una pala larga de una hoja. El de más rápido crecimiento en popularidad en la última década.',
    note: 'De pie sobre tabla',
  },
]

export default function QueEsPage() {
  return (
    <>
      <PageHero
        eyebrow="Fundamentos"
        title="Qué es el Canotaje"
        subtitle="El arte de navegar propulsado solo por la fuerza de los brazos, el ritmo del cuerpo y la lectura del agua."
        image="/images/aguas-tranquilas.png"
        alt="Kayakista en aguas serenas al amanecer"
      />

      {/* Intro */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-6">Definición</p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                  El deporte del<br />
                  <em className="italic text-primary">agua en movimiento</em>
                </h2>
                <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
                  <p>
                    El canotaje es la práctica de navegar en embarcaciones propulsadas manualmente mediante palas: kayaks, canoas o paddleboards. El término engloba disciplinas tan distintas como el descenso de aguas bravas, la travesía de mar, el slalom olímpico o el tranquilo paseo fluvial al atardecer.
                  </p>
                  <p>
                    Lo que distingue al canotaje de otras formas de navegación es su relación directa con el agua. Sin motor, sin vela: solo la habilidad del palista, la eficiencia de su técnica y su capacidad de leer el entorno.
                  </p>
                  <p>
                    En Argentina, el canotaje tiene presencia en prácticamente todas las provincias, con ríos, lagos y costas que ofrecen un mosaico de posibilidades único en Sudamérica.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="relative h-[460px] overflow-hidden">
                  <Image
                    src="/images/tecnicas.png"
                    alt="Detalle de palada técnica"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                </div>
                {/* Accent block */}
                <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 w-44">
                  <p className="font-serif text-4xl font-bold">2.5M</p>
                  <p className="text-xs font-semibold uppercase tracking-widest mt-1 opacity-80">practicantes en Argentina</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Types */}
      <section className="py-24 bg-surface/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Embarcaciones</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Kayak, canoa y SUP
              </h2>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-px bg-border/20">
            {TYPES.map((t, i) => (
              <SectionReveal key={t.name} delay={i * 100}>
                <div className="bg-background p-10 h-full flex flex-col">
                  <span className="inline-block bg-primary/10 text-primary text-xs font-semibold uppercase tracking-widest px-3 py-1 mb-6 w-fit">
                    {t.note}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{t.name}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm flex-1">{t.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Por qué practicarlo</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Cuatro razones de peso
              </h2>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-2 gap-px bg-border/20">
            {PILLARS.map((p, i) => (
              <SectionReveal key={p.number} delay={i * 80}>
                <div className="bg-background p-10 flex gap-8 items-start h-full border-border/10">
                  <span className="font-serif text-5xl font-bold text-border/60 flex-shrink-0 leading-none mt-1">
                    {p.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-3">{p.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{p.body}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="relative overflow-hidden bg-card border border-border/40 p-12 md:p-20 text-center">
              <div className="absolute inset-0 water-shimmer pointer-events-none" />
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6 relative z-10">
                Listo para mojarte las manos
              </h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto relative z-10">
                La guía para principiantes te llevará desde cero hasta el agua con seguridad y conocimiento.
              </p>
              <Link
                href="/guia-principiantes"
                className="ripple-btn inline-flex items-center gap-3 bg-primary text-primary-foreground font-semibold px-8 py-4 hover:bg-primary/90 transition-colors relative z-10"
              >
                Guía para principiantes
                <span className="w-5 h-px bg-current" />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
