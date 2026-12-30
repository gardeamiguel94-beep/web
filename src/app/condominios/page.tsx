import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardList, CalendarRange, FileCheck2, Users } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import StepsLine from "@/components/StepsLine";
import Gallery from "@/components/Gallery";
import Kinetic, { FadeText } from "@/components/motion/Kinetic";
import Underline from "@/components/motion/Underline";
import ScrollMarquee from "@/components/motion/ScrollMarquee";

export const metadata: Metadata = {
  title: "Mantenimiento para condominios y negocios en Querétaro",
  description: "Mantenimiento de áreas comunes, locales y oficinas en Querétaro: reportes centralizados con folio, programa preventivo y evidencia de cada trabajo para el comité o la dirección.",
  alternates: { canonical: "/condominios/" },
};

const pains = [
  "Los reportes llegan sueltos por WhatsApp y nadie sabe cuáles ya se atendieron.",
  "Hay un proveedor para cada cosa y cada uno cobra y trabaja a su manera.",
  "En la asamblea preguntan en qué se gastó y no hay fotos ni comprobantes ordenados.",
  "El mantenimiento solo ocurre cuando algo ya falló, y entonces es urgente y caro.",
];

const benefits = [
  { icon: ClipboardList, t: "Reportes con folio", d: "Residentes o colaboradores reportan en un mismo canal. Cada reporte tiene folio, estado y responsable." },
  { icon: CalendarRange, t: "Programa preventivo", d: "Calendario para azoteas, fachadas, cisternas, bombas, iluminación y áreas verdes, según tu inmueble." },
  { icon: FileCheck2, t: "Evidencia para el comité", d: "Cada trabajo cierra con fotos y checklist, listos para tu informe de administración." },
  { icon: Users, t: "Un solo proveedor", d: "Todos los oficios coordinados por una persona que responde por el resultado." },
];

const areas = [
  ["Azoteas", "Fachadas", "Cisternas y bombas", "Estacionamientos", "Bardas perimetrales"],
  ["Iluminación común", "Áreas verdes", "Velarias", "Accesos y portones", "Cubos de escalera"],
];

const year = [
  { when: "Antes de lluvias", what: "Revisión de azoteas, bajantes e impermeabilización." },
  { when: "Temporada de lluvias", what: "Atención de filtraciones y revisión de drenajes y cisternas." },
  { when: "Después de lluvias", what: "Resanes, pintura de fachadas y bardas, hidrolavado." },
  { when: "Todo el año", what: "Bombas, iluminación, áreas verdes y reportes de residentes." },
];

const steps = [
  { t: "Recorrido inicial", d: "Conocemos el inmueble con la administración y detectamos lo urgente y lo que puede programarse.", get: "reporte del recorrido con fotos" },
  { t: "Plan y prioridades", d: "Proponemos qué atender primero y cómo repartirlo en el año, según el presupuesto del condominio.", get: "plan por etapas cotizado" },
  { t: "Canal de reportes", d: "Los reportes entran con folio; la administración ve en qué estado está cada uno." },
  { t: "Ejecución coordinada", d: "Trabajos en horarios acordados, con aviso a residentes cuando hace falta." },
  { t: "Evidencia ordenada", d: "Fotos y checklist de cada trabajo para presentar en asamblea o a la dirección.", get: "historial del inmueble" },
];

const shots = [
  { src: "/img/g/pintura-1.webp", alt: "Pintura de fachada de edificio con andamio y escalera" },
  { src: "/img/g/limpieza-e-hidrolavado-2.webp", alt: "Hidrolavado de barda en estacionamiento" },
  { src: "/img/g/velarias-y-sombras-3.webp", alt: "Velarias en azotea común" },
  { src: "/img/g/plomeria-7.webp", alt: "Instalación de tinaco en azotea" },
  { src: "/img/g/impermeabilizacion-6.webp", alt: "Pasillo de azotea impermeabilizado", note: "Terminado" },
  { src: "/img/g/pintura-3.webp", alt: "Pintura de barda perimetral con rodillo" },
];

