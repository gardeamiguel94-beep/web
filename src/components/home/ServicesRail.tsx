"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

function Card({ s, i }: { s: (typeof services)[number]; i: number }) {
  return (
    <Link
      href={`/servicios/${s.slug}/`}
      className="group relative block h-[min(560px,70vh)] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[28px] bg-ink text-white sm:w-[420px]"
    >
      <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 640px) 80vw, 420px" className="duotone object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" aria-hidden="true" />
      <span className="absolute left-6 top-6 font-mono text-xs text-white/60">0{i + 1}</span>
      <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-sun group-hover:text-ink">
        <ArrowUpRight size={18} />
      </span>
      <div className="absolute inset-x-6 bottom-6">
        <h3 className="text-3xl font-semibold tracking-tight">{s.name}</h3>
        <p className="mt-2 text-[15px] leading-snug text-white/70">{s.short}</p>
      </div>
    </Link>
  );
}

export default function ServicesRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el) return;
      const wide = window.innerWidth >= 768 && !reduce;
      setPinned(wide);
      setDistance(wide ? Math.max(0, el.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);

  return (
    <section ref={section} aria-labelledby="servicios-titulo" className="relative bg-paper" style={{ height: pinned ? `calc(100vh + ${distance}px)` : "auto" }}>
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        <div className="mx-auto mb-10 flex w-full max-w-7xl flex-wrap items-end justify-between gap-4 px-5 md:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-petrol">Servicios</p>
            <h2 id="servicios-titulo" className="mt-3 text-[clamp(34px,5vw,64px)] font-semibold leading-[1] tracking-[-0.04em]">Un equipo para todo tu inmueble.</h2>
          </div>
          <Link href="/servicios/" className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold hover:bg-ink hover:text-white">Ver todos</Link>
        </div>
        <motion.div
          ref={track}
          style={pinned ? { x } : {}}
          className={`flex gap-5 px-5 md:px-8 ${pinned ? "" : "snap-x snap-mandatory overflow-x-auto pb-4 [scrollbar-width:none]"}`}
        >
          {services.map((s, i) => <Card key={s.slug} s={s} i={i} />)}
          <div className="w-1 shrink-0" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
