/**
 * Datos estructurados y lógica del Armador de Ruta
 * Propuesta Estratégica para Que Chivo — Jonathan Aquino (22/12/2026)
 * Incluye los 5 ajustes de claridad aprobados sin alterar precios ni alcances.
 */

export const PROPOSAL_META = {
  brand: "QUE CHIVO",
  brandTagline: "Streetwear · Custom Oversize & Gorras",
  dropCode: "DROP 00 // 2026",
  title: "Propuesta Estratégica de Branding, Social Media Marketing & Content Creation",
  presenter: "Jonathan Aquino",
  presenterRole: "Especialista en Social Media Marketing & Branding",
  date: "22/12/2026",
  validity: "15 días calendario",
  location: "AMSS · El Salvador",
  trajectoryStart: 25,
  trajectoryTarget: 100,
};

export const CHAPTERS = [
  { id: "ch-0", num: "00", short: "PORTADA", label: "Drop 00 · Portada" },
  { id: "ch-1", num: "01", short: "DIAGNÓSTICO", label: "Diagnóstico y Oportunidad" },
  { id: "ch-2", num: "02", short: "MÉTODO", label: "Orden antes que volumen" },
  { id: "ch-3", num: "03", short: "BRANDING", label: "Propuesta 1 · Branding" },
  { id: "ch-4", num: "04", short: "ESTRATEGIA", label: "Ecosistema y Pilares" },
  { id: "ch-5", num: "05", short: "SOCIAL + ADS", label: "Propuesta 2 · Social Media" },
  { id: "ch-6", num: "06", short: "ARMADOR", label: "Plan Escalonado y Armador" },
  { id: "ch-7", num: "07", short: "CIERRE", label: "Respaldo y Próximos Pasos" },
];

export const CHALLENGES = [
  {
    code: "RETO 01",
    title: "Posicionar “Custom Streetwear”, no competir como imprenta genérica",
    problem: "Al vender camisas personalizadas por cotización, el mayor riesgo es que el comprador solo compare precios de estampado.",
    solution: "Elevar el valor percibido destacando el corte oversize, la calidad de tela, el acabado y el respaldo de una marca urbana real.",
  },
  {
    code: "RETO 02",
    title: "Integrar la raíz cultural con enfoque comercial",
    problem: "La esencia salvadoreña del nombre Que Chivo no debe sentirse como souvenir ni competir contra la estética streetwear.",
    solution: "Integrarla como una Cápsula Cultural dentro de una visual urbana contemporánea para convertirla en un diferenciador auténtico.",
  },
  {
    code: "RETO 03",
    title: "Construir un sistema que ahorre tiempo",
    problem: "Publicar únicamente “cuando queda espacio” frena el crecimiento y desgasta la operación actual del 25%.",
    solution: "Instalar un flujo ordenado de contenido y herramientas prácticas para cotizar más rápido sin absorber horas del día.",
  },
  {
    code: "RETO 04",
    title: "Activar las 3 redes con un propósito claro",
    problem: "Hoy existe tracción en un canal, pero la vitrina visual y el alcance orgánico siguen desaprovechados.",
    solution: "Capitalizar Facebook (ventas), activar Instagram (vitrina streetwear) y sumar TikTok (descubrimiento orgánico).",
  },
];

export const METHODOLOGY_STAGES = [
  {
    num: "01",
    verb: "PENSAR",
    phase: "Propuesta 1 — Construcción de Marca",
    desc: "Antes de producir contenido o escalar pauta, construimos los cimientos: concepto Custom Streetwear, identidad visual registrable y orden de sus 4 líneas (Custom, Stock, Cápsula Cultural y Gorras).",
    accent: true,
  },
  {
    num: "02",
    verb: "DIRIGIR",
    phase: "Inicio de Propuesta 2 — Estrategia y Data",
    desc: "Estudiamos las campañas previas de Facebook que ya generaron retorno, definimos el rol de cada red social, establecemos los pilares de contenido y organizamos la entrada de cotizaciones.",
    accent: false,
  },
  {
    num: "03",
    verb: "EJECUTAR",
    phase: "Operación Mensual",
    desc: "Producimos y publicamos piezas con una línea visual coherente y activamos campañas en Meta Ads enfocadas en conversaciones y cotizaciones reales.",
    accent: false,
  },
  {
    num: "04",
    verb: "MEDIR Y RESOLVER",
    phase: "Seguimiento y Mejora Continua",
    desc: "Evaluamos qué contenidos y anuncios generan mejores consultas para ajustar la dirección mes a mes y acompañar la transición hacia una operación al 100%.",
    accent: false,
  },
];

