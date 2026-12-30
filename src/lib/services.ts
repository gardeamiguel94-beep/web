// Catálogo editorial de servicios. Cada uno genera su página /servicios/[slug]/
// con contenido pensado para SEO de cola larga y para respuestas de IA (GEO).
// Sin precios: el PRD pide no publicarlos sin una fuente aprobada por BID.

export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  name: string;
  short: string;
  image: string;
  imageAlt: string;
  title: string; // <title> SEO
  description: string; // meta description
  answer: string; // respuesta corta (GEO)
  signals: string[];
  causes: string[];
  includes: string[];
  excludes: string[];
  priceFactors: string[];
  problems: string[]; // búsquedas de cola larga que atiende
  faqs: Faq[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "plomeria",
    name: "Plomería",
    short: "Fugas, drenajes, tinacos, calentadores y regaderas.",
    image: "/img/tarja-plomeria.webp",
    imageAlt: "Tarja de cocina con la instalación de plomería revisada",
    title: "Plomería en Querétaro: fugas, drenajes y tinacos",
    description:
      "Servicio de plomería en Querétaro: localizamos fugas, destapamos drenajes y tarjas, instalamos tinacos y calentadores. Cotización por escrito y evidencia del trabajo.",
    answer:
      "En BID atendemos plomería en casas, condominios y negocios de Querétaro. Primero localizamos la causa de la fuga o el atasco, te cotizamos por escrito y cerramos el servicio con fotos del antes y el después.",
    signals: [
      "Manchas de humedad que crecen en muros o plafones",
      "El recibo de agua sube sin explicación",
      "Tarja, lavabo o coladera que drenan lento o huelen mal",
      "El tinaco se vacía rápido o la bomba prende sola",
      "Poca presión en regaderas o llaves",
    ],
    causes: [
      "Tuberías o conexiones dañadas dentro del muro",
      "Sarro y residuos acumulados en drenajes",
      "Válvulas, flotadores o empaques desgastados",
      "Instalaciones hechas sin pendiente o con material inadecuado",
    ],
    includes: [
      "Revisión para encontrar el origen del problema",
      "Cotización por escrito con alcance y materiales",
      "Reparación o instalación coordinada con fecha confirmada",
      "Pruebas de funcionamiento y limpieza del área",
      "Evidencia fotográfica del trabajo terminado",
    ],
    excludes: [
      "Trabajos en la red municipal o medidores de la CEA",
      "Acabados o resanes fuera del alcance cotizado",
    ],
    priceFactors: [
      "Si la falla está a la vista o dentro de muro o piso",
      "Material de la tubería y piezas a cambiar",
      "Acceso al área (azotea, ducto, plafón)",
      "Resanes y acabados que haya que reponer",
    ],
    problems: ["Fugas de agua en muro", "Destapar drenaje y tarjas", "Instalación de tinacos y bombas", "Calentadores", "Regaderas y llaves"],
    faqs: [
      { q: "¿Pueden encontrar una fuga sin romper todo el muro?", a: "Primero revisamos síntomas, presión y humedad para acotar la zona y abrir lo mínimo necesario. Te explicamos el método antes de empezar." },
      { q: "¿Atienden urgencias de plomería?", a: "Escríbenos por WhatsApp con fotos o video del problema; te decimos qué hacer mientras llega el técnico y coordinamos la visita según disponibilidad." },
      { q: "¿Me dan la cotización antes de trabajar?", a: "Sí. Siempre recibes una cotización por escrito con lo que incluye y lo que no, antes de iniciar. La cotización tiene vigencia de 7 días." },
      { q: "¿El trabajo tiene garantía?", a: "Sí. Todos nuestros trabajos tienen garantía mínima de 90 días; según el trabajo puede ser mayor y queda por escrito en la cotización." },
      { q: "¿Trabajan en condominios y negocios?", a: "Sí, atendemos casas, áreas comunes de condominios, locales y oficinas." },
    ],
    related: ["impermeabilizacion", "remodelacion", "electricidad"],
  },
  {
    slug: "impermeabilizacion",
    name: "Impermeabilización",
    short: "Azoteas, goteras, filtraciones, humedad y salitre.",
    image: "/img/azotea-impermeabilizada.webp",
    imageAlt: "Azotea recién impermeabilizada en color blanco",
    title: "Impermeabilización en Querétaro: azoteas y goteras",
    description:
      "Impermeabilización de azoteas en Querétaro: revisamos goteras, filtraciones y humedad antes de aplicar. Cotización por escrito y evidencia del antes y después.",
    answer:
      "Impermeabilizamos azoteas de casas, condominios y negocios en Querétaro. Antes de aplicar revisamos grietas, pendientes y bajadas de agua, porque una gotera mal diagnosticada vuelve en la siguiente temporada de lluvias.",
    signals: [
      "Goteras o manchas en el techo después de llover",
      "Impermeabilizante agrietado, inflado o despegado",
      "Encharcamientos en la azotea",
      "Salitre o pintura que se cae en muros",
      "Humedad que regresa aunque ya se impermeabilizó",
    ],
    causes: [
      "Grietas en losa o pretiles sin sellar",
      "Pendientes deficientes que estancan el agua",
      "Bajadas pluviales tapadas o mal selladas",
      "Producto aplicado sin preparar la superficie",
    ],
    includes: [
      "Revisión de la azotea y del origen de la filtración",
      "Limpieza y preparación de la superficie",
      "Sellado de grietas y puntos críticos",
      "Aplicación del sistema acordado en la cotización",
      "Fotos del proceso y del resultado final",
    ],
    excludes: ["Reparaciones estructurales de losa", "Cambio de bajadas fuera del alcance cotizado"],
    priceFactors: [
      "Metros cuadrados de la azotea",
      "Estado del impermeabilizante actual (retirar o recubrir)",
      "Tipo de sistema (acrílico, prefabricado u otro)",
      "Cantidad de grietas, pretiles y accesos",
    ],
    problems: ["Impermeabilizar azotea", "Goteras y filtraciones", "Humedad y salitre en muros"],
    faqs: [
      { q: "¿Cuándo conviene impermeabilizar en Querétaro?", a: "Lo ideal es antes de la temporada de lluvias, con la superficie seca. Si ya tienes goteras, conviene revisar cuanto antes para que el daño no crezca." },
      { q: "¿Por qué regresa la humedad si ya impermeabilicé?", a: "Muchas veces el origen no es la azotea: puede ser una grieta en un pretil, una bajada mal sellada o una fuga de plomería. Por eso revisamos antes de aplicar." },
      { q: "¿Se puede aplicar encima del impermeabilizante viejo?", a: "Depende de su estado. Si está despegado o inflado hay que retirarlo; te lo indicamos en la cotización." },
      { q: "¿Qué incluye la cotización?", a: "Metros, preparación, sistema a aplicar, tiempos y condiciones, por escrito." },
    ],
    related: ["plomeria", "pintura", "remodelacion"],
  },
  {
    slug: "electricidad",
    name: "Electricidad",
    short: "Fallas, cortos, contactos, lámparas y revisiones.",
    image: "/img/electricidad-contacto.webp",
    imageAlt: "Técnico instalando un contacto eléctrico en la pared",
    title: "Electricista en Querétaro: fallas, contactos y lámparas",
    description:
      "Servicio eléctrico en Querétaro: revisamos cortos y fallas, instalamos contactos, lámparas y ventiladores. Cotización por escrito y trabajo documentado.",
    answer:
      "Atendemos fallas eléctricas e instalaciones en Querétaro: cortos, pastillas que se botan, contactos sin corriente, lámparas y ventiladores. Revisamos con seguridad, cotizamos por escrito y dejamos evidencia del trabajo.",
    signals: [
      "Huele a cable quemado o un contacto se calienta",
      "La pastilla se bota o la luz se va continuamente",
      "Contactos o apagadores que no funcionan",
      "Focos que parpadean o luz muy baja",
      "Cables pelados o instalaciones improvisadas",
    ],
    causes: [
      "Circuitos sobrecargados",
      "Conexiones flojas o cable de calibre inadecuado",
      "Instalaciones antiguas sin tierra física",
      "Equipos conectados al mismo circuito",
    ],
    includes: [
      "Diagnóstico de la falla con equipo de medición",
      "Cotización por escrito antes de intervenir",
      "Reparación o instalación con material adecuado",
      "Pruebas de funcionamiento",
      "Evidencia del trabajo y recomendaciones",
    ],
    excludes: ["Trabajos en la acometida o medidor de CFE", "Obra civil fuera del alcance cotizado"],
    priceFactors: [
      "Tiempo de diagnóstico para localizar la falla",
      "Si hay que cablear de nuevo o solo cambiar piezas",
      "Cantidad de contactos, lámparas o equipos",
      "Altura y acceso (plafones, fachadas)",
    ],
    problems: ["Cortos y fallas eléctricas", "Instalar contactos, lámparas y ventiladores", "Revisión de instalación eléctrica"],
    faqs: [
      { q: "Huele a quemado en un contacto, ¿qué hago?", a: "Desconecta lo que esté conectado, baja la pastilla de ese circuito si puedes hacerlo con seguridad y no lo uses hasta que se revise. Escríbenos para agendar." },
      { q: "¿Por qué se bota la pastilla?", a: "Suele ser sobrecarga, un corto o un equipo dañado. Se diagnostica midiendo el circuito; cambiar la pastilla por una más grande no lo resuelve y puede ser riesgoso." },
      { q: "¿Instalan ventiladores y lámparas?", a: "Sí, incluyendo el soporte y la conexión. Te cotizamos según la altura y el tipo de techo." },
      { q: "¿Trabajan en locales y oficinas?", a: "Sí, atendemos casas, áreas comunes y negocios." },
    ],
    related: ["remodelacion", "plomeria", "pintura"],
  },
  {
    slug: "pintura",
    name: "Pintura",
    short: "Interiores, fachadas, edificios y bardas.",
    image: "/img/pintura-exterior-rodillo.webp",
    imageAlt: "Técnico pintando una barda exterior con rodillo",
    title: "Pintura de fachadas e interiores en Querétaro",
    description:
      "Pintura de interiores, fachadas, edificios y bardas en Querétaro. Preparación de superficie, resanes y acabado limpio, con cotización por escrito.",
    answer:
      "Pintamos interiores, fachadas, edificios y bardas en Querétaro. El acabado depende de la preparación: limpiamos, resanamos grietas y sellamos antes de aplicar, y protegemos marcos y pisos durante el trabajo.",
    signals: [
      "Pintura descarapelada o con salitre",
      "Grietas finas en muros o fachadas",
      "Manchas de humedad o moho",
      "Fachada deslavada por sol y lluvia",
    ],
    causes: [
      "Humedad sin resolver detrás de la pintura",
      "Superficie sin sellador antes de pintar",
      "Pintura inadecuada para exterior",
    ],
    includes: [
      "Limpieza y resane de grietas",
      "Aplicación de sellador",
      "Dos capas de pintura (o lo acordado)",
      "Protección de marcos, zoclos y pisos",
      "Limpieza final y evidencia",
    ],
    excludes: ["Trabajos en altura que requieran equipo especial no cotizado", "Herrería o carpintería"],
    priceFactors: [
      "Metros cuadrados y altura",
      "Estado de la superficie y resanes necesarios",
      "Tipo de pintura y número de capas",
      "Andamios o equipo para fachadas",
    ],
    problems: ["Pintura de interiores", "Pintura de fachadas y edificios", "Pintura de bardas"],
    faqs: [
      { q: "¿Pintan fachadas de edificios?", a: "Sí, con el equipo adecuado para trabajo en altura según el proyecto." },
      { q: "¿En el Centro Histórico hay restricciones?", a: "Las fachadas en zonas de patrimonio pueden tener reglas de color y permisos. Lo revisamos antes de cotizar." },
      { q: "¿Qué pasa si hay humedad?", a: "Primero se atiende la causa; pintar encima solo esconde el problema por unas semanas." },
    ],
    related: ["impermeabilizacion", "limpieza-e-hidrolavado", "remodelacion"],
  },
  {
    slug: "carpinteria-y-pisos",
    name: "Carpintería y pisos",
    short: "Piso laminado, muebles a la medida, closets, puertas y persianas.",
    image: "/img/piso-laminado-tecnico.webp",
    imageAlt: "Instalador colocando piso laminado en una recámara",
    title: "Piso laminado, muebles a la medida y persianas en Querétaro",
    description:
      "Instalación de piso laminado (también sobre piso existente), muebles a la medida, closets, gabinetes, puertas y persianas en Querétaro. Cotización por escrito y garantía.",
    answer:
      "Instalamos piso laminado, fabricamos muebles a la medida, closets y gabinetes, e instalamos puertas y persianas en Querétaro. El laminado puede ir sobre el piso existente si está nivelado; lo revisamos antes y te lo indicamos en la cotización.",
    signals: [
      "Piso desgastado o anticuado",
      "Closets o gabinetes dañados",
      "Puertas que no cierran bien",
      "Transiciones desniveladas entre pisos",
    ],
    causes: ["Desgaste por uso", "Humedad en madera", "Instalaciones sin nivelar"],
    includes: [
      "Revisión y nivelación de la superficie",
      "Bajo piso (underlay) y colocación con sistema clic",
      "Zoclo perimetral y sellado de juntas",
      "Ajuste e instalación de puertas, gabinetes o muebles",
      "Instalación de persianas",
      "Limpieza y evidencia final",
    ],
    excludes: ["Material no especificado en la cotización", "Nivelaciones mayores de losa"],
    priceFactors: ["Metros cuadrados", "Modelo y calidad del laminado", "Retiro de piso anterior", "Cortes especiales, escaleras y transiciones"],
    problems: ["Instalar piso laminado", "Muebles a la medida", "Closets y gabinetes", "Puertas", "Persianas"],
    faqs: [
      { q: "¿Se puede poner laminado encima del piso que ya tengo?", a: "Sí, si el piso está firme y nivelado. Lo revisamos antes y, si no conviene, te explicamos por qué." },
      { q: "¿Ustedes consiguen el material?", a: "Podemos cotizar con material incluido o solo instalación; queda por escrito." },
      { q: "¿Cuánto tarda una recámara?", a: "Depende de los metros y del estado del piso. Te damos el tiempo estimado en la cotización." },
    ],
    related: ["remodelacion", "pintura"],
  },
  {
    slug: "remodelacion",
    name: "Remodelación",
    short: "Baños, cocinas, ampliaciones y acabados.",
    image: "/img/bano-terminado.webp",
    imageAlt: "Baño remodelado con mueble de madera y lavabo blanco",
    title: "Remodelación de baños, cocinas y ampliaciones en Querétaro",
    description:
      "Remodelación en Querétaro: baños, cocinas, ampliaciones y acabados, coordinados por etapas con cronograma y evidencia de avance.",
    answer:
      "Coordinamos remodelaciones de baños, cocinas, ampliaciones y acabados en Querétaro. Dividimos el proyecto en etapas, cada una con su alcance y su evidencia, para que sepas siempre en qué va.",
    signals: ["Baño o cocina que ya no funciona para tu familia", "Necesitas un espacio más", "Acabados deteriorados"],
    causes: ["Instalaciones antiguas", "Cambio de necesidades", "Desgaste"],
    includes: [
      "Levantamiento y propuesta por etapas",
      "Cotización con cronograma",
      "Coordinación de oficios (plomería, electricidad, acabados)",
      "Seguimiento del avance",
      "Entrega con evidencia y confirmación",
    ],
    excludes: ["Trámites y licencias (salvo acuerdo)", "Proyecto arquitectónico estructural"],
    priceFactors: ["Alcance y metros", "Acabados elegidos", "Instalaciones a cambiar", "Demoliciones y retiro de escombro"],
    problems: ["Remodelación de baños", "Remodelación de cocinas", "Ampliaciones", "Acabados"],
    faqs: [
      { q: "¿Cómo sé en qué va mi obra?", a: "Trabajamos por etapas con cronograma y te compartimos el avance y la evidencia de cada una." },
      { q: "¿Manejan todos los oficios?", a: "Coordinamos plomería, electricidad, carpintería, pintura y acabados en un mismo proyecto." },
      { q: "¿Se paga por etapas?", a: "Las condiciones de pago quedan en la cotización por escrito." },
    ],
    related: ["plomeria", "electricidad", "carpinteria-y-pisos"],
  },
  {
    slug: "velarias-y-sombras",
    name: "Velarias y sombras",
    short: "Terrazas, patios y áreas comunes con sombra.",
    image: "/img/velaria-azotea.webp",
    imageAlt: "Velarias blancas instaladas sobre una azotea",
    title: "Velarias y sombras para terrazas en Querétaro",
    description:
      "Instalación de velarias y sombras para terrazas, patios y áreas comunes en Querétaro. Propuesta a medida y anclajes revisados.",
    answer:
      "Instalamos velarias para dar sombra a terrazas, patios y áreas comunes en Querétaro. Revisamos dónde anclar y la tensión necesaria para que resistan sol y viento.",
    signals: ["Terraza que no se usa por el sol", "Áreas comunes sin sombra", "Lonas viejas o rotas"],
    causes: ["Exposición solar intensa", "Anclajes débiles en instalaciones anteriores"],
    includes: ["Visita y propuesta a medida", "Anclajes y estructura acordados", "Instalación y tensado", "Evidencia final"],
    excludes: ["Obra civil mayor no cotizada"],
    priceFactors: ["Metros a cubrir", "Tipo de lona", "Estructura o anclajes necesarios", "Altura e instalación"],
    problems: ["Velarias para terraza", "Sombras para áreas comunes"],
    faqs: [
      { q: "¿Resisten el viento?", a: "Depende del anclaje y la tensión; por eso revisamos el lugar antes de proponer." },
      { q: "¿Sirven para condominios?", a: "Sí, para áreas comunes, albercas y juegos." },
    ],
    related: ["impermeabilizacion", "remodelacion"],
  },
  {
    slug: "limpieza-e-hidrolavado",
    name: "Limpieza e hidrolavado",
    short: "Fachadas, bardas y estacionamientos.",
    image: "/img/hidrolavado-estacionamiento.webp",
    imageAlt: "Hidrolavado de una barda en un estacionamiento",
    title: "Hidrolavado de fachadas, bardas y estacionamientos en Querétaro",
    description:
      "Hidrolavado y limpieza de fachadas, bardas y estacionamientos en Querétaro, como trabajo único o mantenimiento programado.",
    answer:
      "Hacemos hidrolavado de fachadas, bardas y estacionamientos en Querétaro, como servicio único o programado para condominios y negocios.",
    signals: ["Fachadas con polvo, moho o escurrimientos", "Bardas manchadas", "Estacionamientos sucios"],
    causes: ["Polvo y contaminación", "Humedad y moho", "Falta de mantenimiento programado"],
    includes: ["Revisión del área", "Hidrolavado con equipo adecuado", "Protección de áreas verdes y accesos", "Evidencia antes y después"],
    excludes: ["Pintura posterior (se cotiza aparte)"],
    priceFactors: ["Metros cuadrados", "Altura", "Tipo de suciedad", "Frecuencia si es programado"],
    problems: ["Hidrolavado de fachadas", "Limpieza de bardas", "Limpieza de estacionamientos"],
    faqs: [
      { q: "¿Pueden hacerlo de forma programada?", a: "Sí, para condominios y negocios armamos un calendario de mantenimiento." },
      { q: "¿El hidrolavado daña la pintura?", a: "Ajustamos la presión según la superficie; si la pintura ya está suelta, te lo indicamos." },
    ],
    related: ["pintura", "jardineria"],
  },
  {
    slug: "tablaroca-y-durock",
    name: "Tablaroca y durock",
    short: "Muros, plafones, divisiones y fachadas ligeras.",
    image: "/img/g/tablaroca-y-durock-1.webp",
    imageAlt: "Técnico armando un muro de tablaroca con estructura metálica",
    title: "Tablaroca y durock en Querétaro: muros, plafones y divisiones",
    description:
      "Instalación y reparación de tablaroca y durock en Querétaro: muros divisorios, plafones, nichos, cajillos y muros exteriores. Cotización por escrito y garantía.",
    answer:
      "En BID instalamos y reparamos tablaroca y durock en casas, condominios y negocios de Querétaro: muros divisorios, plafones, cajillos, nichos y muros en zonas húmedas o exteriores. Te cotizamos por escrito y entregamos con evidencia.",
    signals: [
      "Quieres dividir un espacio sin levantar muro de block",
      "Plafón con manchas, grietas o desprendido",
      "Necesitas ocultar instalaciones, tuberías o vigas",
      "Muro de tablaroca golpeado o con humedad",
      "Buscas un muro en baño, terraza o exterior (durock)",
    ],
    causes: [
      "Filtraciones que reblandecen el panel de yeso",
      "Uniones sin cinta o sin tratamiento adecuado",
      "Estructura sin la separación correcta entre postes",
      "Tablaroca común usada donde se necesitaba panel resistente a humedad o durock",
    ],
    includes: [
      "Medición y revisión del espacio",
      "Estructura metálica (postes, canales y refuerzos)",
      "Colocación de tablaroca, panel antihumedad o durock según la zona",
      "Cinta, compuesto y acabado listo para pintar",
      "Limpieza y evidencia del trabajo",
    ],
    excludes: [
      "Pintura final, si no está en la cotización",
      "Instalaciones eléctricas o hidráulicas dentro del muro (se cotizan aparte)",
    ],
    priceFactors: [
      "Metros cuadrados y altura",
      "Tipo de panel: tablaroca, antihumedad o durock",
      "Curvas, nichos, cajillos y detalles",
      "Si incluye aislante acústico o térmico",
    ],
    problems: ["Muros divisorios de tablaroca", "Plafones", "Durock en baños y exteriores", "Cajillos y nichos", "Reparar tablaroca dañada"],
    faqs: [
      { q: "¿Cuál es la diferencia entre tablaroca y durock?", a: "La tablaroca es panel de yeso para interiores secos; el durock es panel de cemento para baños, cocinas, exteriores y zonas con humedad. Te recomendamos el adecuado según dónde va." },
      { q: "¿Un muro de tablaroca aguanta colgar cosas?", a: "Sí, si se prevén refuerzos donde van tele, repisas o muebles. Dinos qué quieres colgar para dejarlo listo." },
      { q: "¿Se puede reparar solo una parte del plafón?", a: "Sí. Primero vemos por qué se dañó (casi siempre humedad) para que no vuelva a pasar." },
    ],
    related: ["pintura", "electricidad", "remodelacion"],
  },
  {
    slug: "albanileria-y-concreto",
    name: "Albañilería y concreto",
    short: "Muros, castillos, losas, firmes y colados.",
    image: "/img/g/albanileria-y-concreto-1.webp",
    imageAlt: "Armado de acero listo para el colado de una losa",
    title: "Albañilería en Querétaro: muros, losas, firmes y colados",
    description:
      "Albañilería en Querétaro: levantamiento de muros, castillos y cadenas, losas, firmes y colados de concreto para ampliaciones y remodelaciones. Cotización por etapas y garantía.",
    answer:
      "En BID hacemos albañilería para casas, condominios y negocios en Querétaro: levantamos muros, armamos castillos y cadenas, colamos losas y firmes de concreto. Trabajamos ampliaciones y remodelaciones; no hacemos obra civil de gran escala.",
    signals: [
      "Necesitas un cuarto, terraza o ampliación",
      "Quieres cerrar un espacio con muro de block o tabique",
      "Losa o firme con grietas o hundimientos",
      "Patio o cochera que necesita firme de concreto",
      "Muros o bardas que hay que levantar o reforzar",
    ],
    causes: [
      "Colados sin el curado adecuado",
      "Armados de acero insuficientes o mal anclados",
      "Firmes sin compactar el terreno",
      "Muros sin castillos ni cadenas de amarre",
    ],
    includes: [
      "Visita, medición y revisión del área",
      "Cotización por etapas: cimentación, muros, losa, acabados",
      "Cimbra, armado de acero y colado",
      "Levantamiento de muros con castillos y cadenas",
      "Limpieza de obra y evidencia de cada etapa",
    ],
    excludes: [
      "Obra civil de gran escala (edificios, naves industriales)",
      "Proyectos que requieran cálculo estructural o licencia sin el responsable correspondiente",
    ],
    priceFactors: [
      "Metros cuadrados o metros lineales",
      "Tipo de muro y espesor de losa o firme",
      "Acceso para material y retiro de escombro",
      "Acabados incluidos (aplanado, pintura)",
    ],
    problems: ["Levantamiento de muros", "Losas y colados", "Firmes de concreto", "Castillos y cadenas", "Ampliaciones y cuartos"],
    faqs: [
      { q: "¿Hacen losas completas?", a: "Sí, en ampliaciones y remodelaciones: cimbra, armado y colado. Si el proyecto necesita cálculo estructural o licencia, te lo decimos antes de cotizar." },
      { q: "¿Retiran el escombro?", a: "Lo indicamos en la cotización: puede ir incluido o cotizarse aparte según el volumen." },
      { q: "¿Trabajan obra grande?", a: "Nos enfocamos en ampliaciones, remodelaciones y mantenimiento. No hacemos obra civil de gran escala." },
    ],
    related: ["remodelacion", "herreria", "impermeabilizacion"],
  },
  {
    slug: "herreria",
    name: "Herrería",
    short: "Rejas, portones, protecciones y estructuras metálicas.",
    image: "/img/g/herreria-3.webp",
    imageAlt: "Herrero armando una estructura metálica en azotea",
    title: "Herrería en Querétaro: rejas, portones y estructuras",
    description:
      "Herrería en Querétaro: fabricación e instalación de rejas, portones, protecciones, barandales, bases para tinacos y estructuras metálicas. Cotización por escrito y garantía.",
    answer:
      "En BID fabricamos, instalamos y reparamos herrería en Querétaro: rejas, portones, protecciones, barandales, bases para tinacos y techumbres o estructuras metálicas, con cotización por escrito y evidencia del trabajo.",
    signals: [
      "Portón o reja que se arrastra, no cierra o está oxidada",
      "Necesitas protecciones en ventanas o puertas",
      "Base de tinaco o calentador oxidada o inestable",
      "Quieres una techumbre o estructura para cochera o terraza",
    ],
    causes: [
      "Óxido por falta de pintura anticorrosiva",
      "Bisagras, rieles o soldaduras desgastadas",
      "Anclajes flojos o mal colocados",
    ],
    includes: [
      "Medición y propuesta de diseño",
      "Fabricación con perfil adecuado al uso",
      "Soldadura, anclaje e instalación",
      "Primario anticorrosivo y pintura, si está cotizado",
      "Evidencia del trabajo terminado",
    ],
    excludes: ["Automatización de portones (motor), si no está en la cotización"],
    priceFactors: ["Tipo y calibre del perfil", "Medidas y diseño", "Acabado y pintura", "Altura y acceso para instalar"],
    problems: ["Rejas y protecciones", "Portones", "Bases para tinacos", "Estructuras y techumbres metálicas", "Barandales"],
    faqs: [
      { q: "¿Reparan herrería que ya tengo?", a: "Sí: soldaduras, bisagras, rieles, óxido y pintura. Revisamos si conviene reparar o cambiar." },
      { q: "¿Fabrican a la medida?", a: "Sí, tomamos medidas y te proponemos diseño y material antes de fabricar." },
    ],
    related: ["albanileria-y-concreto", "pintura", "velarias-y-sombras"],
  },
  {
    slug: "jardineria",
    name: "Jardinería",
    short: "Mantenimiento de jardines, poda y áreas verdes.",
    image: "/img/g/jardineria-3.webp",
    imageAlt: "Andador entre plantas en un jardín con mantenimiento",
    title: "Jardinería en Querétaro: mantenimiento de jardines y áreas verdes",
    description:
      "Jardinería en Querétaro: mantenimiento de jardines y áreas verdes de casas, condominios y negocios, poda, limpieza y renovación de pasto. Servicio único o programado.",
    answer:
      "En BID damos mantenimiento a jardines y áreas verdes en Querétaro: poda, limpieza, retiro de hierba y hojas, y renovación de pasto y plantas, como servicio único o programado para condominios y negocios.",
    signals: [
      "Jardín o patio con hierba, hojas y ramas acumuladas",
      "Árboles o arbustos que invaden muros, techos o cables",
      "Pasto seco o con calvas",
      "Áreas verdes comunes descuidadas en el condominio",
    ],
    causes: ["Falta de mantenimiento programado", "Riego irregular", "Plantas que no son adecuadas para el lugar"],
    includes: [
      "Revisión del área",
      "Poda, deshierbe y limpieza",
      "Retiro de residuos verdes",
      "Renovación de pasto o plantas, si está cotizado",
      "Evidencia del antes y el después",
    ],
    excludes: ["Derribo de árboles grandes que requiera permiso municipal"],
    priceFactors: ["Metros cuadrados", "Frecuencia del servicio", "Altura de la poda", "Volumen de residuos"],
    problems: ["Mantenimiento de jardines", "Poda de árboles y arbustos", "Áreas verdes de condominios", "Pasto"],
    faqs: [
      { q: "¿Pueden venir cada mes?", a: "Sí, armamos un calendario de mantenimiento para casas, condominios y negocios." },
      { q: "¿Se llevan la basura verde?", a: "Sí, el retiro de residuos se indica en la cotización." },
    ],
    related: ["limpieza-e-hidrolavado", "velarias-y-sombras", "herreria"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
