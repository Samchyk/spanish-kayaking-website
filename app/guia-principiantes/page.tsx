import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

export const metadata: Metadata = {
  title: 'Guía para Principiantes de Canotaje',
  description:
    'Todo lo que necesitas saber para empezar en el canotaje: primeras clases, qué equipo conseguir, cómo elegir modalidad y dónde practicar en Argentina.',
}

const STEPS = [
  {
    n: '1',
    title: 'Haz una clase introductoria',
    body: 'Antes de comprar ningún equipo, apúntate a una clase de iniciación en un club o escuela homologada. Una o dos horas en el agua con un monitor te darán la perspectiva real de lo que el canotaje implica y qué modalidad te atrae más.',
    action: 'Lo que aprendes: postura básica, palada de tracción y cómo entrar y salir del kayak.',
  },
  {
    n: '2',
    title: 'Elige tu modalidad',
    body: 'El canotaje incluye aguas bravas, kayak de mar, velocidad, SUP y más. Tu elección depende de qué tipo de naturaleza tienes cerca y qué tipo de experiencia buscas: adrenalina, tranquilidad, competición o exploración.',
    action: 'Consulta nuestra página de modalidades para entender las diferencias.',
  },
  {
    n: '3',
    title: 'Únete a un club local',
    body: 'La Federación Argentina de Canotaje (FAC) y las federaciones provinciales reúnen a los clubes federados de todo el país. Un club te da acceso a material, monitores, compañeros y progresión segura. La licencia federativa también cubre el seguro de accidentes.',
    action: 'Busca tu club en la Federación Argentina de Canotaje (FAC).',
  },
  {
    n: '4',
    title: 'Consigue el equipo básico',
    body: 'En los primeros meses no necesitas comprar kayak propio. Los clubs tienen material para socios. Lo primero que sí vale la pena tener es ropa técnica (no de algodón), escarpines de neopreno y gafas de sol polarizadas.',
    action: 'El equipo mínimo: ropa técnica, escarpines, gafas, protección solar.',
  },
  {
    n: '5',
    title: 'Aprende las normas de seguridad',
    body: 'El chaleco salvavidas siempre puesto, nunca solo en aguas desconocidas, compartir la ruta con alguien en tierra. Estas tres normas básicas cubren la mayoría de los riesgos. El conocimiento previene accidentes.',
    action: 'Lee nuestra guía de seguridad completa.',
  },
  {
    n: '6',
    title: 'Practica con consistencia',
    body: 'El canotaje mejora rápidamente con práctica regular. Dos sesiones semanales durante los primeros meses transforman la torpeza inicial en confianza real. La progresión técnica tiene una curva rápida al principio que se vuelve gradual con el tiempo.',
    action: 'Objetivo en los primeros 3 meses: palada eficiente + seguridad básica.',
  },
]

const FAQS = [
  {
    q: '¿Necesito saber nadar para practicar canotaje?',
    a: 'Saber nadar es recomendable pero no imprescindible para modalidades recreativas. El chaleco salvavidas te mantiene a flote en caso de volteo. Sin embargo, para aguas bravas o kayak de mar, saber nadar es obligatorio para practicar con seguridad.',
  },
  {
    q: '¿Cuántos años hay que tener para empezar?',
    a: 'El canotaje no tiene límite inferior de edad con supervisión adulta. Muchos clubs tienen programas para niños desde los 6-7 años. En adultos mayores, el canotaje recreativo es una de las actividades físicas más recomendadas por su bajo impacto articular.',
  },
  {
    q: '¿Es peligroso el canotaje?',
    a: 'El canotaje recreativo en aguas tranquilas tiene un perfil de riesgo similar al de la bicicleta. Las modalidades de aguas bravas implican riesgos mayores que se gestionan con técnica, equipo adecuado y progresión responsable. La mayoría de los accidentes ocurren por imprudencia, no por dificultad.',
  },
  {
    q: '¿Cuánto cuesta empezar?',
    a: 'Una clase introductoria tiene un costo accesible, que varía según el club y la duración. La cuota anual de un club suele ser moderada e incluye el acceso al material. Comprar un kayak propio nuevo puede ir desde unos pocos cientos de dólares (polietileno básico) hasta varios miles para modelos de rendimiento.',
  },
  {
    q: '¿Qué forma física se necesita para empezar?',
    a: 'El canotaje recreativo es accesible con una condición física normal. No se requiere fuerza especial para empezar; la técnica eficiente es mucho más importante que la fuerza bruta. Con el tiempo, el cuerpo se adapta específicamente a los movimientos del canotaje.',
  },
  {
    q: '¿Puedo practicar en cualquier época del año?',
    a: 'En Argentina, el canotaje se puede practicar durante todo el año. En invierno, el neopreno o drysuit y la elección de entornos protegidos permiten la práctica segura. En verano, el control de la exposición solar y la hidratación son los aspectos más importantes.',
  },
]

