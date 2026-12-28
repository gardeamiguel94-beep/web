import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import Kinetic, { FadeText } from "@/components/motion/Kinetic";
import ScrollMarquee from "@/components/motion/ScrollMarquee";
import Underline from "@/components/motion/Underline";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "BID Soluciones Integrales: mantenimiento coordinado y documentado para casas, condominios y negocios en Querétaro. Oficios, coordinación y tecnología en un mismo equipo.",
  alternates: { canonical: "/nosotros/" },
};

const values = [
  { t: "Un solo responsable", d: "Coordinamos oficios, fechas y materiales para que tú no tengas que perseguir a nadie." },
  { t: "Todo por escrito", d: "Cotizaciones claras, con alcance y condiciones, antes de empezar." },
  { t: "Evidencia siempre", d: "Fotos y checklist de cada trabajo. Lo que no se documenta, no se cierra." },
  { t: "Tecnología con criterio", d: "Herramientas propias para ordenar y dar seguimiento; las decisiones las revisa un técnico." },
];

const oficios = [
  ["Plomeros", "Electricistas", "Pintores", "Impermeabilizadores", "Carpinteros"],
  ["Instaladores de piso", "Albañiles", "Herreros", "Jardineros", "Técnicos de velarias"],
];

const team = [
  { src: "/img/g/general-1.webp", alt: "Técnico de BID revisando un patio con el cliente" },
  { src: "/img/g/general-2.webp", alt: "Técnico trazando cortes en obra" },
  { src: "/img/g/general-3.webp", alt: "Técnico trabajando en un baño" },
  { src: "/img/g/general-5.webp", alt: "Técnico preparando material en obra" },
  { src: "/img/g/general-6.webp", alt: "Técnico trabajando en altura con escalera" },
  { src: "/img/g/general-7.webp", alt: "Técnico revisando un muro interior" },
  { src: "/img/g/general-9.webp", alt: "Técnico trabajando en una cocina" },
  { src: "/img/g/electricidad-1.webp", alt: "Técnico instalando contactos" },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        kicker="Nosotros"
        title="Tu mantenimiento inteligente."
        accent={["inteligente."]}
        text="Somos BID Soluciones Integrales, en Querétaro. Reunimos oficios, coordinación y tecnología para que el mantenimiento de tu inmueble deje de ser un dolor de cabeza."
        image="/img/g/bg-corte.webp"
        imageAlt="Técnico de BID cortando piso laminado"
        crumbs={[{ href: "/nosotros/", label: "Nosotros" }]}
      />

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-[clamp(30px,4.2vw,58px)] font-semibold leading-[1.08] tracking-[-0.035em]">
            Nacimos para resolver lo que más molesta del mantenimiento: <Underline>no saber</Underline> quién va, cuánto cuesta y si va a quedar bien.
          </h2>
          <div className="mt-12 rounded-3xl border border-dashed border-line bg-white p-7 text-muted">
            Historia de BID pendiente de confirmar con el cliente: cómo empezó, quién la fundó, desde cuándo opera y qué la hace distinta.
          </div>
        </div>
      </section>

      <section className="bg-petrol py-16 text-white">
        <FadeText className="mx-auto max-w-7xl px-5 text-lg text-white/70 md:px-8">Los oficios que coordinamos</FadeText>
        <ScrollMarquee rows={oficios} />
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Cómo trabajamos, en cuatro ideas" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={(i % 2) * 0.1} className="rounded-[28px] border border-line bg-white p-8">
                <h3 className="text-2xl font-semibold tracking-tight">{v.t}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Gallery shots={team} title="El equipo, en obra" text="Las fotos de este sitio son de trabajos reales de BID. Sin modelos ni imágenes de catálogo." />
      <CtaBand title="¿Eres técnico y quieres trabajar con BID?" text="Buscamos personas de oficio responsables. Conoce cómo unirte." image="/img/g/bg-herreria.webp" />
    </>
  );
}
