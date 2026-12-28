import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/lib/services";
import { extras } from "@/lib/services-extra";
import { generalProcess } from "@/lib/process";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import StepsLine from "@/components/StepsLine";
import ServiceIndexList from "@/components/ServiceIndexList";
import Kinetic, { FadeText } from "@/components/motion/Kinetic";
import RotatingWord from "@/components/motion/RotatingWord";

export const metadata: Metadata = {
  title: "Servicios de mantenimiento en Querétaro",
  description: "Plomería, impermeabilización, electricidad, pintura, carpintería y pisos, remodelación, velarias e hidrolavado en Querétaro, con cotización por escrito y evidencia de cada trabajo.",
  alternates: { canonical: "/servicios/" },
};

const combos = [
  { problem: "Mancha de humedad en el techo", trades: ["Impermeabilización", "Plomería", "Pintura"], text: "Encontramos si viene de la azotea o de una tubería, lo corregimos y dejamos el plafón como estaba." },
  { problem: "Baño que hay que renovar", trades: ["Remodelación", "Plomería", "Electricidad"], text: "Demolición, instalaciones nuevas, recubrimientos y muebles, en el orden correcto." },
  { problem: "Departamento para rentar", trades: ["Pintura", "Carpintería y pisos", "Limpieza"], text: "Lo dejamos listo para entregar con una sola cotización y una fecha de entrega." },
  { problem: "Fachada de edificio", trades: ["Hidrolavado", "Pintura", "Impermeabilización"], text: "Lavado, resanes, pintura con andamio y sellado de pretiles y azotea." },
];

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        kicker="Servicios de mantenimiento en Querétaro"
        title="Todo lo que tu inmueble necesita."
        accent={["necesita"]}
        text="Ocho oficios coordinados por una sola persona. Si un problema toca varios, es un solo servicio, una sola cotización y un solo responsable."
        image="/img/g/bg-piso.webp"
        imageAlt="Técnico de BID cortando piso laminado"
        crumbs={[{ href: "/servicios/", label: "Servicios" }]}
      />

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="mb-12 text-[clamp(30px,4vw,56px)] font-semibold leading-[1.05] tracking-[-0.04em]">
            Elige el oficio
            <br />
            <span className="text-muted">o cuéntanos qué ves: </span>
            <RotatingWord words={["fugas", "goteras", "cortos", "humedad", "salitre", "pisos dañados"]} className="text-petrol" />
          </h2>
          <ServiceIndexList
            items={services.map((s) => ({ slug: s.slug, name: s.name, short: s.short, image: extras[s.slug]?.hero ?? s.image, alt: s.imageAlt }))}
          />
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Casi nunca es un solo oficio." accent={["solo"]} className="max-w-4xl text-[clamp(36px,5.4vw,78px)] font-semibold leading-[0.98] tracking-[-0.045em]" />
          <FadeText className="mt-6 max-w-2xl text-lg text-white/70">
            Una gotera termina en pintura; un baño nuevo necesita plomero, electricista y albañil. Aquí no tienes que buscar a cada uno ni coordinarlos: lo hacemos nosotros.
          </FadeText>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {combos.map((c, i) => (
              <Reveal key={c.problem} delay={(i % 2) * 0.1} className="rounded-[28px] bg-white/[0.06] p-8">
                <h3 className="text-2xl font-semibold tracking-tight">{c.problem}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.trades.map((t) => <li key={t} className="rounded-full bg-sun/15 px-3 py-1 text-sm font-medium text-sun">{t}</li>)}
                </ul>
                <p className="mt-4 text-[17px] leading-relaxed text-white/70">{c.text}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-white/60">
            ¿No sabes qué necesitas? <Link href="/contacto/" className="font-semibold text-white underline underline-offset-4">Descríbenos lo que ves</Link> y lo identificamos nosotros.
          </p>
        </div>
      </section>

      <StepsLine title="Así funciona cualquier servicio" intro="Sea una fuga o una remodelación, el proceso es el mismo y siempre queda documentado." steps={generalProcess} />
      <CtaBand title="¿No sabes qué servicio necesitas?" text="Descríbenos lo que ves y nosotros identificamos qué oficio hace falta." />
    </>
  );
}
