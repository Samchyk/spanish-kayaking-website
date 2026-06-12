import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Entornos Acuáticos para el Canotaje en Argentina',
  description:
    'Los mejores ríos, costas, lagos y esteros de Argentina para practicar canotaje. De los Andes patagónicos al Delta del Paraná, de los Esteros del Iberá a Península Valdés.',
}

const ENTORNOS = [
  {
    region: 'Patagonia Andina',
    image: '/images/aguas-bravas.png',
    type: 'Aguas bravas',
    difficulty: 'Grado II — IV',
    season: 'Octubre — Marzo',
    description:
      'El corazón del canotaje de aguas bravas en Argentina. Alimentados por el deshielo de los Andes, los ríos Manso, Aluminé y Limay ofrecen tramos para todos los niveles entre bosques y montañas. El Manso, cerca de Bariloche, es el descenso de referencia, desde tramos familiares hasta el Manso a la frontera.',
    highlights: ['Río Manso (Bariloche) — del Manso Inferior a la frontera', 'Río Aluminé (Neuquén) — bosques de araucarias', 'Río Limay — el Valle Encantado'],
    accent: 'primary',
  },
  {
    region: 'Delta del Paraná y el Tigre',
    image: '/images/entornos.png',
    type: 'Travesía / Aguas tranquilas',
    difficulty: 'Todos los niveles',
    season: 'Todo el año',
    description:
      'A las puertas de Buenos Aires, el Delta es un laberinto de cientos de arroyos y canales entre la selva en galería, perfecto para la travesía y la iniciación. Cuna histórica del remo argentino, ofrece aguas protegidas, vida silvestre y una red infinita de recorridos a pocos minutos de la ciudad.',
    highlights: ['Tigre — punto de partida clásico', 'Arroyos del Delta — circuitos de varios días', 'Reserva de Biosfera Delta del Paraná'],
    accent: 'accent',
  },
  {
    region: 'Lagos Patagónicos',
    image: '/images/aguas-tranquilas.png',
    type: 'Kayak de mar / Travesía',
    difficulty: 'Intermedio — Avanzado',
    season: 'Noviembre — Abril',
    description:
      'Los grandes lagos andinos combinan aguas cristalinas, bosques milenarios y montañas nevadas. El Nahuel Huapi, el Lácar y el Lago Argentino brindan travesías de varios días entre brazos y bahías; este último permite navegar entre témpanos desprendidos de los glaciares.',
    highlights: ['Lago Nahuel Huapi (Bariloche)', 'Lago Lácar (San Martín de los Andes)', 'Lago Argentino — témpanos y glaciares'],
    accent: 'sand',
  },
  {
    region: 'Esteros del Iberá',
    image: '/images/entornos.png',
    type: 'Aguas tranquilas / Naturaleza',
    difficulty: 'Principiantes — Intermedio',
    season: 'Todo el año (evitar el calor extremo)',
    description:
      'En el corazón de Corrientes, uno de los humedales más grandes del mundo. Navegar en kayak entre los embalsados y lagunas del Iberá es la forma más íntima de observar carpinchos, yacarés, ciervos de los pantanos y cientos de especies de aves. Naturaleza pura, sin motor y sin prisa.',
    highlights: ['Laguna Iberá — Colonia Carlos Pellegrini', 'Avistaje de fauna desde el agua', 'Parque Nacional Iberá'],
    accent: 'primary',
  },
  {
    region: 'Cuyo y los Andes Centrales',
    image: '/images/aguas-bravas.png',
    type: 'Aguas bravas',
    difficulty: 'Intermedio — Avanzado',
    season: 'Noviembre — Febrero (deshielo)',
    description:
      'Los ríos de deshielo de Mendoza descienden de las cumbres más altas de América entre cañones de roca desértica. El Río Mendoza, el Atuel y el Diamante ofrecen aguas bravas potentes y técnicas en un paisaje de alta montaña árida, con el Aconcagua como telón de fondo.',
    highlights: ['Río Mendoza — cañón de roca', 'Río Atuel (San Rafael)', 'Río Diamante — deshielo andino'],
    accent: 'accent',
  },
  {
    region: 'Costa Atlántica y Mar Patagónico',
    image: '/images/entornos.png',
    type: 'Kayak de mar',
    difficulty: 'Todos los niveles',
    season: 'Según destino',
    description:
      'Más de 4.700 km de litoral atlántico ofrecen escenarios irrepetibles para el kayak de mar. En Península Valdés se navega entre ballenas francas y lobos marinos; en el Canal Beagle, frente a Ushuaia, entre glaciares y pingüinos en el fin del mundo.',
    highlights: ['Península Valdés (Chubut) — ballenas francas', 'Canal Beagle (Ushuaia) — glaciares', 'Camarones y Bahía Bustamante'],
    accent: 'sand',
  },
]

export default function EntornosPage() {
  return (
    <>
      <PageHero
        eyebrow="Entornos acuáticos"
        title="Argentina desde el agua"
        subtitle="Ríos andinos, lagos patagónicos, el laberinto del Delta y esteros subtropicales. La geografía argentina vista desde la perspectiva del palista."
        image="/images/entornos.png"
        alt="Panorámica de un cañón fluvial argentino desde el agua"
      />

      {/* Intro */}
      <section className="py-20 border-b border-border/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Geografía</p>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                  Una de las geografías acuáticas<br />
                  <em className="italic text-primary">más diversas del mundo</em>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Argentina se extiende desde los humedales subtropicales del norte hasta los canales subantárticos del sur. Más de 4.700 km de costa atlántica, los ríos de deshielo de los Andes, los grandes lagos patagónicos y el inmenso sistema del Paraná-Plata componen un universo de entornos acuáticos sin equivalente en Sudamérica.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['4.700 km', 'de costa atlántica'],
                  ['6.961 m', 'cumbre del Aconcagua'],
                  ['+1.500', 'lagos y embalses'],
                  ['4.880 km', 'del río Paraná'],
                ].map(([n, l]) => (
                  <div key={l} className="bg-card border border-border/30 p-6">
                    <p className="font-serif text-3xl font-bold text-primary">{n}</p>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Entornos */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="flex flex-col gap-16">
            {ENTORNOS.map((e, i) => (
              <SectionReveal key={e.region} delay={i * 60}>
                <article className="grid md:grid-cols-[400px_1fr] gap-0 border border-border/30 overflow-hidden">
                  {/* Image */}
                  <div className={`relative h-64 md:h-auto overflow-hidden ${i % 2 === 1 ? 'md:order-last' : ''}`}>
                    <Image
                      src={e.image}
                      alt={e.region}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                    {/* Region label overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className={`text-xs font-semibold uppercase tracking-widest px-3 py-1 ${
                        e.accent === 'primary' ? 'bg-primary/90 text-primary-foreground' :
                        e.accent === 'accent' ? 'bg-accent/90 text-accent-foreground' :
                        'bg-sand/90 text-background'
                      }`}>
                        {e.type}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="bg-card p-10 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-5">
                      <span className="text-xs text-muted-foreground font-mono border border-border/40 px-3 py-1">{e.difficulty}</span>
                      <span className="text-xs text-muted-foreground font-mono border border-border/40 px-3 py-1">{e.season}</span>
                    </div>
                    <h2 className="font-serif text-3xl font-bold text-foreground mb-4">{e.region}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-8 text-sm">{e.description}</p>
                    <div className="border-t border-border/30 pt-6">
                      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Puntos destacados</p>
                      <ul className="flex flex-col gap-2">
                        {e.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
