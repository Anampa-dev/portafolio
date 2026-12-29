/**
 * Fuente única de contenido del portafolio.
 * Edita este archivo para actualizar textos, proyectos, trayectoria y enlaces.
 * Los componentes solo leen de aquí: no hay textos de contenido dentro de /components.
 */

/* ───────────────────────── Tipos ───────────────────────── */

export type ProjectStatus = "produccion" | "evolucion" | "prototipo" | "taller";

export interface LinkItem {
  label: string;
  href: string;
}

export interface BusinessRule {
  id: string;
  rule: string;
}

export interface KeyDecision {
  decision: string;
  rationale: string;
}

export interface ArchitectureLayer {
  name: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  name: string;
  codename?: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  stack: string[];
  links: LinkItem[];
  /** 1. Contexto y Problema de Negocio */
  context: {
    problem: string;
    stakeholders: string[];
    painPoints: string[];
  };
  /** 2. Solución y Flujo Operativo */
  solution: {
    overview: string;
    asIs: string[];
    toBe: string[];
    businessRules: BusinessRule[];
  };
  /** 3. Arquitectura y Stack Técnico */
  architecture: {
    overview: string;
    layers: ArchitectureLayer[];
  };
  /** 4. Mi Rol y Decisiones Clave */
  role: {
    summary: string;
    responsibilities: string[];
    decisions: KeyDecision[];
  };
  /** 5. Estado / Entregables */
  delivery: {
    statusNote: string;
    deliverables: string[];
    nextSteps: string[];
    limitations: string;
  };
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  skills: string[];
  tools: string[];
  /** Dónde se ve esta capacidad en los casos de estudio. */
  evidence: { slug: string; note: string }[];
}

export interface TimelineItem {
  org: string;
  role: string;
  period: string;
  type: "academico" | "operativo";
  status: string;
  summary: string;
  points: string[];
  /** Lo que esa etapa aporta hoy a mi trabajo como analista. */
  takeaways?: string[];
}

/* ───────────────────────── Etiquetas de estado ───────────────────────── */

export const statusMeta: Record<ProjectStatus, { label: string; description: string }> = {
  produccion: {
    label: "En producción",
    description: "Desplegado y accesible públicamente.",
  },
  evolucion: {
    label: "En evolución",
    description: "Desarrollo activo; funcionalidades núcleo en construcción o validación.",
  },
  prototipo: {
    label: "Prototipo funcional",
    description: "Flujo completo implementado y probado fuera de un entorno productivo.",
  },
  taller: {
    label: "En el taller",
    description: "Proyecto propio en construcción. Lo mostraré cuando esté a la altura de lo que imagino.",
  },
};

/* ───────────────────────── Perfil ───────────────────────── */

/** Homenaje a Shaka Ponk. Sin `url` la tarjeta se muestra sin botón. */
export const banda = {
  titulo: "La banda con la que crecí",
  texto:
    "Llevo más de 20 años escuchando a Shaka Ponk, una banda francesa que encontré por casualidad. Con ella aprendí a escuchar música, a entrenar el oído y a tocar un instrumento. Les hice un homenaje en español, desde Perú.",
  boton: "Entrar al homenaje",
  url: "https://how-we-kill-stars.vercel.app",
};

export const profile = {
  name: "Gustavo",
  fullName: "Gustavo Anampa Ventura",
  surname: "Anampa Ventura",
  role: "Desarrollo web y front-end (Next.js, React, PHP/MySQL), soporte TI y análisis funcional",
  location: "Lima, Perú",
  headline: {
    lead: "De la operación",
    highlight: "al software que la ordena.",
  },
  subheadline:
    "Traduzco problemas operativos en soluciones digitales que funcionan. Mi trayectoria pasa por retail, soporte técnico, logística y apoyo administrativo con TI, y me enseñó dónde se rompen los procesos; mis carreras en Administración de Empresas y en Gestión de Sistemas de Información me dieron el método para modelarlos, y construir producto real, la forma de resolverlos.",
  intersections: ["Gestión Empresarial", "Sistemas de Información", "Construcción de Producto"],
  availabilityShort: "Disponible para nuevos roles",
  contactPitch: {
    title: "¿Continuamos la partida?",
    body: "Cuéntame qué se traba en tu operación o qué producto quieres construir, y lo conversamos. Te respondo personalmente.",
  },
  availability:
    "Disponible para roles de Desarrollo Web y Front-end, Soporte TI y Análisis Funcional.",
};

/**
 * Enlaces de contacto.
 * Los campos vacíos se ocultan automáticamente en la interfaz.
 * - cvUrl: coloca tu CV en /public (ej. /cv-gustavo.pdf) y escribe aquí la ruta.
 */
/** URL del blog. Si cambias de dominio, define NEXT_PUBLIC_BLOG_URL en Vercel (o edita esta línea). */
/** Canal de YouTube. */
export const youtubeUrl = "https://www.youtube.com/@gustavoanampaventura4019";

/**
 * Videos publicados. Para agregar uno, suma un objeto con el ID de YouTube
 * (lo que va después de "v=") y, si explica un caso, su `caseSlug`.
 */
export const videos: { youtube: string; title: string; description?: string; caseSlug?: string }[] = [];

export const blogUrl = process.env.NEXT_PUBLIC_BLOG_URL ?? "https://blog-chi-lovat-34.vercel.app";

export const contact = {
  /** Vacío = no se muestra ningún correo en la página (el formulario usa WhatsApp mientras no haya clave de Web3Forms). */
  email: "",
  github: "https://github.com/Anampa-dev",
  linkedin: "https://www.linkedin.com/in/gustavo-wiliams-anampa-ventura/",
  blog: blogUrl,
  /** WhatsApp con código de país (Perú = 51), solo dígitos. */
  whatsapp: "51999042058",
  cvUrl: "/cv-gustavo.pdf",
};

/** Cuenta de GitHub de la que se leen los repositorios con la etiqueta "portafolio" (sección "Más en GitHub"). */
export const githubUser = "Anampa-dev";

/** Repositorio → caso de estudio (para ofrecer "Leer el caso" en la tarjeta de GitHub). */
export const repoCase: Record<string, string> = {
  "nova-vendedor-virtual-ia": "nova-vendedor-ia",
  "Bocaditos-ALMENDRA": "pasteleria-almendra",
  "analisis-ventas-retail-sql": "analisis-ventas-retail",
  SwipeLab: "swipelab-agente-android",
};

/** Cursos y formación complementaria. */
export const courses = [
  "Arquitectura de Sistemas de Información (2026)",
  "Gestión de Proyectos Ágiles y Predictivos (2025)",
  "Sistemas para la Toma de Decisiones (2025)",
  "Identificación de Peligros y Evaluación de Riesgos, SAEM (2025)",
  "Primeros Auxilios, RCP y DEA, SAEM (2024 – 2025)",
  "Fundamentos de Azure (2024)",
  "Machine Learning Básico (2024)",
  "Comprensión de Datos Estadísticos con PSPP (2024)",
  "Formación del Comité SST, SAEM (2024)",
];

