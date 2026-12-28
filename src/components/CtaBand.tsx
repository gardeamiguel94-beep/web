"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { whatsappLink } from "@/lib/site";
import Kinetic, { FadeText } from "./motion/Kinetic";

export default function CtaBand({
  title = "¿Algo en tu casa o negocio necesita atención?",
  text = "Cuéntanos qué pasa. Te respondemos con el siguiente paso.",
  image = "/img/g/bg-sellado.webp",
}: {
  title?: string;
  text?: string;
  image?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink text-white">
      <motion.div className="absolute -inset-y-[14%] inset-x-0" style={reduce ? {} : { y }}>
        <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/75" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 py-32 text-center md:px-8 md:py-44">
        <Kinetic text={title} className="text-[clamp(36px,6vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em]" />
        <FadeText delay={0.4} className="mx-auto mt-6 max-w-xl text-lg text-white/75">{text}</FadeText>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/contacto/" className="rounded-full bg-sun px-7 py-4 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">Solicitar servicio</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 px-7 py-4 font-semibold backdrop-blur-sm hover:bg-white/10">Escribir por WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
