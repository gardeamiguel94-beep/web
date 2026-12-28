"use client";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

// Versión inicial: arma el mensaje y abre WhatsApp. Cuando BID confirme el canal
// operativo (endpoint de leads / correo), se conecta aquí sin cambiar el diseño.
export default function ContactForm() {
  const params = useSearchParams();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nombre = String(f.get("nombre") || "").trim();
    const contacto = String(f.get("contacto") || "").trim();
    if (!nombre || !contacto || !f.get("consentimiento")) {
      setError("Completa tu nombre, un teléfono o correo y acepta el aviso de privacidad.");
      return;
    }
    setError("");
    const msg = `Hola BID, soy ${nombre}.\nTipo: ${f.get("tipo")}\nServicio: ${f.get("servicio")}\nZona: ${f.get("zona")}\nDescripción: ${f.get("descripcion")}\nContacto: ${contacto} (${f.get("canal")})`;
    if (site.whatsapp) window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
  }

  const field = "mt-2 w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[16px] outline-none transition focus:border-petrol focus:ring-4 focus:ring-petrol/10";

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] bg-white p-10" role="status">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-petrol">Listo</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Recibimos tu solicitud.</h2>
          <p className="mt-3 text-muted">
            {site.whatsapp ? "Se abrió WhatsApp con tu mensaje; envíalo para que te respondamos." : "[Pendiente: conectar el envío al canal operativo de BID.] Mientras tanto, escríbenos por WhatsApp."}
          </p>
          <button type="button" onClick={() => setSent(false)} className="mt-6 font-semibold text-petrol underline underline-offset-4">Enviar otra solicitud</button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <label className="sm:col-span-1 font-medium">Nombre<input name="nombre" required autoComplete="name" className={field} /></label>
          <label className="sm:col-span-1 font-medium">Teléfono o correo<input name="contacto" required autoComplete="tel" className={field} /></label>
          <label className="font-medium">¿Para qué tipo de inmueble?
            <select name="tipo" className={field} defaultValue="Casa"><option>Casa</option><option>Condominio</option><option>Negocio u oficina</option><option>Proyecto de mejora</option></select>
          </label>
          <label className="font-medium">Servicio
            <select name="servicio" className={field} defaultValue={params.get("servicio") ?? "No estoy seguro"}>
              <option>No estoy seguro</option>
              {services.map((s) => <option key={s.slug}>{s.name}</option>)}
            </select>
          </label>
          <label className="font-medium">Municipio o zona<input name="zona" placeholder="Ej. Querétaro, Corregidora…" className={field} /></label>
          <label className="font-medium">¿Cómo prefieres que te contactemos?
            <select name="canal" className={field} defaultValue="WhatsApp"><option>WhatsApp</option><option>Llamada</option><option>Correo</option></select>
          </label>
          <label className="sm:col-span-2 font-medium">Cuéntanos qué pasa
            <textarea name="descripcion" rows={5} maxLength={800} defaultValue={params.get("mensaje") ?? ""} className={field} placeholder="Ej. Hay una mancha de humedad en el techo del baño que creció después de las lluvias." />
          </label>
          <label className="sm:col-span-2 flex items-start gap-3 text-sm text-muted">
            <input type="checkbox" name="consentimiento" className="mt-1 h-5 w-5 accent-[#053d4f]" />
            <span>Acepto el <a href="/aviso-de-privacidad/" className="font-semibold text-petrol underline">aviso de privacidad</a> y que BID me contacte sobre mi solicitud.</span>
          </label>
          {error && <p role="alert" className="sm:col-span-2 rounded-2xl bg-[#fff3c2] px-4 py-3 text-sm text-[#5c4500]">{error}</p>}
          <button type="submit" className="sm:col-span-2 rounded-full bg-sun px-7 py-4 text-lg font-semibold text-ink transition-transform hover:scale-[1.01] active:scale-[0.98]">Enviar solicitud</button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