export const SPLIT_QUOTE_RATIONALE = [
  {
    tag: "PROPUESTA 01 · BRANDING",
    type: "INVERSIÓN ÚNICA",
    detail: "Activos propios y permanentes de Que Chivo, listos para estampar prendas, empacar pedidos y tramitar el registro legal de marca a futuro.",
  },
  {
    tag: "PROPUESTA 02 · SOCIAL MEDIA & ADS",
    type: "MOTOR MENSUAL",
    detail: "Sistema constante que convierte esa identidad en visibilidad, confianza y cotizaciones sin que el negocio asuma ambos pagos el mismo mes.",
  },
];

export const LOOKBOOK_PLATES = [
  {
    key: "hero-oversize",
    src: "./assets/hero-oversize.webp",
    tag: "FIG. 01 // CUSTOM OVERSIZE",
    caption: "Corte boxy, caída pesada y presencia urbana real.",
    ratio: "portrait",
  },
  {
    key: "cap-concrete",
    src: "./assets/cap-concrete.webp",
    tag: "FIG. 02 // LÍNEA DE GORRAS",
    caption: "Isotipo / monograma optimizado para bordado frontal.",
    ratio: "landscape",
  },
  {
    key: "fabric-tag",
    src: "./assets/fabric-tag.webp",
    tag: "FIG. 03 // ETIQUETA & EMPAQUE",
    caption: "Nivel 3: hangtag, etiqueta de cuello y sticker de marca.",
    ratio: "landscape",
  },
];

