import type { Metadata } from "next";
import Image from "next/image";
import { ClipboardList, CalendarRange, FileCheck2, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Mantenimiento para condominios y negocios en Querétaro",
  description: "Mantenimiento de áreas comunes, locales y oficinas en Querétaro: reportes centralizados, programa preventivo y evidencia de cada trabajo para el comité o la dirección.",
  alternates: { canonical: "/condominios/" },
};

const benefits = [
  { icon: ClipboardList, t: "Reportes en un solo lugar", d: "Los reportes de residentes o colaboradores llegan a un mismo canal con folio y seguimiento." },
  { icon: CalendarRange, t: "Mantenimiento programado", d: "Calendario preventivo para azoteas, fachadas, bardas, áreas verdes e instalaciones." },
  { icon: FileCheck2, t: "Evidencia para el comité", d: "Cada trabajo se entrega con fotos y checklist para tu reporte de administración." },
  { icon: Users, t: "Un solo proveedor", d: "Plomería, electricidad, pintura, impermeabilización y más, coordinados por una sola persona." },
];

const faqs = [
  { q: "¿Trabajan por evento o con programa mensual?", a: "Ambos. Podemos atender reportes puntuales o armar un programa de mantenimiento a la medida del condominio o negocio." },
  { q: "¿Cómo reciben los reportes?", a: "Por WhatsApp o desde la plataforma de BID, con folio para dar seguimiento." },
  { q: "¿Entregan evidencia para el comité?", a: "Sí, cada trabajo cierra con fotos del antes y el después y un checklist." },
  { q: "¿Hacen recorrido inicial?", a: "Sí. Agenda un recorrido para conocer el inmueble y proponer prioridades." },
];

export default function CondominiosPage() {
  return (
    <>
      <PageHero
        eyebrow="Condominios y negocios"
        title="Áreas comunes, locales y oficinas siempre en orden."
        text="Centralizamos los reportes, programamos el mantenimiento y entregamos evidencia de cada trabajo para tu comité o tu dirección."
        image="/img/pintura-edificio-andamio.webp"
        imageAlt="Técnicos pintando la fachada de un edificio desde un andamio"
        crumbs={[{ href: "/condominios/", label: "Condominios y negocios" }]}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.t} delay={i * 0.08} className="rounded-[28px] border border-line bg-white p-7">
              <b.icon className="text-petrol" size={26} />
              <h2 className="mt-8 text-xl font-semibold tracking-tight">{b.t}</h2>
              <p className="mt-2 text-muted">{b.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section id="negocios" className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-2 md:px-8">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
            <Image src="/img/hidrolavado-estacionamiento.webp" alt="Hidrolavado de bardas en un estacionamiento" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun">Para negocios</p>
            <h2 className="mt-3 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.02] tracking-[-0.04em]">Tu local no puede cerrar por una falla.</h2>
            <p className="mt-5 text-lg text-white/70">Coordinamos trabajos en horarios que no afecten tu operación y te entregamos evidencia para tu control interno.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {["Iluminación", "Pintura", "Hidrolavado", "Plomería", "Electricidad", "Impermeabilización"].map((x) => <li key={x} className="rounded-full border border-white/15 px-3 py-1.5 text-sm">{x}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>
      <Faq items={faqs} />
      <CtaBand title="Agenda un recorrido por tu inmueble." text="Conocemos el lugar, detectamos prioridades y te proponemos un plan." />
    </>
  );
}
