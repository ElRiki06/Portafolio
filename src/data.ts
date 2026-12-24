export type Locale = 'es' | 'en'

export type Scene = {
  eyebrow: string
  title: string
  body: string
  image?: string
  imageAlt?: string
  visual?: 'flow' | 'book' | 'system'
  note?: string
}

export type Project = {
  slug: string
  shortName: string
  category: string
  period: string
  status: string
  image: string
  imageAlt: string
  accent: string
  summary: string
  intro: string
  stack: string[]
  links: { label: string; href: string; kind: 'demo' | 'source' | 'download' }[]
  scenes: Scene[]
  closing: string
}

export const profile = {
  name: 'José Ricardo Aguilar Valdez',
  email: 'josericardoaguilar2005@gmail.com',
  phone: '+503 6135-9007',
  phoneHref: 'tel:+50361359007',
  github: 'https://github.com/ElRiki06',
  linkedin: 'https://www.linkedin.com/in/ricardo-aguilar-60a738279/',
  // The public source URL is intentionally kept separate until the repository exists.
  portfolioRepository: '',
  cvSpanish: '/downloads/CV-Ricardo-Aguilar-Valdez-ES.pdf',
  cvEnglish: '/downloads/Jose-Ricardo-Aguilar-Valdez-CV-EN.pdf',
}

