---
description: Audita una sección de CHECKLIST.md en 4 fases (análisis, opciones, cambios, documentación) con confirmación en cada paso
argument-hint: <sección de CHECKLIST.md> [checkpoint de ACCESSIBILITY.md]
---

Vamos a revisar esta sección de CHECKLIST.md: **$ARGUMENTS**

Si no he indicado en qué checkpoint de ACCESSIBILITY.md se anota, elige el que mejor encaje y dímelo antes de empezar.
La web está en marcha en http://localhost:5174 (Portada `#/`, Artículo `#/articulo/cumbre-clima`, Contacto `#/contacto`). Si no responde, arráncala con la configuración de `.claude/launch.json`.

Trabaja en 4 fases. **NO pases a la siguiente sin mi confirmación.**

## FASE 1 · Análisis (sin tocar código)
- Lee la sección indicada de CHECKLIST.md y recorre TODAS sus casillas, una por una.
- Para cada casilla, revisa la web en el navegador y en el código (`index.html`, `src/App.jsx`, `src/styles.css`, `src/components/`, `src/pages/`, `src/data/articles.js`).
- Dame una tabla con: nº de casilla · qué pide · resultado (✅ cumple / ❌ falla / ⚠️ dudoso / ➖ no aplica) · dónde (página, componente, archivo:línea) · criterio WCAG 2.2 (número, nombre y enlace a https://www.w3.org/WAI/WCAG22/Understanding/) · a quién afecta.
- Da datos verificables: relaciones de contraste antes/después, jerarquía de encabezados, orden de tabulación, etc.
- Si algo no puedes comprobarlo tú (lector de pantalla, zoom real, sensaciones de uso), dilo y márcalo como ⚠️.

## FASE 2 · Propuestas de solución (sin tocar código)
- Para cada fallo, propón una solución.
- Si la solución depende de una decisión de diseño o de criterio humano (colores, textos, alt-text, jerarquía visual, tamaños, microcopy, comportamiento de componentes…), dame 2 o 3 OPCIONES numeradas (A, B, C), con pros y contras y cómo afecta al estilo del periódico. Si recomiendas una, dime cuál y por qué.
- Si la solución es técnica y sin ambigüedad, dame una única propuesta y explícala.
- Termina con una lista resumen para que yo responda rápido, por ejemplo: «1.1 → A, 1.2 → OK, 1.3 → B».
- Detente y espera mi elección.

## FASE 3 · Aplicar cambios
- Aplica SOLO lo que yo haya confirmado, con las opciones que haya elegido. No corrijas otras barreras aunque las veas (puedes mencionarlas aparte).
- Cambios pequeños y legibles, HTML nativo antes que ARIA, sin dependencias nuevas.
- Tras los cambios, ejecuta la build para comprobar que nada se ha roto y revisa la página en el navegador.
- Explica cada cambio: qué barrera había, qué criterio WCAG incumplía y por qué la solución lo resuelve.
- Propón una prueba manual concreta para que yo la haga (tabular, VoiceOver, zoom 200 %, 320 px, WAVE, axe, HeadingsMap…). No digas que la web «cumple WCAG» ni que es «accesible».

## FASE 4 · Documentar
- Actualiza ACCESSIBILITY.md en el checkpoint correspondiente: rellena la tabla (# · Barrera · Dónde · Criterio WCAG · Gravedad · Corrección · Estado), incluyendo qué opción elegí y qué propuso la IA.
- Anota también lo que queda pendiente o sin verificar. No inventes pruebas que no se han hecho.
- Actualiza «Última revisión» con la fecha de hoy.
- No hagas commit ni push salvo que te lo pida. Si te lo pido, crea una rama para el checkpoint (p. ej. `checkpoint-1-contraste`) con mensajes que expliquen la barrera corregida.
