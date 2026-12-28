import type { Metadata } from "next";
import Image from "next/image";
import { ScanLine, Sparkles, LayoutDashboard, Wand2, Bot } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import AppStory from "@/components/home/AppStory";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Kinetic, { FadeText } from "@/components/motion/Kinetic";
import Underline from "@/components/motion/Underline";

export const metadata: Metadata = {
  title: "Tecnología BID: Home Scan, BIDAI y seguimiento de servicios",
  description: "Cómo funciona la tecnología de BID: orientación por fotos con Home Scan, BIDAI para ordenar tu necesidad, BID OS para seguir cotizaciones, avance y evidencia, y diagnóstico con cámara térmica.",
  alternates: { canonical: "/tecnologia/" },
};

const tools = [
  { icon: ScanLine, name: "Home Scan", what: "Orientación a partir de tus fotos.", how: ["Tomas fotos del área o del problema.", "Recibes una primera orientación de lo que puede estar pasando.", "Un técnico la revisa antes de cotizar."], note: "No sustituye la revisión en sitio cuando el caso lo requiere." },
  { icon: Sparkles, name: "BIDAI", what: "Ordena tu necesidad antes de cotizar.", how: ["Convierte tu descripción en una lista clara de trabajos.", "Ayuda a armar la cotización por etapas.", "Compara lo estimado con lo realizado para mejorar."], note: "Las decisiones y los precios los valida el equipo de BID." },
  { icon: Bot, name: "BidBot y WhatsApp", what: "Ayuda cuando la necesitas.", how: ["Resuelve dudas frecuentes dentro de la app.", "Te conecta por WhatsApp con tu folio incluido."], note: "Siempre hay una persona detrás." },
  { icon: Wand2, name: "Visual Studio", what: "Imagina tu espacio antes de decidir.", how: ["Subes una foto del espacio.", "Exploras variantes de acabados de forma conceptual."], note: "En validación. Las imágenes son ilustrativas." },
];

const faqs = [
  { q: "¿Necesito descargar una app?", a: "Tu cuenta de BID funciona desde el navegador del celular o la computadora. [Confirmar con BID si también hay app en tiendas.]" },
  { q: "¿La inteligencia artificial decide el precio?", a: "No. BIDAI ayuda a ordenar la información; la cotización la revisa y la firma el equipo de BID." },
  { q: "¿Qué pasa con mis fotos y datos?", a: "Se usan para atender tu servicio y quedan en tu historial. Consulta el aviso de privacidad." },
];

export default function TecnologiaPage() {
  return (
    <>
      <PageHero
        kicker="Tecnología BID"
        title="Ver lo que no se ve. Saber en qué va."
        accent={["no", "se", "ve."]}
        text="Herramientas propias para diagnosticar mejor y para que pedir, cotizar y seguir un servicio sea claro. La tecnología apoya; las decisiones las revisa un técnico."
        image="/img/g/bg-termografia.webp"
        imageAlt="Cámara térmica revisando humedad en un muro de baño"
        position="center 60%"
        crumbs={[{ href: "/tecnologia/", label: "Tecnología" }]}
      />

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <h2 className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]">
              Encontrar la humedad <Underline>sin romper.</Underline>
            </h2>
            <FadeText className="mt-6 text-lg leading-relaxed text-muted">
              Con cámara térmica vemos diferencias de temperatura en muros y plafones que delatan humedad o fugas ocultas. Así sabemos dónde abrir, o si hace falta abrir, antes de cotizar.
            </FadeText>
          </div>
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image src="/img/g/general-4.webp" alt="Técnico usando cámara térmica en un baño" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <AppStory />

      <section className="bg-ink py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex items-center gap-4">
            <LayoutDashboard className="text-sun" size={34} />
            <Kinetic text="BID OS, tu servicio de principio a fin" className="text-[clamp(30px,4vw,56px)] font-semibold leading-[1.02] tracking-[-0.04em]" />
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {["Estado del servicio: confirmado, en camino, en proceso, completado.", "Cotizaciones por etapas, cronograma y pagos en un mismo lugar.", "Evidencia del trabajo guardada en el historial de tu inmueble."].map((t, i) => (
              <Reveal key={t} delay={i * 0.1} className="rounded-[28px] bg-white/[0.06] p-8 text-xl leading-snug">{t}</Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Más herramientas" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {tools.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 0.08} className="rounded-[28px] border border-line bg-white p-8">
                <t.icon size={30} className="text-petrol" />
                <h3 className="mt-8 text-3xl font-semibold tracking-tight">{t.name}</h3>
                <p className="mt-1 text-lg text-muted">{t.what}</p>
                <ul className="mt-6 space-y-2.5">
                  {t.how.map((h) => <li key={h} className="flex gap-3 text-[17px]"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sun" aria-hidden="true" />{h}</li>)}
                </ul>
                <p className="mt-6 text-sm text-muted">{t.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqs} />
      <CtaBand title="¿Ya eres cliente?" text="Entra a tu cuenta para ver tus servicios, cotizaciones y evidencia." image="/img/g/bg-termografia.webp" />
    </>
  );
}
