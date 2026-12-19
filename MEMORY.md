# MEMORY.md

Decisiones técnicas ya presentes en el código. Se actualiza cuando una decisión cambia.

## Decisiones vigentes

| Decisión | Evidencia | Notas |
|---|---|---|
| Astro 2 con generación estática | `astro.config.mjs` (`defineConfig({})`), Astro `^2.6.4` | Versión antigua; actualizarla no está planificado. |
| i18n propio, sin librería | `src/i18n/ui.ts` (`getI18n`, `Locale = es \| en`) | Un único diccionario para toda la UI. |
| Una página por idioma | `src/pages/index.astro` (es), `src/pages/en/index.astro` (en) | Español es el idioma por defecto, sin prefijo. |
| Contenido separado de la presentación | `src/utils/projects.ts`, `skills.ts`, `ui.ts` | Interfaces `Project` y `Skill`. |
| SCSS con variables y mixins propios | `src/styles/*.scss`, `sass ^1.63.4` | Sin Tailwind. |
| Tema claro fijo | `$theme: $light` en `variables.scss` | Sin selector de tema. |
| SEO desde el diccionario i18n | `Layout.astro` recibe `t.meta`; `<html lang={locale}>` | Incluye keywords y og. |
| Contacto client-side | `Contact.astro` con `@emailjs/browser` y `sweetalert2` | Variables `PUBLIC_EMAIL_*`, expuestas al cliente por diseño. |
| Iconos con `astro-icon` | `src/utils/skills.ts` | Sets `vscode-icons` y `logos`. |
| Barrel de componentes | `src/components/index.ts` | Incompleto: faltan `Card` y `Project`. |
| TypeScript estricto, sin alias | `tsconfig.json` (`strict`, `verbatimModuleSyntax`) | Imports relativos. |
| npm como gestor | `package-lock.json` | |
| Deploy en Netlify (inferido) | `public/_redirects` (`/* /index.html 200`) | El rewrite SPA no es necesario para un sitio SSG multipágina; revisar. |

## Ausencias conocidas (no son olvidos)

- Sin tests, ESLint, Prettier, Husky ni CI (`.github/`).
- Sin dark mode ni librerías de animación.
- README es la plantilla de Astro, sin contenido propio.

## Deuda y puntos abiertos

- Completar el barrel `components/index.ts` o documentar por qué `Card` y `Project` quedan fuera.
- Revisar `_redirects`: el catch-all puede enmascarar 404 reales.
- Decidir si se actualiza Astro y si se añaden lint o format (candidato: Biome). Sesión futura.
- Auditar y mejorar accesibilidad y SEO, que son reglas obligatorias (`constitution.md`, principio 7). Sesión futura.
- Las imágenes mezclan `.webp` y `.PNG` y hay tres carpetas (`projects`, `projects-hd`, `projects_min`). No hay criterio escrito sobre cuál usar en cada caso.
