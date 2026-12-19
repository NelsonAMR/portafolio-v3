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
        "Portafolio web de Nelson Macias, desarrollador de software con mas de 3 anos de experiencia.",
    },
    nav: {
      home: "Inicio",
      about: "Sobre mi",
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
      eyebrow: "Sobre mi",
      title: "Ingenieria y producto para crear interfaces de alto rendimiento",
      description:
        "Ingeniero en Mecatronica y Desarrollador de Software con mas de 3 anos de experiencia. Especialista en React enfocado en la creacion de interfaces web y moviles de alto rendimiento. Experto en optimizacion de arquitecturas frontend. Dominio avanzado de TypeScript, NestJS y React Native para sectores de HealthTech y Logistica.",
      highlights: [
        "3+ anos de experiencia",
        "Especialista en React",
        "TypeScript, NestJS y React Native",
        "HealthTech y Logistica",
      ],
    },
    projects: {
      title: "Proyectos",
      demo: "Demo",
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
      phone: "Telefono (Opcional)",
      email: "Email",
      subject: "Asunto",
      message: "Mensaje",
      send: "Enviar",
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
      eyebrow: "About me",
      title: "Engineering mindset and product focus for high-performance interfaces",
      description:
        "Mechatronics Engineer and Software Developer with 3+ years of experience. React Specialist focused on building high-performance web and mobile interfaces. Expert in frontend architecture optimization. Advanced proficiency in TypeScript, NestJS, and React Native within the HealthTech and Logistics sectors.",
      highlights: [
        "3+ years of experience",
        "React specialist",
        "TypeScript, NestJS, and React Native",
        "HealthTech and Logistics",
      ],
    },
    projects: {
      title: "Projects",
      demo: "Demo",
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
      phone: "Phone (Optional)",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send",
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
