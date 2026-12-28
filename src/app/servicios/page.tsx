import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { services } from "@/lib/services";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import ProcessSteps from "@/components/ProcessSteps";

export const metadata: Metadata = {
  title: "Servicios de mantenimiento en Querétaro",
  description: "Plomería, impermeabilización, electricidad, pintura, carpintería y pisos, remodelación, velarias e hidrolavado en Querétaro, con cotización por escrito.",
  alternates: { canonical: "/servicios/" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Servicios de mantenimiento para tu inmueble."
        text="Si un problema toca varios oficios, lo coordinamos todo en un solo servicio, con una sola cotización y un solo responsable."
        crumbs={[{ href: "/servicios/", label: "Servicios" }]}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link href={`/servicios/${s.slug}/`} className="group block overflow-hidden rounded-[28px] border border-line bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 640px) 100vw, 33vw" className="duotone object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h2 className="text-2xl font-semibold tracking-tight">{s.name}</h2>
                  <p className="mt-1.5 text-muted">{s.short}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.problems.slice(0, 3).map((p) => <li key={p} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-petrol">{p}</li>)}
                  </ul>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <ProcessSteps />
      <CtaBand title="¿No sabes qué servicio necesitas?" text="Descríbenos lo que ves y nosotros identificamos qué oficio hace falta." />
    </>
  );
}
