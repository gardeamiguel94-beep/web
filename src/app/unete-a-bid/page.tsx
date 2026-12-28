import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Únete a BID: trabaja como técnico",
  description: "¿Eres plomero, electricista, pintor, carpintero o impermeabilizador en Querétaro? Únete a la red de técnicos de BID.",
  alternates: { canonical: "/unete-a-bid/" },
};

export default function UnetePage() {
  return (
    <>
      <PageHero eyebrow="Únete a BID" title="Tu oficio, con trabajo organizado." text="Buscamos técnicos responsables en Querétaro. Nosotros coordinamos clientes, cotizaciones y seguimiento; tú te enfocas en hacer buen trabajo." image="/img/piso-laminado-instalacion.webp" imageAlt="Técnico instalando piso" crumbs={[{ href: "/unete-a-bid/", label: "Únete a BID" }]} />
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-3 md:px-8">
          {[
            { t: "Trabajo coordinado", d: "Recibes servicios con alcance definido y cliente informado." },
            { t: "Todo en la app", d: "Etapas, checklist y evidencia desde tu celular." },
            { t: "Crecimiento", d: "[Beneficios y requisitos por confirmar con BID.]" },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 0.08} className="rounded-[28px] border border-line bg-white p-7">
              <h2 className="text-xl font-semibold tracking-tight">{x.t}</h2>
              <p className="mt-2 text-muted">{x.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Postúlate como técnico BID." text="Escríbenos con tu oficio y zona de trabajo." />
    </>
  );
}