export const BRANDING_TIERS = [
  {
    id: "b1",
    num: "NIVEL 01",
    name: "Identidad Esencial",
    price: 100,
    priceLabel: "$100 USD",
    cadence: "Pago único",
    recommended: false,
    delivery: "4 a 5 días hábiles",
    revisions: "1 ronda de revisión",
    outcome: "Ordenar rápido tu imagen actual en redes sociales reemplazando el logo genérico por una base visual limpia y coherente con una inversión inicial accesible.",
    items: [
      { title: "Brief creativo básico", desc: "Sesión inicial breve para alinear público y dirección estética antes de diseñar." },
      { title: "Logo principal + versión B/N", desc: "Logotipo oficial limpio y legible sobre fondos claros y oscuros." },
      { title: "Paleta de colores y tipografías principales", desc: "Códigos exactos de color y fuentes para mantener unidad en publicaciones y anuncios." },
      { title: "Brand Board (1 página)", desc: "Lámina resumen práctica con logo, colores y tipografías para consulta rápida." },
      { title: "Foto de perfil y portada para redes", desc: "Artes en las medidas correctas para estrenar imagen de inmediato." },
    ],
    files: "PNG sin fondo, JPG en alta resolución, PDF del Brand Board y originales vectoriales del logo.",
    scopeNote: "Alcance claro: no incluye isotipo/monograma para bordados, plantillas editables, mockups de ropa ni diseño de empaque.",
  },
  {
    id: "b2",
    num: "NIVEL 02",
    name: "Branding Streetwear",
    price: 200,
    priceLabel: "$200 USD",
    cadence: "Pago único · Recomendado",
    recommended: true,
    delivery: "1.5 a 2 semanas",
    revisions: "Hasta 2 rondas de revisión",
    outcome: "Consolidar una marca streetwear con carácter propio, diferenciada de una imprenta común y con vectores limpios listos para estampar camisas, bordar gorras y arrancar redes con consistencia.",
    items: [
      { title: "Estilo, tono de voz y concepto de marca", desc: "Cómo se ve y cómo habla Que Chivo bajo el enfoque Custom Streetwear para justificar el valor de tus prendas." },
      { title: "Logo principal + secundario + isotipo/monograma", desc: "Tres variantes en vectores limpios; el isotipo compacto es ideal para bordar en gorras, pecho o manga." },
      { title: "Paleta, fuentes + estilo gráfico urbano", desc: "Recursos gráficos streetwear de apoyo para que tus publicaciones tengan sello propio reconocible al instante." },
      { title: "Guía de identidad (4 a 6 páginas)", desc: "Usos correctos, proporciones y tamaños mínimos — útil para bordadores, talleres y futuros trámites de registro." },
      { title: "Foto de perfil + 3 plantillas editables", desc: "Tres diseños base en Canva/IG listos para publicar stock, promociones o avisos sin empezar desde cero." },
      { title: "1 mockup realista de camisa o gorra", desc: "Vista previa fotorrealista de la nueva identidad aplicada sobre producto antes de producir." },
    ],
    files: "Vectores aptos para estampado y bordado (AI/SVG/PDF), PNG sin fondo, Guía PDF (4–6 pág.), enlaces editables en Canva y mockup en alta resolución.",
    scopeNote: "Alcance claro: no incluye guía detallada de las 4 líneas de producto, sellos extra ni diseño de etiquetas/empaque físico.",
  },
  {
    id: "b3",
    num: "NIVEL 03",
    name: "Marca & Empaque",
    price: 300,
    priceLabel: "$300 USD",
    cadence: "Pago único",
    recommended: false,
    delivery: "2.5 a 3 semanas",
    revisions: "Hasta 2 rondas de revisión",
    outcome: "Proyectar una experiencia de marca completa en prendas, fotografías y entregas físicas, dejando bases gráficas listas para colecciones propias y una futura tienda física.",
    items: [
      { title: "Todo el sistema del Nivel 2 + guía de tus 4 líneas", desc: "Incluye estilo, tono de voz y cómo conviven Custom, Stock, Cápsula Cultural y Gorras bajo una misma identidad." },
      { title: "Sistema completo de logos + 2 sellos/gráficos extra", desc: "Todo el sistema de logotipos del Nivel 2 más 2 emblemas urbanos para espalda, manga o Cápsula Cultural." },
      { title: "Estilo gráfico urbano + moodboard para fotos", desc: "Conserva el sistema gráfico urbano del Nivel 2 y suma un tablero de iluminación, fondos, poses y encuadres." },
      { title: "Manual de identidad ampliado (8 a 10 páginas)", desc: "Documentación completa con reglas gráficas y ejemplos reales aplicados sobre ropa." },
      { title: "Foto de perfil + 5 plantillas + 2 mockups de ropa", desc: "Kit ampliado para redes sociales y dos vistas realistas de la marca aplicada en prendas." },
      { title: "Etiqueta de cuello, hangtag y sticker", desc: "Propuesta visual, mockups y vectores editables para elevar la experiencia física al entregar cada pedido." },
    ],
    files: "Todos los vectores editables (logos, sellos y artes de etiquetado), Manual PDF (8–10 pág.), moodboard, 5 plantillas Canva y mockups en alta resolución.",
    scopeNote: "Nota técnica: las etiquetas de cuello, hangtag y sticker se entregan como propuesta visual, mockups y vectores editables (no incluye preparación de preprensa ni troqueles específicos de imprenta).",
  },
];

export const BRANDING_TABLE_ROWS = [
  { label: "Inversión única", values: ["$100 USD", "$200 USD", "$300 USD"], strong: true },
  { label: "Tiempo estimado", values: ["4–5 días hábiles", "1.5–2 semanas", "2.5–3 semanas"] },
  { label: "Concepto y estrategia", values: ["Brief básico (público y estilo)", "Estilo, tono de voz y concepto Custom Streetwear", "Todo Nivel 2 + guía de 4 líneas (Custom, Stock, Cultural, Gorras)"] },
  { label: "Logotipos y gráficos", values: ["Logo principal + versión B/N", "Logo principal + secundario + isotipo (apto estampado)", "Sistema completo + 2 sellos/gráficos extra para ropa"] },
  { label: "Universo visual", values: ["Paleta y fuentes principales", "Paleta, fuentes + estilo gráfico urbano", "Paleta, fuentes + estilo gráfico urbano + moodboard fotográfico"] },
  { label: "Documentación", values: ["Brand Board (1 pág.)", "Guía de identidad (4–6 pág.)", "Manual de identidad (8–10 pág. con ejemplos en ropa)"] },
  { label: "Activos digitales y ropa", values: ["Foto de perfil y portada", "Perfil + 3 plantillas editables + 1 mockup", "Perfil + 5 plantillas editables + 2 mockups"] },
  { label: "Etiquetado y empaque", values: ["—", "—", "Propuesta visual + mockups de etiqueta, hangtag y sticker (vectores editables, sin preprensa ni troqueles)"] },
  { label: "Rondas de ajustes", values: ["1 ronda", "Hasta 2 rondas", "Hasta 2 rondas"] },
];

