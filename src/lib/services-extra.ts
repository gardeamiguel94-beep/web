// Contenido ampliado por servicio: explicación, proceso propio del oficio, casos por tipo de
// inmueble, prevención y galería de fotos reales de BID (carpeta 02_Insumos del cliente).
// Sin precios, sin garantías ni tiempos prometidos: eso lo define BID por escrito en cada cotización.
import type { Shot } from "@/components/Gallery";
import type { Step } from "@/components/StepsLine";

export type ServiceExtra = {
  hero: string;
  heroPosition?: string;
  kicker: string;
  intro: string[];
  process: Step[];
  cases: { who: "Casa" | "Condominio" | "Negocio"; text: string }[];
  prevention: string[];
  gallery: Shot[];
};

const g = (slug: string, n: number) => `/img/g/${slug}-${n}.webp`;

export const extras: Record<string, ServiceExtra> = {
  plomeria: {
    hero: g("plomeria", 7),
    heroPosition: "center 35%",
    kicker: "Plomería en Querétaro",
    intro: [
      "Una fuga casi nunca está donde aparece la mancha. El agua viaja por dentro del muro o del firme y sale metros después, por eso cambiar una llave a ciegas suele no resolver nada.",
      "En BID primero ubicamos el origen: revisamos presión, conexiones, registros y la ruta de la tubería. Con eso te decimos qué hay que abrir, qué se puede reparar sin romper y qué conviene cambiar de una vez.",
    ],
    process: [
      { t: "Nos mandas fotos o video", d: "De la mancha, la coladera o el tinaco. Con eso llegamos con la herramienta correcta.", get: "una primera orientación" },
      { t: "Ubicamos el origen", d: "Pruebas de presión y revisión de conexiones, registros y drenajes antes de romper cualquier cosa." },
      { t: "Cotización por etapas", d: "Reparación, material y resanes por separado, para que decidas con claridad.", get: "cotización por escrito" },
      { t: "Reparación y prueba", d: "Hacemos el trabajo, probamos con agua corriendo y revisamos que no quede humedad nueva." },
      { t: "Cierre con evidencia", d: "Fotos del antes y el después y lo que se cambió, para tu historial del inmueble.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Fuga bajo la tarja, regadera con poca presión, calentador que no enciende o tinaco que se vacía de noche." },
      { who: "Condominio", text: "Bajantes compartidas, cisternas y bombas de áreas comunes, filtraciones entre departamentos." },
      { who: "Negocio", text: "Baños de clientes y empleados, tarjas de cocina y drenajes con mucho uso que no pueden esperar." },
    ],
    prevention: [
      "Revisa una vez al año flotadores, válvulas y la tapa del tinaco.",
      "Limpia coladeras y céspol de tarjas para evitar sarro y malos olores.",
      "Si el recibo sube sin razón, cierra todas las llaves y mira si el medidor sigue girando.",
    ],
    gallery: [
      { src: g("plomeria", 1), alt: "Céspol y conexiones nuevas bajo un lavabo" },
      { src: g("plomeria", 2), alt: "Técnico sellando una tarja de acero inoxidable" },
      { src: g("plomeria", 3), alt: "Instalación de llave y conexión en baño" },
      { src: g("plomeria", 5), alt: "Revisión de plomería bajo un mueble de cocina" },
      { src: g("plomeria", 6), alt: "Tinaco nuevo montado sobre base metálica en azotea" },
      { src: g("plomeria", 7), alt: "Equipo de BID instalando tinaco en azotea" },
    ],
  },
  impermeabilizacion: {
    hero: g("impermeabilizacion", 5),
    kicker: "Impermeabilización en Querétaro",
    intro: [
      "Una gotera es el último síntoma: antes hubo grietas, juntas abiertas, bajantes tapadas o un impermeabilizante que ya cumplió su vida. Si solo se pinta encima, el agua encuentra otra salida.",
      "Revisamos la azotea completa: pendientes, encharcamientos, pretiles, bases de tinacos y uniones con muros. Te proponemos el sistema adecuado para tu losa y preparamos la superficie antes de aplicar.",
    ],
    process: [
      { t: "Revisión de la azotea", d: "Ubicamos grietas, encharcamientos, juntas y zonas con humedad, también por dentro del inmueble.", get: "diagnóstico con fotos" },
      { t: "Propuesta del sistema", d: "Te explicamos qué sistema conviene para tu losa y por qué, con sus alcances.", get: "cotización por escrito" },
      { t: "Preparación de la superficie", d: "Limpieza, retiro de material suelto, sellado de grietas y resanes." },
      { t: "Aplicación", d: "Capas y refuerzos en los puntos críticos: chaflanes, bajantes y bases." },
      { t: "Entrega", d: "Recorrido final contigo y fotos del trabajo terminado.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Goteras en recámaras después de las lluvias, manchas en plafones y salitre en muros." },
      { who: "Condominio", text: "Azoteas comunes, cubos de escalera y estacionamientos con filtraciones que afectan a varios vecinos." },
      { who: "Negocio", text: "Bodegas, locales y oficinas donde una gotera daña mercancía o equipo." },
    ],
    prevention: [
      "Revisa la azotea antes de la temporada de lluvias, no cuando ya está goteando.",
      "Mantén limpias las bajantes y los desagües para que el agua no se estanque.",
      "Las manchas oscuras o el salitre en muros son señal de humedad que hay que atender a tiempo.",
    ],
    gallery: [
      { src: g("impermeabilizacion", 1), alt: "Azotea con impermeabilizante desgastado y zonas de encharcamiento", note: "Problema típico" },
      { src: g("impermeabilizacion", 2), alt: "Plafón con desprendimiento por filtración de agua", note: "Problema típico" },
      { src: g("impermeabilizacion", 3), alt: "Muro de baño con humedad y hongo", note: "Problema típico" },
      { src: g("impermeabilizacion", 4), alt: "Muro con aplanado dañado por humedad", note: "Problema típico" },
      { src: g("impermeabilizacion", 6), alt: "Pasillo de azotea con impermeabilizante blanco recién aplicado", note: "Terminado" },
      { src: g("impermeabilizacion", 7), alt: "Herramienta de trabajo sobre azotea en preparación" },
    ],
  },
  electricidad: {
    hero: g("electricidad", 2),
    kicker: "Electricidad en Querétaro",
    intro: [
      "Un contacto que se calienta, un breaker que se bota o luces que parpadean no son detalles: son avisos de que algo en la instalación está trabajando de más.",
      "Revisamos el circuito completo, no solo el punto que falla. Identificamos cargas, cables y conexiones dañadas, te explicamos el riesgo y te cotizamos la corrección por escrito.",
    ],
    process: [
      { t: "Cuéntanos qué falla", d: "Qué se apaga, cuándo pasa y qué aparatos estaban conectados.", get: "una primera orientación" },
      { t: "Revisión del circuito", d: "Centro de carga, cableado, contactos y conexiones del área afectada." },
      { t: "Propuesta y cotización", d: "Qué se corrige, con qué material y qué se recomienda a futuro.", get: "cotización por escrito" },
      { t: "Corrección y pruebas", d: "Trabajo con el circuito desenergizado y pruebas de funcionamiento al terminar." },
      { t: "Cierre", d: "Fotos del trabajo y explicación de lo que se hizo.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Contactos que no sirven, apagadores, lámparas y ventiladores, breakers que se botan." },
      { who: "Condominio", text: "Iluminación de pasillos, estacionamientos y áreas comunes; bombas y accesos." },
      { who: "Negocio", text: "Iluminación de locales, contactos para equipo y revisiones antes de abrir o remodelar." },
    ],
    prevention: [
      "No conectes muchos aparatos de alto consumo a la misma extensión.",
      "Si un contacto o apagador se calienta o huele a quemado, deja de usarlo y pide revisión.",
      "Antes de remodelar, revisa que la instalación aguante las nuevas cargas.",
    ],
    gallery: [
      { src: g("electricidad", 1), alt: "Técnico instalando contactos junto a un mueble" },
      { src: g("electricidad", 3), alt: "Técnico revisando un contacto a nivel de piso" },
      { src: g("electricidad", 4), alt: "Instalación eléctrica en techo con escalera" },
      { src: g("electricidad", 5), alt: "Técnico instalando una luminaria en plafón" },
      { src: g("electricidad", 6), alt: "Instalación de iluminación en un espacio comercial" },
    ],
  },
  pintura: {
    hero: g("pintura", 3),
    heroPosition: "center 30%",
    kicker: "Pintura en Querétaro",
    intro: [
      "Pintar bien es 70% preparación. Si la pared tiene salitre, grietas o humedad, la pintura nueva se ampolla en pocos meses, por más buena que sea.",
      "Revisamos el estado de los muros, resanamos y sellamos antes de pintar. En fachadas y edificios coordinamos andamios y medidas de seguridad, y protegemos lo que no se va a pintar.",
    ],
    process: [
      { t: "Revisión de muros", d: "Humedad, salitre, grietas y estado de la pintura anterior.", get: "diagnóstico con fotos" },
      { t: "Cotización por áreas", d: "Metros, preparación necesaria y tipo de pintura según interior o exterior.", get: "cotización por escrito" },
      { t: "Preparación", d: "Protección de pisos y muebles, lijado, resanes y sellador donde hace falta." },
      { t: "Aplicación", d: "Manos necesarias y cuidado en cortes, marcos y esquinas." },
      { t: "Entrega limpia", d: "Retiro de protecciones, limpieza y fotos del resultado.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Recámaras, salas, fachadas y bardas; repintado antes de rentar o vender." },
      { who: "Condominio", text: "Fachadas de edificio con andamio, cubos de escalera, bardas perimetrales y estacionamientos." },
      { who: "Negocio", text: "Locales y oficinas con trabajos programados para no detener la operación." },
    ],
    prevention: [
      "Repinta exteriores antes de que la pintura se descarapele: proteges el aplanado.",
      "Atiende primero la humedad; si no, la pintura nueva se ampolla.",
      "Lava fachadas y bardas antes de pintar para que la pintura adhiera.",
    ],
    gallery: [
      { src: g("pintura", 1), alt: "Pintores trabajando en la fachada de un edificio con escalera y andamio" },
      { src: g("pintura", 3), alt: "Pintor aplicando pintura con rodillo en barda exterior" },
      { src: g("pintura", 4), alt: "Técnico resanando un muro interior antes de pintar" },
      { src: g("pintura", 5), alt: "Fachada con trabajos de pintura y resane en altura" },
      { src: g("pintura", 6), alt: "Preparación de muros interiores en obra" },
    ],
  },
  "carpinteria-y-pisos": {
    hero: "/img/g/bg-chispas.webp",
    kicker: "Carpintería y pisos en Querétaro",
    intro: [
      "Un piso laminado bien instalado depende del firme: si está desnivelado o húmedo, las tablas se levantan o truenan. Lo mismo un closet: si las medidas no se toman con cuidado, las puertas no cierran.",
      "Medimos, revisamos el firme y te proponemos material y acabado. Instalamos piso laminado, zoclos y transiciones, y fabricamos o reparamos closets, gabinetes, puertas y muebles a la medida.",
    ],
    process: [
      { t: "Medición y revisión", d: "Medidas exactas, nivel y humedad del firme, puertas y marcos que hay que ajustar." },
      { t: "Propuesta de material", d: "Opciones de piso o acabado de madera, con lo que incluye cada una.", get: "cotización por escrito" },
      { t: "Preparación", d: "Retiro de piso anterior si aplica, nivelación y base." },
      { t: "Instalación o fabricación", d: "Colocación, cortes, zoclos y transiciones; o armado e instalación del mueble." },
      { t: "Detalle final", d: "Sellado, limpieza y revisión de puertas y cajones.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Piso laminado en recámaras, closets y gabinetes de cocina, puertas que rozan o no cierran." },
      { who: "Condominio", text: "Departamentos para renta que necesitan piso y closets listos en poco tiempo." },
      { who: "Negocio", text: "Oficinas, mostradores y muebles a la medida para locales." },
    ],
    prevention: [
      "Evita trapear el laminado con mucha agua: la humedad hincha las juntas.",
      "Pon protectores de fieltro en patas de sillas y muebles.",
      "Ajusta bisagras de closets y gabinetes en cuanto empiecen a caerse.",
    ],
    gallery: [
      { src: g("carpinteria-y-pisos", 1), alt: "Mueble a la medida en madera con compartimentos" },
      { src: g("carpinteria-y-pisos", 2), alt: "Closet de piso a techo con acabado madera" },
      { src: g("carpinteria-y-pisos", 3), alt: "Armado de mueble en taller" },
      { src: g("carpinteria-y-pisos", 4), alt: "Técnico armando un gabinete blanco" },
      { src: g("carpinteria-y-pisos", 5), alt: "Instalador colocando zoclo junto a piso laminado" },
      { src: g("carpinteria-y-pisos", 6), alt: "Recámara con piso laminado recién instalado" },
      { src: g("carpinteria-y-pisos", 7), alt: "Piso laminado en proceso de instalación", note: "En proceso" },
      { src: g("carpinteria-y-pisos", 8), alt: "Tablas de piso laminado colocadas" },
    ],
  },
  remodelacion: {
    hero: "/img/g/bg-corte.webp",
    kicker: "Remodelación en Querétaro",
    intro: [
      "Una remodelación involucra varios oficios en orden: demolición, plomería, electricidad, albañilería, acabados y limpieza. El problema suele ser coordinarlos para que uno no deshaga el trabajo del otro.",
      "En BID un solo responsable arma el plan por etapas, te cotiza cada una por escrito y te muestra el avance con fotos. Así sabes en qué va la obra sin tener que estar ahí todos los días.",
    ],
    process: [
      { t: "Visita y levantamiento", d: "Qué quieres lograr, medidas, instalaciones existentes y restricciones del inmueble." },
      { t: "Plan por etapas", d: "Orden de trabajos, materiales y tiempos estimados para cada etapa.", get: "cotización por etapas" },
      { t: "Obra coordinada", d: "Un responsable coordina a cada oficio y te avisa antes de cualquier cambio." },
      { t: "Avance visible", d: "Fotos del progreso y estado de cada etapa en tu cuenta.", get: "seguimiento con fotos" },
      { t: "Entrega", d: "Recorrido final, detalles corregidos y limpieza de obra.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Baños y cocinas completas, cambio de pisos, ampliaciones, cuartos de servicio y terrazas." },
      { who: "Condominio", text: "Departamentos que se entregan o se rentan, áreas comunes y accesos." },
      { who: "Negocio", text: "Adecuación de locales y oficinas, estructuras metálicas y mostradores." },
    ],
    prevention: [
      "Define el alcance completo antes de empezar: los cambios a medio camino son los que más cuestan.",
      "Pide la cotización por etapas para poder avanzar según tu presupuesto.",
      "Aprovecha la obra para revisar plomería y electricidad que quedarán ocultas.",
    ],
    gallery: [
      { src: g("remodelacion", 1), alt: "Obra con cimbra de madera durante una ampliación", note: "En proceso" },
      { src: g("remodelacion", 2), alt: "Carpintero trabajando en un recubrimiento de madera" },
      { src: g("remodelacion", 3), alt: "Instalación de mueble de baño" },
      { src: g("remodelacion", 4), alt: "Baño remodelado con mueble flotante y lavabo sobre cubierta", note: "Terminado" },
      { src: g("remodelacion", 5), alt: "Técnico instalando un gabinete de baño" },
      { src: g("remodelacion", 6), alt: "Colocación de recubrimiento en muro" },
      { src: g("remodelacion", 7), alt: "Armado de acero para losa", note: "En proceso" },
      { src: g("remodelacion", 8), alt: "Soldadura de estructura metálica" },
      { src: g("remodelacion", 9), alt: "Estructura metálica en azotea" },
      { src: g("remodelacion", 10), alt: "Cocina con muebles oscuros y campana", note: "Terminado" },
    ],
  },
  "velarias-y-sombras": {
    hero: "/img/g/bg-velaria.webp",
    kicker: "Velarias y sombras en Querétaro",
    intro: [
      "Una velaria bien tensada da sombra y deja pasar el aire; una mal anclada se ondula, junta agua y se rasga con el viento.",
      "Revisamos el espacio, la orientación del sol y los puntos donde se puede anclar con seguridad. Instalamos velarias nuevas y damos mantenimiento a las existentes: tensado, herrajes y reparación de lonas.",
    ],
    process: [
      { t: "Visita al espacio", d: "Medidas, orientación del sol y puntos de anclaje en muros, columnas o estructura." },
      { t: "Propuesta", d: "Forma, número de puntas y tipo de anclaje.", get: "cotización por escrito" },
      { t: "Anclajes y estructura", d: "Colocación de bases, postes o herrajes según lo propuesto." },
      { t: "Instalación y tensado", d: "Montaje de la lona y tensado para que no acumule agua." },
      { t: "Entrega", d: "Revisión final y recomendaciones de cuidado.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Terrazas, patios, cocheras y azoteas que se usan como área de convivencia." },
      { who: "Condominio", text: "Áreas comunes, juegos infantiles, estacionamientos y roof gardens." },
      { who: "Negocio", text: "Terrazas de restaurantes, accesos y estacionamientos de clientes." },
    ],
    prevention: [
      "Revisa el tensado después de temporadas de viento fuerte.",
      "Si la lona junta agua, hay que retensarla antes de que se rasgue.",
      "Limpia hojas y polvo para alargar la vida de la lona.",
    ],
    gallery: [
      { src: g("velarias-y-sombras", 1), alt: "Velarias blancas instaladas sobre azotea", note: "Terminado" },
      { src: g("velarias-y-sombras", 2), alt: "Velarias tensadas con vista a la ciudad" },
      { src: g("velarias-y-sombras", 3), alt: "Sistema de velarias de varias puntas en azotea" },
      { src: g("velarias-y-sombras", 4), alt: "Velaria con rasgadura por falta de tensado", note: "Problema típico" },
      { src: g("velarias-y-sombras", 5), alt: "Lona dañada antes de su reparación", note: "Problema típico" },
    ],
  },
  "limpieza-e-hidrolavado": {
    hero: "/img/g/bg-estacionamiento.webp",
    kicker: "Limpieza e hidrolavado en Querétaro",
    intro: [
      "El polvo, el hollín y el moho van apagando fachadas, bardas y pisos exteriores. Un hidrolavado bien hecho recupera la superficie y la deja lista para pintar o sellar.",
      "Usamos la presión adecuada para cada material, para limpiar sin dañar aplanados ni juntas, y coordinamos el trabajo en horarios que no afecten tu operación. También damos mantenimiento a jardines y áreas verdes.",
    ],
    process: [
      { t: "Revisión del área", d: "Tipo de superficie, nivel de suciedad, tomas de agua y drenaje." },
      { t: "Cotización", d: "Metros, horarios y si se combina con pintura o sellado.", get: "cotización por escrito" },
      { t: "Protección", d: "Cubrimos ventanas, accesos y áreas que no deben mojarse." },
      { t: "Hidrolavado", d: "Limpieza con la presión correcta para cada superficie." },
      { t: "Entrega", d: "Revisión y fotos del antes y el después.", get: "evidencia del trabajo" },
    ],
    cases: [
      { who: "Casa", text: "Fachadas, cocheras, patios y bardas antes de pintar." },
      { who: "Condominio", text: "Estacionamientos, bardas perimetrales, andadores y fachadas de edificio." },
      { who: "Negocio", text: "Accesos, estacionamientos de clientes y fachadas que dan la primera impresión." },
    ],
    prevention: [
      "Un hidrolavado al año mantiene fachadas y bardas en buen estado.",
      "Hidrolava antes de pintar: la pintura adhiere mejor sobre superficie limpia.",
      "Atiende manchas de moho pronto; con el tiempo dañan el aplanado.",
    ],
    gallery: [
      { src: g("limpieza-e-hidrolavado", 1), alt: "Muro a medio hidrolavar: la mitad limpia contrasta con la sucia", note: "Antes y después" },
      { src: g("limpieza-e-hidrolavado", 2), alt: "Hidrolavado de barda en estacionamiento" },
      { src: g("limpieza-e-hidrolavado", 3), alt: "Patio con hojas antes del mantenimiento de jardín", note: "Antes" },
      { src: g("limpieza-e-hidrolavado", 4), alt: "Jardín con pasto y área limpia", note: "Después" },
      { src: g("limpieza-e-hidrolavado", 5), alt: "Técnico trabajando en barda perimetral" },
    ],
  },
};