/** Nombre legible de repositorios cuyo nombre en GitHub no lleva tildes. */
export const repoNames: Record<string, string> = {
  "kit-analisis-funcional": "Kit de análisis funcional",
};

/** Respaldo: se muestra solo si GitHub no responde. Lo normal es que esta lista salga sola de GitHub. */
export const githubFallback = [
  { name: "nova-vendedor-virtual-ia", description: "Nova: vendedora virtual con IA para TikTok LIVE. Lee el chat, responde con el catálogo, personaje 3D en Unity, voz y panel de control. Datos de ejemplo.", language: "JavaScript" },
  { name: "SwipeLab", description: "Agente Android (AccessibilityService + Compose) que lee los perfiles que aparecen en otras apps, aplica tus filtros y explica cada decisión en una capa flotante.", language: "Kotlin" },
  { name: "Bocaditos-ALMENDRA", description: "Carta web de una pastelería de Lima con armado de pedidos por WhatsApp (HTML, CSS y JS sin dependencias).", language: "JavaScript", homepage: "https://anampa-dev.github.io/Bocaditos-ALMENDRA/" },
  { name: "analisis-ventas-retail-sql", description: "Análisis de ventas retail con SQL (DuckDB): modelo estrella, KPIs, estacionalidad, surtido, mermas y clientes, con tablero web.", language: "JavaScript", homepage: "https://anampa-dev.github.io/analisis-ventas-retail-sql/" },
];

