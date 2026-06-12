import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Equipamiento de Canotaje',
  description:
    'Guía completa de equipamiento para canotaje: kayaks, palas, trajes, chalecos, cascos y todo lo necesario para navegar con comodidad y seguridad.',
}

const CATEGORIES = [
  {
    name: 'La Embarcación',
    accent: 'text-primary',
    borderColor: 'border-primary',
    items: [
      {
        name: 'Kayak de aguas bravas',
        desc: 'Corto (2-3m), ancho y muy maniobrable. Hull de polietileno de alta resistencia. Cubierta de tapa y asiento moldeado con equipos de apoyo en pies y rodillas.',
        detail: 'Material: HDPE / composite',
      },
      {
        name: 'Kayak de mar',
        desc: 'Largo (4.5-6m), estrecho y hidrodinámico. Bodega proa y popa con escotillas estancas. Skeg o timón para navegación con viento.',
        detail: 'Material: fibra de vidrio / kevlar',
      },
      {
        name: 'Kayak de travesía',
        desc: 'Longitud media (3.5-4.5m). El equilibrio entre maniobrabilidad y eficiencia para ríos y aguas abiertas. El más versátil para practicantes polivalentes.',
        detail: 'Material: polietileno / composite',
      },
    ],
  },
  {
    name: 'La Pala',
    accent: 'text-accent',
    borderColor: 'border-accent',
    items: [
      {
        name: 'Pala de aguas bravas',
        desc: 'Hojas anchas y de menor longitud total para reacciones rápidas. Caña reforzada o de material composite. El ángulo entre hojas suele ser de 30-45 grados.',
        detail: 'Longitud: 194-200 cm',
      },
      {
        name: 'Pala de travesía',
        desc: 'Hojas más estrechas y largas para mayor eficiencia en recorridos largos. La pluma entre hojas de 60 grados permite una postura ergonómica.',
        detail: 'Longitud: 210-230 cm',
      },
      {
        name: 'Caña de carbono',
        desc: 'El upgrade más rentable en términos de rendimiento. Reduce significativamente el peso de la pala y la fatiga acumulada en jornadas largas.',
        detail: 'Peso: 700-900 g',
      },
    ],
  },
  {
    name: 'Protección Térmica',
    accent: 'text-sand',
    borderColor: 'border-sand',
    items: [
      {
        name: 'Traje de neopreno',
        desc: 'Imprescindible cuando la temperatura del agua está por debajo de 15°C. El grosor (3mm, 5mm) determina el aislamiento. El traje húmedo permite cierta entrada de agua que el cuerpo calienta.',
        detail: '3mm o 5mm según temperatura',
      },
      {
        name: 'Drysuit (traje seco)',
        desc: 'Impermeable total con cierres en muñecas, tobillos y cuello. Para aguas muy frías (< 10°C) o kayak de mar en invierno. Se combina con ropa interior técnica.',
        detail: 'Para aguas < 10°C',
      },
      {
        name: 'Capa base técnica',
        desc: 'Ropa de polipropileno o merino que aleja la humedad del cuerpo. Se usa bajo neopreno o drysuit. Nunca algodón: el algodón mojado enfría activamente.',
        detail: 'Polipropileno o merino',
      },
    ],
  },
  {
    name: 'Protección y Seguridad',
    accent: 'text-primary',
    borderColor: 'border-primary',
    items: [
      {
        name: 'Chaleco PFD (Personal Flotation Device)',
        desc: 'Chaleco de flotabilidad homologado. Debe estar certificado según la norma EN ISO 12402. Para kayak activo se prefieren los PFD de bajo perfil que permiten movilidad completa.',
        detail: 'Norma EN ISO 12402',
      },
      {
        name: 'Casco',
        desc: 'Obligatorio en aguas bravas. Los cascos de media concha protegen las sienes; los de concha completa añaden protección de la cara para grado IV+. Certificación EN 1385.',
        detail: 'Certificación EN 1385',
      },
      {
        name: 'Protección ocular y solar',
        desc: 'Gafas de sol polarizadas reducen el deslumbramiento del agua y mejoran la lectura de la corriente. Pantallas de factor 50+ para jornadas largas en el agua.',
        detail: 'Factor UV400 + polarizado',
      },
    ],
  },
]

export default function EquipamientoPage() {
  return (
    <>
      <PageHero
        eyebrow="Equipamiento"
        title="El equipo del palista"
        subtitle="Saber qué necesitas, cuándo lo necesitas y por qué. Una guía honesta del equipamiento de canotaje para todos los niveles."
        image="/images/equipamiento.png"
        alt="Equipo de canotaje dispuesto sobre superficie oscura"
      />

      {/* Intro */}
      <section className="py-20 border-b border-border/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  title: 'La regla del nivel',
                  body: 'El equipamiento óptimo depende del nivel, la modalidad y el entorno. No hay un equipo universal: hay el equipo adecuado para tu práctica concreta.',
                },
                {
                  title: 'Seguridad primero',
                  body: 'Antes de invertir en rendimiento, invierte en seguridad. El chaleco y el casco son los componentes que más impacto tienen en el margen de seguridad real.',
                },
                {
                  title: 'Probar antes de comprar',
                  body: 'El kayak es un equipo muy personal. La misma embarcación puede ser perfecta para un palista y completamente inadecuada para otro. Alquila y prueba antes de invertir.',
                },
              ].map((item) => (
                <div key={item.title} className="border-t-2 border-primary/40 pt-6">
                  <h3 className="font-serif text-lg font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Equipment categories */}
      {CATEGORIES.map((cat, ci) => (
        <section
          key={cat.name}
          className={`py-24 ${ci % 2 === 1 ? 'bg-surface/30' : ''}`}
        >
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <SectionReveal>
              <div className="mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-2">Categoría</p>
                <h2 className={`font-serif text-4xl font-bold ${cat.accent}`}>{cat.name}</h2>
              </div>
            </SectionReveal>
            <div className="grid md:grid-cols-3 gap-px bg-border/20">
              {cat.items.map((item, i) => (
                <SectionReveal key={item.name} delay={i * 80}>
                  <div className={`bg-background p-8 h-full flex flex-col border-t-4 ${cat.borderColor}`}>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-3">{item.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{item.desc}</p>
                    <div className="mt-6 pt-4 border-t border-border/30">
                      <span className="text-xs font-mono text-primary/80">{item.detail}</span>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Image break */}
      <section className="relative h-72 overflow-hidden">
        <Image
          src="/images/equipamiento.png"
          alt="Equipamiento de canotaje profesional"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <SectionReveal>
            <p className="font-serif text-3xl md:text-5xl font-bold text-center text-foreground max-w-2xl mx-auto px-6">
              El mejor equipo es el que <em className="italic text-primary">conoces a fondo.</em>
            </p>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
