import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt = "",
  crumbs = [],
}: {
  eyebrow: string;
  title: string;
  text?: string;
  image?: string;
  imageAlt?: string;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-end gap-10 px-5 pb-16 pt-32 md:grid-cols-[1.3fr_1fr] md:px-8 md:pb-24 md:pt-40">
        <Reveal>
          {crumbs.length > 0 && (
            <nav aria-label="Ruta" className="mb-6 text-sm text-white/50">
              <Link href="/" className="hover:text-white">Inicio</Link>
              {crumbs.map((c) => (
                <span key={c.href}> <span aria-hidden="true">/</span> <Link href={c.href} className="hover:text-white">{c.label}</Link></span>
              ))}
            </nav>
          )}
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-sun">{eyebrow}</p>
          <h1 className="mt-4 text-[clamp(40px,6.4vw,92px)] font-semibold leading-[0.97] tracking-[-0.045em]">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">{text}</p>}
        </Reveal>
        {image && (
          <Reveal delay={0.15} className="relative aspect-[4/5] overflow-hidden rounded-[28px] md:aspect-[4/5]">
            <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
