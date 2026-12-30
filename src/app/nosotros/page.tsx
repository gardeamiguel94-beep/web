import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import Kinetic, { FadeText } from "@/components/motion/Kinetic";
import ScrollMarquee from "@/components/motion/ScrollMarquee";
import Underline from "@/components/motion/Underline";
import RotatingWord from "@/components/motion/RotatingWord";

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

const timeline = [
  { when: "Septiembre 2025", t: "Empezamos con pólizas para condominios", d: "Comenzamos la integración tecnológica con el objetivo de ofrecer pólizas de mantenimiento a condominios." },
  { when: "Lo que descubrimos", t: "La gente quería todo en un solo lugar", d: "Vimos la necesidad de una plataforma que integrara la solicitud, la idea, el seguimiento y los precios claros." },
  { when: "Hoy", t: "Una plataforma para clientes y técnicos", d: "Construimos BID OS para que cualquier persona pueda pedir, cotizar y seguir su obra. Nosotros somos sus primeros usuarios." },
];

const oficios = [
  ["Plomeros", "Electricistas", "Pintores", "Impermeabilizadores", "Carpinteros"],
  ["Instaladores de piso", "Albañiles", "Herreros", "Jardineros", "Tablaroqueros", "Técnicos de velarias"],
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
        text="Somos BID Soluciones Integrales, en Querétaro. Una plataforma que integra el mantenimiento de tu inmueble de principio a fin: desde la solicitud hasta el cierre, con precios claros."
        image="/img/g/bg-corte.webp"
        imageAlt="Técnico de BID cortando piso laminado"
        crumbs={[{ href: "/nosotros/", label: "Nosotros" }]}
      />

      <section className="bg-paper py-24 md:py-36">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2 className="text-[clamp(34px,5.4vw,80px)] font-semibold leading-[1.02] tracking-[-0.045em]">
            Ya pides tu <RotatingWord words={["transporte", "comida", "medicina", "flores"]} className="text-petrol" />
            <br />
            desde una app.
          </h2>
          <Kinetic text="¿Y el mantenimiento de tu casa?" className="mt-2 text-[clamp(34px,5.4vw,80px)] font-semibold leading-[1.02] tracking-[-0.045em] text-muted" />
          <FadeText className="mt-10 max-w-3xl text-xl leading-relaxed text-ink/80 md:text-2xl">
            Todas las industrias se están actualizando, pero el mantenimiento seguía funcionando como siempre: sin precios claros, sin seguimiento y sin saber quién llega. BID nace de la necesidad de una infraestructura integral para resolverlo.
          </FadeText>
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Cómo llegamos aquí" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {timeline.map((t, i) => (
              <Reveal key={t.when} delay={i * 0.12} className="rounded-[28px] bg-white/[0.06] p-8">
                <li className="list-none">
                  <p className="text-lg font-semibold text-sun">{t.when}</p>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-tight">{t.t}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-white/70">{t.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8">
          <Reveal className="rounded-[28px] bg-mist p-9">
            <h3 className="text-[clamp(26px,3vw,40px)] font-semibold leading-[1.05] tracking-[-0.035em]">Para quien necesita el servicio</h3>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">Una sola plataforma desde la solicitud y la idea hasta el seguimiento, con precios claros: conoces las etapas y lo que cuesta cada una antes de empezar.</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] bg-petrol p-9 text-white">
            <h3 className="text-[clamp(26px,3vw,40px)] font-semibold leading-[1.05] tracking-[-0.035em]">Para quien hace el trabajo</h3>
            <p className="mt-4 text-lg leading-relaxed text-white/80">Herramientas para que los técnicos profesionalicen su trabajo, generen sus cotizaciones y den seguimiento. Queremos <Underline>dignificar el oficio</Underline>.</p>
          </Reveal>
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
