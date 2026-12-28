"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const text =
  "El problema no es encontrar a alguien que arregle. Es que llegue cuando dijo, que el precio tenga explicación y que la reparación no se repita. Por eso en BID una sola persona coordina todo, te cotiza por escrito y documenta cada paso hasta cerrar.";

function Word({ w, range, progress }: { w: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{w}</motion.span>;
}

// Las palabras se "encienden" al hacer scroll
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const words = text.split(" ");
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-32 md:px-8 md:py-44">
        <p ref={ref} className="text-[clamp(28px,4.6vw,64px)] font-semibold leading-[1.12] tracking-[-0.03em] text-ink">
          {reduce
            ? text
            : words.map((w, i) => <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
        </p>
      </div>
    </section>
  );
}
