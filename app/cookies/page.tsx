import type { Metadata } from "next";
import SectionReveal from "@/components/ui/SectionReveal";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Política de cookies de ArgentinaRemo.com. Qué cookies usamos, para qué y cómo gestionarlas.",
  robots: { index: false },
};

const COOKIE_TABLE = [
  {
    nombre: "cookie-consent",
    tipo: "Técnica",
    finalidad:
      "Almacena tu preferencia de consentimiento de cookies para no mostrarte el aviso en cada visita.",
    duracion: "12 meses",
    propia: true,
  },
  {
    nombre: "_ga, _ga_*",
    tipo: "Analítica",
    finalidad:
      "Google Analytics — registra visitas y comportamiento de navegación de forma anonimizada para mejorar los contenidos.",
    duracion: "2 años",
    propia: false,
  },
  {
    nombre: "_gid",
    tipo: "Analítica",
    finalidad:
      "Google Analytics — distingue usuarios únicos en un período de 24 horas.",
    duracion: "24 horas",
    propia: false,
  },
];

const SECTIONS = [
  {
    title: "¿Qué son las cookies?",
    content:
      "Las cookies son pequeños archivos de texto que los sitios web depositan en tu navegador cuando los visitas. Permiten que el sitio recuerde información sobre tu visita (como tus preferencias de idioma o si ya aceptaste el aviso de cookies) para facilitarte la experiencia en futuras visitas.",
  },
  {
    title: "Cookies que usamos",
    content:
      "Este sitio utiliza únicamente cookies técnicas (necesarias para el funcionamiento) y cookies analíticas (para entender cómo se usa el sitio), siempre previo consentimiento. No usamos cookies publicitarias ni de seguimiento de terceros para fines comerciales.",
  },
  {
    title: "Cookies de terceros",
    content:
      "Las cookies analíticas de Google Analytics son gestionadas por Google LLC. Puedes consultar su política de privacidad en policies.google.com. Tienes la opción de instalar el complemento de inhabilitación de Google Analytics disponible en tools.google.com/dlpage/gaoptout.",
  },
  {
    title: "Cómo gestionar tus cookies",
    content:
      "Puedes gestionar las cookies a través del banner que aparece en tu primera visita. También puedes configurar tu navegador para bloquear o eliminar todas las cookies, aunque esto puede afectar al correcto funcionamiento de algunas funciones del sitio.",
  },
  {
    title: "Más información",
    content:
      "Para cualquier consulta sobre el uso de cookies en este sitio, puedes escribirnos a info@argentinaremo.com. Consulta también nuestra Política de Privacidad para más detalles sobre el tratamiento de datos personales.",
  },
];

export default function CookiesPage() {
  return (
    <main className="py-32 pb-24">
      <div className="max-w-3xl mx-auto px-6 md:px-10">
        <SectionReveal>
          <div className="mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
              Legal
            </p>
            <h1 className="font-serif text-5xl font-bold text-foreground mb-6">
              Política de Cookies
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Información transparente sobre las cookies que utilizamos, para
              qué sirven y cómo puedes controlarlas.
            </p>
          </div>
        </SectionReveal>

        <div className="flex flex-col gap-10">
          {SECTIONS.slice(0, 2).map((s, i) => (
            <SectionReveal key={s.title} delay={i * 40}>
              <section className="border-t border-border/30 pt-8">
                <h2 className="font-serif text-xl font-bold text-foreground mb-4">
                  {s.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {s.content}
                </p>
              </section>
            </SectionReveal>
          ))}

          {/* Cookie table */}
          <SectionReveal>
            <section className="border-t border-border/30 pt-8">
              <h2 className="font-serif text-xl font-bold text-foreground mb-6">
                Detalle de cookies utilizadas
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border/40">
                      {[
                        "Cookie",
                        "Tipo",
                        "Finalidad",
                        "Duración",
                        "Origen",
                      ].map((h) => (
                        <th
                          key={h}
                          className="text-left text-xs font-semibold uppercase tracking-widest text-primary pb-3 pr-4"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COOKIE_TABLE.map((cookie) => (
                      <tr
                        key={cookie.nombre}
                        className="border-b border-border/20"
                      >
                        <td className="py-4 pr-4 font-mono text-foreground align-top">
                          {cookie.nombre}
                        </td>
                        <td className="py-4 pr-4 align-top">
                          <span
                            className={`text-xs font-semibold uppercase tracking-widest px-2 py-0.5 ${
                              cookie.tipo === "Técnica"
                                ? "bg-primary/10 text-primary"
                                : "bg-sand/10 text-sand"
                            }`}
                          >
                            {cookie.tipo}
                          </span>
                        </td>
                        <td className="py-4 pr-4 text-muted-foreground align-top max-w-xs">
                          {cookie.finalidad}
                        </td>
                        <td className="py-4 pr-4 text-muted-foreground align-top whitespace-nowrap">
                          {cookie.duracion}
                        </td>
                        <td className="py-4 text-muted-foreground align-top">
                          {cookie.propia ? "Propia" : "Tercero"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </SectionReveal>

          {SECTIONS.slice(2).map((s, i) => (
            <SectionReveal key={s.title} delay={i * 40}>
              <section className="border-t border-border/30 pt-8">
                <h2 className="font-serif text-xl font-bold text-foreground mb-4">
                  {s.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {s.content}
                </p>
              </section>
            </SectionReveal>
          ))}

          <SectionReveal>
            <div className="border-t border-border/30 pt-8">
              <p className="text-xs text-muted-foreground/60">
                Última actualización. Ver también:{" "}
                <Link
                  href="/privacidad"
                  className="text-primary hover:underline"
                >
                  Política de Privacidad
                </Link>
              </p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </main>
  );
}
