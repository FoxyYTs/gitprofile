// gitprofile.config.ts

const CONFIG_ES = {
  github: {
    username: 'FoxyYTs',
  },
  base: '/gitprofile/',
  projects: {
    github: {
      display: true,
      header: 'Proyectos de GitHub 🚀',
      mode: 'manual',
      automatic: {
        sortBy: 'stars',
        limit: 6,
        exclude: {
          forks: false,
          projects: [],
        },
      },
      manual: {
        projects: ['FoxyYTs/SGI_LAB_MANAGER_FRONTEND', 'FoxyYTs/Vigia', 'FoxyYTs/pensum-interactivo'],
      },
    },
    external: {
      header: 'Mis Proyectos ✨',
      projects: [
        {
          title: 'SGI LAB MANAGER - Visión General 📊',
          description:
            'Sistema integral de gestión de laboratorio para el Politécnico Colombiano Jaime Isaza Cadavid (Rionegro). App multi-plataforma en Flutter/Dart con backend Django REST. Infraestructura propia: Docker + Nginx + PostgreSQL + Cloudflare Zero Trust Tunnel. Módulo de impresiones 3D con encargos de varias piezas, abonos y seguimiento público por QR. Más de 450 tests Django · 60+ pytest e2e · 190+ tests Flutter. v1.2.0 (nov 2026) · en producción activa.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/02_dashboard.png',
          link: 'https://sgilabmanager.foxyyts.qzz.io',
        },
        {
          title: 'SGI LAB MANAGER - Inventario y Seguridad Química ⚗️',
          description:
            'Control de insumos (Implemento, Vidriería, Químico, Equipo) con semáforo de stock en tiempo real. Ficha GHS completa: pictogramas GHS01–GHS09, rombo NFPA 704, frases H/P, EPP. Extracción automática de FDS desde PDF con IA (Groq/Llama 3.1). Generación de etiquetas GHS en PDF en 4 formatos. Exportación a formato Colmena ARL.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/04_ficha_sga.png',
          link: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
        },
        {
          title: 'SGI LAB MANAGER - Préstamos, Horarios e Informes 📋',
          description:
            'Flujo completo de préstamos (PENDIENTE → ACTIVO → DEVUELTO) con descuento de stock automático. Horario semanal Lun–Sáb con vistas de encargados y asignaturas. 6 tipos de informes en PDF y Excel. Formularios públicos por QR sin login para solicitudes, horas monitor y reportes de rotura.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/08_informes.png',
          link: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
        },
        {
          title: 'SGI LAB MANAGER - Infraestructura y Seguridad 🔒',
          description:
            'Modo offline con SQLite y cola de sincronización automática. JWT con refresco transparente y blacklist. Respaldos automáticos cifrados (pg_dump → gzip → GPG AES-256 → GitHub privado). Monitor de disponibilidad cada 5 min con alertas por Telegram. Cloudflare Zero Trust: ningún puerto expuesto directamente.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/03_inventario.png',
          link: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
        },
        {
          title: 'Vigía - Alertas de Incendios Forestales 🔥',
          description:
            'Sistema de alerta temprana de incendios forestales en Colombia, desarrollado de forma individual como Proyecto Integrador. Ingesta cada 3 horas focos de NASA FIRMS e INPE, ya con más de 880 mil focos, y cruza históricos de UNGRD e IDEAM. Las alertas se agrupan y llegan por Telegram a un canal de revisión. Modelo de zonas recurrentes con scikit-learn sobre 1.122 municipios. Django REST + PostGIS + Celery, app Flutter web y Android (prueba cerrada en Google Play). v0.9.0 en producción con Docker y Cloudflare Tunnel, CI en GitHub Actions, más de 280 tests de backend y 110+ de Flutter.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/Vigia/main/app/design/play-store/icono-512.png',
          link: 'https://vigia.foxyyts.qzz.io',
        },
        {
          title: 'Semillero de Ambientes Inmersivos de Aprendizaje — RV 🥽',
          description:
            'Proyecto finalizado (2023–2026). Semillero de investigación en el Politécnico Colombiano Jaime Isaza Cadavid enfocado en entornos 3D inmersivos para preservar y proyectar espacios educativos. Se desarrolló un prototipo de campus virtual en VRChat con Meta Quest 2, incluyendo el modelado completo del Bloque R27 junto a estudiantes de Ingeniería Civil. Los activos generados son la base del actual proyecto Laboratorio Virtual VR. Tecnologías: Unity, Blender, escaneo 3D, VRChat, OpenXR.',
          imageUrl: 'https://github.com/FoxyYTs/imgs/blob/main/imgegrupo.jpg?raw=true',
        },
        {
          title: 'Pensum Interactivo - Politécnico Colombiano JIC 🎓',
          description:
            'Visualizador interactivo de pensum académico para las 8 carreras de la sede Rionegro del Politécnico Colombiano Jaime Isaza Cadavid. Grafo dirigido con D3.js: asignaturas, prerrequisitos, créditos y porcentaje de avance. PWA desplegada en GitHub Pages con CI/CD via GitHub Actions. Fork adaptado de un proyecto chileno de código abierto.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/pensum-interactivo/master/docs/preview.png',
          link: 'https://foxyyts.github.io/pensum-interactivo',
        },
      ],
    },
  },
  seo: {
    title: 'Portafolio de Jose Andres Daza Gallego',
    description: 'Portafolio personal de Jose Andres Daza Gallego, estudiante de Ingeniería Informática con experiencia en desarrollo web, desarrollo móvil, DevOps, administración de servidores, ciencia de datos y realidad virtual.',
    imageURL: '',
  },
  social: {
    linkedin: 'jose-andres-daza-gallego',
    x: 'FoxyYTs',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: 'foxy_yts',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    discord: 'foxyyts',
    telegram: 'FoxyYTs',
    website: 'https://foxyyts.qzz.io',
    phone: '',
    email: 'foxy200442@gmail.com',
  },
  resume: {
    fileUrl: '/gitprofile/cv/CV_JoseDazaES.pdf',
  },
  skills: [
    'Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Dart',
    'HTML', 'CSS', 'Flutter',
    'Node.js', 'PHP', 'Django', 'FastAPI', 'pytest',
    'MySQL', 'SQLite', 'PostgreSQL', 'PostGIS', 'MongoDB', 'Redis', 'Celery',
    'Git', 'Docker', 'Kubernetes', 'AWS', 'Terraform', 'Nginx', 'Cloudflare', 'Gunicorn',
    'Unity', 'Blender', 'OpenXR', 'Meta XR SDK',
    'D3.js', 'scikit-learn', 'Groq (Llama 3.1)', 'Google Cloud TTS',
    'Scrum',
    'Bash', 'Linux(Ubuntu, Kali, Arch)', 'Windows',
  ],
  experiences: [
    {
      company: 'Proyecto Independiente — SGI LAB MANAGER',
      position: 'Creador y Desarrollador Principal 🛠️',
      from: 'Febrero 2024',
      to: 'Presente',
      companyLink: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
    },
    {
      company: 'Politécnico Colombiano Jaime Isaza Cadavid',
      position: 'Monitor de Laboratorio 🧪',
      from: 'Febrero 2024',
      to: 'Presente',
      companyLink: 'https://www.politecnicojic.edu.co/',
    },
    {
      company: 'Politécnico Colombiano Jaime Isaza Cadavid',
      position: 'Encargado y Creador del Servidor del Laboratorio 🌐',
      from: 'Enero 2024',
      to: 'Presente',
      companyLink: 'https://www.politecnicojic.edu.co/',
    },
  ],
  certifications: [
    {
      name: 'Curso de Git y GitHub 🌿',
      body: 'Certifica el conocimiento en el manejo de Git y GitHub para control de versiones y flujos de trabajo colaborativos.',
      year: 'Diciembre 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/11059-course/diploma/detalle/',
    },
    {
      name: 'Curso de Fundamentos de Ingeniería de Software',
      body: 'Certifica el conocimiento en fundamentos, principios y buenas prácticas de la Ingeniería de Software.',
      year: 'Diciembre 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/11997-course/diploma/detalle/',
    },
    {
      name: 'MongoDB for SQL Professionals',
      year: 'Noviembre 2025',
      link: 'https://learn.mongodb.com/c/r0Q-OyvpRNa1u05RIrvIog',
    },
    {
      name: 'Linux Essentials',
      body: 'Certificación Linux Essentials del Linux Professional Institute.',
      year: 'Noviembre 2025',
      link: 'https://www.credly.com/badges/8cdf2b90-6313-418f-b203-78ab6e55f9aa',
    },
    {
      name: 'Curso de Django 💻',
      body: 'Certifica el conocimiento en el desarrollo web con el framework Django.',
      year: 'Agosto 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/9574-course/diploma/detalle/',
    },
    {
      name: 'Curso de Python 🐍',
      body: 'Certifica los conocimientos y la participación en el Curso de Python.',
      year: 'Agosto 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/1104-course/diploma/detalle/',
    },
    {
      name: 'Certified Kubernetes Administrator (CKA) with Practice Tests ☁️',
      body: 'Curso de preparación para la CKA en Udemy (KodeKloud, 27,5 horas): administración de clústeres de Kubernetes con laboratorios y exámenes de práctica.',
      year: 'Abril 2025',
      link: 'https://ude.my/UC-dbc23515-cecf-4fae-b1a3-985daf57dd48',
    },
    {
      name: 'PL DEVOPS — SoftServe Academy',
      body: 'Certifica la finalización del curso PL DEVOPS impartido por SoftServe Academy. Serie UD № 25042/2025.',
      year: 'Junio 2025',
    },
    {
      name: 'Curso de Java SE Orientado a Objetos ☕',
      body: 'Certifica el conocimiento en Java SE con enfoque en Programación Orientada a Objetos.',
      year: 'Septiembre 2023',
      link: 'https://platzi.com/p/JoseDaza/curso/1629-course/diploma/detalle/',
    },
    {
      name: 'Curso de Programación Orientada a Objetos 🧩',
      body: 'Certifica el conocimiento en los principios y prácticas de la Programación Orientada a Objetos.',
      year: 'Abril 2023',
      link: 'https://platzi.com/p/JoseDaza/curso/1474-course/diploma/detalle/',
    },
    {
      name: 'Curso de Creación de Videojuegos 🎮',
      body: 'Certifica la habilidad para crear videojuegos.',
      year: 'Enero 2021',
      link: 'https://platzi.com/p/JoseDaza/curso/1062-course/diploma/detalle/',
    },
  ],
  educations: [
    {
      institution: 'Politécnico Colombiano Jaime Isaza Cadavid',
      degree: 'Ingeniería Informática 🎓',
      from: 'Agosto 2022',
      to: 'Presente (9.º semestre cursado)',
    },
    {
      institution: 'Institución Educativa Inem José Félix de Restrepo',
      degree: 'Técnico en Programación 🏫',
      from: 'Febrero 2015',
      to: 'Diciembre 2020',
    },
  ],
  googleAnalytics: {
    id: 'G-4TC98L5615',
  },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'dark',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
    themes: [
      'light', 'dark', 'cupcake', 'bumblebee', 'emerald', 'corporate',
      'synthwave', 'retro', 'cyberpunk', 'valentine', 'halloween', 'garden',
      'forest', 'aqua', 'lofi', 'pastel', 'fantasy', 'wireframe', 'black',
      'luxury', 'dracula', 'cmyk', 'autumn', 'business', 'acid', 'lemonade',
      'night', 'coffee', 'winter', 'dim', 'nord', 'sunset', 'caramellatte',
      'abyss', 'silk', 'procyon',
    ],
  },
  footer: `Hecho con <a class="text-primary" href="https://github.com/arifszn/gitprofile" target="_blank" rel="noreferrer">GitProfile</a> y ❤️`,
  i18n: {
    resumeButton: 'Descargar CV',
    basedIn: 'Ubicación:',
    organization: 'Organización:',
    website: 'Sitio web:',
    phone: 'Teléfono:',
  },
  enablePWA: true,
};

