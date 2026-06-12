import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Técnicas de Canotaje',
  description:
    'Aprende las técnicas fundamentales del canotaje: la palada de tracción, el apoyo, el roll, la lectura del agua y las maniobras de mando.',
}

const TECHNIQUES = [
  {
    id: '01',
    name: 'La Palada de Tracción',
    level: 'Fundamental',
    levelColor: 'text-primary',
    description:
      'La base de toda propulsión. Una palada eficiente no tira del agua hacia atrás, sino que ancla la pala y empuja la embarcación hacia adelante. El movimiento correcto combina rotación de tronco, extensión del brazo delantero y tirón con el posterior.',
    keyPoints: [
      'Entrada en el agua lo más adelante posible',
      'Rotación de tronco como motor principal',
      'Salida de la pala a la altura de la cadera',
      'Brazo delantero completamente extendido',
    ],
  },
  {
    id: '02',
    name: 'El Apoyo',
    level: 'Intermedio',
    levelColor: 'text-sand',
    description:
      'La palada de apoyo utiliza el agua como punto de apoyo para evitar el vuelco. Existen dos variantes: el apoyo bajo, que consiste en empujar la hoja plana sobre la superficie, y el apoyo alto, más potente pero con mayor riesgo para el hombro.',
    keyPoints: [
      'La hoja plana sobre la superficie crea flotabilidad',
      'El apoyo bajo es más seguro para el hombro',
      'La rotación de cadera es clave para restablecerse',
      'Practica primero en agua tranquila con apoyo',
    ],
  },
  {
    id: '03',
    name: 'El Eskimo Roll',
    level: 'Avanzado',
    levelColor: 'text-accent',
    description:
      'La recuperación sin salir del kayak tras un vuelco. El roll es la maniobra definitoria del canotaje de aguas bravas. Combina un barrido de pala superficial con una poderosa rotación de cadera. El cuerpo sube como consecuencia; nunca al revés.',
    keyPoints: [
      'La cadera trabaja primero, el cuerpo después',
      'El barrido de pala crea el plano de apoyo',
      'La cabeza es lo último en salir del agua',
      'Aprender en piscina con supervisor es lo óptimo',
    ],
  },
  {
    id: '04',
    name: 'Lectura del Agua',
    level: 'Transversal',
    levelColor: 'text-primary',
    description:
      'Interpretar la superficie de un río es la habilidad más valiosa del palista de aguas bravas. Las lenguas de V, los cojines de agua, las olas estacionarias y los remolinos comunican información esencial sobre lo que ocurre bajo la superficie.',
    keyPoints: [
      'La lengua en V marca el paso limpio',
      'Los V invertidos señalan obstáculos bajo la superficie',
      'Los remolinos son zonas de descanso y reagrupamiento',
      'Observar siempre desde la orilla antes de navegar',
    ],
  },
  {
    id: '05',
    name: 'Paladas de Mando',
    level: 'Fundamental',
    levelColor: 'text-primary',
    description:
      'El control direccional de la embarcación. Incluye la palada de pala hundida (draw), que desplaza lateralmente, la palada inversa (back stroke) para frenar, y la palada de gobierno (sweep) para girar sin avanzar.',
    keyPoints: [
      'La palada lateral (draw) desplaza sin girar',
      'El sweep hace girar la embarcación sobre sí misma',
      'La palada inversa frena y controla la velocidad',
      'Combinar estas paladas permite maniobras complejas',
    ],
  },
  {
    id: '06',
    name: 'Ferja y Corriente de Popa',
    level: 'Intermedio',
    levelColor: 'text-sand',
    description:
      'Técnicas de uso de la corriente para moverse con mínima energía. La ferja permite cruzar el río diagonalmente usando la corriente como propulsión. La corriente de popa, en kayak de mar, ayuda a surfear olas de popa a gran velocidad.',
    keyPoints: [
      'La ferja usa la corriente para avanzar lateralmente',
      'El ángulo respecto a la corriente controla la trayectoria',
      'En mar, la ferja mantiene el rumbo con viento',
      'Técnica esencial para cruzar ríos con seguridad',
    ],
  },
]

export default function TecnicasPage() {
  return (
    <>
      <PageHero
        eyebrow="Aprendizaje"
        title="Técnicas de Canotaje"
        subtitle="De la palada básica al eskimo roll. Las habilidades que transforman el esfuerzo en eficiencia y el miedo en confianza."
        image="/images/tecnicas.png"
        alt="Manos de palista ejecutando una palada técnica"
      />

      {/* Intro banner */}
      <section className="py-16 border-b border-border/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="flex flex-col md:flex-row gap-12 md:gap-24 items-center">
              <div className="flex-1">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  La técnica en canotaje no es un fin en sí misma: es el medio que libera la atención para disfrutar del entorno, para reaccionar al agua y para moverse con la elegancia que solo da la eficiencia real.
                </p>
              </div>
              <div className="flex gap-12 flex-shrink-0">
                {[['6', 'Técnicas clave'], ['3', 'Niveles'], ['∞', 'Perfeccionamiento']].map(([n, l]) => (
                  <div key={l} className="text-center">
                    <p className="font-serif text-4xl font-bold text-primary">{n}</p>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Techniques */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex flex-col gap-px bg-border/20">
            {TECHNIQUES.map((tech, i) => (
              <SectionReveal key={tech.id} delay={i * 60}>
                <div className="bg-background hover:bg-surface/50 transition-colors duration-300 p-8 md:p-12">
                  <div className="grid md:grid-cols-[200px_1fr_300px] gap-8 md:gap-12 items-start">
                    {/* Number + level */}
                    <div>
                      <span className="font-serif text-6xl font-bold text-border/50 block leading-none">{tech.id}</span>
                      <span className={`text-xs font-semibold uppercase tracking-widest mt-3 block ${tech.levelColor}`}>
                        {tech.level}
                      </span>
                    </div>

                    {/* Main content */}
                    <div>
                      <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">{tech.name}</h2>
                      <p className="text-muted-foreground leading-relaxed">{tech.description}</p>
                    </div>

                    {/* Key points */}
                    <div className="bg-surface/50 border border-border/40 p-6">
                      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">Puntos clave</p>
                      <ul className="flex flex-col gap-2">
                        {tech.keyPoints.map((point) => (
                          <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0 mt-2" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="relative h-64 md:h-96 overflow-hidden">
        <Image
          src="/images/aguas-bravas.png"
          alt="Kayakista en aguas bravas ejecutando una maniobra"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/30 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 w-full">
            <SectionReveal>
              <blockquote className="font-serif text-2xl md:text-4xl font-bold italic text-foreground max-w-2xl">
                &ldquo;La técnica perfecta es aquella que ya no piensas al ejecutar.&rdquo;
              </blockquote>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-t border-border/40 pt-16">
              <div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-2">¿Empezando desde cero?</h2>
                <p className="text-muted-foreground">La guía para principiantes cubre todo lo que necesitas saber antes de mojarte.</p>
              </div>
              <div className="flex gap-4 flex-wrap">
                <Link
                  href="/guia-principiantes"
                  className="ripple-btn inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-7 py-3.5 hover:bg-primary/90 transition-colors"
                >
                  Guía para principiantes
                </Link>
                <Link
                  href="/seguridad"
                  className="inline-flex items-center gap-2 border border-border/60 text-foreground font-medium text-sm px-7 py-3.5 hover:border-primary hover:text-primary transition-colors"
                >
                  Seguridad
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