export const navItems: LinkItem[] = [
  { label: "Historia", href: "/#historia" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Enfoque & Stack", href: "/#enfoque" },
  { label: "Servicios", href: "/servicios" },
  { label: "Sobre mí", href: "/sobre-mi" },
  { label: "Blog", href: blogUrl },
  { label: "Contacto", href: "/contacto" },
];

/* ───────────────────────── Casos de estudio ───────────────────────── */

export const caseStudies: CaseStudy[] = [
  {
    slug: "citaya",
    index: "01",
    name: "Citaya",
    tagline: "Plataforma SaaS de reservas y agendamiento",
    category: "SaaS · Gestión de Citas · Orquestación de Producto",
    status: "produccion",
    summary:
      "SaaS multi-negocio de reservas online para barberías, peluquerías, estética o fisioterapia: web pública por negocio, panel de gestión y zona privada del cliente, sobre PostgreSQL sin reservas dobles.",
    stack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS 4", "PostgreSQL", "RLS", "PWA", "node:test", "GitHub", "CHESIA Workspace", "Claude Code"],
    links: [{ label: "Ver adaptación para una escuela de danza", href: "https://flyhighstudio.vercel.app/" }],
    context: {
      problem:
        "Los negocios de servicios (salones, consultorios, estudios) manejan su agenda con mensajes, cuadernos u hojas sueltas. Cada cambio de horario, cancelación o confirmación depende de una persona respondiendo a mano, lo que genera cruces de citas, huecos no aprovechados y una experiencia inconsistente para el cliente final.",
      stakeholders: [
        "Dueño o administrador del comercio",
        "Personal que atiende las citas",
        "Cliente final que reserva",
      ],
      painPoints: [
        "Doble reserva del mismo horario por falta de una fuente única de disponibilidad.",
        "Confirmaciones y cancelaciones manuales que consumen tiempo operativo.",
        "Sin trazabilidad del estado de cada cita (solicitada, confirmada, atendida, cancelada).",
      ],
    },
    solution: {
      overview:
        "Plataforma SaaS multi-negocio con tres frentes: la web pública de cada negocio (servicios, equipo, cómo llegar, reservar), un panel de gestión (agenda, clientes, estadísticas, servicios, equipo, horarios, locales y usuarios) y una zona privada donde el cliente consulta o cancela sus citas. Un acceso único redirige a cada persona según su rol.",
      asIs: [
        "Cliente escribe por mensaje para pedir un horario.",
        "El comercio revisa su agenda manual y responde disponibilidad.",
        "Se negocia el horario en varios mensajes.",
        "La cita se anota a mano; cambios y cancelaciones se gestionan igual.",
      ],
      toBe: [
        "El comercio configura servicios, duración y horarios disponibles.",
        "El cliente ve solo los espacios realmente libres y reserva.",
        "La reserva entra con estado inicial y transita por estados válidos.",
        "El comercio gestiona confirmaciones, reprogramaciones y cancelaciones desde su panel.",
      ],
      businessRules: [
        { id: "RN-01", rule: "Un profesional no puede tener dos citas activas solapadas; una cita cancelada libera el hueco." },
        { id: "RN-02", rule: "Cada negocio solo ve y modifica sus propios datos: ninguna fila puede apuntar a otro negocio." },
        { id: "RN-03", rule: "Un servicio solo se muestra en la web si está activo y lo presta alguien del equipo que también está activo." },
        { id: "RN-04", rule: "Los apartados de la web pública que el negocio no rellena desde su panel se ocultan." },
      ],
    },
    architecture: {
      overview:
        "Next.js (App Router) + TypeScript con PostgreSQL como fuente de verdad. Las reglas críticas viven en la base de datos: aislamiento por negocio con organization_id, claves compuestas y Row-Level Security, y una restricción de exclusión (appointments_no_overlap) que impide reservas dobles aunque falle la lógica de la aplicación.",
      layers: [
        { name: "Web pública por negocio", detail: "Contenido leído desde la base de datos; cada negocio con su subdominio." },
        { name: "Panel /admin y zona /cliente", detail: "Gestión del negocio y citas del cliente, con acceso único por rol." },
        { name: "PostgreSQL + RLS", detail: "Negocios, locales, profesionales, servicios, horarios, bloqueos, clientes y citas, aislados por negocio." },
        { name: "Migraciones versionadas", detail: "Scripts SQL que se aplican al arrancar el servidor." },
        { name: "Pruebas automatizadas", detail: "Más de 30 suites con node:test (reservas, horarios, reglas, cuentas, PWA…)." },
        { name: "Flujo de despliegue", detail: "GitHub como fuente de verdad (development → main) e importación y publicación desde CHESIA Workspace." },
      ],
    },
    role: {
      summary:
        "Dirección técnica y de producto: defino qué debe hacer el sistema, cómo debe comportarse cada flujo y verifico que lo construido cumpla esas reglas.",
      responsibilities: [
        "Definición de reglas de negocio y estados de la reserva.",
        "Verificación funcional de los flujos de reserva de punta a punta.",
        "Sincronización y orden de repositorios.",
        "Orquestación del desarrollo asistido por agentes de IA bajo el workspace CHESIA.",
      ],
      decisions: [
        {
          decision: "Impedir las reservas dobles en la base de datos, no solo en la interfaz.",
          rationale: "Una restricción de PostgreSQL garantiza la regla aunque dos personas reserven al mismo tiempo.",
        },
        {
          decision: "Multi-negocio desde el primer día con Row-Level Security.",
          rationale: "Escalar a muchos negocios sin riesgo de que uno vea los datos de otro.",
        },
        {
          decision: "GitHub como única fuente de verdad del código.",
          rationale: "Solo llega a main lo que pasó las pruebas, y el Workspace únicamente importa y publica: no hay cambios que se pierdan.",
        },
        {
          decision: "Trabajar con agentes de IA en iteraciones cortas y verificadas.",
          rationale: "Acelera la construcción sin perder control: cada entrega se valida con pruebas antes de avanzar.",
        },
      ],
    },
    delivery: {
      statusNote: "Construida y probada con un negocio de demostración. La versión en línea está en flyhighstudio.vercel.app: una adaptación para una escuela de danza, con reserva de clases con cupos, en revisión.",
      deliverables: [
        "Web pública, panel de gestión y zona de cliente.",
        "Modelo de datos multi-negocio con aislamiento y sin reservas dobles.",
        "Suites de pruebas automatizadas y guía de despliegue con vuelta atrás.",
        "Documentación de historias de reserva y pruebas manuales.",
      ],
      nextSteps: [
        "Incorporar los primeros negocios reales.",
        "Cerrar los puntos pendientes del backlog del producto.",
      ],
      limitations:
        "Por ahora funciona con un negocio de demostración: no se reportan métricas de uso porque todavía no hay clientes reales. Es un proyecto de equipo dentro de CHESIA.",
    },
  },
  {
    slug: "pasteleria-almendra",
    index: "02",
    name: "Pastelería Almendra",
    tagline: "Catálogo digital y gestión de pedidos para una PyME",
    category: "Digitalización PyME · Mobile, API REST y web",
    status: "evolucion",
    summary:
      "Digitalización de los pedidos de una pastelería de Villa El Salvador: primero una app Android con catálogo, pedidos y mapa de entregas; hoy, una web de catálogo con pedidos directos por WhatsApp.",
    stack: ["Android Studio", "Java / Kotlin", "API REST (PHP)", "MySQL", "Google Maps SDK", "HTML", "CSS", "JavaScript"],
    links: [
      { label: "Ver la carta en vivo", href: "https://anampa-dev.github.io/Bocaditos-ALMENDRA/" },
      { label: "Código de la web en GitHub", href: "https://github.com/Anampa-dev/Bocaditos-ALMENDRA" },
    ],
    context: {
      problem:
        "Una pastelería local en Villa El Salvador recibía pedidos personalizados de forma manual. Las cotizaciones, las direcciones de entrega y el seguimiento de cada pedido dependían de mensajes y anotaciones, generando cuellos de botella en las fechas de mayor demanda.",
      stakeholders: ["Dueña/o de la pastelería", "Personal de producción y entrega", "Clientes que encargan pedidos"],
      painPoints: [
        "Cotizaciones repetidas por falta de un catálogo de referencia.",
        "Direcciones de entrega imprecisas o incompletas.",
        "Sin un registro único del estado de cada pedido.",
      ],
    },
    solution: {
      overview:
        "Aplicación móvil nativa en Android con catálogo de productos, gestión completa de pedidos (crear, consultar, actualizar, eliminar), ubicación de entrega en mapa y una base de datos central accesible vía API REST.",
      asIs: [
        "El cliente consulta precios y modelos por mensaje.",
        "El negocio cotiza a mano cada vez.",
        "La dirección se describe por texto.",
        "El pedido se anota en papel y su seguimiento depende de la memoria.",
      ],
      toBe: [
        "El cliente revisa el catálogo digital.",
        "Se registra el pedido con sus detalles personalizados.",
        "La ubicación de entrega se marca en Google Maps.",
        "El pedido queda en la base central y se actualiza hasta su entrega.",
      ],
      businessRules: [
        { id: "RN-01", rule: "Todo pedido debe tener cliente, producto, fecha de entrega y ubicación." },
        { id: "RN-02", rule: "Los precios del pedido parten del catálogo vigente." },
        { id: "RN-03", rule: "Solo se puede modificar un pedido que aún no fue entregado." },
      ],
    },
    architecture: {
      overview:
        "Dos versiones. La primera fue cliente-servidor clásico: app Android nativa que consumía una API REST en PHP, con MySQL centralizado y Google Maps SDK. La versión actual simplifica para el negocio: una web estática de catálogo, sin servidor que mantener, donde cada pedido sale armado hacia el WhatsApp de la pastelería.",
      layers: [
        { name: "v1 · App Android", detail: "Android Studio (Java/Kotlin): catálogo, CRUD de pedidos y mapa de entrega." },
        { name: "v1 · API REST + MySQL", detail: "Endpoints en PHP para productos y pedidos sobre una base MySQL central." },
        { name: "v2 · Web de catálogo", detail: "HTML, CSS y JavaScript sin dependencias: carta configurable con búsqueda e historia del negocio." },
        { name: "v2 · Pedido por WhatsApp", detail: "El cliente arma su pedido con cantidades, total y fecha mínima de entrega, y llega listo al WhatsApp del negocio." },
      ],
    },
    role: {
      summary: "Llevé el proyecto desde la conversación con el negocio hasta una app funcional conectada a su base de datos.",
      responsibilities: [
        "Levantamiento de requerimientos con el negocio local.",
        "Diseño del flujo de pedidos.",
        "Desarrollo móvil en Android.",
        "Integración backend (API REST en PHP) y base de datos MySQL.",
      ],
      decisions: [
        {
          decision: "App nativa Android.",
          rationale: "Es la plataforma que usan el negocio y la mayoría de sus clientes.",
        },
        {
          decision: "API REST en PHP + MySQL.",
          rationale: "Stack accesible y económico de alojar para una PyME.",
        },
        {
          decision: "Geolocalización integrada.",
          rationale: "Ataca directamente el problema de direcciones imprecisas en las entregas.",
        },
        {
          decision: "Pasar de app a web con WhatsApp.",
          rationale: "El negocio ya vende por WhatsApp: una web sin servidor es más barata de mantener y no obliga al cliente a instalar nada.",
        },
      ],
    },
    delivery: {
      statusNote: "La web de catálogo (v2) está publicada y su código es público. La app Android fue un prototipo funcional.",
      deliverables: [
        "Levantamiento de requerimientos del negocio.",
        "v1: app Android con catálogo, CRUD de pedidos y mapa (prototipo).",
        "v2: web de catálogo con armado de pedido (cantidades, total y fecha de entrega) que se envía por WhatsApp.",
      ],
      nextSteps: ["Reemplazar las fotos de referencia por fotos reales de los productos."],
      limitations:
        "El código de la app Android no se conservó; lo que se puede revisar hoy es la web de catálogo en vivo y su código. Sus fotos son de referencia (de banco, con créditos) y están rotuladas así hasta tener fotos reales de los productos.",
    },
  },
  {
    slug: "analisis-ventas-retail",
    index: "03",
    name: "Análisis de ventas retail",
    tagline: "Dónde crece y dónde se pierde la venta, con SQL",
    category: "Análisis de datos · SQL, KPIs y tablero",
    status: "produccion",
    summary:
      "Análisis de 1,067,371 líneas de factura reales de un minorista del Reino Unido (2009–2011): modelo estrella en DuckDB, consultas SQL comentadas, KPIs comerciales y un tablero web con hallazgos y recomendaciones.",
    stack: ["SQL", "DuckDB", "Node.js", "HTML", "CSS", "JavaScript (SVG)", "Git / GitHub"],
    links: [
      { label: "Tablero en vivo", href: "https://anampa-dev.github.io/analisis-ventas-retail-sql/" },
      { label: "Código y SQL en GitHub", href: "https://github.com/Anampa-dev/analisis-ventas-retail-sql" },
    ],
    context: {
      problem:
        "Un minorista online de artículos de regalo y hogar cerró dos años comerciales casi iguales (venta neta +1.4 %). Antes de planificar el siguiente, la pregunta era de dónde vino ese crecimiento, qué categorías empujan o frenan y dónde se pierde venta o mercadería.",
      stakeholders: ["Gerencia comercial", "Compras y planeamiento de surtido", "Operaciones y almacén", "Atención a clientes mayoristas"],
      painPoints: [
        "La venta total no explica si se crece por más pedidos, más unidades o precios más altos.",
        "Surtido de miles de SKUs sin una clasificación por importancia.",
        "Bajas de inventario registradas con texto libre y, en su mayoría, sin motivo.",
        "Pedidos mal digitados que inflan la venta y las devoluciones.",
      ],
    },
    solution: {
      overview:
        "Llevé el Excel original a un esquema estrella en DuckDB, documenté reglas de limpieza y escribí una consulta SQL por cada pregunta de negocio. El tablero web solo lee el resultado de esas consultas: ninguna cifra está escrita a mano.",
      asIs: [
        "Dos hojas de Excel con más de un millón de filas y un tramo duplicado entre ellas.",
        "Ventas, anulaciones, bajas de stock y cargos de envío mezclados en la misma tabla.",
        "Productos sin categoría y fechas guardadas como número de serie.",
        "Sin KPIs comparables entre años.",
      ],
      toBe: [
        "Modelo estrella: fact_lineas con dim_producto, dim_cliente, dim_fecha y dim_factura.",
        "Cada línea clasificada (venta, devolución, baja de stock, cargo, corrección de pedido).",
        "KPIs de venta, ticket, estacionalidad, categorías, ABC, rotación de venta, mermas y clientes.",
        "Tablero público con siete hallazgos y una recomendación accionable por cada uno.",
      ],
      businessRules: [
        { id: "RN-01", rule: "Las 22,523 filas repetidas entre las dos hojas del Excel se cuentan una sola vez." },
        { id: "RN-02", rule: "Una venta anulada en menos de un día con el mismo cliente, SKU y cantidad es una corrección de pedido, no una venta ni una devolución." },
        { id: "RN-03", rule: "Envíos, comisiones, vales y ajustes contables no son mercadería y no entran a los KPIs de venta." },
        { id: "RN-04", rule: "Se comparan años comerciales completos (dic–nov) para no mezclar temporadas incompletas." },
      ],
    },
    architecture: {
      overview:
        "Pipeline reproducible: un script descarga el dataset público, otro ejecuta el SQL en orden sobre DuckDB y exporta un JSON; el tablero es una web estática que dibuja los gráficos en SVG a partir de ese JSON.",
      layers: [
        { name: "Datos", detail: "UCI Online Retail II (CC BY 4.0): ventas reales 2009–2011 de un minorista del Reino Unido." },
        { name: "Modelo SQL", detail: "DuckDB: staging, limpieza, esquema estrella y categorías por reglas de texto." },
        { name: "Análisis", detail: "Nueve archivos .sql comentados: calidad, KPIs, estacionalidad, categorías, surtido, mermas y clientes." },
        { name: "Tablero", detail: "HTML + CSS + JavaScript, gráficos en SVG con tooltips, modo oscuro y versión móvil." },
      ],
    },
    role: {
      summary:
        "Proyecto individual: definí las preguntas de negocio, el modelo de datos y los KPIs, y redacté las conclusiones con el criterio de quien gestionó inventarios en tienda.",
      responsibilities: [
        "Selección del dataset y revisión de su licencia.",
        "Perfilado y reglas de limpieza de datos.",
        "Modelado relacional y consultas SQL.",
        "Definición de KPIs y lectura de negocio de los resultados.",
        "Diseño del tablero y redacción de hallazgos y limitaciones.",
      ],
      decisions: [
        {
          decision: "DuckDB en lugar de un servidor de base de datos.",
          rationale: "Lee el Excel directo y corre el análisis completo en segundos en cualquier computadora, sin instalar nada más.",
        },
        {
          decision: "Separar las correcciones de pedido de las devoluciones.",
          rationale: "Un solo error de 74,215 frascos facturados y anulados el mismo día se volvía el quinto producto más vendido del año.",
        },
        {
          decision: "Medir rotación de venta, no de inventario.",
          rationale: "El dataset no tiene stock; prefiero un indicador honesto con nombre claro que uno inventado.",
        },
        {
          decision: "Tablero estático que lee el resultado del SQL.",
          rationale: "Cada cifra publicada se puede rastrear hasta su consulta.",
        },
      ],
    },
    delivery: {
      statusNote: "Análisis terminado y publicado: repositorio con el SQL y tablero en línea.",
      deliverables: [
        "Repositorio público con modelo, consultas SQL comentadas y README de caso.",
        "Tablero web con KPIs, estacionalidad, categorías, surtido, mermas y clientes.",
        "Siete hallazgos con recomendaciones de negocio.",
      ],
      nextSteps: [
        "Repetir el análisis con un dataset que incluya costo para medir margen por categoría.",
        "Agregar un pronóstico simple de la temporada septiembre–noviembre.",
      ],
      limitations:
        "El dataset no trae costo ni inventario: no hay margen ni rotación de inventario, y las mermas se valorizan a precio de venta. Las categorías se asignaron por palabras clave y es un negocio online con muchos clientes mayoristas, no un supermercado.",
    },
  },
  {
    slug: "nova-vendedor-ia",
    index: "04",
    name: "Nova, vendedora virtual con IA",
    tagline: "Atiende el chat de un live de ventas con el catálogo real",
    category: "Producto con IA · Automatización de ventas en TikTok LIVE",
    status: "evolucion",
    summary:
      "Un personaje 3D que lee el chat de un live de TikTok, responde con el catálogo de la tienda, muestra letreros de oferta y habla con voz natural. Todo corre en una PC, sin APIs de pago, y el mismo cerebro genera clips de video para publicar.",
    stack: ["Node.js", "Unity (C#)", "Ollama (IA local)", "OBS", "PowerShell", "Git / GitHub"],
    links: [
      { label: "Código en GitHub", href: "https://github.com/Anampa-dev/nova-vendedor-virtual-ia" },
      { label: "Cómo la construí (blog)", href: `${blogUrl}/blog/nova-vendedor-virtual-ia` },
    ],
    context: {
      problem:
        "Una marca peruana de productos naturales a base de coco quería vender en TikTok LIVE. Las ventas se cierran por WhatsApp, pero sostener un live exige a alguien atendiendo el chat todo el tiempo: precios, tamaños, envíos y cómo pagar, las mismas preguntas decenas de veces.",
      stakeholders: ["Dueño de la marca (también conduce el live)", "Espectadores del live", "Clientes que escriben por WhatsApp"],
      painPoints: [
        "Quien conduce no puede, a la vez, presentar productos, leer el chat y cuidar la cuenta.",
        "Las preguntas se repiten en cada live y, si nadie responde rápido, el espectador se va.",
        "Un asistente de IA genérico inventa productos y precios que la marca no vende.",
        "La plataforma penaliza los lives que parecen automáticos o grabados.",
      ],
    },
    solution: {
      overview:
        "Un asistente que atiende lo repetitivo y deja al anfitrión lo que no se puede automatizar. El catálogo es la única fuente de verdad: respuestas, letreros, temas y clips salen de un CSV que el dueño edita en Excel.",
      asIs: [
        "Una persona conduce, lee el chat, contesta, presenta producto y recuerda cómo comprar.",
        "Los precios se dicen de memoria y las presentaciones dependen del ánimo del día.",
        "Sin forma de reutilizar el contenido fuera del live.",
      ],
      toBe: [
        "Nova responde precios, tamaños, envíos y formas de pago con datos reales del catálogo.",
        "Presenta productos con letrero (uso, datos clave y precio) y alterna presentaciones, preguntas y promos.",
        "Cuatro formatos de live (general, recetas, rutina de cuidado, día de packs) que se cambian en pleno directo.",
        "El mismo cerebro genera guiones de clips cortos y los graba automáticamente.",
        "La persona conversa, cierra la venta por WhatsApp y atiende lo que Nova no sabe.",
      ],
      businessRules: [
        { id: "RN-01", rule: "Solo se dicen precios de venta; costos y márgenes no se cargan en ningún componente." },
        { id: "RN-02", rule: "Todo precio que dice Nova debe existir en el catálogo; si no, se reemplaza por una respuesta segura." },
        { id: "RN-03", rule: "Sin afirmaciones de salud: las descripciones salen de una columna de datos aprobados." },
        { id: "RN-04", rule: "La venta se cierra por WhatsApp, no en el live." },
        { id: "RN-05", rule: "Nova se presenta como asistente con IA y siempre debe haber una persona presente en el live." },
      ],
    },
    architecture: {
      overview:
        "Piezas locales desacopladas por HTTP: el bot lee el chat y decide; el personaje solo actúa lo que le llega por un puente en 127.0.0.1. Se puede probar el bot sin Unity y reemplazar el personaje por otro cliente.",
      layers: [
        { name: "Bot (Node.js)", detail: "Lee el chat, filtra insultos, enlaces, spam y manipulación, prioriza preguntas y dirige el show con pausas largas y variables." },
        { name: "Cerebro", detail: "Catálogo primero y IA local después (Ollama con un modelo de 3B); valida importes y afirmaciones de salud antes de hablar." },
        { name: "Personaje (Unity)", detail: "Modelo VRM con lip-sync por vocales, expresiones, gestos, letrero de producto y subtítulos." },
        { name: "Voz y salida", detail: "Voces neuronales con respaldo sin internet; OBS como cámara virtual hacia TikTok LIVE Studio." },
        { name: "Operación", detail: "Panel de un botón que arranca y vigila los servicios, cambia el tema del live y recuerda al anfitrión hablar." },
      ],
    },
    role: {
      summary:
        "Proyecto individual: definí el problema, las reglas de negocio, el catálogo como fuente única y el flujo del show, y dirigí la construcción con agentes de código verificando cada entrega contra el comportamiento real.",
      responsibilities: [
        "Levantamiento del problema y definición de las reglas de negocio.",
        "Diseño del catálogo como fuente de verdad y de los formatos de live.",
        "Arquitectura local desacoplada y flujo de un comentario de punta a punta.",
        "Pruebas con espectadores reales y ajustes a partir de lo que falló.",
        "Documentación, panel de operación y publicación del repositorio con datos de ejemplo.",
      ],
      decisions: [
        {
          decision: "Catálogo antes que IA.",
          rationale: "El modelo pequeño inventaba productos; las preguntas frecuentes ahora salen de datos reales y la IA solo cubre el resto.",
        },
        {
          decision: "Plantillas con datos aprobados para presentar productos.",
          rationale: "La IA improvisaba frases raras; una plantilla suena natural y es predecible.",
        },
        {
          decision: "Todo local, sin APIs de pago.",
          rationale: "Cero costo por uso y sin datos de clientes en servicios de terceros.",
        },
        {
          decision: "Ritmo irregular y presencia humana obligatoria.",
          rationale: "TikTok suspendió los regalos de una prueba totalmente automática por parecer contenido pregrabado; Nova asiste al anfitrión, no lo reemplaza.",
        },
      ],
    },
    delivery: {
      statusNote:
        "En evolución: funciona y se probó en vivo con espectadores reales; sigue creciendo hacia atención por WhatsApp y clips diarios.",
      deliverables: [
        "Repositorio público con el bot, los scripts de Unity, el panel y un catálogo de ejemplo.",
        "Respuestas de catálogo y con IA, letreros con uso y datos clave, y cuatro temas de live.",
        "Panel de control, arranque automático y 37 guiones de clips con su grabación.",
        "Documentación de arquitectura, reglas de plataforma y riesgos.",
      ],
      nextSteps: [
        "Atención 24/7 por WhatsApp con el mismo cerebro, usando la API oficial de Meta.",
        "Instagram y Messenger.",
        "Medir cuántas ventas por WhatsApp salen de lives y de clips.",
      ],
      limitations:
        "Todavía no hay medición de ventas: los resultados comerciales están por validar. TikTok exige una persona presente en el live, así que Nova no puede conducir sola. El modelo local de 3B se equivoca con preguntas complejas y la voz usa una biblioteca no oficial. En Windows 11, el Control inteligente de aplicaciones puede bloquear la compilación sin firmar.",
    },
  },
  {
    slug: "swipelab-agente-android",
    index: "05",
    name: "SwipeLab, un agente que explica cada decisión",
    tagline: "IA dentro del teléfono que filtra perfiles y dice el porqué",
    category: "Producto con IA · App Android con IA en el dispositivo",
    status: "prototipo",
    summary:
      "Un agente Android que lee la pantalla de otras apps con un servicio de accesibilidad, deja que una IA que corre en el propio teléfono decida si un perfil encaja con lo que buscas y muestra el porqué en una tarjeta flotante. Las capturas no salen del dispositivo.",
    stack: ["Kotlin", "Jetpack Compose", "AccessibilityService", "LiteRT-LM + Gemma 4 E2B", "JUnit", "GitHub Actions"],
    links: [
      { label: "Código en GitHub", href: "https://github.com/Anampa-dev/SwipeLab" },
      { label: "Descargar APK", href: "https://github.com/Anampa-dev/SwipeLab/releases/latest" },
      { label: "Cómo la construí (blog)", href: `${blogUrl}/blog/swipelab-agente-android` },
    ],
    context: {
      problem:
        "Filtrar perfiles en una app es repetitivo: cada uno exige mirar las fotos, leer el texto y compararlo con lo que uno busca. Quise probar si una IA que corre en el propio teléfono podía hacer ese filtro y, sobre todo, explicar cada decisión para poder confiar en ella o corregirla.",
      stakeholders: ["Yo, como usuario y desarrollador", "Las personas de los perfiles, cuya privacidad pesó en el diseño"],
      painPoints: [
        "Revisar fotos y texto de cada perfil es lento y se repite decenas de veces.",
        "Un filtro que decide sin explicar no se puede corregir ni inspira confianza.",
        "Mandar capturas de perfiles ajenos a un servidor en la nube sería un problema de privacidad.",
        "Android no deja que una app opere otra, salvo con un servicio de accesibilidad.",
      ],
    },
    solution: {
      overview:
        "Un servicio de accesibilidad lee el texto del perfil, captura las fotos y se las pasa a un modelo local junto con lo que el usuario escribió que busca. La IA responde ❤ o ✗ con el motivo; el agente lo muestra en una tarjeta flotante y, según el modo elegido, solo recomienda o toca el botón.",
      asIs: [
        "Abrir cada perfil, pasar las fotos y leer el texto a mano.",
        "Decidir de memoria, con criterios que no quedan escritos.",
        "Sin historial de a quién se descartó ni por qué.",
      ],
      toBe: [
        "El usuario describe en lenguaje natural lo que busca.",
        "El agente captura de 2 a 4 fotos, lee el texto y consulta a la IA local.",
        "Cada decisión llega con su motivo en una tarjeta flotante y queda en un historial.",
        "Tres modos por app: apagado, asistente (recomienda) y automático (toca por ti).",
      ],
      businessRules: [
        { id: "RN-01", rule: "Si la IA no da una respuesta clara, el agente no toca nada y espera a que decida el usuario." },
        { id: "RN-02", rule: "En una app en modo Apagado, el agente no lee ni captura nada." },
        { id: "RN-03", rule: "Las capturas y el texto de los perfiles se procesan en el teléfono y no se envían a ningún servidor." },
        { id: "RN-04", rule: "El modo Automático viene apagado por defecto (se empieza en Asistente) y nunca toca “Super Like”." },
        { id: "RN-05", rule: "Si tras tocar sigue en el mismo perfil, reintenta una vez; si persiste, se pausa y avisa." },
      ],
    },
    architecture: {
      overview:
        "El servicio de accesibilidad escucha los cambios de pantalla, detecta si hay un perfil nuevo, captura las fotos y consulta a un modelo local; el resultado se muestra en una capa flotante y se guarda en un historial dentro del teléfono. La lógica que decide (instrucciones a la IA, lectura del perfil, búsqueda de botones) es código puro y tiene pruebas.",
      layers: [
        { name: "Servicio", detail: "AccessibilityService: lee el árbol de la interfaz, toma capturas (Android 11 o superior), muestra la tarjeta flotante y ejecuta toques o deslizamientos." },
        { name: "IA local", detail: "LiteRT-LM con Gemma 4 E2B (Apache 2.0): imágenes y texto en el teléfono, con GPU y respaldo en CPU. Se descarga una sola vez (2,6 GB)." },
        { name: "Motor", detail: "Instrucciones a la IA con lectura tolerante de su respuesta, extractor de nombre y edad para no juzgar dos veces a la misma persona, y buscador de botones por su nombre accesible." },
        { name: "Panel", detail: "Jetpack Compose con Material 3: descripción libre de lo que buscas, descarga del modelo con progreso, modo por app e historial." },
        { name: "Calidad", detail: "18 pruebas unitarias y GitHub Actions, que corre las pruebas y compila los APK en cada cambio." },
      ],
    },
    role: {
      summary:
        "Proyecto individual: definí el problema, las reglas de seguridad y privacidad, la experiencia de uso y la arquitectura, y construí la app dirigiendo agentes de código y verificando cada entrega con pruebas y con una app demo de perfiles ficticios.",
      responsibilities: [
        "Definir cuándo la app toca y cuándo se detiene.",
        "Diseñar la privacidad: todo se procesa en el teléfono.",
        "Diseñar el panel y los tres modos por app.",
        "Probar primero con una app demo de perfiles ficticios, antes de apps reales.",
        "Documentar la instalación, la privacidad y los riesgos.",
      ],
      decisions: [
        {
          decision: "IA en el teléfono, no en la nube.",
          rationale: "Las capturas de perfiles de otras personas no salen del dispositivo y no hay costo por uso.",
        },
        {
          decision: "No tocar si la IA no está segura.",
          rationale: "Un toque equivocado no se deshace; ante la duda, la decisión vuelve al usuario.",
        },
        {
          decision: "Tres formas de tocar, en cascada: botón por nombre, puntos calibrados y deslizar.",
          rationale: "Cada app dibuja sus botones distinto; así la app no depende de una sola forma de encontrarlos.",
        },
        {
          decision: "Una app demo con perfiles generados.",
          rationale: "Permite probar y mostrar el proyecto sin usar datos de personas reales.",
        },
      ],
    },
    delivery: {
      statusNote: "Prototipo funcional publicado: versión v0.3.0 con APK descargable, pruebas y compilación automática.",
      deliverables: [
        "Repositorio público con el código, las pruebas y la documentación.",
        "APK del agente y de la app demo en la última versión.",
        "18 pruebas unitarias y un flujo de GitHub Actions que las corre y compila los APK.",
        "Artículo del blog con las decisiones de diseño.",
      ],
      nextSteps: [
        "Medir qué tan seguido la decisión de la IA coincide con la del usuario.",
        "Probar otros modelos y comparar velocidad y precisión en distintos teléfonos.",
      ],
      limitations:
        "Muchas apps prohíben en sus términos de uso que otra herramienta opere por el usuario y pueden suspender la cuenta: el modo Automático en apps reales es responsabilidad de quien lo use, y por eso viene apagado. Android solo permite tocar la app que está en pantalla, así que el agente no trabaja mientras se usa otra. Pide Android 11 o superior, 6 GB de RAM y 3 GB libres para el modelo; sin GPU compatible es más lento. La IA se equivoca, y por eso explica cada decisión.",
    },
  },
];

/** Casos visibles: los que están "en el taller" no se publican todavía. */
export const publicCases = caseStudies.filter((c) => c.status !== "taller");
/** Proyectos propios en construcción: solo se muestra cuántos son, sin nombres ni enlaces. */
export const tallerCount = 2;

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return publicCases.find((c) => c.slug === slug);
}