export const BRANDING_TERMS = [
  { title: "Forma de pago", body: "50% de anticipo para iniciar el proyecto y 50% restante contra entrega de los archivos finales." },
  { title: "Inicio del cronograma", body: "Los plazos de entrega comienzan a correr a partir de la recepción del anticipo y del brief inicial completado." },
  { title: "Propiedad intelectual", body: "Al liquidar el 100%, todos los archivos vectoriales y editables pasan a ser propiedad total de Que Chivo, listos para producción textil y trámites futuros de registro de marca." },
];

export const PLATFORMS = [
  {
    code: "CANAL 01",
    name: "FACEBOOK",
    role: "Conversión y Ventas",
    desc: "Capitalizamos su historial ganador respaldando el perfil con contenido constante y campañas de Meta Ads enfocadas en mensajes, cotizaciones y combos.",
    tierNote: "Activo en Niveles 1, 2 y 3",
  },
  {
    code: "CANAL 02",
    name: "INSTAGRAM",
    role: "Vitrina Streetwear y Confianza",
    desc: "Activamos la cuenta como lookbook urbano oficial para mostrar caída oversize, detalle de telas, calidad del estampado y prueba social.",
    tierNote: "Activo en Niveles 1, 2 y 3",
  },
  {
    code: "CANAL 03",
    name: "TIKTOK",
    role: "Descubrimiento Orgánico",
    desc: "Amplificamos el alcance mediante la adaptación inteligente de videos cortos con procesos custom, entregas reales y actitud urbana.",
    tierNote: "Incluido en Nivel 3",
  },
];

export const CONTENT_PILLARS = [
  {
    num: "01",
    title: "Custom en Acción",
    tag: "Venta / Cotizaciones",
    desc: "“Un cliente nos pidió esto...”, procesos reales de personalización, paso a paso para cotizar y pedidos entregados.",
  },
  {
    num: "02",
    title: "Streetwear & Cápsula Cultural",
    tag: "Alcance / Identidad",
    desc: "Estilismo oversize, lanzamientos de stock, línea de gorras y cultura salvadoreña reinterpretada con estética urbana.",
  },
  {
    num: "03",
    title: "Calidad y Detalle",
    tag: "Confianza / Consideración",
    desc: "Gramaje de tela, caída de la camisa, acabados de estampado/bordado y detalles que justifican el precio frente a imprentas comunes.",
  },
  {
    num: "04",
    title: "Comunidad y Prueba Social",
    tag: "Autoridad",
    desc: "Clientes usando sus prendas, reseñas, encuestas para votar próximos diseños de stock y detrás de cámaras del crecimiento.",
  },
];

export const CONTENT_FORMATS = [
  { name: "Reels / TikToks (hasta 60 s)", desc: "Generan alcance y muestran movimiento, caída oversize y procesos de personalización." },
  { name: "Diseños y Carruseles (1 a 5 láminas)", desc: "Explican cómo cotizar paso a paso, presentan combos, detallan telas y exhiben stock y gorras." },
  { name: "Historias", desc: "Construyen cercanía semanal, muestran pedidos saliendo y dirigen tráfico directo a DM y WhatsApp." },
];

export const KPI_SIGNALS = [
  { idx: "01", name: "Descubrimiento", desc: "Alcance y reproducciones orgánicas en cada red." },
  { idx: "02", name: "Valor percibido", desc: "Guardados, compartidos y visitas calificadas al perfil." },
  { idx: "03", name: "Conversión", desc: "Mensajes iniciados y costo por cotización en Meta Ads." },
];

