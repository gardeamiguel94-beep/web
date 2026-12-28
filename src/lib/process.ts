import type { Step } from "@/components/StepsLine";

// Proceso general de BID (sale de cómo funciona la app BID OS: solicitud, cotización por etapas,
// seguimiento por estados y cierre con evidencia).
export const generalProcess: Step[] = [
  { t: "Nos cuentas qué pasa", d: "Por WhatsApp, formulario o desde tu cuenta. Una descripción corta y, si puedes, fotos o un video del problema.", get: "respuesta con el siguiente paso" },
  { t: "Revisamos la causa", d: "Con tus fotos o en visita. Buscamos el origen, no solo el síntoma, y vemos si hace falta más de un oficio." },
  { t: "Cotización por escrito", d: "Por etapas, con lo que incluye cada una, lo que no y las condiciones. Nada empieza sin tu aprobación.", get: "cotización detallada" },
  { t: "Coordinamos al técnico", d: "Fecha confirmada y quién va. Si algo cambia, te avisamos antes, no el mismo día." },
  { t: "Sigues el avance", d: "El estado del servicio cambia en tu cuenta: confirmado, en camino, en proceso, completado.", get: "seguimiento en tiempo real" },
  { t: "Cerramos con evidencia", d: "Fotos del antes y el después, checklist del trabajo y tu visto bueno para cerrar.", get: "historial de tu inmueble" },
];
