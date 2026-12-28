"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ElementType, ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Titular que entra palabra por palabra (o letra por letra) desde detrás de una máscara.
 * - mode "words": cada palabra sube; "chars": cada letra sube con un pequeño giro.
 * - accent: palabras (sin signos) que se pintan en amarillo BID.
 * - onMount: anima al cargar (héroes); si no, al entrar en pantalla.
 */
export default function Kinetic({
  text,
  as = "h2",
  mode = "words",
  className = "",
  delay = 0,
  stagger,
  accent = [],
  onMount = false,
}: {
  text: string;
  as?: ElementType;
  mode?: "words" | "chars";
  className?: string;
  delay?: number;
  stagger?: number;
  accent?: string[];
  onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  if (reduce) return <Tag className={className}>{text}</Tag>;

  const step = stagger ?? (mode === "chars" ? 0.025 : 0.07);
  const trigger = onMount
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "-12% 0px" } };

  let n = 0;
  const lines = text.split("\n");
  return (
    <Tag className={className} aria-label={text.replace(/\n/g, " ")}>
      <motion.span aria-hidden="true" className="block" {...trigger}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((word, wi) => {
              const clean = word.replace(/[.,;:¿?¡!]/g, "");
              const hot = accent.includes(clean);
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  {mode === "words" ? (
                    <motion.span
                      className={`inline-block ${hot ? "text-sun" : ""}`}
                      variants={{
                        hidden: { y: "110%", rotate: 4 },
                        show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease, delay: delay + n++ * step } },
                      }}
                    >
                      {word}
                    </motion.span>
                  ) : (
                    [...word].map((ch, ci) => (
                      <motion.span
                        key={ci}
                        className={`inline-block ${hot ? "text-sun" : ""}`}
                        variants={{
                          hidden: { y: "105%", opacity: 0 },
                          show: { y: "0%", opacity: 1, transition: { duration: 0.7, ease, delay: delay + n++ * step } },
                        }}
                      >
                        {ch}
                      </motion.span>
                    ))
                  )}
                  {wi < line.split(" ").length - 1 && <span className="inline-block">&nbsp;</span>}
                </span>
              );
            })}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Párrafo que aparece con un leve desenfoque que se aclara. */
export function FadeText({ children, className = "", delay = 0, onMount = false }: { children: ReactNode; className?: string; delay?: number; onMount?: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) return <p className={className}>{children}</p>;
  const t = { duration: 1, ease, delay };
  return onMount ? (
    <motion.p className={className} initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={t}>
      {children}
    </motion.p>
  ) : (
    <motion.p className={className} initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true }} transition={t}>
      {children}
    </motion.p>
  );
}
