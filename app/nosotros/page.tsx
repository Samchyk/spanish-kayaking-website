'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import SectionReveal from '@/components/ui/SectionReveal'

const VALUES = [
  {
    title: 'Conocimiento honesto',
    body: 'No vendemos nada. Publicamos lo que sabemos y citamos lo que no sabemos. El rigor es el respeto más profundo hacia quien nos lee.',
  },
  {
    title: 'La práctica primero',
    body: 'Escribimos desde la experiencia directa en el agua, no desde la teoría del escritorio. Cada artículo pasa por el filtro de la coherencia con la práctica real.',
  },
  {
    title: 'Acceso abierto',
    body: 'Todo el contenido es gratuito y sin barreras. El canotaje es un deporte que se aprende en comunidad, y la comunidad empieza por compartir el conocimiento.',
  },
  {
    title: 'Respeto al entorno',
    body: 'El agua es el hogar donde practicamos. Promovemos activamente el respeto a los ecosistemas fluviales y marinos, la mínima huella y el canotaje responsable.',
  },
]

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate async send
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <div className="relative bg-card border border-primary/30 p-12 text-center overflow-hidden">
        <div className="absolute inset-0 water-shimmer pointer-events-none" />
        <div className="relative z-10">
          <div className="w-16 h-16 bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-6">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M5 14l6 6L23 8" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="font-serif text-3xl font-bold text-foreground mb-4">Mensaje recibido</h3>
          <p className="text-muted-foreground leading-relaxed max-w-md mx-auto mb-8">
            Gracias por escribirnos, {form.nombre}. Responderemos a <strong className="text-foreground">{form.email}</strong> en los próximos días.
          </p>
          <button
            onClick={() => { setStatus('idle'); setForm({ nombre: '', email: '', asunto: '', mensaje: '' }) }}
            className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Enviar otro mensaje
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="nombre" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Nombre
          </label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            value={form.nombre}
            onChange={handleChange}
            className="bg-muted/30 border border-border/60 text-foreground text-sm px-4 py-3 placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none transition-colors"
            placeholder="Tu nombre"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="bg-muted/30 border border-border/60 text-foreground text-sm px-4 py-3 placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none transition-colors"
            placeholder="tu@email.com"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="asunto" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Asunto
        </label>
        <select
          id="asunto"
          name="asunto"
          required
          value={form.asunto}
          onChange={handleChange}
          className="bg-muted/30 border border-border/60 text-foreground text-sm px-4 py-3 focus:border-primary focus:outline-none transition-colors appearance-none"
        >
          <option value="" disabled>Selecciona un asunto</option>
          <option value="consulta-tecnica">Consulta técnica</option>
          <option value="colaboracion">Propuesta de colaboración</option>
          <option value="correccion">Corrección de contenido</option>
          <option value="sugerencia">Sugerencia de artículo</option>
          <option value="otro">Otro</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="mensaje" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          required
          rows={6}
          value={form.mensaje}
          onChange={handleChange}
          className="bg-muted/30 border border-border/60 text-foreground text-sm px-4 py-3 placeholder:text-muted-foreground/40 focus:border-primary focus:outline-none transition-colors resize-none"
          placeholder="Cuéntanos en qué podemos ayudarte..."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="ripple-btn self-start inline-flex items-center gap-3 bg-primary text-primary-foreground font-semibold text-sm px-8 py-4 hover:bg-primary/90 transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? (
          <>
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Enviando…
          </>
        ) : (
          'Enviar mensaje'
        )}
      </button>
    </form>
  )
}

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="El agua nos une"
        subtitle="Un proyecto nacido del amor al canotaje y de la convicción de que el conocimiento bien explicado transforma la experiencia en el agua."
        image="/images/aguas-tranquilas.png"
        alt="Panorámica de lago en calma al amanecer"
      />

      {/* Mission */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-6">Nuestra misión</p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8 leading-tight">
                  El portal de referencia del canotaje en Argentina
                </h2>
                <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
                  <p>
                    ArgentinaRemo nació de una frustración simple: la mayor parte del conocimiento sobre canotaje estaba disperso, desactualizado o escrito sin amor a la materia. Queríamos cambiar eso.
                  </p>
                  <p>
                    Somos palistas antes que redactores. Cada artículo parte de la experiencia directa en el agua —ríos andinos, lagos patagónicos, los arroyos del Delta— y se contrasta con palistas veteranos de diferentes modalidades y regiones.
                  </p>
                  <p>
                    Nuestro objetivo es que cualquier persona en Argentina que quiera iniciarse en el canotaje, mejorar su técnica o simplemente entender este universo encuentre aquí respuestas claras, honestas y bien fundamentadas.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="h-96 relative overflow-hidden">
                  <Image
                    src="/images/entornos.png"
                    alt="Entornos acuáticos de Argentina"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-card border border-border/40 p-6 hidden md:block">
                  <p className="font-serif text-4xl font-bold text-primary">15+</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">artículos en profundidad</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-surface/30">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="mb-16">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">Valores</p>
              <h2 className="font-serif text-4xl font-bold text-foreground">Lo que nos guía</h2>
            </div>
          </SectionReveal>
          <div className="grid md:grid-cols-2 gap-px bg-border/20">
            {VALUES.map((v, i) => (
              <SectionReveal key={v.title} delay={i * 80}>
                <div className="bg-background p-10 h-full">
                  <h3 className="font-serif text-xl font-bold text-primary mb-4">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{v.body}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-24" id="contacto">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <SectionReveal>
            <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-6">Contacto</p>
                <h2 className="font-serif text-4xl font-bold text-foreground mb-6 leading-tight">
                  Escríbenos
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Para consultas técnicas, propuestas de colaboración, correcciones de contenido o sugerencias de artículos. Leemos todos los mensajes.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href="mailto:info@argentinaremo.com"
                    className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span className="w-px h-4 bg-primary" />
                    info@argentinaremo.com
                  </a>
                </div>
              </div>
              <div>
                <ContactForm />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