export const SOCIAL_TIERS = [
  {
    id: "s1",
    num: "NIVEL 01",
    name: "Presencia Constante",
    price: 75,
    priceLabel: "$75 USD",
    cadence: "/ mes",
    recommended: false,
    platforms: "1 red principal (Instagram o Facebook)",
    ownerTime: "20–30 min / mes (enviar material en bloque)",
    outcome: "Eliminar la irregularidad y mantener activa y ordenada la red prioritaria sin tener que improvisar cada semana.",
    items: [
      { title: "Producción remota (con tu material)", desc: "Envías fotos y videos ya grabados; yo realizo edición, diseño gráfico y línea visual." },
      { title: "4 piezas originales al mes en Feed", desc: "2 Reels simples editados + 2 diseños gráficos." },
      { title: "4 historias al mes", desc: "1 historia semanal para mostrar prendas, entregas o avisos." },
      { title: "Copy básico y programación", desc: "Textos claros y publicaciones calendarizadas." },
    ],
    adsNote: "Expectativa clara: este nivel aporta orden visual y constancia, pero no incluye campañas de Meta Ads. La captación con pauta inicia en Niveles 2 y 3.",
  },
  {
    id: "s2",
    num: "NIVEL 02",
    name: "Captación de Cotizaciones",
    price: 125,
    priceLabel: "$125 USD",
    cadence: "/ mes · Recomendado",
    recommended: true,
    platforms: "2 redes (Instagram + Facebook)",
    ownerTime: "30–45 min / mes (clips cortos guiados)",
    outcome: "Activar Instagram como vitrina, ordenar Facebook y sistematizar la entrada de cotizaciones combinando contenido dirigido y pauta inicial basada en datos reales.",
    items: [
      { title: "Dirección creativa + revisión de Ads ganadores", desc: "Antes de lanzar anuncios nuevos, analizamos qué funcionó previamente en Facebook para partir de data real." },
      { title: "Guía simple de grabación con celular", desc: "Tomas cortas guiadas (~30–45 min/mes) en casa o taller; yo me encargo de toda la edición y diseño." },
      { title: "8 piezas originales al mes en Feed", desc: "4 Reels + 4 diseños/carruseles publicados en Instagram y Facebook con copy adaptado a cada red." },
      { title: "8 historias al mes", desc: "2 historias semanales orientadas a producto, entregas y generación de mensajes." },
      { title: "Copy de venta + auto-DM de bienvenida", desc: "Auto-respuesta inicial en DM que filtra talla, cantidad e idea de diseño desde el primer mensaje." },
      { title: "Configuración inicial de 1 campaña Meta Ads / mes", desc: "Montaje, segmentación inicial y lanzamiento enfocado en mensajes/cotizaciones o combos." },
    ],
    adsNote: "Meta Ads Nivel 2: incluye montaje, segmentación inicial y lanzamiento basado en tus campañas previas ganadoras; el seguimiento activo, optimización continua y reporte mensual se activan en Nivel 3. El presupuesto pagado a Meta corre aparte.",
  },
  {
    id: "s3",
    num: "NIVEL 03",
    name: "Crecimiento 360° + Ads",
    price: 200,
    priceLabel: "$200 USD",
    cadence: "/ mes",
    recommended: false,
    platforms: "IG + FB + adaptación a TikTok",
    ownerTime: "Delegas la grabación (tener prendas listas para visita de 2 h)",
    outcome: "Resolver el principal cuello de botella del negocio (el 25% de tiempo): delegas la grabación presencial, cubres las 3 redes y cuentas con gestión activa y medición mensual en Meta Ads.",
    items: [
      { title: "1 visita presencial express al mes (2 h AMSS)", desc: "Grabación en sitio con celular (camisas oversize, gorras, telas y procesos custom) + edición y diseño completo." },
      { title: "12 piezas originales al mes en Feed", desc: "6 Reels (adaptados también a TikTok) + 6 diseños/carruseles publicados en Instagram y Facebook." },
      { title: "12 historias al mes", desc: "3 historias semanales con mayor ritmo de prueba social, stock y llamados a cotizar." },
      { title: "Auto-DM de bienvenida (del Nivel 2) + respuestas rápidas", desc: "Combina el filtro automático inicial con un banco de respuestas rápidas para DM y WhatsApp." },
      { title: "Auditoría y gestión de 1–2 campañas Meta Ads + reporte mensual", desc: "Seguimiento activo, optimización continua y balance mensual básico con resultados y ajustes." },
    ],
    adsNote: "Claridad operativa: visita válida dentro del Área Metropolitana de San Salvador (AMSS) coordinada con 5 días de anticipación. El presupuesto pagado a Meta corre aparte.",
  },
];

