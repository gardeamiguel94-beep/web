import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProcessSteps from "@/components/ProcessSteps";
import AppStory from "@/components/home/AppStory";
import PromiseSection from "@/components/home/Promise";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Cómo trabajamos: cotización por escrito y evidencia",
  description: "El proceso de BID en Querétaro: nos cuentas, revisamos, cotizamos por escrito, coordinamos al técnico y cerramos con evidencia y tu confirmación.",
  alternates: { canonical: "/como-trabajamos/" },
};

export default function ComoTrabajamosPage() {
  return (
    <>
      <PageHero
        eyebrow="Cómo trabajamos"
        title="Un proceso claro, de la primera foto al cierre."
        text="Cinco pasos, un solo responsable y evidencia en cada etapa."
        crumbs={[{ href: "/como-trabajamos/", label: "Cómo trabajamos" }]}
      />
      <ProcessSteps title="Los cinco pasos" />
      <AppStory />
      <PromiseSection />
      <CtaBand />
    </>
  );
}
