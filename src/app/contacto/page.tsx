import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solicitar servicio",
  description: "Solicita un servicio de mantenimiento en Querétaro. Cuéntanos qué pasa y te respondemos con el siguiente paso.",
  alternates: { canonical: "/contacto/" },
};

export default function ContactoPage() {
  return (
    <>
      <PageHero compact kicker="Solicitar servicio" title="Cuéntanos qué necesita tu inmueble." accent={["inmueble."]} text="Mientras más detalle nos des, más rápido te damos el siguiente paso. No pedimos tu dirección completa en este primer contacto." image="/img/g/bg-tecnico.webp" imageAlt="Técnico de BID revisando un muro" position="center 35%" crumbs={[{ href: "/contacto/", label: "Contacto" }]} />
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1.4fr_1fr] md:px-8">
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
          <aside className="space-y-6">
            <div className="rounded-[28px] bg-ink p-8 text-white">
              <h2 className="text-2xl font-semibold tracking-tight">Otros canales</h2>
              <ul className="mt-5 space-y-2 text-white/75">
                <li>WhatsApp y teléfono: <a className="font-semibold text-white" href={`tel:${site.phone}`}>{site.phoneLabel}</a></li>
                {site.email && <li>Correo: {site.email}</li>}
                {site.hours && <li>Horario: {site.hours}</li>}
                <li>Cobertura: {site.areas.join(", ")}</li>
                <li>{site.warranty}</li>
              </ul>
            </div>
            {site.appUrl && (<div className="rounded-[28px] border border-line bg-white p-8">
              <h2 className="text-xl font-semibold tracking-tight">¿Ya eres cliente?</h2>
              <p className="mt-2 text-muted">Consulta tus servicios, cotizaciones y evidencia en tu cuenta.</p>
              <a href={site.appUrl} className="mt-4 inline-block font-semibold text-petrol underline underline-offset-4">Ir a mi cuenta</a>
            </div>)}
          </aside>
        </div>
      </section>
    </>
  );
}