export const SOCIAL_TABLE_ROWS = [
  { label: "Inversión mensual", values: ["$75 USD / mes", "$125 USD / mes", "$200 USD / mes"], strong: true },
  { label: "Plataformas", values: ["1 red (IG o FB)", "2 redes (IG + FB)", "2 redes (IG + FB) + adaptación a TikTok"] },
  { label: "Producción de material", values: ["Remota (cliente envía material listo)", "Remota guiada (guía simple de grabación)", "1 visita presencial express (2 hrs AMSS con celular)"] },
  { label: "Estrategia y data Ads", values: ["Planificación básica", "Dirección remota + revisión inicial de Ads previos", "Dirección integral + auditoría de Ads previos"] },
  { label: "Feed (piezas originales)", values: ["4 piezas/mes (2 Reels + 2 diseños)", "8 piezas/mes (4 Reels + 4 diseños/carruseles)", "12 piezas/mes (6 Reels/TikToks + 6 diseños)"] },
  { label: "Historias", values: ["4/mes (1 por semana)", "8/mes (2 por semana)", "12/mes (3 por semana)"] },
  { label: "Copy y cotizaciones", values: ["Copy básico + programación", "Copy de venta + programación + auto-DM de filtro", "Copy de venta + programación + auto-DM de bienvenida + banco de respuestas rápidas"] },
  { label: "Meta Ads y medición", values: ["No incluido", "Configuración inicial y lanzamiento de 1 campaña/mes (seguimiento y reporte en Nivel 3)", "Gestión activa de 1–2 campañas/mes + reporte básico mensual"] },
];

export const SOCIAL_TERMS = [
  { title: "Duración y extensión de piezas", body: "Cada Reel/TikTok contempla hasta 60 segundos; cada carrusel contempla hasta 5 láminas y cuenta como 1 pieza dentro del total mensual de Feed." },
  { title: "Publicación espejo y adaptación", body: "Una misma pieza original publicada en Instagram y Facebook (con copy adaptado) cuenta como 1 unidad. En Nivel 3, los videos verticales se adaptan también para TikTok." },
  { title: "Presupuesto publicitario independiente", body: "El monto invertido en anuncios se carga directamente desde la cuenta publicitaria de Que Chivo hacia Meta." },
  { title: "Atención comercial y cierre de ventas", body: "La gestión cubre estrategia, producción, programación y herramientas de respuesta; la cotización final por diseño personalizado, cobros y atención directa en WhatsApp/DM permanecen a cargo del negocio." },
  { title: "Logística de visita presencial (Nivel 3)", body: "Válida dentro del Área Metropolitana de San Salvador (AMSS), coordinada con al menos 5 días de anticipación y con prendas/gorras listas. Fuera del perímetro acordado se define punto de encuentro o viático." },
  { title: "Ciclo recomendado y tarifa preferencial", body: "Se sugiere un ciclo inicial de 3 meses para ordenar canales, validar anuncios y escalar consultas. Tarifas preferenciales de etapa de crecimiento, sujetas a revisión mutua a los 3 o 6 meses si el volumen o inversión escala." },
  { title: "Forma de pago", body: "Pago mensual anticipado dentro de los primeros 5 días calendario de cada mes de gestión." },
];

export const AUTHORITY_PILLARS = [
  {
    num: "01",
    title: "Estrategia antes que volumen",
    desc: "Sin concepto ni orden de marca, publicar más solo quema presupuesto y tiempo. Cada pieza responde a un objetivo de negocio.",
  },
  {
    num: "02",
    title: "Sistemas pensados para tu 25% actual",
    desc: "Flujos ligeros, auto-DM y visitas express diseñados para escalar con orden hasta permitir una dedicación del 100%.",
  },
  {
    num: "03",
    title: "Data real + identidad registrable",
    desc: "Combinamos los anuncios que ya funcionaron en Facebook con activos vectoriales propios listos para bordado, estampado y registro legal.",
  },
];

export const NEXT_STEPS = [
  {
    num: "01",
    title: "Selección de niveles",
    desc: "Confirmar la opción elegida para Propuesta 1 (Branding) y definir el nivel proyectado para Propuesta 2 (Social Media & Ads).",
  },
  {
    num: "02",
    title: "Sesión de arranque / Brief (30–45 min)",
    desc: "Reunión breve para levantar referencias visuales, definir el enfoque de la Cápsula Cultural y revisar el historial de campañas previas en Facebook.",
  },
  {
    num: "03",
    title: "Activación inmediata",
    desc: "Con el depósito del 50% de anticipo del Branding, activamos el cronograma de diseño.",
  },
];