/* ───────────────────────── Cómo trabajo ───────────────────────── */

export const approach = {
  intro:
    "Tres capacidades que uso juntas: entender el negocio, estructurar los datos y sistemas, y dirigir la construcción hasta que funcione.",
  steps: ["Entender la operación", "Modelar reglas y datos", "Construir en iteraciones", "Verificar de punta a punta"],
  pillars: [
    {
      id: "negocio",
      title: "Análisis de Negocio y Operaciones",
      description:
        "Antes de escribir código, entiendo cómo trabaja el negocio, dónde pierde tiempo y qué reglas no se pueden romper.",
      skills: [
        "Levantamiento de requerimientos",
        "Mapeo de procesos (AS-IS / TO-BE)",
        "Control de inventarios",
        "KPIs operativos",
        "Reglas de negocio",
        "Documentación funcional",
        "Catálogo como fuente única de verdad",
      ],
      tools: ["Entrevistas", "Diagramas de flujo", "Hojas de cálculo", "Excel / CSV"],
      evidence: [
        { slug: "pasteleria-almendra", note: "levantamiento con el negocio y rediseño del flujo de pedidos" },
        { slug: "citaya", note: "reglas de negocio de un sistema de reservas real" },
        { slug: "nova-vendedor-ia", note: "reglas de un live de ventas: solo precios de venta, datos aprobados y cierre por WhatsApp" },
      ],
    },
    {
      id: "sistemas",
      title: "Sistemas, Datos y Arquitectura",
      description: "Convierto procesos en modelos de datos y arquitecturas que protegen la integridad de la información.",
      skills: [
        "Modelado relacional",
        "Diseño de APIs REST",
        "Arquitectura local-first",
        "Portabilidad de datos (JSON / Markdown)",
        "Control de versiones",
        "Integración de servicios por HTTP",
        "Automatización de procesos",
      ],
      tools: ["WordPress", "PostgreSQL", "MySQL", "Supabase", "SQL / DuckDB", "Node.js", "Unity", "OBS", "PowerShell", "Kotlin", "Git", "GitHub"],
      evidence: [
        { slug: "citaya", note: "PostgreSQL multi-negocio con aislamiento por RLS y sin reservas dobles" },
        { slug: "nova-vendedor-ia", note: "piezas locales desacopladas por HTTP y un catálogo como fuente única de verdad" },
        { slug: "swipelab-agente-android", note: "un servicio de accesibilidad con la lógica de decisión separada y probada" },
      ],
    },
    {
      id: "ia",
      title: "Orquestación de Producto y Flujos con IA",
      description:
        "Dirijo agentes de código como un equipo: defino el objetivo, divido el trabajo y verifico cada entrega antes de avanzar.",
      skills: [
        "Prototipado rápido",
        "Dirección de agentes de código",
        "Pruebas funcionales end-to-end",
        "Enfoque iterativo paso a paso",
        "IA local con datos aprobados",
        "Validación de respuestas de IA antes de usarlas",
      ],
      tools: ["Claude Code", "Codex", "Gemini", "Ollama", "Qwen (modelo local)", "Gemma (modelo local)"],
      evidence: [
        { slug: "citaya", note: "desarrollo con agentes respaldado por pruebas automatizadas" },
        { slug: "nova-vendedor-ia", note: "IA local con el catálogo primero y validación de cada respuesta antes de hablar" },
        { slug: "swipelab-agente-android", note: "IA multimodal en el teléfono que explica cada decisión y no actúa si hay duda" },
      ],
    },
  ] satisfies Pillar[],
  siteStack: ["Next.js (App Router)", "TypeScript", "Tailwind CSS", "Lucide React"],
};

