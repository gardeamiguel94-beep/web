"use client";
import { motion, useReducedMotion } from "motion/react";
import { CalendarCheck, FileText, Camera } from "lucide-react";
import Kinetic from "@/components/motion/Kinetic";

const items = [
  { icon: CalendarCheck, pain: "“No llegó o me cambió la cita.”", fix: "Te confirmamos fecha, hora y quién va. Y si algo cambia, te avisamos antes." },
  { icon: FileText, pain: "“Nunca supe por qué costó eso.”", fix: "Cotización por escrito: qué incluye, qué no y qué mueve el precio." },
  { icon: Camera, pain: "“Lo arreglaron y a la semana volvió.”", fix: "Buscamos la causa primero y cerramos con fotos del antes y el después." },
];

export default function PromiseSection() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-paper py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Kinetic text="Lo que suele salir mal. Y cómo lo evitamos." className="max-w-3xl text-[clamp(34px,5vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.article
              key={it.pain}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduce ? {} : { y: -6 }}
              className="group rounded-[28px] border border-line bg-white p-8 transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(4,32,43,0.35)]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-petrol transition-colors group-hover:bg-sun group-hover:text-ink">
                <it.icon size={22} />
              </span>
              <p className="mt-8 text-lg font-medium text-muted line-through decoration-sun decoration-2">{it.pain}</p>
              <p className="mt-3 text-2xl font-semibold leading-snug tracking-tight">{it.fix}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
