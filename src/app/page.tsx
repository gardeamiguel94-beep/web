import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import PromiseSection from "@/components/home/Promise";
import AppStory from "@/components/home/AppStory";
import ServicesRail from "@/components/home/ServicesRail";
import EvidenceWall from "@/components/home/EvidenceWall";
import Segments from "@/components/home/Segments";
import TechBento from "@/components/home/TechBento";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import ScrollMarquee from "@/components/motion/ScrollMarquee";

const faqs = [
  { q: "¿En qué zonas de Querétaro trabajan?", a: "Atendemos casas, condominios y negocios en Querétaro. Escríbenos con tu zona y te confirmamos cobertura y disponibilidad." },
  { q: "¿Cómo se cotiza un servicio?", a: "Nos cuentas el problema (con fotos si puedes), lo revisamos y te enviamos una cotización por escrito con lo que incluye, lo que no y las condiciones." },
  { q: "¿Qué pasa si no sé qué tipo de técnico necesito?", a: "No hace falta saberlo. Describe lo que ves y nosotros identificamos qué oficio o combinación de oficios se necesita." },
  { q: "¿Cómo sigo el avance de mi servicio?", a: "Desde tu cuenta de BID ves el estado del servicio, el cronograma y la evidencia, y puedes pedir ayuda por WhatsApp con tu folio." },
  { q: "¿Atienden condominios y negocios?", a: "Sí. Centralizamos reportes de áreas comunes, programamos mantenimiento y entregamos evidencia para el comité o la dirección." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Manifesto />
      <PromiseSection />
      <AppStory />
      <ServicesRail />
      <section className="bg-paper pb-8 text-petrol">
        <ScrollMarquee rows={[["Fugas", "Goteras", "Cortos", "Humedad", "Salitre"], ["Pisos", "Closets", "Fachadas", "Velarias", "Bardas"]]} />
      </section>
      <EvidenceWall />
      <Segments />
      <TechBento />
      <Faq items={faqs} />
      <CtaBand />
    </>
  );
}