export default function GuiaPrincipiantesPage() {
  return (
    <>
      <PageHero
        eyebrow="Para principiantes"
        title="Tu primer viaje sobre el agua"
        subtitle="Cero miedo, cero equipo, cero experiencia. Todo lo que necesitas saber antes de meter la pala en el agua por primera vez."
        image="/images/aguas-tranquilas.png"
        alt="Kayakista principiante en lago tranquilo al amanecer"
      />

      {/* 6 steps */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">El camino</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Seis pasos para empezar bien
              </h2>
            </div>
          </SectionReveal>

          <div className="relative">
            {/* Vertical connector line */}
            <div className="absolute left-[39px] top-10 bottom-10 w-px bg-border/40 hidden md:block" />

            <div className="flex flex-col gap-8">
              {STEPS.map((step, i) => (
                <SectionReveal key={step.n} delay={i * 80}>
                  <div className="flex gap-8 items-start">
                    {/* Number bubble */}
                    <div className="relative flex-shrink-0 w-20 h-20 flex items-center justify-center bg-primary text-primary-foreground font-serif text-3xl font-bold z-10">
                      {step.n}
                    </div>
                    {/* Content */}
                    <div className="flex-1 pb-8 border-b border-border/20 last:border-0">
                      <h3 className="font-serif text-2xl font-bold text-foreground mb-3">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">{step.body}</p>
                      <div className="bg-primary/5 border-l-2 border-primary px-4 py-2">
                        <p className="text-sm text-primary font-medium">{step.action}</p>
                      </div>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="relative h-72 overflow-hidden">
        <Image
          src="/images/hero-main.png"
          alt="Kayakistas novatos aprendiendo en aguas tranquilas"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
        <div className="absolute inset-0 flex items-center px-6 md:px-10">
          <div className="max-w-[1400px] mx-auto w-full">
            <SectionReveal>
              <p className="font-serif text-3xl md:text-4xl font-bold text-foreground max-w-xl">
                El río no juzga el nivel. Solo invita.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Preguntas frecuentes</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                Lo que todo principiante pregunta
              </h2>
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-px bg-border/20">
            {FAQS.map((faq, i) => (
              <SectionReveal key={faq.q} delay={i * 60}>
                <div className="bg-background p-8 h-full">
                  <h3 className="font-serif text-lg font-bold text-foreground mb-4 leading-snug">{faq.q}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Next steps CTA */}
      <section className="py-20 bg-surface/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Técnicas básicas',
                  desc: 'Entiende la biomecánica detrás de cada palada.',
                  href: '/tecnicas',
                  cta: 'Ver técnicas',
                },
                {
                  title: 'Equipamiento',
                  desc: 'Qué necesitas realmente en cada etapa de tu aprendizaje.',
                  href: '/equipamiento',
                  cta: 'Ver equipamiento',
                },
                {
                  title: 'Seguridad',
                  desc: 'Las normas que no se negocian antes de meterte al agua.',
                  href: '/seguridad',
                  cta: 'Ver seguridad',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-card border border-border/30 p-8 flex flex-col gap-4"
                >
                  <h3 className="font-serif text-xl font-bold text-foreground">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{card.desc}</p>
                  <Link
                    href={card.href}
                    className="text-primary text-sm font-semibold flex items-center gap-2 group"
                  >
                    {card.cta}
                    <span className="w-4 h-px bg-current group-hover:w-8 transition-all duration-300" />
                  </Link>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
