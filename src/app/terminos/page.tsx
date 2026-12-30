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
          Borrador con las condiciones que confirmó BID. Pendiente: revisión legal y razón social.
        </p>
        <div className="mt-8 space-y-6 leading-relaxed text-muted">
          <div><h2 className="text-xl font-semibold text-ink">Cotizaciones</h2><p className="mt-2">Toda cotización se entrega por escrito, con alcance, lo que incluye y lo que no. Tiene vigencia de 7 días naturales a partir de su envío.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Pagos</h2><p className="mt-2">El pago se realiza por transferencia: 50% de anticipo para iniciar y 50% al terminar el trabajo. En obras grandes, el pago se divide por etapas según la cotización aprobada.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Cambios durante el trabajo</h2><p className="mt-2">Si durante el trabajo aparece algo fuera de lo cotizado, se informa al cliente y se cotiza por escrito. Ningún trabajo adicional se realiza sin su aprobación.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Garantía</h2><p className="mt-2">Todos los trabajos tienen garantía mínima de 90 días naturales a partir de la entrega. Consulta la <a href="/garantia/" className="font-semibold text-petrol underline">política de garantía completa</a>.</p></div>
          <div><h2 className="text-xl font-semibold text-ink">Cobertura</h2><p className="mt-2">Querétaro y zona conurbada.</p></div>
        </div>
      </div>
    </section>
  );
}
