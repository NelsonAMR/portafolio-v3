# AGENTS.md

Portafolio personal estático y bilingüe (es/en) hecho con Astro 2. Sin tests, linter ni CI.

## Comandos (npm)

- `npm install`: instalar dependencias.
- `npm run dev` (o `npm start`): servidor de desarrollo.
- `npm run build`: build estático. Es la única verificación automática disponible; ejecútalo antes de dar una tarea por terminada.
- `npm run preview`: previsualizar el build.

No existen scripts de lint, format ni test. No los inventes ni añadas herramientas sin que se pida.

## Estructura

- `src/pages/index.astro` (es) y `src/pages/en/index.astro` (en): una página por idioma, cada una fija `locale`.
- `src/components/`: secciones y UI en `PascalCase.astro`, reexportadas en `src/components/index.ts`. `Card` y `Project` hoy no están en el barrel.
- `src/i18n/ui.ts`: todos los textos (`Record<Locale, ...>`) y el helper `getI18n`.
- `src/utils/projects.ts` y `skills.ts`: datos tipados de proyectos y habilidades.
- `src/layouts/Layout.astro`: head, SEO y `<html lang>`.
- `src/styles/`: `globals.scss`, `variables.scss`, `mixins.scss`.
- `public/`: CVs en PDF, `assets/projects*/` (imágenes) y `_redirects`.

## Convenciones

- TypeScript `strict`. Imports relativos, sin alias de rutas.
- Código e identificadores en inglés. Los comentarios existentes en SCSS están en español.
- Estilos solo con SCSS, usando las variables y mixins de `src/styles/`. No añadir Tailwind ni CSS-in-JS.
- Tema claro fijo (`$theme: $light`). No hay dark mode.
- Iconos con `astro-icon` (sets `vscode-icons:*` y `logos:*`).
- Commits en inglés con prefijo convencional (`feat:`, `fix:`).

## Reglas de cambio

- Todo texto visible va en `src/i18n/ui.ts` con **ambos** idiomas (es y en). No hardcodees texto en componentes.
- Para añadir un proyecto o habilidad, edita `src/utils/projects.ts` o `skills.ts`. No toques las plantillas.
- Si cambias una sección en `pages/index.astro`, replica el cambio en `pages/en/index.astro`.
- El SEO sale de `t.meta` en `ui.ts`. Mantén title, description, keywords y og.
- Variables de entorno: `PUBLIC_EMAIL_KEY`, `PUBLIC_EMAIL_SERVICE`, `PUBLIC_EMAIL_TEMPLATE` (ver `.env.example`). Nunca commitees `.env` ni valores reales.
- Imágenes de proyectos: prefiere `.webp` y respeta las carpetas `projects`, `projects-hd` y `projects_min`.

## Delegación de agentes

> Borrador: no encontré una política escrita en el repo. Esto parte de los subagentes disponibles; confírmalo o corrígelo.

- `explore`: búsquedas amplias o mapeo del repo antes de cambios que cruzan varios archivos.
- `coder`: código mecánico (tipos, entradas de datos en `utils/`, boilerplate de componentes siguiendo los existentes).
- `debugger`: errores de build o de ejecución cuya causa no es obvia, antes de proponer un fix.
- `tester`: solo si se introduce un framework de tests (hoy no hay).
- `reviewer`: revisión de los cambios antes de dar por cerrada una tarea no trivial.
- Cambios pequeños y de un solo archivo: hazlos directamente, sin delegar.
- La arquitectura y las decisiones de diseño las toma el agente principal, no los subagentes.
