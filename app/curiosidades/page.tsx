import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Curiosidades del Canotaje',
  description:
    'Los datos más sorprendentes, récords mundiales, hechos históricos y datos curiosos sobre el canotaje y el kayak que quizás no conocías.',
}

const CURIOSIDADES = [
  {
    n: '01',
    category: 'Historia',
    fact: 'La palabra "kayak" tiene 4.000 años de antigüedad',
    detail:
      'Qajaq en inuktitut significa literalmente "barco del cazador". Los kayaks inuit originales se construían con huesos de ballena, madera a la deriva y pieles de foca cosidas impermeabilizadas con grasa de animal. Cada uno se diseñaba a medida para su propietario.',
  },
  {
    n: '02',
    category: 'Récord',
    fact: 'El kayak más rápido del mundo supera los 20 km/h',
    detail:
      'Un K4 (cuatro palistas) de élite en sprint puede alcanzar picos de velocidad de más de 20 km/h en la fase de salida de una carrera de 200 metros. A ritmo de crucero sostenido durante horas, los kayaks de travesía rinden entre 7 y 12 km/h.',
  },
  {
    n: '03',
    category: 'Fisiología',
    fact: 'Una palada eficiente implica más de 30 músculos',
    detail:
      'Desde los flexores plantares en los pies hasta los flexores del carpo en las manos, una palada de tracción completa involucra la práctica totalidad de la musculatura del tronco y las extremidades superiores. Es uno de los deportes más completos desde el punto de vista muscular.',
  },
  {
    n: '04',
    category: 'Olímpico',
    fact: 'Hay más de 16 eventos de canotaje en los Juegos Olímpicos',
    detail:
      'El canotaje olímpico incluye velocidad (sprint en aguas tranquilas), slalom (aguas bravas artificiales) y la reciente inclusión del kayak cross (varias embarcaciones compitiendo simultáneamente por un mismo canal de aguas bravas). Cada modalidad tiene categorías masculinas y femeninas.',
  },
  {
    n: '05',
    category: 'Geografía',
    fact: 'El Río Manso recibe kayakistas de todo el mundo',
    detail:
      'Alimentado por el deshielo de los Andes cerca de Bariloche, el Manso es uno de los descensos de aguas bravas más famosos de Sudamérica. Sus tramos, con grados II a IV, atraen cada temporada a palistas de todo el mundo; el Manso a la frontera incluso cruza hacia la vertiente del Pacífico.',
  },
  {
    n: '06',
    category: 'Ciencia',
    fact: 'El agua tiene una propiedad que el kayak aprovecha: la paradoja del eje',
    detail:
      'En kayaks de aguas bravas, el diseño del rocker (curvatura longitudinal) aprovecha la diferencia de presión entre el agua que pasa por la quilla curva y la que pasa por los cantos. Este efecto permite que kayaks de apenas 2.5 metros giren con una precisión que embarcaciones más largas nunca podrían lograr.',
  },
  {
    n: '07',
    category: 'Cultura',
    fact: 'La Regata del Río Negro es una de las más largas del mundo',
    detail:
      'Celebrada cada verano en la Patagonia desde 1970, la Regata del Río Negro recorre cientos de kilómetros a lo largo de varios días, entre Neuquén y Viedma. Convoca a cientos de participantes —desde atletas de élite hasta aficionados— y es simultáneamente carrera de alto nivel y fiesta popular.',
  },
  {
    n: '08',
    category: 'Física',
    fact: 'El eskimo roll es física aplicada con el cuerpo',
    detail:
      'La mecánica del roll se basa en el principio del torque. La pala crea un momento de fuerza sobre el agua, y la rotación explosiva de la cadera genera un momento opuesto que endereza el kayak. El cuerpo actúa como contrapeso que sigue al kayak, no como motor que lo levanta. Es una lección de biomecánica que los mejores palistas aprenden antes de entenderla teóricamente.',
  },
  {
    n: '09',
    category: 'Biología',
    fact: 'Los humanos reaccionamos biológicamente al agua',
    detail:
      'El neurocientífico Wallace J. Nichols documentó en "Blue Mind" (2014) que la proximidad al agua activa el sistema nervioso parasimpático, reduce el cortisol y aumenta la producción de dopamina y serotonina. El kayak combina este "efecto azul" con el ejercicio físico: una combinación bioquímica de bienestar sin equivalente en deporte de interior.',
  },
  {
    n: '10',
    category: 'Récord',
    fact: 'Scott Donaldson cruzó el Pacífico Norte en kayak en 2019',
    detail:
      'El aventurero Scott Donaldson completó el primer cruce a remo del Pacífico norte (desde Monterey, California hasta Australia) en 209 días y más de 12.000 km. Aunque no era un kayak convencional sino una embarcación de expedición especializada, es uno de los ejemplos de lo que el ser humano puede lograr con una embarcación de paleta y determinación suficiente.',
  },
  {
    n: '11',
    category: 'Naturaleza',
    fact: 'Los kayakistas ven fauna que los senderistas jamás ven',
    detail:
      'El perfil bajo del kayak, su silencio y su capacidad de acceder a zonas inundadas y marismas lo convierten en la plataforma de observación de fauna más discreta que existe. Nutrias, flamencos, águilas pescadoras, focas y delfines reaccionan de forma completamente diferente ante una silueta flotante a nivel del agua que ante una figura de pie en la orilla.',
  },
  {
    n: '12',
    category: 'Tecnología',
    fact: 'Los kayaks olímpicos son obras de ingeniería de materiales',
    detail:
      'Un kayak K1 de élite para velocidad pesa menos de 8 kg con una longitud de 5.2 metros y una anchura de apenas 51 cm en el punto máximo. Se construye con laminados de carbono y kevlar en múltiples capas de distintas orientaciones. El hull se diseña con herramientas de dinámica de fluidos computacional (CFD) para minimizar la resistencia al avance.',
  },
]

export default function CuriosidadesPage() {
  return (
    <>
      <PageHero
        eyebrow="Curiosidades"
        title="Lo que el agua esconde"
        subtitle="Datos sorprendentes, récords, ciencia y cultura que hacen del canotaje un universo más rico de lo que parece desde fuera."
        image="/images/blog-hero.png"
        alt="Vista cenital de kayaks sobre agua turquesa"
      />

      {/* Grid of facts */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Datos</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                12 cosas que quizás no sabías
              </h2>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-px bg-border/20">
            {CURIOSIDADES.map((c, i) => (
              <SectionReveal key={c.n} delay={i * 40}>
                <article className="bg-background hover:bg-surface/40 transition-colors p-10 h-full flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1">
                      {c.category}
                    </span>
                    <span className="font-serif text-5xl font-bold text-border/30 leading-none">{c.n}</span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-foreground leading-snug">{c.fact}</h2>
                  <p className="text-muted-foreground text-sm leading-relaxed">{c.detail}</p>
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
              Sigue explorando
            </h2>
            <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
              El blog tiene artículos en profundidad sobre técnica, historia, filosofía y entornos del canotaje en Argentina.
            </p>
            <Link
              href="/blog"
              className="ripple-btn inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold text-sm px-8 py-4 hover:bg-primary/90 transition-colors"
            >
              Ir al blog
              <span className="w-5 h-px bg-current" />
            </Link>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
