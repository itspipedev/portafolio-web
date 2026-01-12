export const ui = {
  en: {
    nav: [
      { name: "Home", url: "#hero" },
      { name: "About", url: "#about" },
      { name: "Projects", url: "#projects" },
      { name: "Education", url: "#education" },
      { name: "Skills", url: "#skills" },
      { name: "Contact", url: "#contact" }
    ],
    footer: {
      rights: "All rights reserved."
    },
    hero: {
      badge: "Available for work",
      title: ["Hey, I'm itspipedev"],
      subtitle: "Software Developer in training and Electronic Engineering Student. Focused on web/mobile apps, backend, databases, IoT, and automation.",
      ctaProject: "View Projects",
      ctaCv: "Download CV",
      typewriterPrefix: "Hey, I'm ",
      typewriterName: "itspipedev"
    },
    about: {
      label: "01. Profile",
      title: "Profile",
      summary: [
        "Software Development Technologist in training (SENA, Pitalito), close to the productive stage. Focused on web and mobile application development, backend, relational databases, process automation, and software best practices.",
        "Also an Electronic Engineering student (UNAD) and certified Technician in Industrial Instrumentation (SENA, 2023). My background provides a solid foundation for hardware-software integration, sensors, automation, and IoT."
      ],
      visualCode: [
        "<Developer />",
        "interface Profile {",
        "  role: 'Software Technologist';",
        "  secondRole: 'Electronic Engineering Student';",
        "  focus: [",
        "    'Web/Mobile',",
        "    'IoT',",
        "    'Automation',",
        "    'Machine Learning (TensorFlow)'",
        "  ];",
        "}"
      ]
    },
    projects: {
      label: "02. Works",
      title: "FORMATION & REAL APPLICATION",
      list: [
        {
          title: "AgroTech",
          subtitle: "Apr 2024 - Dec 2025 | Pitalito, Huila",
          description: "Developed a web and mobile agricultural management system featuring georeferencing, activity and inventory management, crop traceability, and profitability analysis per lot. Implemented real-time IoT monitoring (temperature/humidity) and automated notifications using n8n and Telegram. Tech Stack: NestJS, PostgreSQL/PostGIS, React, TypeScript, React Native.",
          tags: ["NestJS", "PostgreSQL", "PostGIS", "React", "React Native", "n8n", "IoT"],
          links: { repo: "#", demo: "#", store: "" }
        },
        {
          title: "Coffee Check",
          subtitle: "Apr 2024 - Sep 2025 | SENNOVA Research",
          description: "Participated in the development of a mobile app for coffee disease and deficiency detection using AI. Developed cross-platform frontend functionalities using Angular, Ionic, and Capacitor. Integrated a TensorFlow/Python AI model for image analysis and supported Google Play Store deployment.",
          tags: ["Angular", "Ionic", "Capacitor", "TensorFlow", "Python"],
          links: { repo: "#", demo: "", store: "#" }
        }
      ],
      viewCase: "View Details"
    },
    experience: {
      label: "03. Journey",
      title: "EDUCATION",
      list: [
        {
          year: "2028",
          title: "Electronic Engineering",
          place: "UNAD | Pitalito, Huila",
          description: "Training in analog/digital electronics, programming, embedded systems, IoT, basic control, and applied mathematics."
        },
        {
          year: "2026",
          title: "Software Analysis & Development Technologist",
          place: "SENA | Pitalito, Huila",
          description: "In training, close to productive stage. Emphasis on real-world problem solving through practical projects."
        },
        {
          year: "2023",
          title: "Technician in Industrial Instrumentation",
          place: "SENA | San Agustín, Huila",
          description: "Focused on industrial instrumentation, equipment maintenance, blueprints, sensors, actuators, and automation fundamentals."
        }
      ]
    },
    skills: {
      label: "04. Skills",
      title: "TECHNICAL SKILLS",
      loading: "Loading 3D Scene...",
      selected: "SELECTED TECHNOLOGY",
      systemOnline: "SYSTEM ONLINE",
      waiting: "WAITING FOR INPUT...",
      categories: [
        { title: "Web & Mobile", skills: ["React", "Angular", "Ionic", "React Native", "Astro", "Tailwind CSS", "Flutter"] },
        { title: "Backend", skills: ["NestJS", "Node.js", "PHP", "Express", "C#", "C++"] },
        { title: "SQL Databases", skills: ["PostgreSQL", "PostGIS", "MySQL", "SQLite"] },
        { title: "NoSQL Databases", skills: ["MongoDB"] },
        { title: "Automation & IoT", skills: ["n8n", "Telegram Bots", "IoT Sensors", "TensorFlow", "Python"] }
      ]
    },
    contact: {
      label: "05. Get in Touch",
      title: "LET'S CONNECT",
      info: {
        name: "Andrés Felipe Escobar Beltrán",
        location: "San Agustín (Huila), Colombia",
        phone: "+57 3127174485",
        email: "andresescobarbeltran@gmail.com"
      },
      labels: {
        name: "Name",
        location: "Location",
        phone: "Phone",
        email: "Email"
      },
      description: "Ready to start a new project or just want to say hello? Use the contact info on the left or click below.",
      cta: "Send Message"
    }
  },
  es: {
    nav: [
      { name: "Inicio", url: "#hero" },
      { name: "Sobre mí", url: "#about" },
      { name: "Proyectos", url: "#projects" },
      { name: "Educación", url: "#education" },
      { name: "Habilidades", url: "#skills" },
      { name: "Contacto", url: "#contact" }
    ],
    footer: {
      rights: "Todos los derechos reservados."
    },
    hero: {
      badge: "Disponible para trabajar",
      title: ["Hey, soy itspipedev"],
      subtitle: "Desarrollador de Software en formación y Estudiante de Ingeniería Electrónica. Enfocado en aplicaciones web/móvil, backend, bases de datos, IoT y automatización.",
      ctaProject: "Ver Proyectos",
      ctaCv: "Descargar CV",
      typewriterPrefix: "Hey, soy ",
      typewriterName: "itspipedev"
    },
    about: {
      label: "01. Perfil",
      title: "Perfil",
      summary: [
        "Me llamo Andrés Escobar pero mis compañeros me dicen Pipe.",
        "Actualmente soy Tecnólogo en Análisis y Desarrollo de Software en formación (SENA, Pitalito), próximo a iniciar etapa productiva. Con énfasis en desarrollo de aplicaciones web y móviles, backend, bases de datos relacionales, automatización de procesos y buenas prácticas de software.",
        "También estudiante de Ingeniería Electrónica (UNAD) y Técnico en Instalación y Mantenimiento de Equipos para Instrumentación Industrial (SENA, 2023). Mi formación brinda una base sólida para la integración entre hardware y software, sensores, automatización e IoT."
      ],
      visualCode: [
        "<Desarrollador />",
        "interface Perfil {",
        "  rol: 'Tecnólogo en Análisis y Desarrollo de Software';",
        "  segundoRol: 'Estudiante Ingeniería Electrónica';",
        "  enfoque: [",
        "    'Web/Móvil',",
        "    'IoT',",
        "    'Automatización (n8n)',",
        "    'Machine Learning (TensorFlow)'",
        "  ];",
        "}"
      ]
    },
    projects: {
      label: "02. Trabajos",
      title: "PROYECTOS DE FORMACIÓN Y APLICACIÓN REAL",
      list: [
        {
          title: "AgroTech",
          subtitle: "abr. 2024 - dic. 2025 | Pitalito, Huila",
          description: "Desarrollé un sistema de gestión agrícola web y móvil con georreferenciación, gestión de actividades e inventario, trazabilidad del cultivo y análisis de rentabilidad por lote. Implementé monitoreo en tiempo real mediante IoT (temperatura y humedad) y automatización de actividades y notificaciones con n8n y Telegram. Stack: NestJS, PostgreSQL/PostGIS, React, TypeScript y React Native.",
          tags: ["NestJS", "PostgreSQL", "PostGIS", "React", "React Native", "n8n", "IoT"],
          links: { repo: "#", demo: "#", store: "" }
        },
        {
          title: "Coffee Check",
          subtitle: "abr. 2024 - sep. 2025 | Semillero SENNOVA",
          description: "Participé en el desarrollo de Coffee Check, una aplicación móvil para la detección de enfermedades y deficiencias del café mediante inteligencia artificial. Desarrollé funcionalidades frontend multiplataforma usando Angular, Ionic y Capacitor. Integré un modelo de IA con TensorFlow y Python para el análisis de imágenes y apoyé el despliegue en Google Play Store.",
          tags: ["Angular", "Ionic", "Capacitor", "TensorFlow", "Python"],
          links: { repo: "#", demo: "", store: "#" }
        }
      ],
      viewCase: "Ver Detalles"
    },
    experience: {
      label: "03. Trayectoria",
      title: "EDUCACIÓN",
      list: [
        {
          year: "2028",
          title: "Ingeniería Electrónica",
          place: "UNAD | Pitalito, Huila",
          description: "Formación en electrónica analógica y digital, programación, sistemas embebidos, IoT, control básico y matemáticas aplicadas, orientado al desarrollo de soluciones tecnológicas integrales."
        },
        {
          year: "2026",
          title: "Tecnólogo en Análisis y Desarrollo de Software",
          place: "SENA | Pitalito, Huila",
          description: "Tecnólogo en formación, próximo a iniciar etapa productiva. Orientado a la solución de problemas reales mediante proyectos prácticos."
        },
        {
          year: "2023",
          title: "Técnico en Instrumentación Industrial",
          place: "SENA | San Agustín, Huila",
          description: "Formación técnica enfocada en instrumentación industrial, mantenimiento de equipos, lectura de planos, sensores, actuadores y fundamentos de automatización."
        }
      ]
    },
    skills: {
      label: "04. Habilidades",
      title: "HABILIDADES TÉCNICAS",
      loading: "Cargando Escena 3D...",
      selected: "TECNOLOGÍA SELECCIONADA",
      systemOnline: "SISTEMA EN LÍNEA",
      waiting: "ESPERANDO COMANDO...",
      categories: [
        { title: "Desarrollo Web y Móvil", skills: ["React", "Angular", "Ionic", "React Native", "Astro", "Tailwind CSS", "Flutter"] },
        { title: "Backend", skills: ["NestJS", "Node.js", "PHP", "Express", "C#", "C++"] },
        { title: "Bases de Datos SQL", skills: ["PostgreSQL", "PostGIS", "MySQL", "SQLite"] },
        { title: "Bases de Datos NoSQL", skills: ["MongoDB"] },
        { title: "Automatización e IoT", skills: ["n8n", "Telegram Bots", "Sensores IoT", "TensorFlow", "Python"] }
      ]
    },
    contact: {
      label: "05. Contactar",
      title: "CONTACTO",
      info: {
        name: "Andrés Felipe Escobar Beltrán",
        location: "San Agustín (Huila), Colombia",
        phone: "+57 3127174485",
        email: "andresescobarbeltran@gmail.com"
      },
      labels: {
        name: "Nombre",
        location: "Ubicación",
        phone: "Teléfono",
        email: "Correo"
      },
      description: "¿Listo para iniciar un nuevo proyecto o simplemente quieres saludar? Usa la información de contacto o haz clic abajo.",
      cta: "Enviar Mensaje"
    }
  }
};
