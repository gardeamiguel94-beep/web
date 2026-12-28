import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, X, AlertTriangle, ArrowUpRight } from "lucide-react";
import { services, getService } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import ProcessSteps from "@/components/ProcessSteps";
import JsonLd from "@/components/JsonLd";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `/servicios/${s.slug}/` },
    openGraph: { title: s.title, description: s.description, images: [{ url: s.image }] },
  };
}

export default async function ServicePage({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = s.related.map(getService).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[];

  return (
    <>
      <PageHero
        eyebrow={`${s.name} en ${site.city}`}
        title={s.title.split(":")[0]}
        text={s.answer}
        image={s.image}
        imageAlt={s.imageAlt}
        crumbs={[{ href: "/servicios/", label: "Servicios" }, { href: `/servicios/${s.slug}/`, label: s.name }]}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:px-8">
          <Reveal>
            <h2 className="text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em]">Señales para pedir revisión</h2>
            <ul className="mt-8 space-y-3">
              {s.signals.map((x) => (
                <li key={x} className="flex gap-3 rounded-2xl bg-white p-4 text-[17px]"><AlertTriangle className="mt-0.5 shrink-0 text-[#c9a100]" size={20} />{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em]">Causas más comunes</h2>
            <ul className="mt-8 space-y-3">
              {s.causes.map((x) => (
                <li key={x} className="rounded-2xl border border-line p-4 text-[17px]">{x}</li>
              ))}
            </ul>
            <p className="mt-6 text-muted">Por eso revisamos antes de cotizar: si solo se atiende el síntoma, el problema regresa.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 md:px-8">
          <Reveal className="rounded-[28px] bg-white/5 p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Qué incluye</h2>
            <ul className="mt-6 space-y-3">
              {s.includes.map((x) => <li key={x} className="flex gap-3"><Check className="shrink-0 text-sun" size={20} />{x}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[28px] bg-white/5 p-8">
            <h2 className="text-2xl font-semibold tracking-tight">Qué no incluye</h2>
            <ul className="mt-6 space-y-3 text-white/75">
              {s.excludes.map((x) => <li key={x} className="flex gap-3"><X className="shrink-0 text-white/40" size={20} />{x}</li>)}
            </ul>
            <h3 className="mt-10 text-lg font-semibold">Qué mueve el precio</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.priceFactors.map((x) => <li key={x} className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white/80">{x}</li>)}
            </ul>
            <p className="mt-6 text-sm text-white/50">Cada cotización se entrega por escrito, con alcance y condiciones, antes de iniciar.</p>
          </Reveal>
        </div>
      </section>

      <ProcessSteps title={`Cómo atendemos ${s.name.toLowerCase()}`} />

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em]">También te ayudamos con</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/servicios/${r.slug}/`} className="group relative block aspect-[16/10] overflow-hidden rounded-3xl bg-ink text-white">
                <Image src={r.image} alt={r.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="duotone object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />
                <span className="absolute bottom-5 left-5 text-2xl font-semibold">{r.name}</span>
                <ArrowUpRight className="absolute right-5 top-5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={s.faqs} title={`Preguntas sobre ${s.name.toLowerCase()}`} />
      <CtaBand title={`¿Necesitas ${s.name.toLowerCase()}?`} text="Mándanos fotos del problema y te decimos el siguiente paso." />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${s.name} en ${site.city}`,
          serviceType: s.name,
          description: s.description,
          areaServed: { "@type": "City", name: site.city },
          provider: { "@type": "HomeAndConstructionBusiness", name: site.name, url: site.url },
          url: `${site.url}/servicios/${s.slug}/`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: `${site.url}/` },
            { "@type": "ListItem", position: 2, name: "Servicios", item: `${site.url}/servicios/` },
            { "@type": "ListItem", position: 3, name: s.name, item: `${site.url}/servicios/${s.slug}/` },
          ],
        }}
      />
      <a href={whatsappLink(`Hola BID, necesito ${s.name.toLowerCase()}.`)} className="sr-only">Pedir {s.name} por WhatsApp</a>
    </>
  );
}