/* ───────────────────────── Trayectoria ───────────────────────── */

export const timelineIntro =
  "Del piso de una tienda al soporte técnico, la logística y el apoyo administrativo con TI, más dos carreras completadas: una para entender el negocio y otra para construir los sistemas que lo sostienen.";

/**
 * Las funciones listadas describen el trabajo típico del puesto.
 * Ajusta cargo, fechas y tareas a tu experiencia exacta.
 */
export const timeline: TimelineItem[] = [
  {
    org: "Proyectos propios y para clientes",
    role: "Desarrollo independiente: productos y servicios a medida",
    period: "Oct. 2025 – Actualidad",
    type: "operativo",
    status: "Experiencia actual",
    summary: "Diseño y construyo productos propios y desarrollos a medida para negocios: del análisis de lo que necesitan hasta la entrega funcionando.",
    points: [
      "Nova: vendedora virtual con IA para lives de TikTok (Node.js, Unity y modelos locales), con el catálogo real como fuente de verdad.",
      "SwipeLab: agente Android con IA en el dispositivo que explica cada decisión (Kotlin y Jetpack Compose).",
      "Carta web con pedidos por WhatsApp para una pastelería de Lima (HTML, CSS y JavaScript).",
      "Análisis de ventas retail con SQL y DuckDB: modelo estrella, KPIs y tablero web.",
      "Blog, portafolio y herramientas gratis para negocios pequeños (Next.js y TypeScript).",
    ],
  },
  {
    org: "Club Waikiki",
    role: "Soporte Administrativo con funciones TI",
    period: "Sept. 2024 – Sept. 2025",
    type: "operativo",
    status: "Experiencia laboral",
    summary: "Un puesto entre la administración y la tecnología: atender a los usuarios internos y mantener en orden los sistemas y la información del club.",
    points: [
      "Soporte técnico a equipos y usuarios internos.",
      "Gestión de incidencias de hardware, software y herramientas digitales.",
      "Coordinación de actualizaciones de sistemas y procesos operativos.",
      "Administración de información en plataformas digitales y sistemas empresariales.",
      "Elaboración de reportes y documentación; participación en mejoras de procesos.",
    ],
  },
  {
    org: "Zugzug Transporte de Carga E.I.R.L.",
    role: "Coordinador de Transporte con enfoque tecnológico",
    period: "Sept. 2022 – Jul. 2023",
    type: "operativo",
    status: "Experiencia laboral",
    summary: "Coordiné transporte de carga usando datos: indicadores, reportes automatizados y control de rutas con herramientas digitales.",
    points: [
      "Elaboración de dashboards e indicadores operativos en Power BI.",
      "Automatización de reportes de costos, ingresos y rentabilidad en Excel.",
      "Apoyo a la planificación y control de rutas mediante herramientas digitales.",
      "Organización y análisis de información logística para el seguimiento y la toma de decisiones.",
    ],
  },
  {
    org: "Tempus",
    role: "Soporte Técnico",
    period: "Ene. 2019 – Ene. 2022",
    type: "operativo",
    status: "Experiencia laboral",
    summary: "Tres años resolviendo incidencias de equipos y sistemas, de forma remota y presencial.",
    points: [
      "Diagnóstico y resolución de incidencias de hardware y software.",
      "Mantenimiento preventivo y correctivo de equipos informáticos.",
      "Soporte remoto y presencial a usuarios.",
      "Configuración y actualización de sistemas operativos.",
      "Aplicación de buenas prácticas de seguridad y continuidad operativa.",
    ],
  },
  {
    org: "Supermercados Peruanos (Mass)",
    role: "Supervisor Retail · operaciones de tienda",
    period: "Ene. 2016 – Dic. 2018",
    type: "operativo",
    status: "Experiencia laboral",
    summary:
      "Formato de tiendas de descuento y alta rotación: poco personal, mucho volumen y cero margen para el desorden. Ahí aprendí cómo funciona de verdad una operación.",
    points: [
      "Recepción de mercadería, conteos y cuadre del inventario contra el sistema.",
      "Reposición de góndolas según la rotación y las prioridades del día.",
      "Seguimiento de productos próximos a vencer y control de mermas.",
      "Apertura, cierre y flujo operativo diario de la tienda.",
      "Coordinación del equipo por turnos y reparto de tareas.",
      "Atención al cliente en piso y resolución de incidencias.",
    ],
    takeaways: [
      "Cada diferencia entre lo que dice el sistema y lo que hay en el estante me enseñó por qué la calidad de los datos importa.",
      "Repetir los mismos procesos cada día me dio ojo para ver dónde un sistema ahorra tiempo y dónde estorba.",
      "Coordinar personas me enseñó a dar instrucciones claras; hoy las escribo para equipos y para agentes de IA.",
    ],
  },
  {
    org: "Zegel IPAE",
    role: "Gestión de Sistemas de Información",
    period: "Carrera profesional",
    type: "academico",
    status: "Finalizado",
    summary: "La parte técnica: cómo pasar de un requerimiento a un sistema funcionando, documentado y con datos bien modelados.",
    points: [
      "Análisis y diseño de sistemas de información.",
      "Bases de datos relacionales y SQL.",
      "Desarrollo de aplicaciones web y móviles.",
      "Gestión de proyectos de TI.",
    ],
  },
  {
    org: "Instituto ISAM",
    role: "Administración de Empresas",
    period: "Carrera profesional",
    type: "academico",
    status: "Finalizado",
    summary: "La parte de negocio: leer una empresa por sus procesos, sus números y su gente, no solo por su tecnología.",
    points: [
      "Gestión y mejora de procesos.",
      "Contabilidad y finanzas para la toma de decisiones.",
      "Logística, marketing y gestión de personas.",
    ],
  },
];

