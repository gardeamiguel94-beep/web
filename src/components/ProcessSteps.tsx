import Reveal from "./Reveal";

const steps = [
  { t: "Nos cuentas", d: "Por WhatsApp o formulario, con fotos si tienes." },
  { t: "Revisamos", d: "Visita o diagnóstico para encontrar la causa." },
  { t: "Cotizamos por escrito", d: "Alcance, materiales, tiempos y condiciones." },
  { t: "Coordinamos", d: "Técnico, fecha confirmada y seguimiento en un solo canal." },
  { t: "Documentamos y cerramos", d: "Fotos, checklist y tu confirmación final." },
];

export default function ProcessSteps({ title = "Cómo trabajamos" }: { title?: string }) {
  return (
    <section className="bg-mist py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-[clamp(32px,4vw,52px)] font-semibold leading-[1.02] tracking-[-0.04em]">{title}</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08}>
              <li className="h-full list-none rounded-3xl bg-white p-6">
                <span className={`grid h-9 w-9 place-items-center rounded-full text-sm font-bold ${i === 0 ? "bg-sun text-ink" : "bg-petrol text-white"}`}>{i + 1}</span>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
