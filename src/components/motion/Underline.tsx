"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Subraya una palabra con un trazo amarillo que se dibuja al entrar en pantalla. */
export default function Underline({ children, delay = 0.4 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg className="pointer-events-none absolute -bottom-[0.14em] left-0 h-[0.3em] w-full overflow-visible" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
        <motion.path
          d="M2 14 C 40 4, 90 18, 130 9 S 185 6, 198 11"
          fill="none"
          stroke="#ffcc16"
          strokeWidth="5"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </span>
  );
}
