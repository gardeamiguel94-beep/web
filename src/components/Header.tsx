"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { usePathname } from "next/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lightPages = ["/aviso-de-privacidad/", "/terminos/"];
  const dark = !scrolled && !lightPages.includes(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        dark ? "bg-transparent" : "bg-paper/80 backdrop-blur-xl border-b border-line/70"
      }`}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 md:px-8">
        <Link href="/" aria-label="BID Soluciones Integrales, inicio" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dark ? "/brand/bid-logo-blanco.svg" : "/brand/bid-logo.svg"} alt="BID Soluciones Integrales" className="h-9 w-auto" />
        </Link>
        <ul className="hidden flex-1 items-center justify-center gap-7 text-[14px] font-medium lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className={`transition-opacity hover:opacity-100 ${dark ? "text-white/80 hover:text-white" : "text-ink/75 hover:text-ink"} ${pathname.startsWith(n.href) ? "opacity-100 font-semibold" : ""}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {site.appUrl && <a href={site.appUrl} className={`hidden rounded-full px-4 py-2 text-[14px] font-medium sm:inline-block ${dark ? "text-white/80 hover:text-white" : "text-ink/75 hover:text-ink"}`}>
            Mi cuenta
          </a>}
          <Link href="/contacto/" className="rounded-full bg-sun px-4 py-2 text-[14px] font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
            Solicitar servicio
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${dark ? "text-white" : "text-ink"}`}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movil"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            <ul className="mx-auto max-w-7xl px-5 py-4">
              {nav.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link href={n.href} className="block py-3 text-2xl font-semibold tracking-tight text-ink">
                    {n.label}
                  </Link>
                </motion.li>
              ))}
              {site.appUrl && <li><a href={site.appUrl} className="block py-3 text-lg text-muted">Mi cuenta</a></li>}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
