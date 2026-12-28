// Datos del negocio en un solo lugar.
// IMPORTANTE: los valores entre corchetes los confirma BID antes de publicar.
export const site = {
  name: "BID Soluciones Integrales",
  shortName: "BID",
  tagline: "Tu mantenimiento inteligente",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://solucionesintegralesbid.com.mx",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "#mi-cuenta", // host de la app Base44 (pendiente)
  city: "Querétaro",
  region: "Querétaro",
  country: "MX",
  // Pendientes de BID
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "", // solo dígitos con lada, p. ej. 5244XXXXXXXX
  phoneLabel: "[TELÉFONO]",
  email: "[CORREO]",
  hours: "[HORARIO DE ATENCIÓN]",
  areas: ["Querétaro", "[OTRAS ZONAS DE COBERTURA]"],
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
