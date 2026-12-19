# Constitución del proyecto

Principios que rigen este portafolio. Cualquier cambio que los contradiga debe discutirse y registrarse antes en `MEMORY.md`.

1. **Contenido separado de la presentación.** Los textos viven en `src/i18n/ui.ts` y los datos en `src/utils/` (`projects.ts`, `skills.ts`). Los componentes no llevan contenido propio.

2. **Paridad es/en.** Todo texto visible existe en español e inglés. Cada sección de `pages/index.astro` tiene su equivalente en `pages/en/index.astro`.

3. **Sitio estático sin backend propio.** Astro genera el sitio estático. El contacto se envía desde el navegador con EmailJS. Las variables `PUBLIC_*` son visibles para el cliente, y no se commitea ningún valor real ni secreto.

4. **Estilos centralizados en SCSS.** Se usan las variables y mixins de `src/styles/`. No se añaden Tailwind ni CSS-in-JS. El tema claro es fijo.

5. **TypeScript estricto y datos tipados.** `strict` siempre activo. Los datos usan interfaces (`Project`, `Skill`, `Locale`).

6. **Simplicidad y pocas dependencias.** No se añaden librerías ni herramientas sin una necesidad explícita. Está pendiente evaluar un linter y formateador (por ejemplo Biome); hasta decidirlo, no se añade ninguno.

7. **SEO y accesibilidad son obligatorios.** Todo cambio debe conservar o mejorar ambos:
   - SEO: title, description, keywords y og se toman de `t.meta`, y `<html lang>` es correcto.
   - Accesibilidad: HTML semántico, texto alternativo en imágenes, contraste suficiente, navegación por teclado y formularios con etiquetas.

8. **Verificación mínima.** `npm run build` debe pasar antes de dar una tarea por terminada.

9. **Convenciones de código.** El código y los identificadores van en inglés. Los componentes usan `PascalCase.astro` y los imports son relativos. Los commits van en inglés con prefijo convencional (`feat:`, `fix:`).
