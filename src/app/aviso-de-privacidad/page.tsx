import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  alternates: { canonical: "/aviso-de-privacidad/" },
  robots: { index: false },
};

export default function AvisoPage() {
  return (
    <section className="bg-paper pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h1 className="text-5xl font-semibold tracking-tight">Aviso de privacidad</h1>
        <p className="mt-6 rounded-2xl bg-[#fff3c2] p-4 text-sm text-[#5c4500]">
          Borrador. El texto definitivo debe redactarlo o revisarlo el área legal de BID conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (responsable, finalidades, derechos ARCO, transferencias y medios de contacto). Se marca como no indexable hasta su aprobación.
        </p>
        <div className="mt-8 space-y-4 leading-relaxed text-muted">
          <p><strong className="text-ink">Responsable:</strong> [RAZÓN SOCIAL DE BID], con domicilio en [DOMICILIO].</p>
          <p><strong className="text-ink">Datos que recabamos:</strong> nombre, teléfono o correo, zona aproximada y la descripción de tu solicitud.</p>
          <p><strong className="text-ink">Finalidad:</strong> atender tu solicitud de servicio y darte seguimiento.</p>
          <p><strong className="text-ink">Derechos ARCO:</strong> [MEDIO Y PROCEDIMIENTO].</p>
        </div>
      </div>
    </section>
  );
}
