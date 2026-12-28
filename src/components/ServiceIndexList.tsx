"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";

type Item = { slug: string; name: string; short: string; image: string; alt: string };

/**
 * Lista grande de servicios. En escritorio, al pasar el cursor por un nombre aparece
 * una foto real de ese oficio que sigue al cursor. En celular, tarjetas con foto.
 */
export default function ServiceIndexList({ items }: { items: Item[] }) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 26 });
  const y = useSpring(my, { stiffness: 220, damping: 26 });

  return (
    <div
      className="relative"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setHover(null)}
    >
      <ul className="hidden border-t border-line md:block">
        {items.map((it, i) => (
          <li key={it.slug} className="border-b border-line">
            <Link
              href={`/servicios/${it.slug}/`}
              onMouseEnter={() => setHover(i)}
              className="group flex items-center justify-between gap-6 py-7"
            >
              <span className={`text-[clamp(40px,5.6vw,84px)] font-semibold leading-none tracking-[-0.045em] transition-all duration-500 ${hover !== null && hover !== i ? "opacity-25" : ""} group-hover:translate-x-4`}>
                {it.name}
              </span>
              <span className="flex max-w-xs items-center gap-4 text-right text-muted">
                {it.short}
                <ArrowUpRight className="shrink-0 text-ink transition-transform duration-500 group-hover:rotate-45" size={30} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {!reduce && (
        <motion.div className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block" style={{ x, y }}>
          <AnimatePresence>
            {hover !== null && (
              <motion.div
                key={items[hover].slug}
                initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 3 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -left-36 -top-48 h-[320px] w-[260px] overflow-hidden rounded-3xl shadow-2xl"
              >
                <Image src={items[hover].image} alt="" fill sizes="260px" className="object-cover" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 md:hidden">
        {items.map((it) => (
          <Link key={it.slug} href={`/servicios/${it.slug}/`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-ink text-white">
            <Image src={it.image} alt={it.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-5 bottom-5">
              <h2 className="text-3xl font-semibold tracking-tight">{it.name}</h2>
              <p className="mt-1 text-white/75">{it.short}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
