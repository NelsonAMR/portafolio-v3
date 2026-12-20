import type { Locale } from "../i18n/ui";

export interface ExperienceJob {
  id: number;
  company: string;
  role: string;
  period: Record<Locale, string>;
  mode?: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export const experienceJobs: ExperienceJob[] = [
  {
    id: 1,
    company: "Solutions for Innovation (SFI)",
    role: "Software Engineer",
    period: {
      es: "Sep 2023 – Actualidad",
      en: "Sep 2023 – Today",
    },
    mode: {
      es: "Remoto",
      en: "Present",
    },
    highlights: {
      es: [
        "Diseñé la arquitectura frontend y backend de una plataforma de telemedicina (React, NestJS, TypeORM, PostgreSQL), preparando la capa de datos para escalabilidad e integración de IA.",
        "Refactoricé la lógica de React Hooks, eliminando peticiones redundantes y reduciendo el data fetching en un 50%, lo que disminuyó carga de servidor y tiempos de respuesta.",
        "Arquitecturé una aplicación de movilidad y transporte en tiempo real (React Native, Fastify) con geolocalización de alta precisión y flujos de pago con Stripe.",
        "Desarrollé APIs con Node.js (Express, NestJS, Fastify) y resolví incidencias a lo largo de todo el stack (cliente, servicios y base de datos).",
      ],
      en: [
        "Designed frontend and backend architecture for a telemedicine platform (React, NestJS, TypeORM, PostgreSQL), preparing the data layer for scalability and AI integration.",
        "Refactored React Hooks to eliminate redundant data fetching by 50%, reducing server load and improving page load times.",
        "Architected a real-time transport platform (React Native, Fastify) featuring high-precision geolocation and Stripe payment flows.",
        "Built Node.js APIs (Express, NestJS, Fastify) and troubleshot issues across the client, services, and database layers.",
      ],
    },
  },
  {
    id: 2,
    company: "Adridi Security Solutions",
    role: "Lead Architect & Fullstack Developer",
    period: {
      es: "Jul 2026 – Actualidad",
      en: "Jul 2026 – Present",
    },
    highlights: {
      es: [
        "Lidero la planeación técnica y arquitectura end-to-end de una plataforma B2B y residencial de control de acceso (monorepo con pnpm workspaces y Turborepo).",
        "Implementé una capa type-safe de extremo a extremo con Express, tRPC, Zod y Prisma ORM sobre PostgreSQL.",
        "Construí una base modular con React, Zustand y Astro diseñada para escalar módulos (LPR, biometría, pases QR) sin reescribir el núcleo.",
      ],
      en: [
        "Lead technical planning and end-to-end architecture for a B2B and residential access-control platform (monorepo with pnpm workspaces and Turborepo).",
        "Implemented an end-to-end type-safe layer using Express, tRPC, Zod, and Prisma ORM on PostgreSQL.",
        "Built a modular foundation with React, Zustand, and Astro designed to scale modules (LPR, biometrics, QR passes) without rewriting the core.",
      ],
    },
  },
];

