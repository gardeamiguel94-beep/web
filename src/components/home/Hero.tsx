"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { whatsappLink } from "@/lib/site";
import RotatingWord from "@/components/motion/RotatingWord";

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
        {/* Fondo: foto real, muy oscurecida, para dar textura sin competir con el titular */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image src="/img/g/bg-chispas.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
        </div>
        <motion.div style={reduce ? {} : { y: titleY, opacity: titleOpacity }} className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-32 md:px-8 md:pt-36">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-lg font-medium text-white/75 md:text-xl"
          >
            Para tu <RotatingWord words={["casa", "condominio", "negocio", "oficina"]} className="text-white" /> en Querétaro
          </motion.p>
          <h1 aria-label="Mantenimiento. Coordinado. Documentado." className="mt-5 text-[clamp(44px,9vw,128px)] font-semibold leading-[0.95] tracking-[-0.045em]">
            {words.map((w, i) => (
              <span key={w} className={`block overflow-hidden pb-[0.08em] ${i === 2 ? "text-sun" : ""}`}>
                {[...w].map((ch, c) => (
                  <motion.span
                    key={c}
                    className="inline-block"
                    initial={reduce ? false : { y: "110%", rotate: 8, opacity: 0 }}
                    animate={{ y: "0%", rotate: 0, opacity: 1 }}
                    transition={{ duration: 0.9, delay: 0.2 + i * 0.22 + c * 0.03, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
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
              <Link href="/servicios/" className="rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
                Ver servicios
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
          <HeroVideo autoPlay={!reduce} />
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

/**
 * Video del héroe. Intenta reproducirse solo; si el celular lo bloquea (p. ej. iPhone en
 * modo de bajo consumo), muestra un botón propio que sí lo reproduce al tocarlo.
 */
function HeroVideo({ autoPlay }: { autoPlay: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || !autoPlay) {
      setBlocked(true);
      return;
    }
    v.play().catch(() => setBlocked(true));
  }, [autoPlay]);
  const play = () => {
    ref.current?.play().then(() => setBlocked(false)).catch(() => {});
  };
  return (
    <>
      <video
        ref={ref}
        className="hero-video h-full w-full object-cover"
        src="/media/bid-trabajo.mp4"
        poster="/media/bid-trabajo-poster.webp"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Técnicos de BID instalando piso laminado y sellando zoclos"
        onPlaying={() => setBlocked(false)}
      />
      {blocked && (
        <button
          type="button"
          onClick={play}
          className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white/90 px-5 py-3 font-semibold text-ink shadow-lg backdrop-blur transition-transform hover:scale-105"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
          Ver video
        </button>
      )}
    </>
  );
}