/* ───────────────────────── Historia (mundo que se recorre con el scroll) ───────────────────────── */

export type ZoneId =
  | "inicio"
  | "tienda"
  | "instituto"
  | "pasteleria"
  | "taller"
  | "citaya"
  | "movil"
  | "continuar";

export interface StoryLevel {
  zone: ZoneId;
  level: string;
  title: string;
  place: string;
  text: string;
  loot: string[];
  /** Conocimientos que se suman a la mochila al llegar a este nivel. */
  skills: string[];
  caseSlug?: string;
  /** Qué detalle de la trayectoria se puede desplegar en este nivel. */
  detail?: "experiencia" | "formacion";
}

export const story: StoryLevel[] = [
  {
    zone: "tienda",
    level: "01",
    title: "Operaciones y soporte",
    place: "Mass · Tempus · Zugzug · Club Waikiki · Independiente",
    text: "Empecé en una tienda de descuento: mucho volumen, poco personal y cero margen para el desorden. Cuadré inventarios, repuse góndolas y coordiné al equipo por turnos. Después vinieron soporte técnico, logística y apoyo administrativo con TI.",
    loot: ["Ojo para los procesos", "Datos que cuadran", "Liderazgo de turno"],
    skills: ["Control de inventarios", "Soporte técnico", "Logística", "KPIs operativos", "Coordinación de equipos"],
    detail: "experiencia",
  },
  {
    zone: "instituto",
    level: "02",
    title: "Doble carrera",
    place: "Instituto ISAM + Zegel IPAE · Finalizado",
    text: "Dos carreras completas, en paralelo: Administración de Empresas para leer un negocio por sus procesos y sus números, y Gestión de Sistemas de Información para construir lo que lo sostiene.",
    loot: ["Administración", "Sistemas de información", "Modelado de datos"],
    skills: ["Administración de empresas", "Contabilidad y finanzas", "Análisis de sistemas", "SQL", "Modelado relacional"],
    detail: "formacion",
  },
  {
    zone: "pasteleria",
    level: "03",
    title: "Primer cliente real",
    place: "Pastelería Almendra · Villa El Salvador",
    text: "Una pastelería tomaba sus pedidos a mano. Me senté con el negocio, levanté requerimientos y construí una app Android con catálogo y pedidos. Hoy la estoy llevando a una web de catálogo con pedidos por WhatsApp.",
    loot: ["Levantamiento de requerimientos", "Android + API REST", "Catálogo web"],
    skills: ["Levantamiento de requerimientos", "Android Studio", "Java / Kotlin", "PHP · API REST", "MySQL", "HTML + Tailwind"],
    caseSlug: "pasteleria-almendra",
  },
  {
    zone: "taller",
    level: "04",
    title: "En el taller",
    place: "Proyectos propios · Próximamente",
    text: "Detrás de estas persianas estoy construyendo dos productos propios, con calma y como los imagino. Abrirán sus puertas cuando estén listos; mientras tanto, lo aprendido ya viaja en la mochila.",
    loot: ["Producto propio", "Backend y datos", "Paciencia de artesano"],
    skills: ["Next.js", "TypeScript", "PWA", "IndexedDB", "Rust", "PostgreSQL", "Supabase", "Diseño UX/UI"],
  },
  {
    zone: "citaya",
    level: "05",
    title: "Modo equipo",
    place: "Citaya · CHESIA",
    text: "Con el equipo de CHESIA construimos un SaaS de reservas multi-negocio. Mi parte: reglas de negocio, verificación funcional de los flujos y orquestación del desarrollo con agentes de IA.",
    loot: ["Reglas de negocio", "QA funcional", "Orquestación con IA"],
    skills: ["Reglas de negocio", "Row-Level Security", "Tailwind CSS", "Pruebas automatizadas", "Git / GitHub", "Claude Code", "Codex", "Gemini"],
    caseSlug: "citaya",
  },
  {
    zone: "continuar",
    level: "06",
    title: "¿Continuar?",
    place: "Lima, Perú · Disponible",
    text: "La siguiente misión puede ser en tu equipo: desarrollo web, soporte TI o análisis funcional. Presiona SÍ y conversemos.",
    loot: [],
    skills: [],
  },
];

/** Escena que ilustra cada caso de estudio. */
export const caseZone: Record<string, ZoneId> = {
  citaya: "citaya",
  "pasteleria-almendra": "pasteleria",
  "analisis-ventas-retail": "tienda",
  "nova-vendedor-ia": "tienda",
  "swipelab-agente-android": "movil",
};
