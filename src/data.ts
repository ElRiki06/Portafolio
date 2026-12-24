export type Locale = 'es' | 'en'

export type Scene = {
  eyebrow: string
  title: string
  body: string
  image?: string
  imageAlt?: string
  visual?: 'sale' | 'ticket' | 'book' | 'system'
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
  evidence: Pick<Scene, 'image' | 'imageAlt' | 'visual'> & { caption: string }
  stack: string[]
  links: { label: string; href: string; kind: 'demo' | 'source' | 'download' }[]
  scenes: Scene[]
  scope?: string
}

export const profile = {
  name: 'José Ricardo Aguilar Valdez',
  email: 'josericardoaguilar2005@gmail.com',
  phone: '+503 6135-9007',
  phoneHref: 'tel:+50361359007',
  github: 'https://github.com/ElRiki06',
  linkedin: 'https://www.linkedin.com/in/ricardo-aguilar-60a738279/',
  portfolioRepository: 'https://github.com/ElRiki06/Portafolio',
  cv: '/downloads/CV_Ricardo_Aguilar.pdf',
}

export const ui = {
  es: {
    nav: { home: 'Inicio', work: 'Proyectos', about: 'Sobre mí', contact: 'Contacto' },
    language: 'Cambiar idioma',
    role: 'Desarrollador frontend',
    heroEducation: 'Universidad Don Bosco · Egreso previsto en 2027',
    availability: 'Busco pasantía o empleo de medio tiempo.',
    downloadCv: 'Descargar CV',
    openProject: 'Ver ficha',
    flipCard: 'Ver resumen',
    flipBack: 'Volver al frente',
    allProjects: 'Volver a Proyectos',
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
    footerGithub: 'Ver en GitHub',
    footerRepositoryPending: 'Repositorio creado · código por publicar',
    backHome: 'Volver al inicio',
    caseIntro: 'Una mirada breve al proyecto',
    caseStack: 'Tecnologías',
    caseLinks: 'Abrir proyecto',
    caseNext: 'Siguiente proyecto',
    casePrevious: 'Proyecto anterior',
    requestApk: 'Consultar por el APK',
    cookies: {
      title: 'Privacidad',
      body: 'Guardamos tu elección en este navegador. El sitio no carga contenido externo opcional.',
      accept: 'Aceptar opcionales',
      reject: 'Rechazar',
      continue: 'Seguir sin elegir',
      settings: 'Preferencias de privacidad',
      accepted: 'Preferencia guardada: aceptaste los opcionales.',
      rejected: 'Preferencia guardada: rechazaste los opcionales.',
    },
    notFound: 'Esta página no forma parte del recorrido.',
  },
  en: {
    nav: { home: 'Home', work: 'Projects', about: 'About', contact: 'Contact' },
    language: 'Change language',
    role: 'Frontend developer',
    heroEducation: 'Universidad Don Bosco · Expected graduation in 2027',
    availability: 'Looking for an internship or part-time role.',
    downloadCv: 'Download CV (Spanish)',
    openProject: 'View project',
    flipCard: 'Quick summary',
    flipBack: 'Back to front',
    allProjects: 'Back to projects',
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
    footerGithub: 'View on GitHub',
    footerRepositoryPending: 'Repository created · code pending publication',
    backHome: 'Back home',
    caseIntro: 'A quick look at the project',
    caseStack: 'Technology',
    caseLinks: 'Open project',
    caseNext: 'Next project',
    casePrevious: 'Previous project',
    requestApk: 'Ask for the APK',
    cookies: {
      title: 'Privacy',
      body: 'We save your choice in this browser. The site currently loads no optional external content.',
      accept: 'Allow optional content',
      reject: 'Reject',
      continue: 'Continue without choosing',
      settings: 'Privacy preferences',
      accepted: 'Saved preference: optional content allowed.',
      rejected: 'Saved preference: optional content rejected.',
    },
    notFound: 'This page is not part of the tour.',
  },
} as const

