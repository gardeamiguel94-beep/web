import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site, indexable } from "@/lib/site";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import JsonLd from "@/components/JsonLd";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mantenimiento de inmuebles en Querétaro | BID Soluciones Integrales",
    template: "%s | BID Soluciones Integrales",
  },
  description:
    "Mantenimiento, reparación e instalación para casas, condominios y negocios en Querétaro. Un solo responsable que coordina, cotiza por escrito y documenta cada servicio.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: site.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "BID Soluciones Integrales" }],
  },
  icons: { icon: "/brand/bid-isotipo.svg" },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#04202b" };

const org = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/bid-logo.svg`,
  image: `${site.url}/og.jpg`,
  slogan: site.tagline,
  telephone: site.phone,
  areaServed: { "@type": "City", name: "Querétaro" },
  address: { "@type": "PostalAddress", addressLocality: "Querétaro", addressRegion: "Qro.", addressCountry: "MX" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-screen">
        <JsonLd data={org} />
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-sun focus:text-ink focus:px-4 focus:py-2 focus:rounded-lg">
          Saltar al contenido
        </a>
        <SmoothScroll />
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
