import type { Metadata } from "next";
import SectionReveal from "@/components/ui/SectionReveal";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de ArgentinaRemo.com. Cómo tratamos tus datos personales, tus derechos y cómo contactarnos.",
  robots: { index: false },
};

const SECTIONS = [
  {
    title: "1. Responsable del tratamiento",
    content: `El responsable del tratamiento de los datos personales recabados a través de este sitio web es ArgentinaRemo.com (en adelante, "nosotros" o "el titular").

Correo electrónico de contacto: info@argentinaremo.com`,
  },
  {
    title: "2. Datos que recabamos",
    content: `Recabamos los siguientes datos personales:

- Datos de contacto (nombre y dirección de correo electrónico) cuando nos escribes a través del formulario de contacto.
- Datos de navegación (dirección IP, tipo de navegador, páginas visitadas, duración de la visita) a través de cookies analíticas, previo consentimiento.

No recabamos datos sensibles ni datos de menores de 14 años.`,
  },
  {
    title: "3. Finalidad del tratamiento",
    content: `Los datos de contacto se usan exclusivamente para responder a tu consulta y no se utilizan para ninguna otra finalidad sin tu consentimiento expreso.

Los datos de navegación se analizan de forma agregada y anonimizada para comprender el uso del sitio y mejorar los contenidos.`,
  },
  {
    title: "4. Base jurídica del tratamiento",
    content: `El tratamiento de los datos de contacto se basa en tu consentimiento explícito al enviar el formulario, conforme a la Ley 25.326 de Protección de los Datos Personales de la República Argentina.

El tratamiento de los datos de navegación se basa igualmente en tu consentimiento a través del banner de cookies.`,
  },
  {
    title: "5. Conservación de los datos",
    content: `Los datos de contacto se conservan durante el tiempo necesario para gestionar tu consulta y, posteriormente, durante el período de prescripción legal de las posibles responsabilidades que pudieran derivarse.

Los datos analíticos anonimizados no tienen plazo de caducidad en su tratamiento agregado.`,
  },
  {
    title: "6. Destinatarios y transferencias internacionales",
    content: `No cedemos tus datos personales a terceros salvo en los siguientes casos:

- Cuando exista obligación legal de hacerlo.
- Proveedores de servicios técnicos que actúan como encargados del tratamiento bajo acuerdo de confidencialidad.

No realizamos transferencias internacionales de datos sin las garantías que exige la Ley 25.326.`,
  },
  {
    title: "7. Tus derechos",
    content: `Tienes derecho a acceder, rectificar, actualizar y suprimir tus datos personales, así como a oponerte a su tratamiento. Puedes ejercerlos escribiéndonos a info@argentinaremo.com.

Tienes derecho a presentar un reclamo ante la Agencia de Acceso a la Información Pública (AAIP), organismo de control de la Ley 25.326, si consideras que el tratamiento de tus datos no es conforme a la normativa vigente.`,
  },
  {
    title: "8. Cambios en esta política",
    content: `Podemos actualizar esta política en cualquier momento. La versión vigente siempre estará disponible en esta página con la fecha de última actualización indicada.
`,
  },
];

export default function PrivacidadPage() {
  return (
    <main className="py-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <SectionReveal>
          <div className="mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
              Legal
            </p>
            <h1 className="font-serif text-5xl font-bold text-foreground mb-6">
              Política de Privacidad
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              En ArgentinaRemo.com nos tomamos en serio la protección de tus
              datos personales. Esta política explica qué datos recabamos, con
              qué finalidad y cuáles son tus derechos al respecto.
            </p>
          </div>
        </SectionReveal>

        <div className="flex flex-col gap-10">
          {SECTIONS.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 40}>
              <section className="border-t border-border/30 pt-8">
                <h2 className="font-serif text-xl font-bold text-foreground mb-4">
                  {s.title}
                </h2>
                <div className="flex flex-col gap-3">
                  {s.content.split("\n\n").map((para, pi) => (
                    <p
                      key={pi}
                      className="text-muted-foreground leading-relaxed text-sm whitespace-pre-line"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            </SectionReveal>
          ))}
        </div>
      </div>
    </main>
  );
}
