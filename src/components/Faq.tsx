import type { Faq as FaqT } from "@/lib/services";
import JsonLd from "./JsonLd";
import Kinetic from "@/components/motion/Kinetic";

// Acordeón nativo (funciona sin JavaScript) + datos estructurados FAQPage
export default function Faq({ items, title = "Preguntas frecuentes", schema = true }: { items: FaqT[]; title?: string; schema?: boolean }) {
  return (
    <section className="bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1fr_1.6fr] md:px-8">
        <Kinetic text={title} className="text-[clamp(32px,4vw,52px)] font-semibold leading-[1.02] tracking-[-0.04em]" />
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist text-petrol transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      {schema && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
    </section>
  );
}
