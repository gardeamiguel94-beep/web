"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Texto gigante que se desliza de lado mientras haces scroll; dos filas en sentidos opuestos. */
export default function ScrollMarquee({ rows, className = "" }: { rows: string[][]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["5%", "-45%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-45%", "5%"]);
  return (
    <div ref={ref} className={`overflow-hidden py-6 ${className}`} aria-hidden="true">
      {rows.map((row, ri) => (
        <motion.div
          key={ri}
          style={reduce ? {} : { x: ri % 2 ? b : a }}
          className="flex whitespace-nowrap text-[clamp(48px,10vw,150px)] font-semibold leading-[1.05] tracking-[-0.045em]"
        >
          {[...row, ...row, ...row].map((w, i) => (
            <span key={i} className={`mr-[0.5em] ${i % 2 ? "opacity-30" : ""}`}>
              {w}
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