export const projects: Record<Locale, Project[]> = {
  es: [
    {
      slug: 'force', shortName: 'FORCÉ', category: "Boutique digital", period: '2026', status: "Datos de demostración", image: '/media/force/hero-card.webp', imageAlt: 'Calzado de la colección FORCÉ', accent: '#d6b6a3',
      summary: "Diseñé y desarrollé el recorrido del catálogo a la ficha, con selección de color y talla.",
      intro: "Desarrollé de forma autónoma el recorrido del catálogo a la ficha, la selección de color y talla y la preparación de un pedido. FORCÉ es una boutique digital de calzado.",
      evidence: { caption: "Captura recortada de la demo. Precios y disponibilidad de muestra.", image: "/media/force/martina-selector.webp", imageAlt: "Ficha Martina con selector de color, tallas y botón para añadir al carrito." },
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Laravel', 'PostgreSQL'],
      links: [
        { label: 'Demo pública', href: 'https://force-sv.pages.dev/', kind: 'demo' },
        { label: 'Frontend en GitHub', href: 'https://github.com/ElRiki06/Force.sv', kind: 'source' },
      ],
      scope: "La demo muestra el recorrido de selección. La recepción de pedidos y la compra comercial quedan sin verificar.",
      scenes: [
        { eyebrow: "Catálogo", title: "Encontrar un modelo", body: "Organicé el catálogo por categorías y variantes, con filtros para reducir la colección antes de abrir una ficha.", image: "/media/force/02-catalogo-completo.webp", imageAlt: "Catálogo con filtros y modelos de calzado." },
        { eyebrow: "Portada", title: "Entrar a la colección", body: "La fotografía editorial introduce la colección y da paso al catálogo.", image: "/media/force/01-inicio-hero.webp", imageAlt: "Portada de FORCÉ con fotografía de calzado y enlace a la colección." },
      ],
    },
    {
      slug: 'setlist-tempo', shortName: 'Setlist-Tempo', category: "App Android", period: '2026', status: "Capturas históricas", image: '/media/setlist/after-metro-390x844.webp', imageAlt: 'Pantalla del metrónomo de Setlist-Tempo en Android.', accent: '#42ddb5',
      summary: "Conecté el metrónomo y las listas para recuperar el BPM de una canción en un ensayo.",
      intro: "Desarrollé el metrónomo, la biblioteca y las listas de repertorio, y empaqueté la aplicación para Android con Capacitor. Desde una lista se puede llevar el BPM guardado al metrónomo.",
      evidence: { caption: "Captura histórica de una lista con BPM y acceso al metrónomo.", image: "/media/setlist/after-playlists-detail-390x844.webp", imageAlt: "Lista de repertorio con canciones, BPM y controles para abrir el metrónomo." },
      stack: ['JavaScript', 'HTML', 'CSS', 'Capacitor', 'Essentia.js', 'TypeScript', 'Cloudflare Workers'],
      links: [],
      scenes: [
        { eyebrow: "Metrónomo", title: "Ajustar el pulso", body: "La rueda, los cambios rápidos y TAP permiten ajustar el tempo. La captura corresponde a una etapa anterior.", image: "/media/setlist/after-metro-390x844.webp", imageAlt: "Metrónomo móvil con rueda BPM y botón TAP." },
        { eyebrow: "Biblioteca", title: "Guardar el tempo junto a la canción", body: "La biblioteca busca y ordena canciones guardadas localmente.", image: "/media/setlist/after-library-390x844.webp", imageAlt: "Biblioteca histórica con canciones y BPM de muestra." },
        { eyebrow: "Análisis", title: "Dos maneras de obtener un BPM", body: "Essentia.js analiza un MP3 en el dispositivo. Para un enlace de YouTube, la consulta externa busca un BPM asociado al enlace.", visual: "system" },
      ],
    },
    {
      slug: 'contaapp', shortName: 'ContaApp SV', category: "ERP web", period: '2026–actualidad', status: "En evolución", image: '/media/contaapp/01-dashboard.webp', imageAlt: 'Dashboard de ContaApp SV con módulos de gestión.', accent: '#52ca8b',
      summary: "Añadí inventario y tesorería, y amplié el frontend heredado para operar por empresa.",
      intro: "Estoy ampliando con autorización una aplicación iniciada por un amigo. Añadí inventario y tesorería, y reorganicé el frontend de módulos existentes como sesión, selección de empresa, catálogos, compras y ventas.",
      evidence: { caption: "Captura local de tesorería. La revisión no registró cobros, pagos ni cierres.", image: "/media/contaapp/04-tesoreria.webp", imageAlt: "Módulo de tesorería de ContaApp SV con navegación entre sus vistas." },
      stack: ['React', 'JavaScript', 'Vite', 'Supabase', 'Tailwind CSS', 'TanStack Query', 'PostgreSQL'],
      links: [],
      scenes: [
        { eyebrow: "Inventario", title: "Consultar existencias por sucursal", body: "Incorporé el módulo para consultar inventario por sucursal. La captura local muestra el estado vacío.", image: "/media/contaapp/02-inventario.webp", imageAlt: "Vista de inventario por sucursal sin movimientos registrados." },
        { eyebrow: "Ventas", title: "Reorganizar un módulo existente", body: "La versión inicial ya incluía ventas. Amplié su interfaz dentro del ERP. La revisión muestra la vista local sin una venta registrada.", image: "/media/contaapp/03-ventas.webp", imageAlt: "Vista local del módulo de ventas sin una venta registrada." },
      ],
    },
    {
      slug: 'margaritas-cafe', shortName: 'Margarita’s Café', category: "Punto de venta web", period: '2026', status: "Flujo documentado", image: '', imageAlt: 'Diagrama del recorrido de venta e inventario de Margarita’s Café.', accent: '#e0a45e',
      summary: "Implementé el registro transaccional de ventas y la edición de tickets.",
      intro: "Implementé el registro transaccional de ventas y la edición de tickets. Al modificar un ticket, el sistema valida el cambio y conserva el precio original de los artículos que ya estaban en la venta. El punto de venta forma parte de un proyecto de equipo.",
      evidence: { caption: "Diagrama del registro de ventas según el flujo documentado.", visual: "sale" },
      stack: ['React', 'JavaScript', 'PHP', 'MySQL', 'Vite', 'React Router'],
      links: [],
      scenes: [
        { eyebrow: "Historial", title: "Editar sin perder el precio histórico", body: "Al validar una edición, el sistema conserva el precio original de los artículos que ya estaban en el ticket.", visual: "ticket" },
      ],
    },
    {
      slug: 'psi-nergy', shortName: 'PSI-NERGY', category: "Visor web", period: '2026', status: "Demo pública", image: '/media/psinergy/cover-thumb.webp', imageAlt: 'Portada de la revista PSI-NERGY: Salud y Bienestar.', accent: '#b8adff',
      summary: "Desarrollé el visor y preparé una revista de 26 páginas para leer en pantalla.",
      intro: "Desarrollé el visor web y preparé los recursos de una revista de 26 páginas. En pantallas estrechas se lee una página y en pantallas anchas las páginas interiores forman pliegos.",
      evidence: { caption: "Esquema de los modos de lectura documentados.", visual: "book" },
      stack: ['TypeScript', 'HTML', 'CSS', 'Vite', 'StPageFlip', 'PyMuPDF', 'Pillow'],
      links: [{ label: 'Abrir demo', href: 'https://revistapsinergy.pages.dev/', kind: 'demo' }],
      scenes: [
        { eyebrow: "Publicación", title: "Preparar las páginas para la web", body: "Preparé las páginas como imágenes WebP y generé un manifiesto con su orden y dimensiones.", image: "/media/psinergy/page-01.webp", imageAlt: "Portada editorial de PSI-NERGY, revista de salud y bienestar." },
      ],
    },
  ],
  en: [
    {
      slug: 'force', shortName: 'FORCÉ', category: "Digital boutique", period: '2026', status: "Demo data", image: '/media/force/hero-card.webp', imageAlt: 'Shoes from the FORCÉ collection', accent: '#d6b6a3',
      summary: "I designed and built the journey from catalogue to product details, including colour and size selection.",
      intro: "I built the catalogue, product pages, colour and size selection, and the order preparation flow independently. FORCÉ is a digital shoe boutique.",
      evidence: { caption: "Cropped demo screenshot. Prices and availability are sample data.", image: "/media/force/martina-selector.webp", imageAlt: "Martina product details with colour options, shoe sizes, and an add-to-basket button." },
      stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Laravel', 'PostgreSQL'],
      links: [
        { label: 'Public demo', href: 'https://force-sv.pages.dev/', kind: 'demo' },
        { label: 'Frontend on GitHub', href: 'https://github.com/ElRiki06/Force.sv', kind: 'source' },
      ],
      scope: "The demo shows the selection flow. Order delivery and commercial purchases remain unverified.",
      scenes: [
        { eyebrow: "Catalogue", title: "Find a style", body: "I organised the catalogue by category and variant, with filters to narrow down the collection before opening a product page.", image: "/media/force/02-catalogo-completo.webp", imageAlt: "Catalogue with filters and shoe styles." },
        { eyebrow: "Homepage", title: "Explore the collection", body: "Editorial photography introduces the collection and leads into the catalogue.", image: "/media/force/01-inicio-hero.webp", imageAlt: "FORCÉ homepage with shoe photography and a link to the collection." },
      ],
    },
    {
      slug: 'setlist-tempo', shortName: 'Setlist-Tempo', category: "Android app", period: '2026', status: "Historical screenshots", image: '/media/setlist/after-metro-390x844.webp', imageAlt: 'Setlist-Tempo metronome screen on Android', accent: '#42ddb5',
      summary: "I connected the metronome and setlists so musicians can recall a song’s BPM during rehearsal.",
      intro: "I built the metronome, library, and setlists and packaged the app for Android with Capacitor. A saved tempo can be sent from a setlist to the metronome.",
      evidence: { caption: "Historical screenshot of a setlist with BPM values and metronome controls.", image: "/media/setlist/after-playlists-detail-390x844.webp", imageAlt: "Setlist showing songs, BPM, and controls for opening the metronome." },
      stack: ['JavaScript', 'HTML', 'CSS', 'Capacitor', 'Essentia.js', 'TypeScript', 'Cloudflare Workers'],
      links: [],
      scenes: [
        { eyebrow: "Metronome", title: "Adjust the pulse", body: "The dial, quick adjustments, and TAP set the tempo. This screenshot comes from an earlier version.", image: "/media/setlist/after-metro-390x844.webp", imageAlt: "Mobile metronome with BPM dial and TAP button." },
        { eyebrow: "Library", title: "Save the tempo with the song", body: "The library searches and sorts songs stored on the device.", image: "/media/setlist/after-library-390x844.webp", imageAlt: "Historical library screenshot showing sample songs and BPM." },
        { eyebrow: "Analysis", title: "Two ways to find a tempo", body: "Essentia.js analyses MP3 files on the device. For a YouTube link, an external lookup searches for an associated BPM.", visual: "system" },
      ],
    },
    {
      slug: 'contaapp', shortName: 'ContaApp SV', category: "Web ERP", period: '2026–present', status: "In development", image: '/media/contaapp/01-dashboard.webp', imageAlt: 'ContaApp SV management dashboard.', accent: '#52ca8b',
      summary: "I added inventory and treasury and extended the inherited frontend for company-level workflows.",
      intro: "I am extending an application started by a friend with their permission. I added inventory and treasury and reworked the frontend of existing features such as sessions, company selection, catalogues, purchasing, and sales.",
      evidence: { caption: "Local treasury screenshot. The review recorded no test payments, collections, or closings.", image: "/media/contaapp/04-tesoreria.webp", imageAlt: "ContaApp SV treasury module with navigation between its views." },
      stack: ['React', 'JavaScript', 'Vite', 'Supabase', 'Tailwind CSS', 'TanStack Query', 'PostgreSQL'],
      links: [],
      scenes: [
        { eyebrow: "Inventory", title: "Review stock by branch", body: "I added the module for viewing inventory by branch. The local screenshot shows its empty state.", image: "/media/contaapp/02-inventario.webp", imageAlt: "Branch inventory view with no stock movements recorded." },
        { eyebrow: "Sales", title: "Rework an existing module", body: "The initial version already included sales. I extended the sales UI within the ERP. The local review shows the view with no sale recorded.", image: "/media/contaapp/03-ventas.webp", imageAlt: "Local sales view with no sale recorded." },
      ],
    },
    {
      slug: 'margaritas-cafe', shortName: 'Margarita’s Café', category: "Web point of sale", period: '2026', status: "Documented workflow", image: '', imageAlt: 'Documented sales and inventory flow for Margarita’s Café.', accent: '#e0a45e',
      summary: "I implemented transactional sales recording and ticket editing.",
      intro: "I implemented transactional sales recording and ticket editing. When a ticket is edited, the system validates the changes and keeps the original price of existing items. The point of sale was developed as a team project.",
      evidence: { caption: "Diagram of sales recording based on the documented workflow.", visual: "sale" },
      stack: ['React', 'JavaScript', 'PHP', 'MySQL', 'Vite', 'React Router'],
      links: [],
      scenes: [
        { eyebrow: "Ticket history", title: "Keep the original price when editing", body: "The system validates the edit and keeps the original price of items that were already on the ticket.", visual: "ticket" },
      ],
    },
    {
      slug: 'psi-nergy', shortName: 'PSI-NERGY', category: "Web reader", period: '2026', status: "Public demo", image: '/media/psinergy/cover-thumb.webp', imageAlt: 'Cover of the PSI-NERGY Health and Wellbeing magazine.', accent: '#b8adff',
      summary: "I built the web reader and prepared a 26-page magazine for on-screen reading.",
      intro: "I built the web reader and prepared the assets for a 26-page magazine. Narrow screens show one page at a time and wider screens show interior pages as spreads.",
      evidence: { caption: "Diagram of the documented reading modes.", visual: "book" },
      stack: ['TypeScript', 'HTML', 'CSS', 'Vite', 'StPageFlip', 'PyMuPDF', 'Pillow'],
      links: [{ label: 'Open demo', href: 'https://revistapsinergy.pages.dev/', kind: 'demo' }],
      scenes: [
        { eyebrow: "Publication", title: "Prepare the pages for the web", body: "I prepared WebP images and generated a manifest with page order and dimensions.", image: "/media/psinergy/page-01.webp", imageAlt: "PSI-NERGY health and wellbeing magazine cover." },
      ],
    },
  ],
}
