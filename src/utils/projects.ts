import type { Locale } from "../i18n/ui";

export interface Project {
  id: string;
  order: number;
  title: string;
  liveUrl: string;
  repoUrl?: string;
  image: string;
  imageWebp: string;
  featured?: boolean;
  category: Record<Locale, string>;
  description: Record<Locale, string>;
  stack: string[];
}

export const projects: Project[] = [
  {
    id: "wolfgang-hub",
    order: 1,
    title: "TheAgency — Wolfgang Hub",
    liveUrl: "https://wolfgang-hub.com/",
    image: "/assets/projects-hd/agency.png",
    imageWebp: "/assets/projects-min/agency.webp",
    featured: true,
    category: {
      es: "SaaS Multi-tenant · Gestión de Proyectos",
      en: "Multi-tenant SaaS · Project Management",
    },
    description: {
      es: "Plataforma multi-tenant para gestionar proyectos de desarrollo a medida bajo suscripción. Incluye onboarding con SLA de análisis de 72 h, aprobación de planes técnicos, tablero Kanban secuencial, suscripciones por proyecto con Stripe (Checkout, Portal y webhooks), autenticación con OTP/magic links, i18n (ES/EN para US/MX/ES) e integración MCP con API REST (/api/v1/*) y servidor stdio para Cursor.",
      en: "Multi-tenant platform for managing custom software projects on a subscription model. Features a 72h analysis SLA onboarding wizard, technical plan approvals, sequential Kanban delivery, per-project Stripe billing (Checkout, Customer Portal, webhooks), OTP/magic-link auth, i18n (ES/EN for US/MX/ES), and MCP integration with a REST API (/api/v1/*) and stdio server for Cursor.",
    },
    stack: [
      "Next.js 15",
      "Bun",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Auth.js v5",
      "Stripe",
      "Resend",
      "MCP",
    ],
  },
  {
    id: "adridi-security",
    order: 2,
    title: "Adridi Security Solutions",
    liveUrl: "https://www.adridi.com/",
    image: "/assets/projects-hd/adridi.png",
    imageWebp: "/assets/projects-min/adridi.webp",
    category: {
      es: "Lead Architect · Plataforma de Seguridad & Edge",
      en: "Lead Architect · Security & Edge Platform",
    },
    description: {
      es: "Plataforma B2B y residencial de control de acceso (LPR, biometría y pases QR) estructurada en un monorepo con pnpm workspaces y Turborepo. Arquitectura type-safe de extremo a extremo con Express/NestJS, tRPC, Zod, Prisma ORM y PostgreSQL, con frontend modular en React/Zustand y nodos edge en Ubuntu Server.",
      en: "B2B and residential access-control platform (LPR, biometrics, and QR passes) structured in a pnpm workspaces and Turborepo monorepo. End-to-end type-safe architecture with Express/NestJS, tRPC, Zod, Prisma ORM, and PostgreSQL, featuring a modular React/Zustand codebase and Ubuntu Server edge nodes.",
    },
    stack: [
      "Turborepo",
      "pnpm",
      "Astro",
      "React",
      "React Native",
      "Zustand",
      "NestJS",
      "Express",
      "tRPC",
      "Zod",
      "Prisma ORM",
      "PostgreSQL",
      "Docker",
    ],
  },
  {
    id: "telemedicina",
    order: 3,
    title: "Telemedicina Platform",
    liveUrl: "https://telemedicina-front-jade.vercel.app/",
    image: "/assets/projects-hd/wolfiecare.png",
    imageWebp: "/assets/projects-min/wolfiecare.webp",
    category: {
      es: "Fullstack · HealthTech",
      en: "Fullstack · HealthTech",
    },
    description: {
      es: "Aplicación fullstack de telemedicina enfocada en gestión médica y atención remota. Arquitectura modular con validación estricta de datos (Zod), manejo de estado ligero (Zustand) y backend estructurado en NestJS con persistencia en MongoDB y Mongoose.",
      en: "Fullstack telemedicine application built for medical workflows and remote care. Features a modular architecture with strict schema validation (Zod), lightweight state management (Zustand), and a structured NestJS backend backed by MongoDB and Mongoose.",
    },
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Zod",
      "NestJS",
      "MongoDB",
      "Mongoose",
    ],
  },
  {
    id: "sfi-digital",
    order: 4,
    title: "SFI Digital",
    liveUrl: "https://www.sfi.digital/",
    image: "/assets/projects-hd/sfi.png",
    imageWebp: "/assets/projects-min/sfi.webp",
    category: {
      es: "Frontend · Alto Rendimiento",
      en: "Frontend · High Performance",
    },
    description: {
      es: "Sitio web corporativo desarrollado con Astro y componentes interactivos en React, priorizando rendimiento de carga, SEO técnico, diseño responsivo y mantenibilidad con TypeScript y Tailwind CSS.",
      en: "Corporate website built with Astro and interactive React islands, engineered for fast load performance, technical SEO, responsive UI, and maintainability using TypeScript and Tailwind CSS.",
    },
    stack: ["Astro", "React", "TypeScript", "Tailwind CSS"],
  },
];

