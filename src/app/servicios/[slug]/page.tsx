import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, X, ArrowUpRight, Home, Building2, Store, Lightbulb } from "lucide-react";
import { services, getService } from "@/lib/services";
import { extras } from "@/lib/services-extra";
import { site, whatsappLink } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import StepsLine from "@/components/StepsLine";
import Gallery from "@/components/Gallery";
import JsonLd from "@/components/JsonLd";
import Kinetic, { FadeText } from "@/components/motion/Kinetic";
import ScrollMarquee from "@/components/motion/ScrollMarquee";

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

const whoIcon = { Casa: Home, Condominio: Building2, Negocio: Store };

export default async function ServicePage({ params }: PageProps<"/servicios/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  const x = extras[slug];
  if (!s || !x) notFound();
  const related = s.related.map(getService).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[];

  return (
    <>
      <PageHero
        kicker={x.kicker}
        title={s.name}
        text={s.answer}
        image={x.hero}
        imageAlt={s.imageAlt}
        position={x.heroPosition}
        crumbs={[{ href: "/servicios/", label: "Servicios" }, { href: `/servicios/${s.slug}/`, label: s.name }]}
      >
        <div className="flex flex-wrap gap-3">
          <Link href={`/contacto/?servicio=${encodeURIComponent(s.name)}`} className="rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03]">Solicitar {s.name.toLowerCase()}</Link>
          <a href={whatsappLink(`Hola BID, necesito ${s.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 px-6 py-3.5 font-semibold backdrop-blur-sm hover:bg-white/10">Mandar fotos por WhatsApp</a>
        </div>
      </PageHero>

      {/* Explicación + señales */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-[1.15fr_0.85fr] md:px-8">
          <div>
            <Kinetic text={x.intro[0]} className="text-[clamp(26px,3.2vw,42px)] font-semibold leading-[1.15] tracking-[-0.03em]" stagger={0.025} />
            {x.intro.slice(1).map((p) => (
              <FadeText key={p} delay={0.2} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{p}</FadeText>
            ))}
          </div>
          <Reveal className="self-start rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-40px_rgba(4,32,43,0.4)] md:p-9">
            <h2 className="text-2xl font-semibold tracking-tight">Señales para pedir revisión</h2>
            <ul className="mt-6 space-y-4">
              {s.signals.map((sg) => (
                <li key={sg} className="flex gap-3 text-[17px] leading-snug">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sun" aria-hidden="true" />
                  {sg}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Lo que la gente busca, en movimiento */}
      <section className="bg-paper pb-10 text-petrol">
        <ScrollMarquee rows={[s.problems.slice(0, Math.ceil(s.problems.length / 2)), s.problems.slice(Math.ceil(s.problems.length / 2))]} />
      </section>

      {/* Causas */}
      <section className="bg-mist py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Por qué pasa" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <FadeText className="mt-4 max-w-2xl text-lg text-muted">Las causas más comunes que encontramos. Por eso revisamos antes de cotizar: si solo se atiende el síntoma, el problema regresa.</FadeText>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {s.causes.map((c, i) => (
              <Reveal key={c} delay={(i % 2) * 0.1} className="rounded-3xl bg-white p-7 text-xl font-medium leading-snug tracking-tight">{c}</Reveal>
            ))}
          </div>
        </div>
      </section>

      <StepsLine title={`Cómo atendemos ${s.name.toLowerCase()}`} intro="Un solo responsable de principio a fin, con cada paso documentado." steps={x.process} />

      <Gallery shots={x.gallery} title={`${s.name}: trabajo real`} text="Fotos de nuestro equipo en obra. Toca cualquiera para verla en grande." />

      {/* Para quién */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Casos que atendemos" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {x.cases.map((c, i) => {
              const Icon = whoIcon[c.who];
              return (
                <Reveal key={c.who} delay={i * 0.1} className="rounded-[28px] border border-line bg-white p-8">
                  <Icon className="text-petrol" size={28} />
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight">{c.who}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-muted">{c.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alcance */}
      <section className="bg-ink py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Qué incluye y qué no" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Reveal className="rounded-[28px] bg-white/[0.06] p-8">
              <h3 className="text-xl font-semibold">Incluye</h3>
              <ul className="mt-6 space-y-3.5">
                {s.includes.map((i) => <li key={i} className="flex gap-3 text-[17px]"><Check className="mt-0.5 shrink-0 text-sun" size={20} />{i}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[28px] bg-white/[0.06] p-8">
              <h3 className="text-xl font-semibold">No incluye</h3>
              <ul className="mt-6 space-y-3.5 text-white/75">
                {s.excludes.map((i) => <li key={i} className="flex gap-3 text-[17px]"><X className="mt-0.5 shrink-0 text-white/40" size={20} />{i}</li>)}
              </ul>
              <h3 className="mt-10 text-xl font-semibold">Qué mueve el precio</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.priceFactors.map((p) => <li key={p} className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-white/85">{p}</li>)}
              </ul>
              <p className="mt-6 text-sm text-white/55">Cada cotización se entrega por escrito, con alcance y condiciones, antes de iniciar, y tiene vigencia de 7 días.</p>
              <Link href="/garantia/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 text-sm font-semibold text-ink"><Check size={16} />{site.warranty}</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Prevención */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
          <div>
            <Lightbulb className="text-[#c9a100]" size={30} />
            <Kinetic text="Para que no se repita" className="mt-6 text-[clamp(32px,4vw,54px)] font-semibold leading-[1.02] tracking-[-0.04em]" />
          </div>
          <ul className="space-y-4">
            {x.prevention.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <li className="list-none border-b border-line pb-5 text-xl leading-snug tracking-tight md:text-2xl">{p}</li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Relacionados */}
      <section className="bg-mist py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em]">Muchas veces van juntos</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/servicios/${r.slug}/`} className="group relative block aspect-[16/11] overflow-hidden rounded-3xl bg-ink text-white">
                <Image src={extras[r.slug]?.hero ?? r.image} alt={r.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-5 left-5 right-12 text-2xl font-semibold">{r.name}</span>
                <span className="absolute bottom-5 left-5 right-5 translate-y-full pt-9 text-sm text-white/75 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{r.short}</span>
                <ArrowUpRight className="absolute right-5 top-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Faq items={s.faqs} title={`Preguntas sobre ${s.name.toLowerCase()}`} />
      <CtaBand title={`¿Necesitas ${s.name.toLowerCase()}?`} text="Mándanos fotos del problema y te decimos el siguiente paso." image={x.hero} />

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
    </>
  );
}
