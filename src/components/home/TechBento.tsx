"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ScanLine, Sparkles, LayoutDashboard, Wand2 } from "lucide-react";

const tiles = [
  { icon: ScanLine, name: "Home Scan", text: "Manda fotos y recibe una primera orientación de lo que puede estar pasando.", span: "md:col-span-2", dark: true },
  { icon: Sparkles, name: "BIDAI", text: "Ordena tu necesidad para que la cotización salga clara desde el inicio.", span: "" },
  { icon: LayoutDashboard, name: "BID OS", text: "Seguimiento, cronograma, cotizaciones y pagos en un solo lugar.", span: "" },
  { icon: Wand2, name: "Visual Studio", text: "Explora cómo podría verse tu espacio antes de decidir.", span: "md:col-span-2", badge: "En validación" },
];

export default function TechBento() {
  const reduce = useReducedMotion();
  return (
    <section className="bg-paper py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-petrol">Tecnología BID</p>
            <h2 className="mt-3 text-[clamp(34px,5vw,64px)] font-semibold leading-[1] tracking-[-0.04em]">La parte inteligente de tu mantenimiento.</h2>
          </div>
          <p className="max-w-sm text-muted">La tecnología apoya; las decisiones importantes siempre las revisa un técnico.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {tiles.map((t, i) => (
            <motion.article
              key={t.name}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className={`group relative min-h-[260px] overflow-hidden rounded-[28px] p-8 ${t.span} ${t.dark ? "bg-petrol text-white" : "border border-line bg-white"}`}
            >
              <t.icon size={28} className={t.dark ? "text-sun" : "text-petrol"} />
              <h3 className="mt-10 text-2xl font-semibold tracking-tight">{t.name}</h3>
              <p className={`mt-2 max-w-md ${t.dark ? "text-white/70" : "text-muted"}`}>{t.text}</p>
              {t.badge && <span className="absolute right-6 top-6 rounded-full bg-mist px-3 py-1 text-xs font-semibold text-petrol">{t.badge}</span>}
              <div className={`pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full transition-transform duration-700 group-hover:scale-150 ${t.dark ? "bg-white/5" : "bg-mist"}`} aria-hidden="true" />
            </motion.article>
          ))}
        </div>
        <Link href="/tecnologia/" className="mt-8 inline-block font-semibold text-petrol underline underline-offset-4">Conocer cómo funciona cada herramienta</Link>
      </div>
    </section>
  );
}
