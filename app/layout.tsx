import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/layout/CookieBanner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#060d16",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Argentina Remo — El Arte del Agua y la Palada",
    template: "%s | Argentina Remo",
  },
  description:
    "Descubre el canotaje en Argentina: técnicas, modalidades, historia, equipamiento y los entornos acuáticos más espectaculares del país, de los Andes al Delta.",
  keywords: [
    "canotaje",
    "kayak",
    "canoa",
    "remo",
    "aguas bravas",
    "aguas tranquilas",
    "Argentina",
    "deporte acuático",
    "palada",
    "ríos",
    "lagos",
  ],
  metadataBase: new URL("https://argentinaremo.com"),
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://argentinaremo.com",
    siteName: "Argentina Remo",
    title: "Argentina Remo — El Arte del Agua y la Palada",
    description:
      "El portal de referencia del canotaje en Argentina. Técnicas, modalidades, historia y guías para todos los niveles.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Argentina Remo",
    description: "El arte del agua y la palada en Argentina.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-AR"
      className={`${inter.variable} ${playfair.variable} bg-background`}
    >
      <body
        className="font-sans antialiased bg-background text-foreground"
        suppressHydrationWarning
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
