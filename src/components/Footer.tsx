import Link from "next/link";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.2fr_1fr_1fr_1fr] md:px-8">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/bid-logo-blanco.svg" alt="BID Soluciones Integrales" className="h-11 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Mantenimiento coordinado y documentado para casas, condominios y negocios en {site.city}.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/50">Servicios</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link className="hover:text-white" href={`/servicios/${s.slug}/`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/50">BID</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/condominios/">Condominios y negocios</Link></li>
            <li><Link className="hover:text-white" href="/como-trabajamos/">Cómo trabajamos</Link></li>
            <li><Link className="hover:text-white" href="/tecnologia/">Tecnología</Link></li>
            <li><Link className="hover:text-white" href="/nosotros/">Nosotros</Link></li>
            <li><Link className="hover:text-white" href="/unete-a-bid/">Únete a BID</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/50">Contacto</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/contacto/">Solicitar servicio</Link></li>
            <li><a className="hover:text-white" href={`tel:${site.phone}`}>{site.phoneLabel}</a></li>
            {site.email && <li><a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.hours && <li>{site.hours}</li>}
            <li>{site.areas.join(", ")}</li>
            {site.appUrl && <li><a className="hover:text-white" href={site.appUrl}>Mi cuenta</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-white/40 md:px-8">
          <p>© {new Date().getFullYear()} {site.name}. {site.city}, México.</p>
          <div className="flex gap-5">
            <Link href="/aviso-de-privacidad/" className="hover:text-white">Aviso de privacidad</Link>
            <Link href="/terminos/" className="hover:text-white">Términos</Link>
            <Link href="/garantia/" className="hover:text-white">Garantía</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
