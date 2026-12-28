"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import Kinetic from "./motion/Kinetic";

export type Step = { t: string; d: string; get?: string };

/**
 * Proceso en una línea vertical que se va llenando de amarillo con el scroll.
 * Sin numeritos: cada paso se lee por su título.
 */
export default function StepsLine({ title, intro, steps, dark = false }: { title: string; intro?: string; steps: Step[]; dark?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  return (
    <section className={dark ? "bg-ink py-24 text-white md:py-36" : "bg-paper py-24 md:py-36"}>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
        <div className="md:sticky md:top-28 md:self-start">
          <Kinetic text={title} className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          {intro && <p className={`mt-5 max-w-md text-lg ${dark ? "text-white/65" : "text-muted"}`}>{intro}</p>}
        </div>
        <ol ref={ref} className="relative space-y-12 pl-10">
          <span className={`absolute left-[7px] top-2 h-[calc(100%-1rem)] w-[3px] rounded ${dark ? "bg-white/15" : "bg-line"}`} aria-hidden="true" />
          <motion.span
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-[3px] origin-top rounded bg-sun"
            style={reduce ? {} : { scaleY: scrollYProgress }}
            aria-hidden="true"
          />
          {steps.map((s, i) => (
            <motion.li
              key={s.t}
              className="relative list-none"
              initial={reduce ? false : { opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
            >
              <span className={`absolute -left-10 top-1.5 h-[17px] w-[17px] rounded-full border-[3px] ${dark ? "border-ink" : "border-paper"} bg-sun`} aria-hidden="true" />
              <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{s.t}</h3>
              <p className={`mt-2 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{s.d}</p>
              {s.get && (
                <p className={`mt-3 inline-block rounded-xl px-4 py-2 text-[15px] ${dark ? "bg-white/8 text-white/85" : "bg-mist text-petrol"}`}>
                  Recibes: {s.get}
                </p>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
