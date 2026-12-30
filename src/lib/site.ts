// Datos del negocio en un solo lugar.
// Datos confirmados por BID el 29-dic-2026. Correo y horario: pendientes (no se muestran si están vacíos).
export const site = {
  name: "BID Soluciones Integrales",
  shortName: "BID",
  tagline: "Tu mantenimiento inteligente",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://solucionesintegralesbid.com.mx",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "", // URL de la app (vacío = se ocultan los botones "Mi cuenta")
  city: "Querétaro",
  region: "Querétaro",
  country: "MX",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "524461067045", // solo dígitos con lada
  phone: "+524461067045",
  phoneLabel: "446 106 7045",
  email: "", // pendiente: correo profesional con el dominio
  hours: "8:00 a 20:00 h", // dato de BID; días por confirmar
  areas: ["Querétaro y zona conurbada"],
  warranty: "Garantía mínima de 90 días en todos nuestros trabajos",
};

export function whatsappLink(message = "Hola BID, necesito ayuda con un servicio de mantenimiento.") {
  const text = encodeURIComponent(message);
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${text}` : `/contacto/?mensaje=${text}`;
}

export const nav = [
  { href: "/servicios/", label: "Servicios" },
  { href: "/condominios/", label: "Condominios y negocios" },
  { href: "/como-trabajamos/", label: "Cómo trabajamos" },
  { href: "/tecnologia/", label: "Tecnología" },
  { href: "/nosotros/", label: "Nosotros" },
];

// Interruptor de lanzamiento: mientras no sea "1", el sitio pide a buscadores NO indexarlo
// (versión de revisión con datos pendientes). Se activa en Vercel con NEXT_PUBLIC_SITE_INDEX=1.
export const indexable = process.env.NEXT_PUBLIC_SITE_INDEX === "1";
