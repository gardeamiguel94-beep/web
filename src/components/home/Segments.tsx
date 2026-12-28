"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MouseEvent } from "react";

const cards = [
  { href: "/servicios/", eyebrow: "Para tu casa", title: "Reparaciones y mejoras sin perseguir a nadie.", img: "/img/piso-laminado-tecnico.webp", alt: "Instalador colocando piso laminado" },
  { href: "/condominios/", eyebrow: "Para condominios", title: "Un solo proveedor para las áreas comunes.", img: "/img/velaria-azotea.webp", alt: "Velarias instaladas en una azotea común" },
  { href: "/condominios/#negocios", eyebrow: "Para negocios", title: "Locales y oficinas siempre en orden.", img: "/img/tienda-iluminacion.webp", alt: "Local comercial con iluminación instalada" },
];

function TiltCard({ c }: { c: (typeof cards)[number] }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  return (
    <motion.a
      href={c.href}
      onMouseMove={reduce ? undefined : onMove}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
      style={reduce ? {} : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-ink text-white"
    >
      <Image src={c.img} alt={c.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="duotone object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-7 bottom-7">
        <p className="text-sm font-semibold text-sun">{c.eyebrow}</p>
        <p className="mt-2 text-[28px] font-semibold leading-tight tracking-tight">{c.title}</p>
      </div>
    </motion.a>
  );
}

export default function Segments() {
  return (
    <section className="bg-paper pb-28 md:pb-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => <TiltCard key={c.title} c={c} />)}
        </div>
        <p className="mt-8 text-center text-muted">
          ¿Administras un condominio? <Link href="/condominios/" className="font-semibold text-petrol underline underline-offset-4">Solicita un recorrido</Link>
        </p>
      </div>
    </section>
  );
}
