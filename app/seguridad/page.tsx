import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Seguridad en el Canotaje',
  description:
    'Todo sobre seguridad en canotaje: equipo de protección, normas básicas, planificación de salidas, rescate y primeros auxilios en el agua.',
}

const RULES = [
  {
    n: '01',
    title: 'Nunca salgas solo a aguas desconocidas',
    body: 'La norma más básica y más incumplida. Comparte siempre tu ruta con alguien en tierra y navega con acompañantes hasta que domines perfectamente el tramo.',
    severity: 'critical',
  },
  {
    n: '02',
    title: 'El chaleco se lleva puesto, no a bordo',
    body: 'Un chaleco dentro de la embarcación es inútil en un volteo repentino. El chaleco salvavidas debe estar abrochado en todo momento mientras se está en el agua.',
    severity: 'critical',
  },
  {
    n: '03',
    title: 'Consulta las condiciones antes de salir',
    body: 'Viento, previsión de lluvia en la cuenca, nivel del río, altura del oleaje. Estas variables cambian el nivel de dificultad real de cualquier tramo.',
    severity: 'important',
  },
  {
    n: '04',
    title: 'El traje según la temperatura del agua',
    body: 'La temperatura del agua, no del aire, determina la necesidad de neopreno. Si el agua más el aire suma menos de 50°C, usa neopreno. El choque termal puede incapacitar en segundos.',
    severity: 'important',
  },
  {
    n: '05',
    title: 'Reconoce los tramos antes de navegar',
    body: 'En aguas bravas, observar cada tramo desde la orilla antes de navegarlo es obligatorio para niveles intermedios. No entres nunca en un rápido que no hayas visto desde tierra.',
    severity: 'important',
  },
  {
    n: '06',
    title: 'Practica el rescate antes de necesitarlo',
    body: 'El rescate asistido y la reentrada autónoma deben practicarse en agua tranquila. En el momento de necesitarlos, el sistema nervioso actúa antes que el pensamiento.',
    severity: 'practice',
  },
]

const EQUIPMENT_SAFETY = [
  {
    item: 'Chaleco salvavidas (PFD)',
    desc: 'El equipo de seguridad más importante. Debe estar homologado, ajustado correctamente y en buen estado. Comprueba las cremalleras y hebillas regularmente.',
    mandatory: true,
  },
  {
    item: 'Casco',
    desc: 'Obligatorio en aguas bravas a partir del grado II. Debe cubrir las sienes y la nuca. En kayak de mar, recomendado en zonas de surfeo y acantilados.',
    mandatory: true,
  },
  {
    item: 'Cubierta de tapa (Spray deck)',
    desc: 'Impide la entrada de agua en el kayak. Requiere práctica para sacarla en condiciones de emergencia. No usar en kayak de recreo abierto si no se sabe hacer el roll.',
    mandatory: false,
  },
  {
    item: 'Cuerda de rescate (Throw bag)',
    desc: 'Bolsa de cuerda para lanzar a un palista en dificultades. Imprescindible en aguas bravas para el grupo de seguridad. Requiere práctica de lanzamiento.',
    mandatory: false,
  },
  {
    item: 'Señales visuales',
    desc: 'En kayak de mar: espejo, silbato y luz estroboscópica. Permiten ser localizado en caso de emergencia. La luz estroboscópica debe ser visible a varios kilómetros.',
    mandatory: false,
  },
  {
    item: 'Comunicación',
    desc: 'Teléfono en contenedor estanco, VHF marino para kayak de mar. El teléfono estanco permite llamar al 112 en caso de emergencia.',
    mandatory: false,
  },
]

export default function SeguridadPage() {
  return (
    <>
      <PageHero
        eyebrow="Seguridad"
        title="Navegar con conocimiento"
        subtitle="El canotaje es un deporte seguro para quienes respetan el agua y se preparan bien. La imprudencia, no la dificultad, es el verdadero riesgo."
        image="/images/seguridad.png"
        alt="Kayakista revisando equipo de seguridad antes de entrar al río"
      />

      {/* Rules section */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Normas fundamentales</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Las reglas que no se negocian
              </h2>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-2 gap-px bg-border/20">
            {RULES.map((rule, i) => (
              <SectionReveal key={rule.n} delay={i * 60}>
                <div className={`bg-background p-10 h-full flex gap-6 items-start border-l-4 ${
                  rule.severity === 'critical'
                    ? 'border-l-destructive'
                    : rule.severity === 'important'
                    ? 'border-l-sand'
                    : 'border-l-primary'
                }`}>
                  <span className="font-serif text-5xl font-bold text-border/50 flex-shrink-0 leading-none">{rule.n}</span>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="font-serif text-lg font-bold text-foreground">{rule.title}</h3>
                      {rule.severity === 'critical' && (
                        <span className="text-xs bg-destructive/10 text-destructive px-2 py-0.5 font-semibold uppercase tracking-widest">
                          Crítico
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{rule.body}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="relative h-64 overflow-hidden">
        <Image
          src="/images/aguas-bravas.png"
          alt="Equipo de rescate en acción en río de montaña"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
        <div className="absolute inset-0 flex items-center px-6 md:px-10 max-w-[1400px] mx-auto">
          <SectionReveal>
            <blockquote className="font-serif text-2xl md:text-3xl italic text-foreground max-w-xl">
              &ldquo;El río no perdona la ignorancia, pero siempre recompensa el conocimiento.&rdquo;
            </blockquote>
          </SectionReveal>
        </div>
      </section>

      {/* Equipment */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Equipamiento de seguridad</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Lo que necesitas llevar
              </h2>
            </div>
          </SectionReveal>
          <div className="flex flex-col gap-px bg-border/20">
            {EQUIPMENT_SAFETY.map((eq, i) => (
              <SectionReveal key={eq.item} delay={i * 50}>
                <div className="bg-background hover:bg-surface/40 transition-colors p-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
                  <div className="flex items-center gap-4 md:w-64 flex-shrink-0">
                    <h3 className="font-serif text-lg font-bold text-foreground">{eq.item}</h3>
                    {eq.mandatory && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 font-semibold uppercase tracking-widest whitespace-nowrap">
                        Obligatorio
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{eq.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency info */}
      <section className="py-16 bg-destructive/5 border-y border-destructive/20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-destructive mb-2">Emergencias en Argentina</p>
                <h2 className="font-serif text-3xl font-bold text-foreground">Números de emergencia</h2>
              </div>
              <div className="flex flex-wrap gap-8">
                {[['911', 'Emergencias'], ['106', 'Prefectura Naval'], ['107', 'Emergencia médica']].map(([n, l]) => (
                  <div key={n} className="text-center">
                    <p className="font-mono text-4xl font-bold text-destructive">{n}</p>
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
