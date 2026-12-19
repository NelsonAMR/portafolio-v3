import type { Locale } from "../i18n/ui";

export type LocalizedText = string | Record<Locale, string>;

export interface SkillCategory {
  id: string;
  items: LocalizedText[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    items: [
      "React",
      "React Native",
      "TypeScript",
      "JavaScript (ES6+)",
      "Zustand",
      "React Context",
      "Next.js",
      "Astro",
      "Tailwind CSS",
      "SASS",
    ],
  },
  {
    id: "backend",
    items: [
      "Node.js",
      "NestJS",
      "Fastify",
      "Express",
      "tRPC",
      "Zod",
      "REST APIs",
      "Webhooks",
    ],
  },
  {
    id: "data",
    items: [
      "PostgreSQL",
      "Prisma ORM",
      "TypeORM",
      "MongoDB",
      "Mongoose",
      "MySQL",
      "SQLite",
    ],
  },
  {
    id: "infra",
    items: [
      "Docker",
      "Git",
      "Linux",
      "Postman",
      "Stripe Payments",
      { es: "Geolocalización en tiempo real", en: "Real-time geolocation" },
      "LLM APIs (OpenAI, Claude, Gemini)",
      "n8n + MCP",
    ],
  },
];
