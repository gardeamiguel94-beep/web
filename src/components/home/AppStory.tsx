"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Check, Camera, MessageCircle, MapPin, Wrench } from "lucide-react";
import Kinetic from "@/components/motion/Kinetic";

const steps = [
  { k: "Nos cuentas", t: "Describe el problema en 1 minuto", d: "Por WhatsApp o desde la app, con fotos si tienes. Si no sabes qué es, también sirve: lo revisamos." },
  { k: "Cotizamos por escrito", t: "Sabes qué incluye antes de empezar", d: "Cotización por etapas: qué se hace, qué materiales, qué no incluye y las condiciones. La apruebas desde tu celular." },
  { k: "Sigues el avance", t: "Siempre sabes en qué va", d: "Confirmado, en camino, en proceso. Ves el estado del técnico y el cronograma, y pides ayuda por WhatsApp con tu folio." },
  { k: "Cerramos con evidencia", t: "Fotos, checklist y tu visto bueno", d: "El servicio se cierra cuando tú confirmas. Queda la evidencia del antes y el después en tu historial." },
];

function Screen({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="flex h-full flex-col gap-3 p-4">
        <p className="text-xs font-semibold text-muted">Nueva solicitud</p>
        <p className="text-lg font-semibold leading-tight">¿Qué necesitas?</p>
        <div className="flex flex-wrap gap-1.5">
          {["Plomería", "Electricidad", "Impermeabilización", "Pintura", "No sé qué es"].map((c, n) => (
            <span key={c} className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${n === 0 ? "bg-petrol text-white" : "bg-mist text-ink"}`}>{c}</span>
          ))}
        </div>
        <div className="rounded-2xl bg-mist p-3 text-[12px] leading-snug text-ink">Hay una mancha de humedad en el muro del baño que cada vez crece más.</div>
        <div className="grid grid-cols-3 gap-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/termografia-humedad.webp" alt="" className="aspect-square w-full rounded-lg object-cover" />
          <div className="grid aspect-square place-items-center rounded-lg border border-dashed border-line text-muted"><Camera size={16} /></div>
        </div>
        <div className="mt-auto rounded-xl bg-sun py-2.5 text-center text-[13px] font-semibold text-ink">Enviar solicitud</div>
      </div>
    );
  if (i === 1)
    return (
      <div className="flex h-full flex-col gap-2.5 p-4">
        <p className="text-xs font-semibold text-muted">Cotización [FOLIO]</p>
        {[
          { n: 1, t: "Localizar y reparar fuga", items: ["Revisión de la zona", "Cambio de conexión dañada", "Prueba de presión"] },
          { n: 2, t: "Resane y pintura", items: ["Resane del muro", "Sellador", "Dos capas de pintura"] },
        ].map((s) => (
          <div key={s.n} className="overflow-hidden rounded-xl border border-line">
            <div className="flex items-center gap-2 bg-petrol px-3 py-2 text-[12px] font-semibold text-white">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-sun text-[10px] text-ink">{s.n}</span>{s.t}
            </div>
            <ul className="space-y-1 px-3 py-2 text-[11px]">
              {s.items.map((it) => <li key={it} className="flex items-center gap-1.5"><Check size={12} className="text-[#c9a100]" />{it}</li>)}
            </ul>
          </div>
        ))}
        <div className="flex items-center justify-between rounded-xl bg-ink px-3 py-2.5 text-[12px] font-semibold text-white"><span>Total</span><span className="text-sun">[MONTO]</span></div>
        <div className="mt-auto rounded-xl bg-sun py-2.5 text-center text-[13px] font-semibold text-ink">Aprobar cotización</div>
      </div>
    );
  if (i === 2)
    return (
      <div className="flex h-full flex-col gap-3 p-4">
        <p className="text-xs font-semibold text-muted">Seguimiento</p>
        <ol className="relative space-y-2.5 pl-1">
          {["Solicitado", "Confirmado", "En camino", "En proceso", "Confirmación", "Completado"].map((s, n) => (
            <li key={s} className="flex items-center gap-2.5 text-[12px]">
              <span className={`grid h-5 w-5 place-items-center rounded-full ${n < 4 ? "bg-petrol text-white" : "border-2 border-line"} ${n === 3 ? "ring-4 ring-sun/40" : ""}`}>
                {n < 4 && <Check size={11} />}
              </span>
              <span className={n === 3 ? "font-semibold text-petrol" : n > 3 ? "text-muted" : ""}>{s}</span>
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-2.5 rounded-xl bg-[#dff5e8] p-3 text-[#16613a]">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#21a35a] text-white"><Wrench size={15} /></span>
          <div><p className="text-[12px] font-semibold">Tu técnico está trabajando</p><p className="text-[10px]">Etapa 1 de 2</p></div>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted"><MapPin size={12} />Querétaro, Qro.</div>
        <div className="mt-auto flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] py-2.5 text-[13px] font-semibold text-white"><MessageCircle size={14} />Ayuda por WhatsApp</div>
      </div>
    );
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <p className="text-xs font-semibold text-muted">Cierre del servicio</p>
      <div className="grid grid-cols-2 gap-1.5">
        <figure className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/azotea-calentador.webp" alt="" className="aspect-[3/4] w-full rounded-lg object-cover grayscale" />
          <figcaption className="absolute left-1.5 top-1.5 rounded bg-white/90 px-1.5 text-[9px] font-semibold">Antes</figcaption>
        </figure>
        <figure className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/azotea-impermeabilizada.webp" alt="" className="aspect-[3/4] w-full rounded-lg object-cover" />
          <figcaption className="absolute left-1.5 top-1.5 rounded bg-sun px-1.5 text-[9px] font-semibold">Después</figcaption>
        </figure>
      </div>
      <ul className="space-y-1 text-[11px]">
        {["Área limpia", "Pruebas realizadas", "Fotos del resultado"].map((t) => <li key={t} className="flex items-center gap-1.5"><Check size={12} className="text-[#21a35a]" />{t}</li>)}
      </ul>
      <div className="h-1.5 overflow-hidden rounded-full bg-mist"><div className="h-full w-full bg-petrol" /></div>
      <div className="mt-auto rounded-xl bg-petrol py-2.5 text-center text-[13px] font-semibold text-white">Confirmar servicio</div>
    </div>
  );
}

function Phone({ i, animate = true }: { i: number; animate?: boolean }) {
  return (
    <div className="relative mx-auto aspect-[9/19] w-[min(270px,72vw)] md:w-[300px] rounded-[44px] bg-ink p-2.5 shadow-[0_40px_80px_-30px_rgba(4,32,43,0.55)]">
      <div className="absolute left-1/2 top-4 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" aria-hidden="true" />
      <div className="relative h-full overflow-hidden rounded-[36px] bg-white text-ink">
        <div className="flex items-center justify-between bg-petrol px-4 pb-2.5 pt-9">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/bid-logo-blanco.svg" alt="" className="h-6 w-auto" />
          <span className="grid h-6 w-6 place-items-center rounded-full bg-sun text-[9px] font-bold text-ink">TÚ</span>
        </div>
        {!animate ? (
          <div className="absolute inset-x-0 bottom-0 top-[68px]"><Screen i={i} /></div>
        ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-0 top-[68px]"
          >
            <Screen i={i} />
          </motion.div>
        </AnimatePresence>
        )}
      </div>
    </div>
  );
}

export default function AppStory() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(steps.length - 1, Math.floor(v * steps.length))));

  return (
    <>
    <MobileStory />
    <section ref={ref} id="como-funciona" className="relative hidden bg-mist md:block" style={{ height: reduce ? "auto" : `${steps.length * 90 + 40}vh` }}>
      <div className={`${reduce ? "" : "sticky top-0"} flex min-h-screen items-center`}>
        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 py-16 md:py-20 md:grid-cols-2 md:gap-16 md:px-8">
          <div className="order-2 md:order-1">
            <p className="text-lg font-medium text-petrol">Cómo trabajamos</p>
            <Kinetic text="Del problema al cierre, en tu celular." className="mt-3 text-[clamp(34px,5vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
            <ol className="mt-5 space-y-2 md:mt-8">
              {steps.map((s, n) => (
                <li key={s.k} className={active === n ? "" : "hidden md:block"}>
                  <button
                    type="button"
                    onClick={() => setActive(n)}
                    aria-current={active === n}
                    className={`w-full rounded-2xl p-4 text-left transition-all duration-500 ${active === n ? "bg-white shadow-sm" : "opacity-45 hover:opacity-80"}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${active === n ? "bg-sun text-ink" : "bg-ink/10"}`}>{n + 1}</span>
                      <span className="text-lg font-semibold tracking-tight">{s.t}</span>
                    </span>
                    <AnimatePresence initial={false}>
                      {active === n && (
                        <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-10 pt-1 text-[15px] leading-relaxed text-muted">
                          {s.d}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="order-1 md:order-2">
            <Phone i={active} />
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

/** Celular: carrusel deslizable, un paso por tarjeta, con su pantalla completa. */
function MobileStory() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const go = (n: number) => {
    const el = track.current?.children[n] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest", inline: "center" });
  };
  return (
    <section id="como-funciona-movil" className="bg-mist py-20 md:hidden" aria-label="Cómo funciona la app">
      <div className="px-5">
        <p className="text-lg font-medium text-petrol">Cómo trabajamos</p>
        <Kinetic text="Del problema al cierre, en tu celular." className="mt-3 text-[38px] font-semibold leading-[1] tracking-[-0.04em]" />
        <p className="mt-3 text-muted">Desliza para ver cada paso.</p>
      </div>
      <div
        ref={track}
        onScroll={(e) => {
          const t = e.currentTarget;
          setIdx(Math.round(t.scrollLeft / (t.scrollWidth / steps.length)));
        }}
        className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {steps.map((s, n) => (
          <motion.article
            key={s.k}
            className="w-[82vw] min-w-0 shrink-0 snap-center rounded-[32px] bg-white p-5"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: n * 0.08 }}
          >
            <Phone i={n} animate={false} />
            <p className="mt-6 text-sm font-semibold text-petrol">Paso {n + 1} de {steps.length}</p>
            <h3 className="mt-1 text-2xl font-semibold leading-tight tracking-tight">{s.t}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.d}</p>
          </motion.article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-2">
        {steps.map((s, n) => (
          <button
            key={s.k}
            type="button"
            aria-label={`Ver paso ${n + 1}: ${s.k}`}
            onClick={() => go(n)}
            className="grid h-11 w-11 place-items-center"
          >
            <span className={`block h-2 rounded-full transition-all duration-300 ${idx === n ? "w-7 bg-petrol" : "w-2 bg-ink/20"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}
