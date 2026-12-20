export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];

const ui = {
  es: {
    meta: {
      title: "Nelson Dev",
      description:
        "Portafolio web de Nelson Macias, desarrollador de software con mas de 3 anos de experiencia.",
      keywords:
        "Portafolio, Nelson Macias, Desarrollador de Software, Frontend, Backend, Full Stack, Web, JavaScript, React, NextJS, TypeScript, Astro, HTML, CSS, Tailwind, NodeJS, ExpressJS, NestJS, Java, Springboot, Espanol, Ingles, Mexico, English, Spanish",
      ogTitle: "Portafolio web de Nelson Macias",
      ogDescription:
        "Portafolio web de Nelson Macias, desarrollador de software con mas de 3 años de experiencia.",
    },
    nav: {
      home: "Inicio",
      about: "Sobre mi",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Habilidades",
      contact: "Contactar",
      buildTogether: "Full Stack Software Engineer",
      connect: "Conectemos",
    },
    home: {
      greeting: "Hola, soy",
      name: "Nelson Macias",
      role: "Full Stack Software Engineer | React, TypeScript & Node.js",
      subtitle:
        "Ingeniero en Mecatrónica con 3+ años construyendo aplicaciones web y móviles escalables para HealthTech, logística y seguridad.",
      projectsCta: "Ver Proyectos",
      resumeCta: "Descargar CV",
      resumeHref: "/cv/nelson-macias-cv-es.pdf",
    },
    about: {
      title: "Sobre mí",
      paragraphs: [
        "Soy Ingeniero en Mecatrónica egresado de la UANL y Desarrollador de Software Fullstack con más de 3 años de experiencia diseñando productos web y móviles en producción. Mi enfoque combina rigor ingenieril (control de sistemas y automatización) con arquitectura de software moderna en React, TypeScript y Node.js.",
        "Me especializo en construir interfaces de alto rendimiento, APIs escalables y sistemas type-safe para sectores de HealthTech, logística y seguridad. Inglés intermedio-avanzado (B2) para trabajo remoto en equipos bilingües.",
      ],
      highlights: [
        "3+ años en producción",
        "Ing. en Mecatrónica (UANL)",
        "Inglés B2",
        "Remoto / Híbrido (MX & US)",
      ],
    },
    experience: {
      title: "Experiencia Laboral",
    },
    projects: {
      title: "Proyectos",
      demo: "Ver Demo",
      repo: "Repositorio",
    },
    skills: {
      title: "Tecnologias",
      categories: {
        frontend: "Frontend & Mobile",
        backend: "Backend & APIs",
        data: "Bases de Datos & ORMs",
        infra: "Infraestructura, Producto & IA",
      },
    },
    contact: {
      title: "Contactame",
      name: "Nombre",
      email: "Email",
      subject: "Asunto",
      message: "Mensaje",
      send: "Enviar",
      directEmail: "O escríbeme directamente a:",
      copyEmail: "Copiar email",
      copied: "¡Copiado!",
      successTitle: "Correo enviado!",
      errorTitle: "Upss...",
      errorText: "No se pudo enviar el correo",
    },
    footer: {
      role: "Full Stack Software Engineer",
      quote: '"Si puedes pensarlo, puedes programarlo"',
    },
  },
  en: {
    meta: {
      title: "Nelson Dev",
      description:
        "Nelson Macias web portfolio, software developer with more than 3 years of experience.",
      keywords:
        "Portfolio, Nelson Macias, Software Developer, Frontend, Backend, Full Stack, Web, JavaScript, React, NextJS, TypeScript, Astro, HTML, CSS, Tailwind, NodeJS, ExpressJS, NestJS, Java, Springboot, English, Spanish, Mexico",
      ogTitle: "Nelson Macias web portfolio",
      ogDescription:
        "Nelson Macias web portfolio, software developer with more than 3 years of experience.",
    },
    nav: {
      home: "Home",
      about: "About me",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      buildTogether: "Full Stack Software Engineer",
      connect: "Let's connect",
    },
    home: {
      greeting: "Hi, I'm",
      name: "Nelson Macias",
      role: "Full Stack Software Engineer | React, TypeScript & Node.js",
      subtitle:
        "Mechatronics Engineer with 3+ years building scalable web and mobile products for HealthTech, logistics, and security.",
      projectsCta: "View Projects",
      resumeCta: "Download CV",
      resumeHref: "/cv/nelson-macias-cv-en.pdf",
    },
    about: {
      title: "About Me",
      paragraphs: [
        "I'm a Mechatronics Engineer graduated from UANL and a Full Stack Software Engineer with 3+ years of experience building production web and mobile products. My approach combines engineering rigor (control systems and automation) with modern software architecture in React, TypeScript, and Node.js.",
        "I specialize in high-performance interfaces, scalable APIs, and type-safe systems for HealthTech, logistics, and security. Upper-intermediate English (B2) for remote work in bilingual teams.",
      ],
      highlights: [
        "3+ years in production",
        "Mechatronics Eng. (UANL)",
        "English B2",
        "Remote / Hybrid (MX & US)",
      ],
    },
    experience: {
      title: "Work Experience",
    },
    projects: {
      title: "Projects",
      demo: "Live Demo",
      repo: "Repository",
    },
    skills: {
      title: "Technologies",
      categories: {
        frontend: "Frontend & Mobile",
        backend: "Backend & APIs",
        data: "Databases & ORMs",
        infra: "Infrastructure, Product & AI",
      },
    },
    contact: {
      title: "Contact me",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send",
      directEmail: "Or email me directly at:",
      copyEmail: "Copy email",
      copied: "Copied!",
      successTitle: "Email sent!",
      errorTitle: "Oops...",
      errorText: "The email could not be sent",
    },
    footer: {
      role: "Full Stack Software Engineer",
      quote: '"If you can think it, you can code it"',
    },
  },
} as const;

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname.startsWith("/en")) return "en";
  return "es";
}

export function getI18n(locale: Locale) {
  return ui[locale];
}

