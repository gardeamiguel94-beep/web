import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Check, X } from "lucide-react";
import Reveal from "@/components/Reveal";
import Kinetic from "@/components/motion/Kinetic";

export const metadata: Metadata = {
  title: "Política de garantía",
  description: "Política de garantía de BID Soluciones Integrales: garantía mínima de 90 días en todos los trabajos, qué cubre, qué no cubre y cómo solicitarla.",
  alternates: { canonical: "/garantia/" },
};

// Texto proporcionado por BID (29-dic-2026). Solo se le dio formato.
const cubre = [
  "Defectos de mano de obra.",
  "Errores de instalación, montaje o ejecución.",
  "Fallas directamente atribuibles al servicio realizado.",
  "Deficiencias en acabados derivadas de una ejecución incorrecta.",
  "Defectos cubiertos de los materiales suministrados por BID.",
  "Mano de obra, materiales necesarios y visitas técnicas para corregir las fallas cubiertas, sin costo adicional.",
];

const noCubre = [
  "Desgaste natural de los materiales.",
  "Uso inadecuado, negligencia, golpes o accidentes.",
  "Reparaciones, modificaciones o intervenciones de terceros que ocasionen la falla.",
  "Problemas preexistentes ajenos al alcance del servicio contratado.",
  "Falta de mantenimiento recomendado, cuando sea la causa de la falla.",
  "Defectos propios de materiales proporcionados por el cliente que no sean atribuibles a BID.",
  "Fenómenos naturales, condiciones externas o causas de fuerza mayor no atribuibles a BID.",
  "Trabajos o instalaciones que no formen parte del servicio contratado.",
];

const secciones = [
  {
    t: "4. Procedimiento para solicitar una garantía",
    p: [
      "El cliente podrá solicitar la revisión de su servicio mediante la plataforma BID o los canales oficiales de atención, proporcionando los datos del servicio y una descripción de la falla.",
      "BID realizará una evaluación para determinar el origen del problema. Cuando la falla esté cubierta por la garantía, se realizarán las correcciones correspondientes sin costo adicional.",
      "Si se identifican trabajos ajenos a la garantía, estos serán cotizados por separado y requerirán la autorización previa del cliente.",
    ],
  },
  {
    t: "5. Materiales y equipos",
    p: ["Los materiales, productos y equipos podrán contar con garantías adicionales otorgadas por sus fabricantes o proveedores, sin perjuicio de las obligaciones que legalmente correspondan a BID."],
  },
  {
    t: "6. Condiciones particulares",
    p: ["Los proyectos de construcción, remodelación, impermeabilización e instalaciones especializadas podrán contar con condiciones y periodos de garantía específicos, establecidos en su documentación contractual y conforme a la legislación aplicable."],
  },
  {
    t: "7. Protección de datos personales",
    p: ["Los datos personales, fotografías, evidencias y registros proporcionados durante una solicitud de garantía serán tratados para fines de identificación, diagnóstico, atención, seguimiento y resolución de la solicitud, conforme al Aviso de Privacidad de BID."],
  },
  {
    t: "8. Legislación aplicable",
    p: [
      "La presente política se encuentra sujeta a la Ley Federal de Protección al Consumidor y demás disposiciones aplicables en México.",
      "Ninguna disposición de esta política limita los derechos que legalmente correspondan al consumidor.",
    ],
  },
];

export default function GarantiaPage() {
  return (
    <>
      <section className="bg-ink pb-16 pt-36 text-white md:pb-24 md:pt-44">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <ShieldCheck className="text-sun" size={40} />
          <Kinetic as="h1" onMount text="Política de garantía" className="mt-6 text-[clamp(40px,6vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em]" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
            Todos nuestros trabajos tienen <strong className="text-white">garantía mínima de 90 días naturales</strong> a partir de la entrega del servicio. Según el tipo de trabajo, el periodo puede ser mayor y queda especificado en la cotización, contrato o póliza correspondiente.
          </p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-5 md:px-8">
          <h2 className="text-2xl font-semibold tracking-tight">1. Vigencia</h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            BID ofrece una garantía mínima de 90 días naturales a partir de la entrega del servicio. Dependiendo de la naturaleza del trabajo, podrán establecerse periodos superiores, especificados en la cotización, contrato o póliza de garantía correspondiente.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <Reveal className="rounded-[28px] bg-white p-8">
              <h2 className="text-2xl font-semibold tracking-tight">2. Qué cubre</h2>
              <ul className="mt-6 space-y-3">
                {cubre.map((c) => (
                  <li key={c} className="flex gap-3 text-[16px] leading-snug"><Check className="mt-0.5 shrink-0 text-[#1f9d55]" size={19} />{c}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="rounded-[28px] border border-line bg-white p-8">
              <h2 className="text-2xl font-semibold tracking-tight">3. Qué no cubre</h2>
              <ul className="mt-6 space-y-3 text-muted">
                {noCubre.map((c) => (
                  <li key={c} className="flex gap-3 text-[16px] leading-snug"><X className="mt-0.5 shrink-0 text-ink/40" size={19} />{c}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">Las exclusiones se aplicarán conforme a la causa de la falla y no limitarán los derechos reconocidos al consumidor por la legislación aplicable.</p>
            </Reveal>
          </div>

          <div className="mt-14 space-y-10">
            {secciones.map((s) => (
              <div key={s.t}>
                <h2 className="text-2xl font-semibold tracking-tight">{s.t}</h2>
                {s.p.map((x) => <p key={x} className="mt-3 text-lg leading-relaxed text-muted">{x}</p>)}
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[28px] bg-mist p-8">
            <h2 className="text-xl font-semibold">¿Necesitas hacer válida tu garantía?</h2>
            <p className="mt-2 text-muted">Escríbenos con los datos de tu servicio y una descripción de la falla.</p>
            <Link href="/contacto/?mensaje=Quiero%20solicitar%20una%20revisi%C3%B3n%20por%20garant%C3%ADa." className="mt-5 inline-block rounded-full bg-sun px-6 py-3 font-semibold text-ink">Solicitar revisión</Link>
          </div>
        </div>
      </section>
    </>
  );
}