export const ui = {
  es: {
    nav: { home: 'Inicio', work: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
    language: 'Cambiar idioma',
    role: 'Desarrollador Frontend · Ingeniería en Ciencias de la Computación',
    availability: 'Busco pasantía o medio tiempo',
    intro: 'Planifico con intención. Construyo con criterio. Pruebo lo que desarrollo.',
    heroSupport: 'Estudiante de Ingeniería en Ciencias de la Computación. Me interesa el recorrido completo: entender una necesidad, darle forma y comprobar que la solución funciona.',
    viewProjects: 'Explorar proyectos',
    downloadCv: 'Descargar CV',
    selectedWork: 'Trabajo seleccionado',
    carouselTitle: 'Ideas que ya están en movimiento.',
    carouselHint: 'Selecciona una tarjeta. Ábrela o gírala para ver un resumen.',
    openProject: 'Ver proyecto',
    flipCard: 'Ver resumen',
    flipBack: 'Volver',
    allProjects: 'Ver todos los proyectos',
    projectIndex: 'Proyectos',
    aboutEyebrow: 'Forma de trabajar',
    aboutTitle: 'El proceso creativo y el técnico van juntos.',
    aboutBody: 'Me gusta pensar antes de construir, diseñar con un propósito y probar el resultado con atención. En mis proyectos personales trabajo de forma autónoma y uso la inteligencia artificial como apoyo; las decisiones y la revisión final siguen siendo responsabilidad mía. También sé colaborar en equipo.',
    process: [
      { n: '01', title: 'Entender', text: 'Definir la necesidad, el usuario y el alcance.' },
      { n: '02', title: 'Diseñar', text: 'Convertir la idea en una experiencia clara.' },
      { n: '03', title: 'Construir', text: 'Desarrollar con una estructura mantenible.' },
      { n: '04', title: 'Comprobar', text: 'Revisar estados, flujos y comportamiento.' },
    ],
    skillsEyebrow: 'Herramientas',
    skillsTitle: 'Frontend primero. Más piezas cuando el proyecto lo necesita.',
    skillGroups: [
      { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
      { name: 'Backend y datos', items: ['PHP', 'Laravel', 'APIs REST', 'PostgreSQL', 'MySQL', 'Supabase'] },
      { name: 'Flujo de trabajo', items: ['Git', 'GitHub', 'Vite', 'Capacitor', 'Cloudflare', 'Documentación', 'Pruebas funcionales'] },
    ],
    backgroundEyebrow: 'Formación y experiencia',
    education: 'Ingeniería en Ciencias de la Computación',
    university: 'Universidad Don Bosco · 2023–actualidad · egreso previsto 2027',
    experience: [
      { title: 'Tutor académico voluntario', place: 'Universidad Don Bosco', dates: 'Feb.–jun. 2025', text: 'Tutorías de Álgebra Vectorial y Matrices.' },
      { title: 'Desarrollador web freelance', place: 'Iglesia Bautista La Gloria', dates: 'Ago. 2024–dic. 2025', text: 'Creación y mantenimiento de un sitio web informativo con WordPress y Elementor.' },
    ],
    availabilityTitle: 'Busco un espacio para seguir aprendiendo y aportar.',
    availabilityBody: 'Pasantía o medio tiempo · 20–25 horas semanales · preferencia híbrida o remota · El Salvador e internacional remoto.',
    contactCta: 'Hablemos de una oportunidad',
    contactMail: 'Escríbeme',
    contactCall: 'Llamar',
    footerJoke: 'Claro, este repositorio también es público.',
    footerGithub: 'Ver en GitHub',
    footerRepositoryPending: 'Repositorio pendiente de publicar',
    footerTag: 'Hecho con intención, paciencia y bastante café.',
    backHome: 'Volver al inicio',
    caseIntro: 'Una mirada breve al proyecto',
    caseStack: 'Tecnologías',
    caseExplore: 'Recorrido del proyecto',
    caseClose: 'Qué muestra este proyecto',
    caseLinks: 'Abrir proyecto',
    caseNext: 'Siguiente proyecto',
    casePrevious: 'Proyecto anterior',
    caseNote: 'Las escenas resumen el alcance y la evidencia disponible; no sustituyen una demo funcional.',
    imagePlaceholder: 'Diagrama de flujo documentado',
    demo: 'Abrir demo pública',
    source: 'Ver código fuente',
    requestApk: 'Consultar por el APK',
    unavailable: 'Enlace pendiente de incorporar',
    cookies: {
      title: 'Tú eliges qué se carga.',
      body: 'Este sitio no usa analítica. El contenido externo opcional, como videos incrustados, solo se carga si lo autorizas. Guardamos una preferencia mínima para recordar tu elección.',
      accept: 'Aceptar opcionales',
      reject: 'Rechazar',
      continue: 'Seguir sin elegir',
      settings: 'Preferencias de privacidad',
      saved: 'Tu preferencia quedó guardada en este dispositivo.',
    },
    notFound: 'Esta página no forma parte del recorrido.',
  },
  en: {
    nav: { home: 'Home', work: 'Projects', about: 'About', contact: 'Contact' },
    language: 'Change language',
    role: 'Frontend Developer · Computer Science Engineering',
    availability: 'Looking for an internship or part-time role',
    intro: 'I plan with intent. I build with care. I test what I make.',
    heroSupport: 'Computer Science Engineering student. I care about the whole process: understanding a need, shaping a solution, and checking that it works.',
    viewProjects: 'Explore projects',
    downloadCv: 'Download CV',
    selectedWork: 'Selected work',
    carouselTitle: 'Ideas already in motion.',
    carouselHint: 'Choose a card. Open the project or flip it for a quick summary.',
    openProject: 'View project',
    flipCard: 'Quick summary',
    flipBack: 'Back',
    allProjects: 'Browse all projects',
    projectIndex: 'Projects',
    aboutEyebrow: 'How I work',
    aboutTitle: 'Creative thinking and technical work belong together.',
    aboutBody: 'I like to think before I build, design with a purpose, and review the result carefully. For my personal projects, I work independently and use AI as a support tool; I remain responsible for the decisions and the final review. I also have experience working in a team.',
    process: [
      { n: '01', title: 'Understand', text: 'Define the need, the user, and the scope.' },
      { n: '02', title: 'Design', text: 'Turn the idea into a clear experience.' },
      { n: '03', title: 'Build', text: 'Develop with a maintainable structure.' },
      { n: '04', title: 'Review', text: 'Check states, flows, and behaviour.' },
    ],
    skillsEyebrow: 'Tools',
    skillsTitle: 'Frontend first. More pieces when the project needs them.',
    skillGroups: [
      { name: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'] },
      { name: 'Backend and data', items: ['PHP', 'Laravel', 'REST APIs', 'PostgreSQL', 'MySQL', 'Supabase'] },
      { name: 'Workflow', items: ['Git', 'GitHub', 'Vite', 'Capacitor', 'Cloudflare', 'Documentation', 'Functional testing'] },
    ],
    backgroundEyebrow: 'Education and experience',
    education: 'Computer Science Engineering',
    university: 'Universidad Don Bosco · 2023–present · expected graduation 2027',
    experience: [
      { title: 'Volunteer academic tutor', place: 'Universidad Don Bosco', dates: 'Feb–Jun 2025', text: 'Tutoring in Vector Algebra and Matrices.' },
      { title: 'Freelance web developer', place: 'Iglesia Bautista La Gloria', dates: 'Aug 2024–Dec 2025', text: 'Built and maintained an informational website with WordPress and Elementor.' },
    ],
    availabilityTitle: 'Looking for a place to keep learning and contribute.',
    availabilityBody: 'Internship or part-time · 20–25 hours a week · hybrid or remote preferred · El Salvador and international remote roles.',
    contactCta: 'Let’s talk about an opportunity',
    contactMail: 'Email me',
    contactCall: 'Call',
    footerJoke: 'Of course, this repository is public too.',
    footerGithub: 'View on GitHub',
    footerRepositoryPending: 'Repository link to be added',
    footerTag: 'Made with intent, patience, and a fair bit of coffee.',
    backHome: 'Back home',
    caseIntro: 'A quick look at the project',
    caseStack: 'Technology',
    caseExplore: 'Project walkthrough',
    caseClose: 'What this project shows',
    caseLinks: 'Open project',
    caseNext: 'Next project',
    casePrevious: 'Previous project',
    caseNote: 'These scenes summarise the scope and available evidence; they are not a working demo.',
    imagePlaceholder: 'Documented user flow',
    demo: 'Open public demo',
    source: 'View source code',
    requestApk: 'Ask for the APK',
    unavailable: 'Link to be added',
    cookies: {
      title: 'You choose what loads.',
      body: 'This site does not use analytics. Optional external content, such as embedded videos, only loads if you allow it. We save a minimal preference to remember your choice.',
      accept: 'Allow optional content',
      reject: 'Reject',
      continue: 'Continue without choosing',
      settings: 'Privacy preferences',
      saved: 'Your preference was saved on this device.',
    },
    notFound: 'This page is not part of the tour.',
  },
} as const

export const projects: Record<Locale, Project[]> = {
  es: [
    {
      slug: 'force', shortName: 'FORCÉ', category: 'E-commerce · Boutique digital', period: '2026', status: 'Demo pública', image: '/media/force/hero-card.webp', imageAlt: 'Calzado de la colección FORCÉ', accent: '#d6b6a3',
      summary: 'Una boutique digital de calzado con catálogo editorial, variantes y una selección de pedido.',
      intro: 'Una experiencia de tienda que prioriza la presentación del catálogo. Las personas pueden explorar estilos, abrir fichas y preparar una selección; la demo no confirma una compra o pedido comercial real.',
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Laravel', 'PostgreSQL'],
      links: [
        { label: 'Demo pública', href: 'https://force-sv.pages.dev/', kind: 'demo' },
        { label: 'Frontend en GitHub', href: 'https://github.com/ElRiki06/Force.sv', kind: 'source' },
      ],
      scenes: [
        { eyebrow: '01 / Presentación', title: 'Una vitrina con ritmo editorial.', body: 'La portada combina tipografía, fotografía de producto y caminos de entrada al catálogo. La interfaz presenta la marca antes de pedirle a la persona que compare opciones.', image: '/media/force/01-inicio-hero.webp', imageAlt: 'Portada editorial de FORCÉ con fotografía de calzado y llamado a explorar la colección.' },
        { eyebrow: '02 / Descubrimiento', title: 'Explorar la colección.', body: 'La tienda reúne diez modelos y controles para recorrer categorías, colores, estilos y otras variantes. Precios y disponibilidad del catálogo están marcados como datos de demostración.', image: '/media/force/02-catalogo-completo.webp', imageAlt: 'Catálogo de FORCÉ con filtros y modelos de calzado.' },
        { eyebrow: '03 / Elección', title: 'Detalles antes de añadir.', body: 'Las fichas muestran fotografías, colores y tallas. La selección requiere una talla antes de continuar, con un mensaje claro cuando falta esa opción.', image: '/media/force/03-producto-martina.webp', imageAlt: 'Ficha de producto Martina con fotos, colores y tallas.' },
        { eyebrow: '04 / Alcance actual', title: 'La demo enseña el recorrido; no una venta confirmada.', body: 'La bolsa y la ruta de pedido existen en la experiencia. La conexión de producción y la recepción efectiva de solicitudes no quedaron verificadas, así que no se presenta como checkout comercial activo.', image: '/media/force/05-pedido-vacio.webp', imageAlt: 'Estado vacío de la página de solicitud de pedido de FORCÉ.', note: 'Demo pública revisada; operación comercial de pedidos no confirmada.' },
      ],
      closing: 'Una experiencia de catálogo visual, con el alcance real del flujo de pedido explicado con honestidad.',
    },
    {
      slug: 'setlist-tempo', shortName: 'Setlist-Tempo', category: 'Android · Música', period: '2026', status: 'App Android', image: '/media/setlist/after-metro-390x844.webp', imageAlt: 'Pantalla del metrónomo de Setlist-Tempo en Android.', accent: '#42ddb5',
      summary: 'Metrónomo, biblioteca de tempos y setlists para preparar y seguir el ritmo de un ensayo.',
      intro: 'Una herramienta de práctica musical que reúne un metrónomo, canciones guardadas y listas para ordenar repertorio. También incorpora análisis local de MP3 y una consulta externa de BPM para enlaces de YouTube.',
      stack: ['JavaScript', 'HTML', 'CSS', 'Capacitor', 'Essentia.js', 'TypeScript', 'Cloudflare Workers'],
      links: [],
      scenes: [
        { eyebrow: '01 / Pulso', title: 'El tempo al centro.', body: 'La vista principal permite ajustar BPM con la rueda, cambios rápidos o TAP. También ofrece controles de compás, sonido e inicio del pulso.', image: '/media/setlist/after-metro-390x844.webp', imageAlt: 'Pantalla móvil de Setlist-Tempo con rueda BPM, controles TAP y metrónomo.' },
        { eyebrow: '02 / Biblioteca', title: 'Guardar el tempo junto a la canción.', body: 'Las canciones se conservan localmente con sus datos de ritmo. La biblioteca puede buscar y ordenar repertorio sin requerir una cuenta o sincronización en la nube.', image: '/media/setlist/after-library-390x844.webp', imageAlt: 'Biblioteca de canciones y BPM en Setlist-Tempo.' },
        { eyebrow: '03 / Preparación', title: 'Ordenar el repertorio en setlists.', body: 'Las listas agrupan canciones y permiten cambiar su orden o llevar el tempo de una canción al metrónomo. Las capturas disponibles corresponden a una etapa anterior del producto.', image: '/media/setlist/after-playlists-detail-390x844.webp', imageAlt: 'Detalle de playlist en Setlist-Tempo con canciones y BPM.' },
        { eyebrow: '04 / Análisis', title: 'Dos rutas para encontrar un BPM.', body: 'El MP3 se procesa localmente con Essentia.js. La consulta de YouTube busca un BPM asociado en un servicio externo; no analiza el audio del video y depende de que el Worker esté disponible.', visual: 'system', note: 'El APK de depuración y el endpoint público no están incluidos en este paquete.' },
      ],
      closing: 'Una app de práctica que conecta pulso, repertorio y análisis de tempo en un solo flujo.',
    },
    {
      slug: 'contaapp', shortName: 'ContaApp SV', category: 'ERP web · Gestión empresarial', period: '2026–actualidad', status: 'En evolución', image: '/media/contaapp/01-dashboard.webp', imageAlt: 'Dashboard de ContaApp SV con módulos de gestión.', accent: '#52ca8b',
      summary: 'Una aplicación web que reúne módulos operativos, financieros y administrativos por empresa.',
      intro: 'ContaApp SV organiza operaciones de una empresa salvadoreña mediante módulos conectados a Supabase. El corte analizado incluye catálogos, operaciones de inventario, compras, ventas y tesorería; la cobertura y disponibilidad pública de cada flujo varían.',
      stack: ['React', 'JavaScript', 'Vite', 'Supabase', 'Tailwind CSS', 'TanStack Query', 'PostgreSQL'],
      links: [],
      scenes: [
        { eyebrow: '01 / Contexto', title: 'Una vista para entender la operación.', body: 'El dashboard agrupa indicadores de ventas, compras, IVA y catálogos, y reúne accesos a módulos de trabajo. La captura muestra un estado local con datos de demostración, no una operación productiva.', image: '/media/contaapp/01-dashboard.webp', imageAlt: 'Dashboard de ContaApp SV con navegación por áreas de operación y finanzas.' },
        { eyebrow: '02 / Catálogos', title: 'Datos que alimentan los módulos.', body: 'Clientes y productos tienen búsqueda, altas, estados y cálculo de impuesto en el producto. Las capturas de registros usan valores de prueba y el informe confirma que se retiraron después.', image: '/media/contaapp/08-productos-vacio-tras-limpieza.webp', imageAlt: 'Lista de productos de demostración en ContaApp SV con cálculo de IVA.' },
        { eyebrow: '03 / Operación', title: 'Inventario, ventas y compras conectados.', body: 'El repositorio incluye vistas y lógica para movimientos de inventario, documentos comerciales y procesos relacionados. La revisión no comprobó en ejecución todos esos recorridos, por lo que la ficha distingue interfaz de operación verificada.', image: '/media/contaapp/03-ventas.webp', imageAlt: 'Vista del módulo de ventas en ContaApp SV.' },
        { eyebrow: '04 / Finanzas', title: 'Tesorería y contabilidad dentro del sistema.', body: 'La interfaz agrupa cobros, pagos, movimientos, conciliaciones y cierres. El alcance fiscal y la conexión con servicios oficiales no se deben presentar como automatizados o aceptados sin evidencia adicional.', image: '/media/contaapp/04-tesoreria.webp', imageAlt: 'Módulo de tesorería y navegación de ContaApp SV.', note: 'Las capturas son locales; no hay demo pública confirmada.' },
      ],
      closing: 'Un sistema administrativo en evolución, con el alcance actual separado de las funciones aún no verificadas.',
    },
    {
      slug: 'margaritas-cafe', shortName: 'Margarita’s Café', category: 'POS · Inventario', period: '2026', status: 'Sistema web', image: '', imageAlt: 'Diagrama del recorrido de venta e inventario de Margarita’s Café.', accent: '#e0a45e',
      summary: 'Un sistema web para registrar ventas de cafetería y consultar menú, existencias e informes.',
      intro: 'El sistema reúne un punto de venta, historial de tickets, catálogo de platillos, inventario de bodega y reportes. El material disponible describe los flujos desde el repositorio; no hay demo ni capturas de interfaz en este paquete.',
      stack: ['React', 'JavaScript', 'PHP', 'MySQL', 'Vite', 'React Router'],
      links: [],
      scenes: [
        { eyebrow: '01 / Caja', title: 'Del platillo al ticket.', body: 'El flujo documentado permite buscar platillos, añadirlos a un ticket y ajustar cantidades. Antes de registrar la venta, la interfaz pide confirmación; el backend agrupa la escritura en una transacción.', visual: 'flow' },
        { eyebrow: '02 / Historial', title: 'Consultar y corregir ventas.', body: 'El historial contempla abrir tickets, editar cantidades y anular ventas. El código preserva el precio original de los platillos que ya estaban en el ticket al modificarlo.', visual: 'system' },
        { eyebrow: '03 / Bodega', title: 'Ver existencias y sus mínimos.', body: 'La sección de bodega permite consultar insumos y ajustar existencias; los reportes señalan productos bajo el mínimo. No se ha confirmado un vínculo automático entre las recetas del menú y los insumos.', visual: 'flow' },
        { eyebrow: '04 / Reportes', title: 'Leer ventas por período.', body: 'El sistema contempla reportes de ventas por fecha y de productos bajo el mínimo, con impresión desde el navegador. El repositorio no demuestra que esté desplegado en una cafetería.', visual: 'system', note: 'Escenas basadas en el flujo documentado; no son capturas reales de la interfaz.' },
      ],
      closing: 'Un flujo claro entre caja, tickets, bodega y reportes, representado aquí como recorrido funcional y no como una captura inventada.',
    },
    {
      slug: 'psi-nergy', shortName: 'PSI-NERGY', category: 'Visor web · Publicación interactiva', period: '2026', status: 'Demo pública · enlace pendiente de añadir', image: '/media/psinergy/page-01.webp', imageAlt: 'Portada de la revista PSI-NERGY: Salud y Bienestar.', accent: '#b8adff',
      summary: 'Una publicación de salud y bienestar convertida en un visor web con efecto de libro.',
      intro: 'PSI-NERGY presenta una revista de 26 páginas mediante un visor que organiza portadas rígidas y páginas interiores. El contenido se sirve como imágenes WebP locales y la interfaz incorpora navegación, zoom y modo de presentación.',
      stack: ['TypeScript', 'HTML', 'CSS', 'Vite', 'StPageFlip', 'PyMuPDF', 'Pillow'],
      links: [],
      scenes: [
        { eyebrow: '01 / Publicación', title: 'La portada abre el recorrido.', body: 'El visor parte de una publicación editorial fija. Las 26 páginas se preparan como WebP con un manifiesto que registra su orden, dimensiones y datos de archivo.', image: '/media/psinergy/page-01.webp', imageAlt: 'Portada de PSI-NERGY, revista de salud y bienestar.' },
        { eyebrow: '02 / Lectura', title: 'De páginas sueltas a pliegos.', body: 'En pantalla ancha, las páginas interiores se presentan como pliegos; en una vista estrecha, el visor pasa a una página a la vez. Los controles y el teclado completan la navegación.', visual: 'book' },
        { eyebrow: '03 / Detalle', title: 'Ampliar, presentar y continuar.', body: 'El código incorpora zoom 2×, pantalla completa, modo de presentación y navegación por número. El funcionamiento en móvil y el gesto físico de arrastrar la esquina no se confirmaron para este corte.', image: '/media/psinergy/page-26.webp', imageAlt: 'Contraportada de la revista PSI-NERGY.' },
        { eyebrow: '04 / Proceso', title: 'Medios preparados para una lectura fluida.', body: 'El proceso de renderizado inspecciona geometría y orden del PDF y produce páginas WebP junto con un manifiesto. La traza histórica disponible es local; no representa mediciones de usuarios reales.', visual: 'system', note: 'La URL de la demo pública aún debe confirmarse con el propietario.' },
      ],
      closing: 'Una publicación editorial convertida en un visor navegable, con una preparación de recursos documentada.',
    },
  ],
  en: [
    {
      slug: 'force', shortName: 'FORCÉ', category: 'E-commerce · Digital boutique', period: '2026', status: 'Public demo', image: '/media/force/hero-card.webp', imageAlt: 'Shoes from the FORCÉ collection', accent: '#d6b6a3',
      summary: 'A digital shoe boutique with an editorial catalogue, product variants, and an order selection.',
      intro: 'A storefront experience built around presenting the catalogue. Visitors can explore styles, open product pages, and prepare a selection; the demo does not confirm a real commercial purchase or order.',
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Laravel', 'PostgreSQL'],
      links: [
        { label: 'Public demo', href: 'https://force-sv.pages.dev/', kind: 'demo' },
        { label: 'Frontend on GitHub', href: 'https://github.com/ElRiki06/Force.sv', kind: 'source' },
      ],
      scenes: [
        { eyebrow: '01 / Presentation', title: 'A storefront with an editorial rhythm.', body: 'The homepage combines typography, product photography, and clear ways into the catalogue. It introduces the brand before asking visitors to compare options.', image: '/media/force/01-inicio-hero.webp', imageAlt: 'FORCÉ editorial homepage with shoe photography and a collection link.' },
        { eyebrow: '02 / Discovery', title: 'Explore the collection.', body: 'The store brings together ten models and controls for browsing categories, colours, styles, and other variants. Catalogue prices and availability are marked as demo data.', image: '/media/force/02-catalogo-completo.webp', imageAlt: 'FORCÉ catalogue with filters and shoe styles.' },
        { eyebrow: '03 / Choice', title: 'Product details before adding.', body: 'Product pages show photos, colours, and sizes. A size must be selected before continuing, and the interface explains what is missing.', image: '/media/force/03-producto-martina.webp', imageAlt: 'Martina product page with photos, colour, and size options.' },
        { eyebrow: '04 / Current scope', title: 'The demo shows the journey, not a confirmed sale.', body: 'The basket and order route are part of the experience. A production connection and successful order delivery were not verified, so this is not presented as a live commercial checkout.', image: '/media/force/05-pedido-vacio.webp', imageAlt: 'Empty order page in the FORCÉ demo.', note: 'Public demo reviewed; real order processing was not confirmed.' },
      ],
      closing: 'A visual catalogue experience with the actual order-flow scope explained clearly.',
    },
    {
      slug: 'setlist-tempo', shortName: 'Setlist-Tempo', category: 'Android · Music', period: '2026', status: 'Android app', image: '/media/setlist/after-metro-390x844.webp', imageAlt: 'Setlist-Tempo metronome screen on Android', accent: '#42ddb5',
      summary: 'A metronome, tempo library, and setlists for preparing and following rehearsal tempos.',
      intro: 'A music-practice tool that brings together a metronome, saved songs, and setlists for arranging a repertoire. It also includes local MP3 analysis and an external BPM lookup for YouTube links.',
      stack: ['JavaScript', 'HTML', 'CSS', 'Capacitor', 'Essentia.js', 'TypeScript', 'Cloudflare Workers'],
      links: [],
      scenes: [
        { eyebrow: '01 / Pulse', title: 'Tempo at the centre.', body: 'The main view adjusts BPM with a wheel, quick increments, or TAP. It also offers time signature, sound, and playback controls.', image: '/media/setlist/after-metro-390x844.webp', imageAlt: 'Setlist-Tempo mobile screen with BPM wheel, TAP, and metronome controls.' },
        { eyebrow: '02 / Library', title: 'Keep the tempo with the song.', body: 'Songs are stored locally with their rhythm details. The library can search and sort a repertoire without requiring an account or cloud sync.', image: '/media/setlist/after-library-390x844.webp', imageAlt: 'Song and BPM library in Setlist-Tempo.' },
        { eyebrow: '03 / Rehearsal', title: 'Arrange songs into setlists.', body: 'Lists group songs and allow their order to change or a song tempo to open in the metronome. Available screenshots come from an earlier product stage.', image: '/media/setlist/after-playlists-detail-390x844.webp', imageAlt: 'Setlist detail with songs and BPM values.' },
        { eyebrow: '04 / Analysis', title: 'Two ways to find a BPM.', body: 'MP3 files are processed locally with Essentia.js. A YouTube link searches an external BPM catalogue; it does not analyse the video audio and depends on the Worker being available.', visual: 'system', note: 'The debug APK and a public endpoint are not included in this package.' },
      ],
      closing: 'A practice app that connects pulse, repertoire, and tempo analysis in one flow.',
    },
    {
      slug: 'contaapp', shortName: 'ContaApp SV', category: 'Web ERP · Business management', period: '2026–present', status: 'Evolving', image: '/media/contaapp/01-dashboard.webp', imageAlt: 'ContaApp SV management dashboard.', accent: '#52ca8b',
      summary: 'A web application that brings business operations, finance, and administration together by company.',
      intro: 'ContaApp SV organises a Salvadoran company’s operations through modules connected to Supabase. The reviewed snapshot includes catalogues, inventory, purchasing, sales, and treasury; each flow has a different level of verification and public availability.',
      stack: ['React', 'JavaScript', 'Vite', 'Supabase', 'Tailwind CSS', 'TanStack Query', 'PostgreSQL'],
      links: [],
      scenes: [
        { eyebrow: '01 / Context', title: 'A view of the operation.', body: 'The dashboard groups sales, purchases, VAT, and catalogue indicators with links to work areas. This screenshot shows a local state with demo data, not a production operation.', image: '/media/contaapp/01-dashboard.webp', imageAlt: 'ContaApp SV dashboard with operations and finance navigation.' },
        { eyebrow: '02 / Catalogues', title: 'Data behind the modules.', body: 'Customers and products include search, creation, status, and tax calculation. The captured records used test values and were removed after the review.', image: '/media/contaapp/08-productos-vacio-tras-limpieza.webp', imageAlt: 'ContaApp SV product list with demo values and VAT calculation.' },
        { eyebrow: '03 / Operations', title: 'Inventory, sales, and purchasing.', body: 'The repository includes views and logic for inventory movements, commercial documents, and related processes. The review did not run every flow, so this page separates interface evidence from verified operation.', image: '/media/contaapp/03-ventas.webp', imageAlt: 'Sales module in ContaApp SV.' },
        { eyebrow: '04 / Finance', title: 'Treasury and accounting in one system.', body: 'The interface groups collections, payments, movements, reconciliations, and closing tasks. Fiscal scope and connections to official services should not be described as automated or accepted without further evidence.', image: '/media/contaapp/04-tesoreria.webp', imageAlt: 'Treasury module and navigation in ContaApp SV.', note: 'These are local screenshots; no public demo was confirmed.' },
      ],
      closing: 'An evolving business system, with current scope kept separate from functions that remain unverified.',
    },
    {
      slug: 'margaritas-cafe', shortName: 'Margarita’s Café', category: 'POS · Inventory', period: '2026', status: 'Web system', image: '', imageAlt: 'Documented sales and inventory flow for Margarita’s Café.', accent: '#e0a45e',
      summary: 'A web system for recording café sales and reviewing the menu, stock, and reports.',
      intro: 'The system brings together a point of sale, ticket history, menu catalogue, stock room inventory, and reports. Available material describes flows from the repository; this package contains no live demo or interface captures.',
      stack: ['React', 'JavaScript', 'PHP', 'MySQL', 'Vite', 'React Router'],
      links: [],
      scenes: [
        { eyebrow: '01 / Checkout', title: 'From menu item to ticket.', body: 'The documented flow lets staff search for an item, add it to a ticket, and adjust quantities. Before saving a sale, the interface asks for confirmation; the backend wraps the write in a transaction.', visual: 'flow' },
        { eyebrow: '02 / History', title: 'Review and edit sales.', body: 'Ticket history supports opening tickets, changing quantities, and cancelling a sale. When a ticket is edited, existing items keep their original price.', visual: 'system' },
        { eyebrow: '03 / Stock room', title: 'Review stock and minimum levels.', body: 'The stock room section supports searching for supplies and adjusting quantities; reports identify items below their minimum. An automatic link between recipes and supplies was not found.', visual: 'flow' },
        { eyebrow: '04 / Reports', title: 'Read sales by period.', body: 'The system includes sales reports by date and reports for items below their minimum, with browser printing. The repository does not show that it is deployed in a café.', visual: 'system', note: 'Scenes are based on documented flows, not screenshots of the actual interface.' },
      ],
      closing: 'A clear path through checkout, tickets, stock, and reports, shown here as a functional flow rather than a fabricated screen.',
    },
    {
      slug: 'psi-nergy', shortName: 'PSI-NERGY', category: 'Web reader · Interactive publication', period: '2026', status: 'Public demo · link to be added', image: '/media/psinergy/page-01.webp', imageAlt: 'Cover of the PSI-NERGY Health and Wellbeing magazine.', accent: '#b8adff',
      summary: 'A health and wellbeing publication presented in a web reader with a book-page effect.',
      intro: 'PSI-NERGY presents a 26-page magazine through a reader that separates hard covers from flexible interior pages. The content is served as local WebP images, and the interface includes navigation, zoom, and presentation mode.',
      stack: ['TypeScript', 'HTML', 'CSS', 'Vite', 'StPageFlip', 'PyMuPDF', 'Pillow'],
      links: [],
      scenes: [
        { eyebrow: '01 / Publication', title: 'The cover opens the story.', body: 'The reader starts with a fixed editorial publication. Its 26 pages are prepared as WebP images with a manifest for order, dimensions, and file details.', image: '/media/psinergy/page-01.webp', imageAlt: 'Cover of PSI-NERGY, a health and wellbeing magazine.' },
        { eyebrow: '02 / Reading', title: 'From single pages to spreads.', body: 'On wide screens, interior pages appear as spreads; on narrow screens, the reader switches to one page at a time. Controls and keyboard navigation complete the experience.', visual: 'book' },
        { eyebrow: '03 / Detail', title: 'Zoom, present, and continue.', body: 'The code includes 2× zoom, fullscreen, presentation mode, and page-number navigation. Mobile behaviour and physical corner-drag gestures were not confirmed for this snapshot.', image: '/media/psinergy/page-26.webp', imageAlt: 'Back cover of the PSI-NERGY magazine.' },
        { eyebrow: '04 / Process', title: 'Media prepared for a smooth read.', body: 'The rendering process checks PDF geometry and page order, then creates WebP pages and a manifest. The available historical trace is local and is not a real-user measurement.', visual: 'system', note: 'The public demo URL still needs to be confirmed with the owner.' },
      ],
      closing: 'An editorial publication turned into a navigable reader, supported by a documented asset pipeline.',
    },
  ],
}
