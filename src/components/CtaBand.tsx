import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import Reveal from "./Reveal";

export default function CtaBand({ title = "¿Algo en tu casa o negocio necesita atención?", text = "Cuéntanos qué pasa. Te respondemos con el siguiente paso." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-petrol text-white">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal>
          <h2 className="text-[clamp(36px,6vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em]">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">{text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/contacto/" className="rounded-full bg-sun px-7 py-4 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">Solicitar servicio</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-7 py-4 font-semibold hover:bg-white/10">Escribir por WhatsApp</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
