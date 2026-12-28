import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "BID Soluciones Integrales: mantenimiento coordinado y documentado para casas, condominios y negocios en Querétaro.",
  alternates: { canonical: "/nosotros/" },
};

const values = [
  { t: "Un solo responsable", d: "Coordinamos oficios, fechas y materiales para que tú no tengas que perseguir a nadie." },
  { t: "Todo por escrito", d: "Cotizaciones claras, con alcance y condiciones, antes de empezar." },
  { t: "Evidencia siempre", d: "Fotos y checklist de cada trabajo. Lo que no se documenta, no se cierra." },
  { t: "Tecnología con criterio", d: "Usamos herramientas propias para ordenar y dar seguimiento; las decisiones las revisa un técnico." },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Tu mantenimiento inteligente."
        text="Somos BID Soluciones Integrales, en Querétaro. Reunimos oficios, coordinación y tecnología para que el mantenimiento de tu inmueble deje de ser un dolor de cabeza."
        image="/img/tecnico-interior.webp"
        imageAlt="Técnico de BID revisando un muro interior"
        crumbs={[{ href: "/nosotros/", label: "Nosotros" }]}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="max-w-4xl text-[clamp(26px,3.4vw,44px)] font-semibold leading-[1.15] tracking-[-0.03em]">
              [HISTORIA DE BID: cómo empezó, quién la fundó, desde cuándo opera y qué la hace distinta. Texto pendiente de confirmar con BID.]
            </p>
          </Reveal>
          <div className="mt-16 grid gap-5 md:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08} className="rounded-[28px] border border-line bg-white p-7">
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
                <h2 className="mt-6 text-xl font-semibold tracking-tight">{v.t}</h2>
                <p className="mt-2 text-muted">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-4 md:px-8">
          {["/img/pintura-exterior-rodillo.webp", "/img/cocina-instalacion.webp", "/img/electricidad-contacto.webp", "/img/piso-laminado-tecnico.webp"].map((src) => (
            <div key={src} className="group relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={src} alt="Equipo de BID trabajando" fill sizes="(max-width: 768px) 100vw, 25vw" className="duotone object-cover" />
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="¿Eres técnico y quieres trabajar con BID?" text="Buscamos personas de oficio responsables. Conoce cómo unirte." />
    </>
  );
}
