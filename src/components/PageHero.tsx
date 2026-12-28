"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Kinetic, { FadeText } from "./motion/Kinetic";

/**
 * Héroe de página interior: foto real del trabajo de BID a sangre, con un acercamiento
 * lento al hacer scroll, titular animado y texto de entrada.
 */
export default function PageHero({
  kicker,
  title,
  accent = [],
  text,
  image,
  imageAlt = "",
  position = "center",
  crumbs = [],
  children,
  compact = false,
}: {
  kicker?: string;
  title: string;
  accent?: string[];
  text?: string;
  image: string;
  imageAlt?: string;
  position?: string;
  crumbs?: { href: string; label: string }[];
  children?: React.ReactNode;
  compact?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className={`relative flex ${compact ? "min-h-[64svh]" : "min-h-[88svh]"} items-end overflow-hidden bg-ink text-white`}>
      <motion.div className="absolute inset-0" style={reduce ? {} : { scale, y }}>
        <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      </motion.div>
      {/* Degradado para leer el texto sin tapar la foto */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/20 to-transparent" aria-hidden="true" />

      <motion.div style={reduce ? {} : { opacity: fade }} className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-36 md:px-8 md:pb-24">
        {crumbs.length > 0 && (
          <nav aria-label="Ruta" className="mb-8 text-sm text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link>
            {crumbs.map((c) => (
              <span key={c.href}>
                {" "}<span aria-hidden="true">›</span>{" "}
                <Link href={c.href} className="hover:text-white">{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        {kicker && <FadeText onMount className="mb-4 text-lg font-medium text-white/75">{kicker}</FadeText>}
        <Kinetic as="h1" onMount text={title} accent={accent} delay={0.1} className="max-w-5xl text-[clamp(42px,7.2vw,108px)] font-semibold leading-[0.95] tracking-[-0.045em]" />
        {text && (
          <FadeText onMount delay={0.6} className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            {text}
          </FadeText>
        )}
        {children && (
          <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.8 }} className="mt-9">
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