const faqs = [
  { q: "¿Tienen pólizas de mantenimiento?", a: "Sí. Con las pólizas para condominios empezó BID: un programa de mantenimiento con reportes, visitas y evidencia, armado según tu inmueble." },
  { q: "¿Qué zonas cubren?", a: "Querétaro y zona conurbada." },
  { q: "¿Trabajan por evento o con programa mensual?", a: "Ambos. Podemos atender reportes puntuales o armar un programa de mantenimiento a la medida del condominio o negocio." },
  { q: "¿Cómo reciben los reportes?", a: "Por WhatsApp o desde la plataforma de BID, con folio para dar seguimiento." },
  { q: "¿Entregan evidencia para el comité?", a: "Sí, cada trabajo cierra con fotos del antes y el después y un checklist." },
  { q: "¿Hacen recorrido inicial?", a: "Sí. Agenda un recorrido para conocer el inmueble y proponer prioridades." },
  { q: "¿Pueden trabajar fuera del horario de operación del negocio?", a: "Lo coordinamos contigo para afectar lo menos posible a tus clientes y colaboradores." },
];

export default function CondominiosPage() {
  return (
    <>
      <PageHero
        kicker="Pólizas de mantenimiento para condominios y negocios"
        title="Áreas comunes en orden, sin perseguir proveedores."
        accent={["orden,"]}
        text="Centralizamos los reportes, programamos el mantenimiento y entregamos evidencia de cada trabajo para tu comité o tu dirección."
        image="/img/g/bg-andamio.webp"
        imageAlt="Técnicos pintando la fachada de un edificio desde un andamio"
        position="center 40%"
        crumbs={[{ href: "/condominios/", label: "Condominios y negocios" }]}
      >
        <Link href="/contacto/" className="inline-block rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.03]">Agendar recorrido</Link>
      </PageHero>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <h2 className="max-w-4xl text-[clamp(34px,5vw,70px)] font-semibold leading-[1] tracking-[-0.045em]">
            Administrar un inmueble ya es bastante trabajo. <span className="text-muted">El mantenimiento no debería <Underline>sumarle</Underline>.</span>
          </h2>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {pains.map((p, i) => (
              <Reveal key={p} delay={(i % 2) * 0.1} className="rounded-3xl border border-line bg-white p-7 text-xl leading-snug tracking-tight text-ink/80">
                “{p}”
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Lo que cambia con BID" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.t} delay={i * 0.08} className="rounded-[28px] bg-white p-7">
                <b.icon className="text-petrol" size={28} />
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{b.t}</h3>
                <p className="mt-2 text-muted">{b.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 text-white">
        <p className="mx-auto max-w-7xl px-5 text-lg text-white/60 md:px-8">Lo que cubrimos en un condominio o edificio</p>
        <ScrollMarquee rows={areas} />
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
          <div>
            <Kinetic text="Un año de mantenimiento, sin sorpresas" className="text-[clamp(32px,4.2vw,58px)] font-semibold leading-[1.02] tracking-[-0.04em]" />
            <FadeText className="mt-5 text-lg text-muted">Ejemplo de cómo se reparte un programa preventivo. El tuyo se arma después del recorrido.</FadeText>
          </div>
          <div className="space-y-3">
            {year.map((y, i) => (
              <Reveal key={y.when} delay={i * 0.08} className="grid gap-2 rounded-3xl bg-white p-6 md:grid-cols-[200px_1fr] md:items-center">
                <span className="text-lg font-semibold text-petrol">{y.when}</span>
                <span className="text-lg text-ink/80">{y.what}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StepsLine title="Cómo empezamos con tu condominio" steps={steps} dark />

      <section id="negocios" className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
            <Image src="/img/g/electricidad-6.webp" alt="Instalación de iluminación en un local comercial" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <div>
            <p className="text-lg font-medium text-petrol">Para negocios y oficinas</p>
            <Kinetic text="Tu local no puede cerrar por una falla." className="mt-3 text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
            <FadeText className="mt-6 text-lg text-muted">Coordinamos trabajos en horarios que no afecten tu operación, atendemos varias sucursales con el mismo proceso y te entregamos evidencia para tu control interno.</FadeText>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {["Iluminación y contactos", "Pintura de local", "Hidrolavado de accesos", "Baños de clientes", "Impermeabilización", "Mostradores y muebles"].map((t) => (
                <li key={t} className="rounded-2xl bg-mist px-4 py-3 text-[15px] font-medium">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Gallery shots={shots} title="Trabajos en edificios y áreas comunes" />
      <Faq items={faqs} />
      <CtaBand title="Agenda un recorrido por tu inmueble." text="Conocemos el lugar, detectamos prioridades y te proponemos un plan." image="/img/g/bg-estacionamiento.webp" />
    </>
  );
}
