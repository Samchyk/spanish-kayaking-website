import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Historia del Canotaje en Argentina',
  description:
    'Del kayak inuit a los canoeros fueguinos y el deporte olímpico. Un recorrido por la historia del canotaje y la canoa en Argentina, desde sus orígenes hasta el presente.',
}

const TIMELINE = [
  {
    year: 'Hace 4.000 años',
    era: 'Orígenes',
    title: 'El kayak inuit',
    body:
      'Los pueblos inuit y yupik del Ártico norteamericano desarrollan el kayak como herramienta de caza y supervivencia. La palabra qajaq en inuktitut significa "barco del cazador". Las embarcaciones se construyen con huesos de ballena y pieles impermeabilizadas de mamíferos marinos.',
    side: 'left',
  },
  {
    year: 'Hace siglos',
    era: 'Pueblos originarios',
    title: 'Los canoeros del canal Beagle',
    body:
      'En el extremo sur del continente, los pueblos yámana (yagán) y kawésqar fueron los navegantes más australes del planeta. Recorrían los canales fueguinos en canoas de corteza de coihue, manteniendo siempre el fuego encendido a bordo. Fueron auténticos pueblos canoeros, una de las raíces más profundas de la cultura del agua en Argentina.',
    side: 'right',
  },
  {
    year: 'Siglo XIX',
    era: 'Europa',
    title: 'El kayak llega al Viejo Mundo',
    body:
      'Exploradores y etnógrafos europeos traen las primeras embarcaciones del Ártico como curiosidades. El escocés John MacGregor funda el Royal Canoe Club en 1866, considerado el primer club de canotaje del mundo. El deporte recreativo comienza a extenderse por el continente.',
    side: 'left',
  },
  {
    year: '1873 — 1910',
    era: 'Argentina',
    title: 'El Delta del Tigre, cuna del remo',
    body:
      'A orillas del Río de la Plata y el laberinto del Delta del Paraná nacen los primeros clubes náuticos del país. El Tigre se convierte en el epicentro del remo y, más tarde, del canotaje argentino. Las islas del Delta, con sus cientos de arroyos, ofrecen el escenario ideal para las primeras travesías organizadas.',
    side: 'right',
  },
  {
    year: '1936',
    era: 'Olímpico',
    title: 'El canotaje llega a los JJOO de Berlín',
    body:
      'El kayak y la canoa de velocidad se incorporan al programa olímpico en los Juegos de Berlín de 1936. El evento internacional cataliza la organización del deporte en todo el mundo. En las décadas siguientes se consolida la Federación Argentina de Canotaje, que ordena la práctica a nivel nacional.',
    side: 'left',
  },
  {
    year: '1970',
    era: 'Tradición',
    title: 'La Regata del Río Negro',
    body:
      'En la Patagonia nace una de las regatas en kayak más largas del mundo: la Regata del Río Negro, que recorre cientos de kilómetros a lo largo de varios días entre Neuquén y Viedma. Convoca cada verano a cientos de palistas en un ambiente que mezcla competición de élite y fiesta popular. Es el punto de encuentro de generaciones de palistas argentinos.',
    side: 'right',
  },
  {
    year: '2018',
    era: 'Argentina',
    title: 'Buenos Aires, sede olímpica',
    body:
      'Los Juegos Olímpicos de la Juventud de Buenos Aires 2018 dan visibilidad al canotaje y acercan el deporte a una nueva generación. Crecen las escuelas en los lagos del sur, los ríos andinos y el Delta, y se moderniza la estructura de clubes y centros de tecnificación.',
    side: 'left',
  },
  {
    year: 'Hoy',
    era: 'Presente',
    title: 'Un deporte para todos',
    body:
      'El canotaje argentino suma decenas de miles de practicantes federados y recreativos. Desde el SUP urbano en el Río de la Plata hasta el slalom de alto rendimiento, pasando por el kayak de mar en Península Valdés y las escuelas de aguas bravas de los Andes, el canotaje en Argentina es más diverso y accesible que nunca.',
    side: 'right',
  },
]

export default function HistoriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Historia"
        title="Del qajaq ártico al deporte olímpico"
        subtitle="Cuatro mil años de relación entre el ser humano, la embarcación y el agua. La historia del canotaje en Argentina."
        image="/images/historia.png"
        alt="Canoas tradicionales a orillas de un río argentino"
      />

      {/* Intro */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
              <div className="sticky top-24">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Contexto</p>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
                  Una historia de <em className="italic text-primary">encuentros</em>
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  La historia del canotaje en Argentina es una historia de encuentros: entre culturas, entre ríos y mares, entre la tradición artesanal y la modernidad deportiva.
                </p>
              </div>
              <div className="relative">
                <div className="h-80 relative overflow-hidden">
                  <Image
                    src="/images/historia.png"
                    alt="Historia del canotaje"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 pb-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-12">Línea del tiempo</p>
          </SectionReveal>
          <div className="relative">
            {/* Center line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border/40 -translate-x-1/2" />

            <div className="flex flex-col gap-12">
              {TIMELINE.map((item, i) => (
                <SectionReveal key={item.year} delay={i * 60} direction={item.side === 'left' ? 'left' : 'right'}>
                  <div
                    className={`relative grid md:grid-cols-2 gap-0 ${
                      item.side === 'right' ? 'md:[&>*:first-child]:order-last' : ''
                    }`}
                  >
                    {/* Content */}
                    <div className={`p-8 md:p-12 bg-card border border-border/30 ${item.side === 'right' ? 'md:mr-8' : 'md:ml-8'}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1">
                          {item.era}
                        </span>
                      </div>
                      <p className="font-serif text-xl font-bold text-foreground mb-1">{item.title}</p>
                      <p className="text-muted-foreground/60 text-sm font-mono mb-4">{item.year}</p>
                      <p className="text-muted-foreground leading-relaxed text-sm">{item.body}</p>
                    </div>

                    {/* Spacer for alternating layout */}
                    <div className="hidden md:block" />

                    {/* Center dot */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-primary border-2 border-background" />
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