const CONFIG_EN = {
  github: {
    username: 'FoxyYTs',
  },
  base: '/gitprofile/',
  projects: {
    github: {
      display: true,
      header: 'GitHub Projects 🚀',
      mode: 'manual',
      automatic: {
        sortBy: 'stars',
        limit: 6,
        exclude: {
          forks: false,
          projects: [],
        },
      },
      manual: {
        projects: ['FoxyYTs/SGI_LAB_MANAGER_FRONTEND', 'FoxyYTs/Vigia', 'FoxyYTs/pensum-interactivo'],
      },
    },
    external: {
      header: 'My Projects ✨',
      projects: [
        {
          title: 'SGI LAB MANAGER - Overview 📊',
          description:
            'Full-featured lab management system for Politécnico Colombiano Jaime Isaza Cadavid (Rionegro). Cross-platform app in Flutter/Dart with Django REST backend. Own infrastructure: Docker + Nginx + PostgreSQL + Cloudflare Zero Trust Tunnel. 3D printing module with multi-part orders, partial payments and public QR tracking. 450+ Django tests · 60+ pytest e2e · 190+ Flutter tests. v1.2.0 (Nov 2026) · live in production.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/02_dashboard.png',
          link: 'https://sgilabmanager.foxyyts.qzz.io',
        },
        {
          title: 'SGI LAB MANAGER - Inventory & Chemical Safety ⚗️',
          description:
            'Supply control (Tools, Glassware, Chemicals, Equipment) with real-time stock traffic light. Full GHS sheet: GHS01–GHS09 pictograms, NFPA 704 diamond, H/P phrases, PPE. Automatic SDS extraction from PDF using AI (Groq/Llama 3.1). GHS label generation in PDF across 4 formats. Export to Colmena ARL format.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/04_ficha_sga.png',
          link: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
        },
        {
          title: 'SGI LAB MANAGER - Loans, Schedules & Reports 📋',
          description:
            'Full loan workflow (PENDING → ACTIVE → RETURNED) with automatic stock deduction. Weekly schedule Mon–Sat with lab staff and subject views. 6 report types in PDF and Excel. Public QR forms (no login) for loan requests, monitor hours, and breakage reports.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/08_informes.png',
          link: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
        },
        {
          title: 'SGI LAB MANAGER - Infrastructure & Security 🔒',
          description:
            'Offline mode with SQLite and automatic sync queue. Transparent JWT refresh with blacklist. Automated encrypted backups (pg_dump → gzip → GPG AES-256 → private GitHub). Availability monitor every 5 min with Telegram alerts. Cloudflare Zero Trust: no ports exposed directly.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND/main/frontend/docs/screenshots/03_inventario.png',
          link: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
        },
        {
          title: 'Vigía - Wildfire Alerts 🔥',
          description:
            'Wildfire early-warning system for Colombia, built solo as my capstone project. Ingests NASA FIRMS and INPE hotspots every 3 hours, now over 880 thousand records, and cross-references UNGRD and IDEAM historical data. Alerts are grouped and delivered through Telegram to a review channel. Recurrent-zone model with scikit-learn across 1,122 municipalities. Django REST + PostGIS + Celery, Flutter web and Android app (Google Play closed testing). v0.9.0 in production with Docker and Cloudflare Tunnel, CI on GitHub Actions, 280+ backend tests and 110+ Flutter tests.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/Vigia/main/app/design/play-store/icono-512.png',
          link: 'https://vigia.foxyyts.qzz.io',
        },
        {
          title: 'Immersive Learning Environments Research Group — VR 🥽',
          description:
            'Concluded project (2023–2026). Research group at Politécnico Colombiano Jaime Isaza Cadavid focused on 3D immersive environments for preserving and projecting educational spaces. Delivered a functional virtual campus prototype in VRChat with Meta Quest 2, including full 3D modeling of Bloque R27 alongside Civil Engineering students. The assets produced serve as the foundation for the ongoing Virtual VR Laboratory project. Technologies: Unity, Blender, 3D scanning, VRChat, OpenXR.',
          imageUrl: 'https://github.com/FoxyYTs/imgs/blob/main/imgegrupo.jpg?raw=true',
        },
        {
          title: 'Interactive Academic Curriculum — PCJIC 🎓',
          description:
            'Interactive academic curriculum visualizer for all 8 degree programs at the Rionegro campus of Politécnico Colombiano Jaime Isaza Cadavid. Directed graph with D3.js: courses, prerequisites, credits, and completion percentage with localStorage persistence. PWA deployed on GitHub Pages with CI/CD via GitHub Actions. Adapted fork of a Chilean open-source project.',
          imageUrl: 'https://raw.githubusercontent.com/FoxyYTs/pensum-interactivo/master/docs/preview.png',
          link: 'https://foxyyts.github.io/pensum-interactivo',
        },
      ],
    },
  },
  seo: {
    title: 'Portfolio — Jose Andres Daza Gallego',
    description: 'Personal portfolio of Jose Andres Daza Gallego, Computer Engineering student with experience in web development, mobile development, DevOps, server administration, data science, and virtual reality.',
    imageURL: '',
  },
  social: {
    linkedin: 'jose-andres-daza-gallego',
    x: 'FoxyYTs',
    mastodon: '',
    researchGate: '',
    facebook: '',
    instagram: 'foxy_yts',
    reddit: '',
    threads: '',
    youtube: '',
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '',
    discord: 'foxyyts',
    telegram: 'FoxyYTs',
    website: 'https://foxyyts.qzz.io',
    phone: '',
    email: 'foxy200442@gmail.com',
  },
  resume: {
    fileUrl: '/gitprofile/cv/CV_JoseDazaEN.pdf',
  },
  skills: [
    'Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Dart',
    'HTML', 'CSS', 'Flutter',
    'Node.js', 'PHP', 'Django', 'FastAPI', 'pytest',
    'MySQL', 'SQLite', 'PostgreSQL', 'PostGIS', 'MongoDB', 'Redis', 'Celery',
    'Git', 'Docker', 'Kubernetes', 'AWS', 'Terraform', 'Nginx', 'Cloudflare', 'Gunicorn',
    'Unity', 'Blender', 'OpenXR', 'Meta XR SDK',
    'D3.js', 'scikit-learn', 'Groq (Llama 3.1)', 'Google Cloud TTS',
    'Scrum',
    'Bash', 'Linux(Ubuntu, Kali, Arch)', 'Windows',
  ],
  experiences: [
    {
      company: 'Independent Project — SGI LAB MANAGER',
      position: 'Creator & Lead Developer 🛠️',
      from: 'February 2024',
      to: 'Present',
      companyLink: 'https://github.com/FoxyYTs/SGI_LAB_MANAGER_FRONTEND',
    },
    {
      company: 'Politécnico Colombiano Jaime Isaza Cadavid',
      position: 'Laboratory Monitor 🧪',
      from: 'February 2024',
      to: 'Present',
      companyLink: 'https://www.politecnicojic.edu.co/',
    },
    {
      company: 'Politécnico Colombiano Jaime Isaza Cadavid',
      position: 'Lab Server Administrator & Creator 🌐',
      from: 'January 2024',
      to: 'Present',
      companyLink: 'https://www.politecnicojic.edu.co/',
    },
  ],
  certifications: [
    {
      name: 'Git & GitHub Course 🌿',
      body: 'Certifies knowledge in Git and GitHub for version control and collaborative workflows.',
      year: 'December 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/11059-course/diploma/detalle/',
    },
    {
      name: 'Software Engineering Fundamentals Course',
      body: 'Certifies knowledge of the fundamentals, principles and best practices of Software Engineering.',
      year: 'December 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/11997-course/diploma/detalle/',
    },
    {
      name: 'MongoDB for SQL Professionals',
      year: 'November 2025',
      link: 'https://learn.mongodb.com/c/r0Q-OyvpRNa1u05RIrvIog',
    },
    {
      name: 'Linux Essentials',
      body: 'Linux Essentials certification by the Linux Professional Institute.',
      year: 'November 2025',
      link: 'https://www.credly.com/badges/8cdf2b90-6313-418f-b203-78ab6e55f9aa',
    },
    {
      name: 'Django Course 💻',
      body: 'Certifies knowledge in web development with the Django framework.',
      year: 'August 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/9574-course/diploma/detalle/',
    },
    {
      name: 'Python Course 🐍',
      body: 'Certifies knowledge and participation in the Python course.',
      year: 'August 2025',
      link: 'https://platzi.com/p/JoseDaza/curso/1104-course/diploma/detalle/',
    },
    {
      name: 'Certified Kubernetes Administrator (CKA) with Practice Tests ☁️',
      body: 'CKA preparation course on Udemy (KodeKloud, 27.5 hours): Kubernetes cluster administration with hands-on labs and practice exams.',
      year: 'April 2025',
      link: 'https://ude.my/UC-dbc23515-cecf-4fae-b1a3-985daf57dd48',
    },
    {
      name: 'PL DEVOPS — SoftServe Academy',
      body: 'Certifies completion of the PL DEVOPS course by SoftServe Academy. Series UD № 25042/2025.',
      year: 'June 2025',
    },
    {
      name: 'Java SE Object-Oriented Programming ☕',
      body: 'Certifies knowledge in Java SE with a focus on Object-Oriented Programming.',
      year: 'September 2023',
      link: 'https://platzi.com/p/JoseDaza/curso/1629-course/diploma/detalle/',
    },
    {
      name: 'Object-Oriented Programming Course 🧩',
      body: 'Certifies knowledge of the principles and practices of Object-Oriented Programming.',
      year: 'April 2023',
      link: 'https://platzi.com/p/JoseDaza/curso/1474-course/diploma/detalle/',
    },
    {
      name: 'Game Development Course 🎮',
      body: 'Certifies the ability to create video games.',
      year: 'January 2021',
      link: 'https://platzi.com/p/JoseDaza/curso/1062-course/diploma/detalle/',
    },
  ],
  educations: [
    {
      institution: 'Politécnico Colombiano Jaime Isaza Cadavid',
      degree: 'B.Eng. in Computer Engineering 🎓',
      from: 'August 2022',
      to: 'Present (9th semester completed)',
    },
    {
      institution: 'I.E. INEM José Félix de Restrepo',
      degree: 'Technical High School Diploma in Programming 🏫',
      from: 'February 2015',
      to: 'December 2020',
    },
  ],
  googleAnalytics: {
    id: 'G-4TC98L5615',
  },
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'dark',
    disableSwitch: false,
    respectPrefersColorScheme: false,
    displayAvatarRing: true,
    themes: [
      'light', 'dark', 'cupcake', 'bumblebee', 'emerald', 'corporate',
      'synthwave', 'retro', 'cyberpunk', 'valentine', 'halloween', 'garden',
      'forest', 'aqua', 'lofi', 'pastel', 'fantasy', 'wireframe', 'black',
      'luxury', 'dracula', 'cmyk', 'autumn', 'business', 'acid', 'lemonade',
      'night', 'coffee', 'winter', 'dim', 'nord', 'sunset', 'caramellatte',
      'abyss', 'silk', 'procyon',
    ],
  },
  footer: `Made with <a class="text-primary" href="https://github.com/arifszn/gitprofile" target="_blank" rel="noreferrer">GitProfile</a> and ❤️`,
  enablePWA: true,
};

export { CONFIG_ES, CONFIG_EN };
