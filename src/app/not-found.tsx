import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-ink px-5 text-center text-white">
      <div>
        <p className="text-xl font-semibold text-sun">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">Esta página no existe.</h1>
        <p className="mt-4 text-white/70">Pero tu problema sí tiene solución.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="rounded-full bg-sun px-6 py-3 font-semibold text-ink">Ir al inicio</Link>
          <Link href="/servicios/" className="rounded-full border border-white/30 px-6 py-3 font-semibold">Ver servicios</Link>
        </div>
      </div>
    </section>
  );
}
