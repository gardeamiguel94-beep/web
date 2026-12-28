"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { whatsappLink } from "@/lib/site";

const words = ["Mantenimiento.", "Coordinado.", "Documentado."];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // El video crece hasta ocupar la pantalla, como en las presentaciones de Apple
  const scale = useTransform(scrollYProgress, [0, 0.55], [0.82, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.55], [36, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.4], [0, -120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0.45, 0.7], [0, 1]);

  return (
    <section ref={ref} className="relative bg-ink text-white" style={{ height: reduce ? "auto" : "210vh" }}>
      <div className={`${reduce ? "" : "sticky top-0"} flex min-h-screen flex-col overflow-hidden`}>
        <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
        <motion.div style={reduce ? {} : { y: titleY, opacity: titleOpacity }} className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-32 md:px-8 md:pt-36">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 text-sm font-medium text-white/70"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-sun" aria-hidden="true" />
            Casas, condominios y negocios en Querétaro
          </motion.p>
          <h1 className="mt-5 text-[clamp(44px,9vw,128px)] font-semibold leading-[0.95] tracking-[-0.045em]">
            {words.map((w, i) => (
              <motion.span
                key={w}
                className={`block ${i === 2 ? "text-sun" : ""}`}
                initial={reduce ? false : { opacity: 0, y: 60, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
            ))}
          </h1>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
              Un solo responsable para tu inmueble: revisa, te cotiza por escrito, coordina al técnico y te deja evidencia de cada paso.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contacto/" className="rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
                Solicitar servicio
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={reduce ? {} : { scale, borderRadius: radius }}
          className="relative mx-auto mt-12 aspect-video w-full max-w-[1400px] origin-top overflow-hidden md:mt-16"
        >
          <video
            className="h-full w-full object-cover"
            src="/media/bid-trabajo.mp4"
            poster="/media/bid-trabajo-poster.webp"
            autoPlay={!reduce}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Técnicos de BID instalando piso laminado y sellando zoclos"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" aria-hidden="true" />
          <motion.p
            style={reduce ? {} : { opacity: captionOpacity }}
            className="absolute bottom-6 left-6 right-6 max-w-3xl text-[clamp(22px,3.4vw,48px)] font-semibold leading-tight tracking-tight md:bottom-12 md:left-12"
          >
            Trabajo real de nuestro equipo. <span className="text-white/60">Sin modelos ni fotos de catálogo.</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
