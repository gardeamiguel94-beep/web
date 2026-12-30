import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import StepsLine from "@/components/StepsLine";
import CtaBand from "@/components/CtaBand";
import Kinetic from "@/components/motion/Kinetic";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Únete a BID: trabaja como técnico",
  description: "¿Eres plomero, electricista, pintor, carpintero o impermeabilizador en Querétaro? Únete a la red de técnicos de BID y recibe trabajos con alcance definido.",
  alternates: { canonical: "/unete-a-bid/" },
};

const oficios = ["Plomería", "Electricidad", "Pintura", "Impermeabilización", "Carpintería", "Instalación de pisos", "Tablaroca y durock", "Albañilería", "Herrería", "Jardinería", "Persianas"];

const offer = [
  { t: "Profesionaliza tu trabajo", d: "Cotizaciones claras por etapas, checklist y evidencia de cada trabajo desde tu celular." },
  { t: "Incentivos claros", d: "Sabes desde el inicio qué se va a hacer y cuáles son las condiciones del trabajo." },
  { t: "Tiempos flexibles", d: "Organizas tus servicios según tu disponibilidad y tu zona." },
  { t: "Cliente informado", d: "El cliente ya conoce la cotización y las condiciones antes de que llegues." },
];

const steps = [
  { t: "Nos escribes", d: "Por WhatsApp con tu nombre, tu oficio y la zona donde trabajas." },
  { t: "Platicamos", d: "Conocemos tu experiencia y te explicamos cómo trabajamos." },
  { t: "Prueba en obra", d: "Un primer trabajo acompañado para conocernos." },
  { t: "Te sumas a la red", d: "Empiezas a recibir servicios de tu oficio y tu zona." },
];

export default function UnetePage() {
  return (
    <>
      <PageHero
        kicker="Únete a BID"
        title="Tu oficio, con trabajo organizado."
        accent={["organizado."]}
        text="Buscamos técnicos responsables en Querétaro y zona conurbada. Queremos profesionalizar el trabajo y dignificar el oficio: tú haces buen trabajo, la plataforma te ayuda con cotizaciones y seguimiento."
        image="/img/g/bg-herreria.webp"
        imageAlt="Técnico trazando cortes sobre madera en obra"
        crumbs={[{ href: "/unete-a-bid/", label: "Únete a BID" }]}
      >
        <a href={whatsappLink("Hola BID, quiero trabajar con ustedes. Mi oficio es: ")} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-sun px-6 py-3.5 font-semibold text-ink">Postularme por WhatsApp</a>
      </PageHero>

      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Kinetic text="Oficios que buscamos" className="text-[clamp(34px,4.6vw,64px)] font-semibold leading-[1] tracking-[-0.04em]" />
          <ul className="mt-10 flex flex-wrap gap-3">
            {oficios.map((o, i) => (
              <Reveal key={o} delay={i * 0.04}>
                <li className="list-none rounded-full border border-line bg-white px-5 py-3 text-lg font-medium">{o}</li>
              </Reveal>
            ))}
          </ul>
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {offer.map((x, i) => (
              <Reveal key={x.t} delay={(i % 2) * 0.1} className="rounded-[28px] bg-mist p-8">
                <h3 className="text-2xl font-semibold tracking-tight">{x.t}</h3>
                <p className="mt-2 text-[17px] text-muted">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-petrol py-24 text-white md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <div>
            <p className="text-lg font-medium text-sun">Para arquitectos y maestros de obra</p>
            <Kinetic text="Genera tus propias cotizaciones." className="mt-3 text-[clamp(34px,4.8vw,68px)] font-semibold leading-[1] tracking-[-0.045em]" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">Estamos construyendo BID OS para que cualquier arquitecto o maestro de obra pueda armar cotizaciones por etapas, con precios claros, y dar seguimiento a sus obras. Nosotros somos sus primeros usuarios.</p>
          </div>
          <a href={whatsappLink("Hola BID, soy arquitecto / maestro de obra y quiero conocer la plataforma.")} target="_blank" rel="noopener noreferrer" className="justify-self-start rounded-full bg-sun px-7 py-4 font-semibold text-ink transition-transform hover:scale-[1.03] md:justify-self-end">Quiero conocer la plataforma</a>
        </div>
      </section>

      <StepsLine title="Cómo postularte" steps={steps} dark />
      <CtaBand title="Postúlate como técnico BID." text="Escríbenos con tu oficio y zona de trabajo." image="/img/g/bg-chispas.webp" />
    </>
  );
}
