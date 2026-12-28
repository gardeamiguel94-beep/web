import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  alternates: { canonical: "/terminos/" },
  robots: { index: false },
};

export default function TerminosPage() {
  return (
    <section className="bg-paper pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <h1 className="text-5xl font-semibold tracking-tight">Términos y condiciones</h1>
        <p className="mt-6 rounded-2xl bg-[#fff3c2] p-4 text-sm text-[#5c4500]">
          Borrador pendiente de BID: garantías, cancelaciones, formas de pago, vigencia de cotizaciones y condiciones del servicio.
        </p>
      </div>
    </section>
  );
}