export const BONUS_DESCRIPTION = "Optimización completa de biografías, botones de contacto y portadas de historias destacadas en Facebook, Instagram y TikTok sin costo adicional para arrancar el Mes 2 con todas las vitrinas listas.";

export function getBrandingTier(id) {
  return BRANDING_TIERS.find((t) => t.id === id) || null;
}

export function getSocialTier(id) {
  return SOCIAL_TIERS.find((t) => t.id === id) || null;
}

export function calculateProposalRoute(brandId, socialId, commit3Months) {
  const brand = getBrandingTier(brandId);
  const social = getSocialTier(socialId);

  const brandTotal = brand ? brand.price : 0;
  const socialMonthly = social ? social.price : 0;
  const todayDeposit = brand ? brand.price * 0.5 : socialMonthly;
  const onDelivery = brand ? brand.price * 0.5 : 0;
  const month2Recurring = socialMonthly;

  const bonusEligibleSocial = social && (social.id === "s2" || social.id === "s3");
  const bonusUnlocked = Boolean(brand && bonusEligibleSocial && commit3Months);

  let bonusStatusText = "Selecciona Branding + Social Media (Nivel 2 o 3) con compromiso de 3 meses para desbloquear el bono.";
  if (bonusUnlocked) {
    bonusStatusText = "DESBLOQUEADO: Optimización de biografías, botones de contacto y portadas de destacadas (FB, IG y TikTok) sin costo.";
  } else if (brand && bonusEligibleSocial && !commit3Months) {
    bonusStatusText = "Activa el compromiso inicial de 3 meses para incluir la optimización completa de los 3 perfiles sin costo.";
  } else if (brand && social && social.id === "s1") {
    bonusStatusText = "El bono aplica al combinar Branding con Social Media Nivel 2 ($125) o Nivel 3 ($200).";
  }

  let ownerTime = "Sin gestión mensual seleccionada";
  if (social) {
    ownerTime = social.ownerTime;
  }

  let timelineLabel = "Define al menos una propuesta";
  if (brand && social) {
    timelineLabel = `Mes 1: Branding (${brand.delivery}) → Mes 2+: Social Media`;
  } else if (brand) {
    timelineLabel = `Entrega única: ${brand.delivery}`;
  } else if (social) {
    timelineLabel = "Arranque mensual inmediato (pago anticipado)";
  }

  return {
    brand,
    social,
    commit3Months: Boolean(commit3Months),
    brandTotal,
    socialMonthly,
    todayDeposit,
    onDelivery,
    month2Recurring,
    threeMonthSocialTotal: socialMonthly * 3,
    bonusUnlocked,
    bonusStatusText,
    ownerTime,
    timelineLabel,
  };
}

export function formatSummaryText(calc) {
  const lines = [
    "QUE CHIVO — RESUMEN DE PROPUESTA SELECCIONADA",
    `Preparado por: ${PROPOSAL_META.presenter} (${PROPOSAL_META.date})`,
    `Vigencia: ${PROPOSAL_META.validity}`,
    "----------------------------------------",
    `Propuesta 1 (Branding): ${calc.brand ? `${calc.brand.name} — $${calc.brand.price} USD (pago único)` : "No incluida"}`,
    `Propuesta 2 (Social Media & Ads): ${calc.social ? `${calc.social.name} — $${calc.social.price} USD / mes` : "No incluida"}`,
    `Compromiso inicial 3 meses: ${calc.commit3Months && calc.social ? "Sí" : "No / Por definir"}`,
    "----------------------------------------",
    `Anticipo para arrancar (Hoy): $${calc.todayDeposit} USD`,
  ];
  if (calc.brand) {
    lines.push(`Contra entrega de archivos Branding: $${calc.onDelivery} USD`);
  }
  if (calc.social) {
    lines.push(`Mensualidad desde ${calc.brand ? "Mes 2" : "Mes 1"}: $${calc.month2Recurring} USD / mes`);
    lines.push(`Tiempo requerido del dueño: ${calc.ownerTime}`);
  }
  lines.push(`Bono por aprobación conjunta: ${calc.bonusUnlocked ? "DESBLOQUEADO (optimización de perfiles y destacadas sin costo)" : "No desbloqueado en esta combinación"}`);
  lines.push("----------------------------------------");
  lines.push("Nota: El presupuesto publicitario pagado a Meta corre aparte.");
  return lines.join("\n");
}
