"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export type Shot = { src: string; alt: string; note?: string };

/** Galería de fotos reales en mosaico; al tocar una se abre en grande. */
export default function Gallery({ shots, title, text }: { shots: Shot[]; title?: string; text?: string }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((v) => (v === null ? v : (v + 1) % shots.length));
      if (e.key === "ArrowLeft") setOpen((v) => (v === null ? v : (v - 1 + shots.length) % shots.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, shots.length]);

  return (
    <section className="bg-ink py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {title && <h2 className="max-w-3xl text-[clamp(32px,4.4vw,60px)] font-semibold leading-[1] tracking-[-0.04em]">{title}</h2>}
        {text && <p className="mt-4 max-w-2xl text-lg text-white/65">{text}</p>}
        <div className="mt-12 columns-2 gap-3 md:columns-3 md:gap-4">
          {shots.map((s, i) => (
            <motion.button
              type="button"
              key={s.src}
              onClick={() => setOpen(i)}
              initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative mb-3 block w-full overflow-hidden rounded-2xl md:mb-4"
              aria-label={`Ver foto: ${s.alt}`}
            >
              <Image src={s.src} alt={s.alt} width={900} height={1200} sizes="(max-width: 768px) 50vw, 33vw" className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              {s.note && (
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">{s.note}</span>
              )}
            </motion.button>
          ))}
        </div>
        <p className="mt-6 text-sm text-white/45">Fotos de trabajos realizados por el equipo de BID.</p>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={shots[open].alt}
          >
            <motion.div key={open} initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative h-[82vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
              <Image src={shots[open].src} alt={shots[open].alt} fill sizes="90vw" className="object-contain" />
            </motion.div>
            <p className="absolute bottom-6 left-1/2 w-[90%] -translate-x-1/2 text-center text-sm text-white/80">{shots[open].alt}</p>
            <button type="button" aria-label="Cerrar" onClick={() => setOpen(null)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 hover:bg-white/20"><X /></button>
            <button type="button" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + shots.length) % shots.length); }} className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20"><ChevronLeft /></button>
            <button type="button" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % shots.length); }} className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
