import type { Metadata } from "next";
import { ScanLine, Sparkles, LayoutDashboard, Wand2, Bot } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import AppStory from "@/components/home/AppStory";
import CtaBand from "@/components/CtaBand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tecnología BID: Home Scan, BIDAI y seguimiento de servicios",
  description: "Cómo funciona la tecnología de BID: orientación por fotos con Home Scan, BIDAI para ordenar tu necesidad y BID OS para seguir cotizaciones, avance y evidencia.",
  alternates: { canonical: "/tecnologia/" },
};

const tools = [
  { icon: ScanLine, name: "Home Scan", what: "Orientación a partir de tus fotos.", how: ["Tomas fotos del área o del problema.", "Recibes una primera orientación de lo que puede estar pasando.", "Un técnico la revisa antes de cotizar."], note: "No sustituye la revisión en sitio cuando el caso lo requiere." },
  { icon: Sparkles, name: "BIDAI", what: "Ordena tu necesidad antes de cotizar.", how: ["Convierte tu descripción en una lista clara de trabajos.", "Ayuda a armar la cotización por etapas.", "Compara lo estimado con lo realizado para mejorar."], note: "Las decisiones y precios los valida el equipo de BID." },
  { icon: LayoutDashboard, name: "BID OS", what: "Tu servicio, de principio a fin.", how: ["Estado del servicio: confirmado, en camino, en proceso, completado.", "Cotizaciones por etapas, cronograma y pagos.", "Evidencia del trabajo en tu historial."], note: "Disponible en tu cuenta de BID." },
  { icon: Bot, name: "BidBot y WhatsApp", what: "Ayuda cuando la necesitas.", how: ["Resuelve dudas frecuentes en la app.", "Te conecta por WhatsApp con tu folio incluido."], note: "Siempre hay una persona detrás." },
  { icon: Wand2, name: "Visual Studio", what: "Imagina tu espacio antes de decidir.", how: ["Sube una foto del espacio.", "Explora variantes de acabados de forma conceptual."], note: "En validación. Las imágenes son ilustrativas." },
];

export default function TecnologiaPage() {
  return (
    <>
      <PageHero
        eyebrow="Tecnología"
        title="Tecnología que se nota en el servicio."
        text="Herramientas propias para que pedir, cotizar y seguir un servicio sea claro. La tecnología apoya; las decisiones importantes las revisa un técnico."
        crumbs={[{ href: "/tecnologia/", label: "Tecnología" }]}
      />
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8">
          {tools.map((t, i) => (
            <Reveal key={t.name} delay={(i % 2) * 0.08} className={`rounded-[28px] p-8 ${i === 2 ? "bg-petrol text-white md:col-span-2" : "border border-line bg-white"}`}>
              <t.icon size={30} className={i === 2 ? "text-sun" : "text-petrol"} />
              <h2 className="mt-8 text-3xl font-semibold tracking-tight">{t.name}</h2>
              <p className={`mt-1 text-lg ${i === 2 ? "text-white/75" : "text-muted"}`}>{t.what}</p>
              <ol className="mt-6 space-y-2">
                {t.how.map((h, n) => <li key={h} className="flex gap-3"><span className="font-mono text-sm opacity-50">0{n + 1}</span>{h}</li>)}
              </ol>
              <p className={`mt-6 text-sm ${i === 2 ? "text-white/55" : "text-muted"}`}>{t.note}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <AppStory />
      <CtaBand title="¿Ya eres cliente?" text={`Entra a tu cuenta para ver tus servicios, cotizaciones y evidencia.`} />
      <p className="sr-only">{site.name}</p>
    </>
  );
}
