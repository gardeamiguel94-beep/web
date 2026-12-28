"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Kinetic from "@/components/motion/Kinetic";

const cols = [
  [
    { src: "/img/pintura-edificio-andamio.webp", alt: "Pintura de fachada de edificio con andamio", tag: "Pintura de fachada", state: "En proceso" },
    { src: "/img/carpinteria-gabinetes.webp", alt: "Gabinetes de madera instalados", tag: "Carpintería", state: "Terminado" },
  ],
  [
    { src: "/img/termografia-humedad.webp", alt: "Cámara térmica revisando humedad en un baño", tag: "Revisión de humedad", state: "Diagnóstico" },
    { src: "/img/tienda-iluminacion.webp", alt: "Local comercial con iluminación instalada", tag: "Iluminación de local", state: "Terminado" },
  ],
  [
    { src: "/img/tecnico-interior.webp", alt: "Técnico revisando un muro interior", tag: "Revisión en sitio", state: "Diagnóstico" },
    { src: "/img/recamara-terminada.webp", alt: "Recámara terminada con piso nuevo", tag: "Remodelación", state: "Terminado" },
  ],
];
const stateColor: Record<string, string> = {
  "En proceso": "bg-sun text-ink",
  Terminado: "bg-[#dff5e8] text-[#16613a]",
  Diagnóstico: "bg-mist text-petrol",
};

export default function EvidenceWall() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const ys = [y1, y2, y1];

  return (
    <section ref={ref} className="overflow-hidden bg-ink py-28 text-white md:py-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p className="text-lg font-medium text-sun">Evidencia</p>
          <Kinetic text="Cada trabajo deja huella. Literal." className="mt-3 text-[clamp(34px,5vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <p className="mt-5 text-lg text-white/65">Fotografiamos el antes, el proceso y el después de cada servicio. Así sabes exactamente qué se hizo y por qué.</p>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {cols.map((col, c) => (
            <motion.div key={c} style={reduce ? {} : { y: ys[c] }} className={`flex flex-col gap-4 md:gap-6 ${c === 2 ? "hidden md:flex" : ""}`}>
              {col.map((p) => (
                <figure key={p.src} className="group overflow-hidden rounded-3xl bg-white/5">
                  <div className="relative aspect-[3/4]">
                    <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
                    <span className="font-medium">{p.tag}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${stateColor[p.state]}`}>{p.state}</span>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
