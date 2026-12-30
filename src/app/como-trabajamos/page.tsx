import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import PageHero from "@/components/PageHero";
import StepsLine from "@/components/StepsLine";
import AppStory from "@/components/home/AppStory";
import PromiseSection from "@/components/home/Promise";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Kinetic, { FadeText } from "@/components/motion/Kinetic";
import { generalProcess } from "@/lib/process";

export const metadata: Metadata = {
  title: "Cómo trabajamos: cotización por escrito y evidencia",
  description: "El proceso de BID en Querétaro: nos cuentas, revisamos la causa, cotizamos por escrito, coordinamos al técnico, sigues el avance y cerramos con evidencia y tu confirmación.",
  alternates: { canonical: "/como-trabajamos/" },
};

const compare = [
  { usual: "Te dicen “ahí le vemos” y llegan cuando pueden.", bid: "Fecha confirmada y aviso previo si algo cambia." },
  { usual: "El precio te lo dicen de palabra, al final.", bid: "Cotización por escrito y por etapas antes de empezar." },
  { usual: "Arreglan lo que se ve y el problema regresa.", bid: "Buscamos la causa antes de cotizar." },
  { usual: "Para un problema con varios oficios, buscas a cada uno.", bid: "Una sola persona coordina a todos." },
  { usual: "No queda registro de lo que se hizo.", bid: "Fotos, checklist e historial de tu inmueble." },
];

const docs = [
  { t: "Cotización por etapas", d: "Cada etapa con su descripción, lo que incluye y su monto. Puedes aprobar todo o por partes." },
  { t: "Cronograma", d: "Qué se hace y cuándo, para que sepas cuándo hay gente trabajando en tu inmueble." },
  { t: "Estado en vivo", d: "Solicitado, confirmado, en camino, en proceso y completado, desde tu cuenta." },
  { t: "Evidencia y cierre", d: "Fotos del antes y el después, checklist y tu visto bueno para cerrar el servicio." },
];

const terms = [
  { big: "50 / 50", t: "Anticipo y saldo", d: "50% para iniciar y 50% al terminar el trabajo." },
  { big: "Por etapas", t: "Obras grandes", d: "En trabajos grandes el pago se divide por etapas, conforme avanza la obra." },
  { big: "7 días", t: "Vigencia de la cotización", d: "Tienes 7 días para aprobarla con los precios cotizados." },
  { big: "90 días", t: "Garantía mínima", d: "Todos nuestros trabajos tienen garantía mínima de 90 días; algunos trabajos tienen un periodo mayor, por escrito." },
];

const faqs = [
  { q: "¿Cómo se paga?", a: "Por transferencia: 50% de anticipo y 50% al terminar. En obras grandes el pago se divide por etapas." },
  { q: "¿Los trabajos tienen garantía?", a: "Sí. Todos nuestros trabajos tienen garantía mínima de 90 días; según el trabajo puede ser mayor y queda por escrito en la cotización." },
  { q: "¿Tengo que estar presente durante el trabajo?", a: "No siempre. Lo acordamos contigo; con el seguimiento y las fotos sabes en qué va aunque no estés." },
  { q: "¿Qué pasa si durante el trabajo aparece algo que no estaba en la cotización?", a: "Te avisamos, te explicamos qué encontramos y te cotizamos el extra por escrito. Nada adicional se hace sin tu aprobación." },
  { q: "¿Puedo pedir varios servicios a la vez?", a: "Sí. Los coordinamos en un solo servicio, con una sola cotización y un solo responsable." },
  { q: "¿Cómo pido ayuda si tengo una duda durante el servicio?", a: "Desde tu cuenta o por WhatsApp con tu folio, para que te atiendan sabiendo de qué servicio se trata." },
];

export default function ComoTrabajamosPage() {
  return (
    <>
      <PageHero
        kicker="Cómo trabajamos"
        title="Un proceso claro, de la primera foto al cierre."
        accent={["claro,"]}
        text="Seis pasos, un solo responsable y evidencia en cada etapa. Así sabes siempre qué se va a hacer, cuánto cuesta y en qué va."
        image="/img/g/bg-visita.webp"
        imageAlt="Técnico de BID revisando un patio con el cliente"
        position="center 30%"
        crumbs={[{ href: "/como-trabajamos/", label: "Cómo trabajamos" }]}
      />

      <StepsLine title="Los seis pasos" intro="El mismo proceso para una fuga que para una remodelación." steps={generalProcess} />

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Lo que ya no vas a vivir" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {compare.map((c, i) => (
              <Reveal key={c.usual} delay={i * 0.06} className="grid gap-3 py-6 md:grid-cols-2 md:gap-10">
                <p className="flex gap-3 text-lg text-white/50 line-through decoration-white/30"><X className="mt-1 shrink-0 no-underline" size={18} />{c.usual}</p>
                <p className="flex gap-3 text-lg font-medium"><Check className="mt-1 shrink-0 text-sun" size={18} />{c.bid}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AppStory />

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Lo que tienes en tu cuenta" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <FadeText className="mt-4 max-w-2xl text-lg text-muted">Todo queda por escrito y a la mano, en tu celular.</FadeText>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {docs.map((d, i) => (
              <Reveal key={d.t} delay={(i % 2) * 0.1} className="rounded-[28px] border border-line bg-white p-8">
                <h3 className="text-2xl font-semibold tracking-tight">{d.t}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">{d.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Pagos claros y garantía" accent={["garantía"]} className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {terms.map((t, i) => (
              <Reveal key={t.t} delay={i * 0.08} className="rounded-[28px] bg-white/[0.06] p-7">
                <p className="text-[clamp(28px,3vw,40px)] font-semibold leading-none tracking-tight text-sun">{t.big}</p>
                <h3 className="mt-5 text-xl font-semibold">{t.t}</h3>
                <p className="mt-2 text-white/70">{t.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PromiseSection />
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
