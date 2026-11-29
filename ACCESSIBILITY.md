# ACCESSIBILITY.md — La Crónica Diaria

## Datos del proyecto

| Campo | Valor |
|---|---|
| Proyecto | La Crónica Diaria (proyecto de prácticas) |
| Autor/a de la auditoría | Bruno Caruso |
| Objetivo | WCAG 2.2, nivel AA |
| Páginas auditadas | Portada (`#/`), Artículo (`#/articulo/...`), Contacto (`#/contacto`) |
| Herramientas | Claude Code con su navegador integrado (Chromium 156): scripts propios de contraste, encabezados, landmarks, `alt`, nombres de controles, orden de foco y tamaños; axe-core 4.10.2; validador HTML del W3C; emulación móvil, de zoom y de daltonismo. Pendiente: VoiceOver, recorrido completo con el Tab real y prueba en un móvil real |
| Última revisión | 2026-11-29 |

## Nuestro compromiso

> ✏️ **Borrador de Claude: revísalo y reescríbelo con tus palabras.**

Queremos que cualquier persona pueda leer las noticias de *La Crónica Diaria* y escribir a la redacción, use teclado, lector de pantalla, zoom, un móvil o el dispositivo que necesite. Trabajamos con WCAG 2.2 nivel AA como referencia y documentamos con honestidad lo que hemos corregido, lo que queda pendiente y lo que no hemos podido comprobar. Si algo no te funciona, queremos saberlo.

## Cómo se hizo esta auditoría

- **Quién propuso las correcciones:** todas las barreras y todas las soluciones las detectó y propuso la IA (Claude Code), sección a sección del CHECKLIST. En cada fase, Claude analizaba la web en el navegador y en el código, explicaba el problema y el criterio WCAG que incumplía, y daba varias opciones (A, B, C) cuando la solución dependía de una decisión de diseño.
- **Qué hice yo:** elegir entre las opciones propuestas, validar los textos que redactó la IA (textos alternativos, mensajes de error, reescrituras) y revisar en el navegador cada cambio antes de darlo por bueno. Las propuestas me parecieron, en general, útiles y funcionales, y en la mayoría de los casos elegí la opción recomendada.
- **Cuántas iteraciones:** la mayoría de las correcciones funcionaron a la primera (1 iteración: análisis → propuesta → elección → cambio → comprobación). Necesitaron una segunda iteración: la leyenda del mapa, que dejó de coincidir con el mapa después del Checkpoint 1 y se corrigió en el Checkpoint 4; la columna de «Lo más leído», que desbordaba a 320 px; la captura de los 44 px en pantallas táctiles, en la que faltaban 4 controles; y un texto «(rayada)» que la IA añadió sin aprobar y retiró.
- **Capturas:** las imágenes «antes → después» de las tablas se generaron con Chrome a partir de la versión original del repositorio (último commit) y de la versión corregida. Solo se incluyen en las correcciones con un cambio visual; las de código, estructura o lectores de pantalla no se ven en una captura.

---

## Registro de auditoría por checkpoint

**Leyenda de las tablas**

- **Gravedad:** Crítica (impide completar una tarea), Alta, Media o Baja.
- **Estado:** Corregida, Corregida en parte, Pendiente, Descartada o Sin barrera.

### Checkpoint 1 · Color y contraste

**Qué revisar**

- Contraste de texto: 4,5:1 para el texto normal y 3:1 para el texto grande. ([1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum))
- Contraste de los elementos no textuales (bordes de los campos, iconos, foco): 3:1. ([1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast))
- Información que se transmite solo con color. ([1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color))

**Herramientas:** [Colour Contrast Checker](https://colourcontrast.cc/), [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/), VisBug y la emulación de visión de Chrome DevTools.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| 1.1 | Unos 45 textos secundarios en grises muy claros (firmas, horas, antetítulos, resúmenes, etiquetas, pie, pop-up, cookies). Entre 1,36:1 y 4,48:1 | Toda la web · `styles.css` | [1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) | Media | **D1 · Opción A, dos niveles:** texto que se lee en #595959 (7:1) y metadatos en #767676 (4,54:1); sobre fondos grises, #6b6b6b (de 4,85 a 5,1:1) | Corregida | <em>Antes</em><br><img src="docs/capturas/cp1-grises-antes.png" alt="Antes: antetítulo, resumen y hora en grises muy claros" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-grises-despues.png" alt="Después: los mismos textos en grises más oscuros" width="120"> |
| 1.2 | Botón «Rechazar» de cookies casi invisible (1,42:1) frente a un «Aceptar» muy visible | Banner de cookies · `.cookie-reject` | 1.4.3 | Alta | #6b6b6b sobre #f4f4f4 (4,85:1), dentro de D1 | Corregida |  |
| 1.3 | Botones y enlaces en azul pastel: «Suscríbete», «IR», «Enviar», «Borrar», botón del pop-up, «Leer más», «Comentarios», enlace de privacidad. Entre 1,8:1 y 2,8:1 | Cabecera, portada, artículo, Contacto, pop-up | 1.4.3 | Alta | **D2 · Opción A:** botones #3d6a87 con texto blanco (5,82:1), hover #2f5670; enlaces #2f6589 (6,28:1) | Corregida | <em>Antes</em><br><img src="docs/capturas/cp1-botones-antes.png" alt="Antes: botón Suscríbete en azul pastel con texto claro" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-botones-despues.png" alt="Después: azul profundo con texto blanco" width="120"> |
| 1.4 | Rojos y verdes de estado claros: «EN DIRECTO», «EN VIVO», bolsa, error del formulario, palabra «rojo». Entre 2,2:1 y 4,1:1 | Ticker, mercados, portada, Contacto · `Contact.jsx` | 1.4.3 | Media | **D3 · Opción A:** rojo #c62828 (5,62:1; 4,94:1 sobre #ffecec) y verde #2e7d32 (5,13:1) | Corregida |  |
| 1.5 | Texto e iconos blancos directamente sobre fotos aleatorias: pie del carrusel, Juegos, × del pop-up, flechas y puntos del carrusel | Portada, pop-up | 1.4.3 · [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) | Media | **D4 · Opción A:** degradado oscuro bajo el texto; × y flechas sobre un círculo oscuro; puntos con borde oscuro | Corregida (pendiente de verificar a mano con varias fotos) | <em>Antes</em><br><img src="docs/capturas/cp1-foto-antes.png" alt="Antes: pie del carrusel en blanco directamente sobre la foto" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-foto-despues.png" alt="Después: pie sobre un degradado oscuro y flechas en círculos oscuros" width="120"> |
| 1.6 | Barras del gráfico en colores pastel: 1,44:1 y 2,11:1 frente al fondo | Portada · `EmissionsChart.jsx` | 1.4.11 | Media | **D5 · Opción A:** histórico #1f4e79 (8,66:1) y previsión #c0392b (5,44:1); años del eje en #767676 | Corregida | <em>Antes</em><br><img src="docs/capturas/cp1-grafico-antes.png" alt="Antes: barras del gráfico en azul y rosa pastel" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-grafico-despues.png" alt="Después: barras en azul oscuro y la previsión en rojo rayado" width="120"> |
| 1.7 | Bordes de campos, casilla, botón de adjuntar, flecha del desplegable y captcha casi invisibles (entre 1,14:1 y 1,6:1); bordes de error en #ff9a9a (2,03:1) | Contacto, buscador, pop-up | 1.4.11 | Alta | **D6 · Opción B:** #8a8a8a (3,45:1; 3,31:1 sobre #fafafa); errores en #c62828 | Corregida | <em>Antes</em><br><img src="docs/capturas/cp1-campos-antes.png" alt="Antes: campos del formulario con bordes casi invisibles" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-campos-despues.png" alt="Después: campos con borde gris visible y etiqueta" width="120"> |
| 1.8 | Botón del muro de pago blanco sobre amarillo (1,44:1) | Artículo · `.paywall-btn` | 1.4.3 | Alta | **D7 · Opción A:** texto #121212 sobre el amarillo (12,99:1) | Corregida | <em>Antes</em><br><img src="docs/capturas/cp1-muro-antes.png" alt="Antes: botón Continuar con texto blanco sobre amarillo y texto en degradado" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-muro-despues.png" alt="Después: texto negro sobre amarillo y párrafo legible" width="120"> |
| 1.9 | Leyenda roja y verde del artículo (2,99:1 y 2,01:1) | Artículo · `.sw` | 1.4.11 | Baja | #c62828 y #2e7d32. Ojo: al principio el mapa siguió con los colores claros y no coincidía con la leyenda; se corrigió en el Checkpoint 4 (fila 4.8) | Corregida |  |
| 1.10 | Anuncio amarillo sobre naranja (1,77:1); podcast (tiempo 2,77:1, controles 1,63:1); botones de juego (1,36:1 y 1,68:1); números de «Lo más leído» (1,25:1); ✓ de enviado (1,64:1) | Portada, Contacto | 1.4.3 · 1.4.11 | Baja | Técnico: texto #121212 sobre naranja (8,69:1); tiempo #aaa (6,85:1), botones #777 (3,55:1), progreso #ccc; botones de juego #2e7d32 y #555 con texto blanco; ranking #8a8a8a (3,45:1, texto grande); ✓ #2e7d32 | Corregida |  |
| 1.11 | Placeholders casi invisibles (entre 1,36:1 y 1,49:1) | Buscador, Contacto, pop-up | 1.4.3 | Media | #6b6b6b (5,11:1). Ojo: un placeholder oscuro puede confundirse con texto ya escrito, y eso se revisará en el Checkpoint 6 | Corregida |  |
| 1.12 | Colores personalizados de `::selection` | — | 1.4.3 | — | No hay `::selection` personalizado; se usa el del navegador | Descartada (no aplica) |  |
| 1.13 | Información solo con color: «los campos en rojo son obligatorios», subidas y bajadas de bolsa, Histórico/Previsión del gráfico, leyenda roja y verde | Contacto, mercados, gráfico, artículo | [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) | Alta | En parte: «los campos en rojo son obligatorios» se resolvió en el Checkpoint 6 (fila 6.5). La bolsa, el gráfico y el mapa se corrigieron en la revisión de «1. Perceptible» (filas P.1–P.3) | Corregida |  |
| 1.14 | Iconos de redes sociales del pie en gris y al 50 % de opacidad (`filter: grayscale(1); opacity: .5`). No se detectó en el primer análisis; apareció al revisar este registro | Pie · `.footer-social img` | 1.4.11 | Media | Los iconos (`public/img/s1-s4.svg`) son un círculo #555 con el dibujo en blanco; la opacidad del 50 % los dejaba en un #aaa efectivo (2,32:1). Se quitan `opacity` y `grayscale`: 7,46:1 frente al fondo y entre círculo y dibujo, con el mismo aspecto gris | Corregida |  |

**Verificación:** `npm run build` correcto. Tras los cambios, un script de contraste en el navegador no encuentra textos por debajo del mínimo en Portada (177 textos medidos), Artículo (99) y Contacto (106). El script no mide el texto sobre imágenes. **Pendiente de hacer a mano:** WAVE o axe, emulación de visión en Chrome DevTools (visión borrosa y protanopia), recargar varias veces para probar el texto sobre fotos claras, y revisar con el brillo al mínimo.

**IA vs. criterio:** Claude calculó todos los contrastes, agrupó unos 85 fallos en 7 decisiones de diseño con opciones A/B/C y 4 arreglos técnicos, y recomendó una opción en cada decisión. Acepté todas las recomendadas: D1 A, D2 A, D3 A, D4 A, D5 A, D6 B, D7 A y T1–T4. Descartó la opción «solo sombra de texto» para el texto sobre fotos porque no garantiza 3:1. Las decisiones con más carga de diseño, que conviene revisar con criterio propio, son el tono del azul de marca (#3d6a87) y los dos niveles de gris.

### Checkpoint 2 · Encabezados y landmarks

**Qué revisar**

- Un `h1` que describa la página y una jerarquía sin saltos. ([1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships), [2.4.6](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels))
- Landmarks: `header`, `nav`, `main`, `aside` y `footer`.
- Enlace para saltar al contenido. ([2.4.1](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks))
- `<title>` de cada página e idioma (`lang`). ([2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled), [3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page))

**Herramientas:** HeadingsMap, el panel de landmarks de WAVE y el rotor de VoiceOver o la lista de elementos de NVDA.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| 2.1 | El `h1` de la portada era «Lo último» (una etiqueta pequeña), y el artículo y Contacto no tenían `h1`: el título del artículo y «Contacta con la redacción» eran `<div>` | `Home.jsx:51`, `Article.jsx:11`, `Contact.jsx:56` | [1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) · [2.4.6](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels) | Alta | **D1 · Opción B:** en la portada, el logo «La Crónica Diaria» es el `h1` (solo ahí, con `Masthead isHome`); en el artículo, el título es `h1`; en Contacto, «Contacta con la redacción» es `h1` | Corregida |  |
| 2.2 | Saltos de nivel: portada h3 → h5 → h1 → h4 → h2 → h6; artículo h2 → h4 → h2 | `Home.jsx`, `Article.jsx` | 1.3.1 | Media | **D2 · Opción A:** portada por secciones (`h2`) con las noticias debajo (`h3`); en el artículo, los dos subtítulos son `h2` | Corregida |  |
| 2.3 | Títulos que se ven como encabezados pero eran `<div>`: «Más noticias», «Opinión», «Lo más leído», «Juegos», «El podcast de la mañana», «Nuestra redacción», «No te pierdas nada» y las columnas del pie | `Home.jsx`, `Contact.jsx`, `NewsletterPopup.jsx`, `Footer.jsx` | 1.3.1 | Media | Pasan a `h2` (T1). El aspecto no cambia porque cada clase ya fija su tamaño | Corregida |  |
| 2.4 | Encabezado usado con fines visuales: la entradilla del artículo era un `h2` | `Article.jsx:12` | 1.3.1 | Baja | Pasa a `<p>` con el mismo estilo (T1) | Corregida |  |
| 2.5 | Subtítulos del mismo nivel con aspectos opuestos: «Qué dice el texto» grande en serif y «Reacciones» pequeño en mayúsculas grises | `Article.jsx`, `styles.css` (`.article-body h2`) | 1.3.1 (coherencia visual y de código) | Baja | **D3 · Opción A:** los dos con el estilo grande, en serif de 24 px y negro | Corregida |  |
| 2.6 | Sin landmarks: toda la página eran `<div>` | `App.jsx`, `NavBar.jsx`, `Footer.jsx`, `Contact.jsx` | 1.3.1 | Media | `<header>` (barra superior, logo, menú y ticker), `<nav aria-label="Secciones">`, `<main id="contenido">`, `<footer>` y `<aside>` en el lateral de Contacto (T2). No se usa `aside` en las columnas de la portada porque son noticias principales | Corregida |  |
| 2.7 | No había enlace para saltar al contenido | `App.jsx`, `styles.css` (`.skip-link`) | [2.4.1](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks) | Media | **D4 · Opción A:** «Saltar al contenido principal», oculto hasta recibir el foco (caja negra con texto blanco, 18,7:1). Mueve el foco a `<main>` sin cambiar la URL, porque la web usa el `#` para cambiar de página | Corregida (en el Checkpoint 5 pasó a ser el primer elemento al tabular; falta probarlo a mano desde el principio de la página) | <em>Después</em><br><img src="docs/capturas/cp2-salto-despues.png" alt="Después: enlace Saltar al contenido principal visible al recibir el foco" width="120"> |
| 2.8 | Las 3 páginas tenían el mismo `<title>`, «Home», en inglés | `index.html:6`, `Home.jsx`, `Article.jsx`, `Contact.jsx` | [2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) | Media | **D5 · Opción A:** primero lo concreto: «Portada · La Crónica Diaria», «[título de la noticia] · La Crónica Diaria», «Contacto · La Crónica Diaria». Se actualiza al cambiar de página | Corregida |  |
| 2.9 | `lang="en"` en una web en español | `index.html:2` | [3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) | Alta | `lang="es"` (T3) | Corregida |  |
| 2.10 | El enlace «ENGLISH» no tiene `lang="en"` | `TopBar.jsx:25` | [3.1.2](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts) | Baja | Corregido en el Checkpoint 3 (fila 3.5): `lang="en"` | Corregida |  |

**Jerarquía de encabezados (antes → después):**

```
PORTADA — antes                          PORTADA — después
H3 Los líderes mundiales cierran…        H1 La Crónica Diaria
H5 El precio del alquiler… (×3)            H2 Los líderes mundiales cierran…
H1 Lo último                               H2 Más noticias
H4 Portugal vota… (×6)                       H3 El precio del alquiler… (×3)
H2 Fotografía                              H2 Lo último
H6 Nuestras ciudades… (×4)                   H3 Portugal vota… (×6)
                                           H2 Fotografía
                                           H2 Opinión
                                             H3 Nuestras ciudades… (×4)
                                           H2 Lo más leído
                                           H2 Juegos
                                           H2 El podcast de la mañana
                                           H2 Noticias · Opinión · Cultura · Más · Cuenta (pie)

ARTÍCULO — antes                         ARTÍCULO — después
(div) Los líderes mundiales cierran…     H1 Los líderes mundiales cierran…
H2 Tras dos semanas… (entradilla)          H2 Qué dice el texto
H4 Qué dice el texto                       H2 Reacciones
H2 Reacciones                              H2 (columnas del pie)

CONTACTO — antes                         CONTACTO — después
(sin encabezados)                        H1 Contacta con la redacción
                                           H2 Nuestra redacción
                                           H2 (columnas del pie)
```

**Verificación:** `npm run build` correcto. En el navegador se comprobó con un script la lista de encabezados, los landmarks, el `<title>` y el `lang` de las 3 páginas (coinciden con el esquema de arriba). También se comprobó que el enlace de salto aparece al recibir el foco y lleva el foco a `<main>` sin cambiar de página. **Pendiente de hacer a mano:** HeadingsMap, recorrer la página con el Tab real del teclado (la simulación del navegador integrado no fue fiable) y usar el rotor de VoiceOver (encabezados, puntos de referencia y voz en español).

**IA vs. criterio:** Claude extrajo la jerarquía real de las 3 páginas, encontró los fallos de las 3 casillas de la sección «Encabezados» y además revisó landmarks, enlace de salto, `<title>` y `lang`, que estaban en el «Qué revisar» de este checkpoint y que decidí incluir. Propuso 5 decisiones con opciones y 3 arreglos técnicos, y acepté todas las recomendadas: D1 B, D2 A, D3 A, D4 A, D5 A y T1–T3. Claude descartó poner `aside` en las columnas de la portada, y avisó de que el enlace de salto no podía ser un simple `#contenido` por el enrutado con `#`. Para revisar con criterio propio: si el logo como `h1` de la portada te convence frente a un `h1` oculto, y el estilo unificado de los subtítulos del artículo.

### Checkpoint 3 · Contenido

**Qué revisar**

- Lenguaje claro: frases cortas, sin jerga y con la idea principal primero.
- Instrucciones que dependen de la posición, la forma o el color («a la derecha», «el botón verde»). ([1.3.3](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics))
- Texto truncado que oculta información importante.
- Enlaces que se entienden por sí mismos (nada de «Leer más» o «aquí» sin contexto). ([2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context))

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| 3.1 | Cuatro instrucciones dependían de la posición o del color: «el gráfico de la derecha», «el mapa de abajo a la izquierda… zonas en rojo… verdes», «Pulsa el botón verde» y «la puerta azul a la derecha del mapa» | `articles.js:14` y `:102`, `Home.jsx` (Juegos), `Contact.jsx` | [1.3.3](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics) | Media | **D1 · Opción A:** reescritas para que funcionen sin ver la pantalla (ver la tabla de textos); en la de Contacto, el color queda como pista extra junto a la dirección | Corregida | <em>Antes</em><br><img src="docs/capturas/cp3-sensorial-antes.png" alt="Antes: Ver el gráfico de la derecha" width="120"><br><em>Después</em><br><img src="docs/capturas/cp3-sensorial-despues.png" alt="Después: El gráfico de emisiones muestra cómo han evolucionado desde 2015" width="120"> |
| 3.2 | Lenguaje poco claro: primer párrafo del artículo de 66 palabras en una sola frase y en lenguaje administrativo; resumen con jerga económica («ratio de esfuerzo habitacional», «IPC subyacente»); titular cebo de 29 palabras en «Lo más leído» | `articles.js:100`, `:31` y `:90` | (lenguaje claro; relacionado con [3.1.5](https://www.w3.org/WAI/WCAG22/Understanding/reading-level), nivel AAA) | Media | **D2 · Opción A:** reescritura clara sin perder información (ver la tabla de textos) | Corregida |  |
| 3.3 | Textos truncados: titulares de «Más noticias» visibles al 49–66 %, resúmenes al 33–50 %, resumen principal al 33 % y titulares de «Lo más leído» al 35–82 % (cortados con «…» y sin enlace al texto completo) | `Home.jsx`, `styles.css` (`.truncate-2`, `.truncate-3`, `.most-read-text`) | (Qué revisar del Checkpoint 3) | Media | **D3 · Opción A:** no se corta nada; titulares y resúmenes completos | Corregida | <em>Antes</em><br><img src="docs/capturas/cp3-truncado-antes.png" alt="Antes: titulares y resúmenes cortados con puntos suspensivos" width="120"><br><em>Después</em><br><img src="docs/capturas/cp3-truncado-despues.png" alt="Después: titulares y resúmenes completos" width="120"> |
| 3.4 | Masculino genérico: «los representantes», «los expertos», «los agricultores», «Los suscriptores» y el `alt` «Delegados» que propuso Claude en el Checkpoint 4 | `articles.js`, `Article.jsx` | (skill de lenguaje inclusivo del proyecto) | Baja | **D4 · Opción A:** alternativas neutras sin desdoblar: «la representación», «especialistas», «el sector agrícola», «Las personas suscritas» y «Delegaciones» | Corregida |  |
| 3.5 | «ENGLISH» sin `lang="en"`: el lector de pantalla lo pronunciaba en español | `TopBar.jsx` | [3.1.2](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts) | Baja | `lang="en"` en el elemento (T1) | Corregida |  |
| 3.6 | El buscador solo tenía un placeholder, sin etiqueta | `TopBar.jsx` | [3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions) · [4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) | Media | `<label class="sr-only">Buscar noticias</label>` asociada y `type="search"` (T2) | Corregida |  |
| 3.7 | Enlaces vagos: «haz clic aquí» en el pie y un «aquí» en el banner de cookies que parecía un enlace pero no hacía nada | `Footer.jsx`, `CookieBanner.jsx` | [2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context) | Media | «Consulta nuestras **condiciones de uso**» (el enlace es el texto descriptivo); en las cookies se quita el falso enlace: «Puedes aceptarlas o rechazarlas con estos botones.» (T3) | Corregida |  |
| 3.8 | El mensaje del muro de pago («Para seguir leyendo este artículo, suscríbete…») era un degradado de texto transparente, ilegible | `Article.jsx`, `styles.css` (`.paywall-fade`) | [1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) | Media | Texto normal en #333 (12,6:1) (T4) | Corregida | <em>Antes</em><br><img src="docs/capturas/cp1-muro-antes.png" alt="Antes: mensaje del muro de pago en degradado ilegible" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-muro-despues.png" alt="Después: mensaje en texto gris oscuro legible" width="120"> |
| 3.9 | Casillas de «3. Comprensible» que ya se cumplen: idioma de la página (3.1.1, corregido en el Checkpoint 2), nada inesperado al recibir el foco (3.2.1) ni al cambiar un campo (3.2.2), ayuda en el mismo sitio en todas las páginas (3.2.6) y errores en texto (3.3.1, corregido en el Checkpoint 6); 3.3.7 no aplica | Toda la web | [3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) · [3.2.1](https://www.w3.org/WAI/WCAG22/Understanding/on-focus) · [3.2.2](https://www.w3.org/WAI/WCAG22/Understanding/on-input) · [3.2.6](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help) · [3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification) | — | — | Sin barrera |  |
| 3.10 | Texto justificado (`text-align: justify`) en el resumen principal y en el cuerpo del artículo: en el móvil crea huecos entre palabras | `styles.css` | [1.4.8](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) (AAA) | Baja | Sin corregir: es nivel AAA y no estaba en el alcance | Pendiente |  |

**Texto original → texto reescrito:**

| Original | Reescrito |
|---|---|
| «En el marco de la consecución de los objetivos de descarbonización previamente establecidos, y habida cuenta de la coyuntura geopolítica actual, los estados parte han procedido a la formalización de un documento de consenso cuya operatividad queda supeditada a ulteriores desarrollos normativos de carácter nacional, lo cual, según diversas fuentes consultadas, podría dilatar sustancialmente su implementación efectiva.» | «Los países han firmado un acuerdo para avanzar hacia los objetivos de reducción de emisiones que ya se habían marcado. Pero el texto no se aplicará hasta que cada país apruebe sus propias leyes. Según varias fuentes, eso podría retrasarlo mucho, sobre todo con la situación internacional actual.» |
| «La ratio de esfuerzo habitacional se sitúa en máximos históricos, con un incremento interanual del IPC subyacente que agrava la presión sobre los hogares con rentas medias-bajas y tensiona el mercado.» | «Los hogares nunca habían dedicado al alquiler una parte tan grande de sus ingresos. Además, la subida general de los precios aprieta aún más a las familias con ingresos medios y bajos.» |
| «Las 10 recetas de otoño que no te puedes perder (la número 7 te sorprenderá y querrás prepararla esta misma noche para toda tu familia)» | «Diez recetas de otoño para cocinar en casa» |
| «Ver el gráfico de la derecha para entender la evolución de las emisiones.» | «El gráfico de emisiones muestra cómo han evolucionado desde 2015.» |
| «Como puede verse en el mapa de abajo a la izquierda, las zonas en rojo son las más afectadas por el aumento de la temperatura media, mientras que las verdes han conseguido reducir sus emisiones.» | «El mapa siguiente señala qué regiones son las más afectadas por el aumento de la temperatura media y cuáles han conseguido reducir sus emisiones. La leyenda, debajo del mapa, explica cada color.» |
| «Crucigrama, sudoku y el reto de palabras diario. Pulsa el botón verde para jugar.» | «Crucigrama, sudoku y el reto de palabras diario. Pulsa «Jugar» para empezar.» |
| «Para encontrarnos, busca el edificio con la puerta azul a la derecha del mapa.» | «El marcador del mapa señala el edificio. La entrada es la puerta azul del número 123.» |
| «…los representantes de 190 países firmaron un texto que, según los expertos…» | «…la representación de 190 países firmó un texto que, según especialistas…» |
| «La sequía obliga a los agricultores a cambiar de cultivos» | «La sequía obliga al sector agrícola a cambiar de cultivos» |
| «Los suscriptores tienen acceso ilimitado…» | «Las personas suscritas tienen acceso ilimitado…» |

**Verificación:** `npm run build` correcto. Un script en el navegador confirmó: 0 textos truncados en la portada (antes, 12); ninguna página contiene «derecha», «abajo a la izquierda» ni «botón verde»; «ENGLISH» tiene `lang="en"`; el buscador tiene la etiqueta «Buscar noticias»; el pie y el banner muestran los textos nuevos; y el muro de pago se ve en #333. **Pendiente de hacer a mano:** validar el tono de las reescrituras, comprobar con VoiceOver la pronunciación de «ENGLISH» y la etiqueta del buscador, y ver a 320 px los titulares completos de «Lo más leído». Lo ideal sería probar la claridad de los textos con personas lectoras.

**IA vs. criterio:** como el CHECKLIST no tiene una sección «Contenido», Claude combinó las casillas de «3. Comprensible», el «Qué revisar» de este checkpoint y el skill de lenguaje inclusivo. Midió cuánto se veía de cada texto truncado, localizó las 4 referencias sensoriales y propuso reescrituras. También señaló que el `alt` «Delegados», en masculino genérico, lo había propuesto la propia IA en el Checkpoint 4. Acepté todas las recomendadas: D1 A, D2 A, D3 A, D4 A y T1–T4. Las reescrituras son borradores y conviene revisar que mantienen la voz del periódico; los cambios de lenguaje inclusivo son una decisión editorial.

### Checkpoint 4 · Imágenes y gráficos

**Qué revisar**

- Todas las imágenes tienen `alt`. ([1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content))
- Las imágenes informativas describen lo que aportan, no solo lo que se ve.
- Las imágenes decorativas tienen `alt=""`.
- Los gráficos y mapas tienen los datos también en texto.

**Herramientas:** WAVE, la extensión Web Developer (Images → Display Alt Attributes) y un lector de pantalla.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| 4.1 | Iconos de redes sociales sin `alt` dentro de enlaces: los 4 enlaces no tenían nombre y el lector de pantalla leía la URL | Pie · `Footer.jsx` | [1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) · [4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) | Alta | **D3 · Opción A:** el `alt` describe lo que dibuja cada icono: «Newsletter por correo», «RSS», «Fotos» y «Vídeos». No se inventan redes reales porque todos llevan a `example.com` | Corregida |  |
| 4.2 | Anuncio con texto dentro de la imagen y sin `alt` | Portada · `Home.jsx` | 1.1.1 | Media | `alt` que transcribe el texto: «Hoteles Brisa. Escapadas junto al mar desde 49 €. Reserva ya» (T3) | Corregida |  |
| 4.3 | Icono del tiempo sin `alt`; el texto solo dice «18 °C» | Cabecera · `Masthead.jsx` | 1.1.1 | Baja | `alt="Soleado"` (T2) | Corregida |  |
| 4.4 | Fotos de noticias con `alt` inútil (`alquiler.jpg`, `imagen`, `foto`) o sin `alt`: noticia principal, «Más noticias» ×3, «Lo último» ×6, carrusel ×4 y foto del artículo | Portada, artículo · `Home.jsx`, `Carousel.jsx`, `Article.jsx` | 1.1.1 | Media | **D1 · Opción A, según su función:** las miniaturas junto a su titular llevan `alt=""`; el carrusel lleva «Galería: [título]»; la foto del artículo lleva el borrador «Delegados en la sesión de clausura de la cumbre del clima» (cambiado a «Delegaciones…» en el Checkpoint 3, fila 3.4) (campo `imageAlt` en `articles.js`) | Corregida (borradores pendientes de validar con fotos reales; las otras 9 noticias no tienen `imageAlt`) |  |
| 4.5 | Retratos de opinión con un `alt` larguísimo, que repetía el nombre visible e inventaba detalles (la misma camisa azul en los 4) | Portada · `Home.jsx` | 1.1.1 | Baja | **D2 · Opción A:** `alt=""`, porque el nombre ya está escrito al lado | Corregida |  |
| 4.6 | Imágenes decorativas sin `alt` (el lector de pantalla las anunciaba): Juegos, podcast, pop-up, foto del menú desplegable y foto de la redacción | Portada, menú, pop-up, Contacto | 1.1.1 | Baja | `alt=""` (T1) | Corregida |  |
| 4.7 | Gráfico de emisiones sin nombre ni datos en texto: los valores solo existían como altura de las barras | Portada · `EmissionsChart.jsx` | 1.1.1 | Alta | **D4 · Opción A:** `<svg role="img" aria-label="Gráfico de barras: emisiones mundiales de 2015 a 2026…">` y una tabla desplegable con `<details>`, «Ver los datos del gráfico» (Año · Emisiones, con 2026 marcado como previsión) | Corregida (falta la unidad: la fuente no la indica) | <em>Antes</em><br><img src="docs/capturas/cp1-grafico-antes.png" alt="Antes: gráfico solo con barras, sin datos" width="120"><br><em>Después</em><br><img src="docs/capturas/cp4-tabla-despues.png" alt="Después: gráfico con tabla de datos desplegada" width="120"> |
| 4.8 | Mapa del artículo con `alt="mapa.png"`, leyenda de dos cuadrados sin texto y, desde el Checkpoint 1, colores de la leyenda distintos de los del mapa | Artículo · `Article.jsx`, `public/img/mapa.svg` | 1.1.1 | Alta | **D5 · Opción A:** `alt="Mapa de seis regiones: cuatro en rojo y dos en verde"`; leyenda con texto («Más afectadas por el aumento de la temperatura» · «Han reducido sus emisiones»); colores del mapa igualados a la leyenda (#c62828 y #2e7d32; el rojo claro sin explicar pasa a rojo) | Corregida | <em>Antes</em><br><img src="docs/capturas/cp4-mapa-antes.png" alt="Antes: mapa rojo y verde con leyenda de dos cuadrados sin texto" width="120"><br><em>Después</em><br><img src="docs/capturas/cp4-mapa-despues.png" alt="Después: regiones rayadas y leyenda con texto" width="120"> |
| 4.9 | CAPTCHA sin `alt` | Contacto · `Contact.jsx` | 1.1.1 (excepción CAPTCHA) | Alta | **D6 · Opción A:** `alt` que explica qué es y qué hacer, sin revelar el código. En el Checkpoint 6 (fila 6.9) se quitó el CAPTCHA y se sustituyó por un campo trampa oculto | Resuelta en el Checkpoint 6 |  |
| 4.10 | Mapa de la redacción sin `alt` | Contacto · `Contact.jsx` | 1.1.1 | Baja | `alt="Mapa de la zona con un marcador en la redacción, en Calle Ficticia, 123"`; la dirección completa ya está escrita (T4) | Corregida |  |
| 4.11 | Botones con solo un icono y sin nombre: Buscar, Compartir, Guardar, Reproducir episodio y Volumen | Cabecera, artículo, podcast | 1.1.1 · 4.1.2 | Media | `aria-label` en el botón y `aria-hidden="true"` en el `<svg>` (T5) | Corregida |  |
| 4.12 | Iconos de Menú y Regalar sin nombre; además son `<div>`, no botones | `TopBar.jsx:11`, `Article.jsx:21` | 1.1.1 · 4.1.2 · 2.1.1 | Media | Corregido en el Checkpoint 5 (fila 5.1): ahora son `<button>` con nombre («Menú» y «Regalar este artículo») | Corregida |  |
| 4.13 | El mapa del artículo transmite la información solo con rojo o verde (la leyenda ya tiene texto, pero las regiones no) | Artículo | [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) | Media | Corregido en la revisión de «1. Perceptible» (fila P.2): rayado en las regiones afectadas | Corregida |  |

**Verificación:** `npm run build` correcto. Un script en el navegador confirmó en las 3 páginas que no queda ninguna `img` sin `alt` (17 decorativas en la portada), que no hay botones ni enlaces sin nombre, que el gráfico tiene `role="img"` y tabla, y que la leyenda del mapa tiene texto. El mapa y la leyenda se revisaron a ojo y coinciden. **Pendiente de hacer a mano:** WAVE o Web Developer (Display Alt Attributes), recorrer la página con VoiceOver, revisar la página con las imágenes desactivadas y **validar personalmente cada borrador de `alt`**.

**IA vs. criterio:** Claude inventarió las 19 imágenes problemáticas, clasificó cada una como informativa o decorativa según su contexto y redactó borradores de `alt`. Avisó de que las fotos de picsum son aleatorias y de que no se pueden describir. También detectó que la leyenda del mapa había dejado de coincidir con el mapa por un cambio suyo del Checkpoint 1. Acepté todas las recomendadas: D1–D6 en la opción A y T1–T5. Decisiones que dependen de mi criterio: considerar decorativas la foto de la redacción y los retratos, los nombres genéricos de las redes sociales, el texto del CAPTCHA y la unidad del gráfico, que sigue sin definir.

### Checkpoint 5 · Interactividad

**Qué revisar**

- Foco visible en todos los elementos interactivos. ([2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible))
- Un orden de foco lógico, que siga el orden visual. ([2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order))
- Botones y enlaces de verdad (`<button>`, `<a href>`), con un nombre accesible. ([4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value))
- El contenido que se mueve se puede pausar. ([2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide))

**Herramientas:** la tecla Tab, taba11y y axe.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| 5.1 | 14 botones hechos con `<div>`: Menú, cerrar el menú lateral, «IR», flechas y puntos del carrusel, ▶ y ? de Juegos, Regalar, «Continuar», cerrar y «Quiero recibirla» del pop-up, «Rechazar» y «Aceptar» de cookies, **«Enviar» y «Borrar» del formulario** | `TopBar`, `Carousel`, `Home`, `Article`, `NewsletterPopup`, `CookieBanner`, `Contact` | [2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard) · [4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) | Crítica | `<button type="button">` con un reset de CSS para que se vean igual; nombre accesible donde solo había un icono («Menú» con `aria-expanded`, «Cerrar menú», «Foto anterior/siguiente», «Ver foto N de 4» con `aria-current`, «Jugar», «Ayuda», «Regalar este artículo», «Cerrar») (T1, T5) | Corregida |  |
| 5.2 | Unos 30 «enlaces» sin `href`: titular y foto de la noticia principal, «Más noticias», «Leer más» ×6, opinión ×4, logo, «Portada» en las migas, «Contacto» del menú y «Suscríbete». Con teclado no se podía abrir ninguna noticia ni llegar a Contacto | `Home.jsx`, `Masthead.jsx`, `Article.jsx`, `NavBar.jsx`, `TopBar.jsx` | [1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) · 2.1.1 · 4.1.2 | Crítica | **D3 · Opción B, «enlace estirado»:** el titular es un `<a href="#/articulo/…">` que cubre toda la tarjeta (un solo Tab por noticia; «Leer más» queda solo como elemento visual). La foto principal enlaza, pero fuera del orden de Tab. Logo, «Portada» y «Contacto» con `href` reales; «Suscríbete» con `href="#"`, porque la página no existe (T2) | Corregida |  |
| 5.3 | Secciones del menú (España, Internacional…): `span` cuyo desplegable solo se abría al pasar el ratón | `NavBar.jsx` | 2.1.1 · 4.1.2 | Alta | **D4 · Opción A:** botones con `aria-expanded` que abren el desplegable con clic, Intro o Espacio (y con el ratón, como antes), y Esc lo cierra | Corregida (los elementos del desplegable siguen sin destino: esas páginas no existen) |  |
| 5.4 | Foco invisible en toda la web: `*:focus { outline: none; }` | `styles.css:2` | [2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible) | Crítica | **D1 · Opción A:** `:focus-visible` con un doble anillo, negro por dentro y blanco por fuera (`box-shadow`), que se ve sobre fondos claros, oscuros y fotos; solo aparece al navegar con teclado | Corregida | <em>Antes</em><br><img src="docs/capturas/cp5-foco-antes.png" alt="Antes: Iniciar sesión con el foco pero sin ninguna indicación" width="120"><br><em>Después</em><br><img src="docs/capturas/cp5-foco-despues.png" alt="Después: doble anillo negro y blanco alrededor de Iniciar sesión" width="120"> |
| 5.5 | Orden de foco alterado con `tabIndex="1"` y `"3"`: el enlace de salto era el tercer elemento | `TopBar.jsx:29-30` | [2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order) · [2.4.1](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks) | Alta | Se quitan los `tabIndex` positivos: el enlace de salto pasa a ser el primero (T3) | Corregida |  |
| 5.6 | Al cambiar de página el foco se quedaba en el enlace pulsado, fuera del contenido nuevo | `App.jsx` | 2.4.3 | Media | Al cambiar de ruta, el foco va a `<main id="contenido">` (sin anillo, porque no es un control) (T3) | Corregida |  |
| 5.7 | Enlaces que no se distinguen del texto: «política de privacidad» (1,12:1 frente al texto, sin subrayado) y la línea legal del pie (mismo color que el texto) | `Contact.jsx:118`, `Footer.jsx:32` | [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) | Media | **D2 · Opción A:** siempre subrayados los enlaces dentro de un texto, «Leer más» y «Comentarios»; titulares, menú y columnas del pie se subrayan al pasar el ratón o con el foco | Corregida | <em>Antes</em><br><img src="docs/capturas/cp5-enlaces-antes.png" alt="Antes: enlaces legales del pie del mismo color que el texto" width="120"><br><em>Después</em><br><img src="docs/capturas/cp5-enlaces-despues.png" alt="Después: enlaces legales subrayados" width="120"> |
| 5.8 | Contenido en movimiento sin pausa: el ticker se desplazaba sin fin, el carrusel cambiaba solo cada 3,5 s y el punto «EN VIVO» parpadeaba | `Ticker.jsx`, `Carousel.jsx`, `styles.css` | [2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) | Alta | **D5 · Opción A:** botón «Pausar/Reanudar» en el ticker y en el carrusel; los dos se detienen con el ratón o el foco encima y no se mueven si está activado «reducir movimiento»; el punto «EN VIVO» queda fijo | Corregida | <em>Después</em><br><img src="docs/capturas/cp5-ticker-despues.png" alt="Después: ticker con botón Pausar" width="120"> |
| 5.9 | 5 enlaces abrían una pestaña nueva sin avisar (4 iconos sociales y «política de privacidad») | `Footer.jsx`, `Contact.jsx` | Técnica [G201](https://www.w3.org/WAI/WCAG22/Techniques/general/G201) | Baja | **D6 · Opción A:** se abren en la misma pestaña (sin `target="_blank"`) | Corregida |  |
| 5.10 | Ediciones ESPAÑA, AMÉRICA y ENGLISH con cursor de mano, pero sin ninguna función | `TopBar.jsx`, `styles.css` | 4.1.2 | Baja | Se quita el cursor de mano para que no parezcan controles (T4). Que funcionen sería una funcionalidad nueva | Corregida en parte |  |
| 5.11 | «aquí» del banner de cookies: subrayado como un enlace, pero sin `href` ni acción. No se detectó en la Fase 1 | `CookieBanner.jsx` | 1.3.1 · 2.1.1 | Media | Corregido en el Checkpoint 3 (fila 3.7): se quitó el falso enlace y se reescribió la frase | Corregida |  |
| 5.12 | El pop-up y el banner de cookies no se comportan como diálogos: el foco no entra al abrirse, se escapa con Tab y Esc no los cierra | `NewsletterPopup.jsx`, `CookieBanner.jsx` | 2.4.3 · 2.1.2 | Alta | Corregido en los Checkpoints 7 y 8 (filas 7.2 y 7.4): el pop-up es un `<dialog>` modal y el banner de cookies es una barra normal arriba | Corregida |  |

**Orden de tabulación (portada, antes → después):**

```
ANTES (39 paradas)                      DESPUÉS (81 paradas)
1 Iniciar sesión (tabindex 1)           1 Saltar al contenido principal
2 Suscríbete (tabindex 3)               2 Menú
3 Saltar al contenido principal         3 Buscar
4 Buscar                                4 Suscríbete · 5 Iniciar sesión
5 Reproducir episodio                   6 La Crónica Diaria (logo)
6 Volumen                               7-16 España … Juegos (botones del menú)
7… enlaces del pie                      17 Contacto · 18 Pausar (ticker)
(ninguna noticia, ni el menú,           19… noticias una a una, carrusel (Pausar,
 ni el carrusel)                            flechas, puntos), opinión, juegos, podcast, pie
```

**Verificación:** `npm run build` correcto. Un script en el navegador confirmó en las 3 páginas: 0 `<a>` sin `href`, 0 controles sin nombre, 0 `tabindex` positivos y 0 `target="_blank"`, con el enlace de salto como primer elemento. Con el Tab real del navegador integrado se comprobó que, al abrir un artículo, el foco va a `<main>`, que el siguiente Tab llega a «Portada» y que el doble anillo se ve. También que un clic en la noticia principal (enlace estirado) abre el artículo. **Pendiente de hacer a mano:** tabular las 3 páginas enteras (también con Mayús+Tab), abrir y cerrar el menú con Intro y Esc, pausar el carrusel con teclado, enviar el formulario con Intro, el rotor de VoiceOver (enlaces y botones) y la prueba con «reducir movimiento» activado.

**IA vs. criterio:** Claude inventarió unos 45 controles falsos en el código, calculó el orden de tabulación real y detectó que el enlace de salto había quedado tercero por los `tabIndex` positivos. Propuso 6 decisiones con opciones y 5 arreglos técnicos, y acepté todas las recomendadas: D1 A, D2 A, D3 B, D4 A, D5 A, D6 A y T1–T5. Decisiones menores que tomó Claude y que conviene revisar: los nombres «Jugar» y «Ayuda» de los botones de Juegos, el punto «EN VIVO» en rojo #c62828 y los `href="#"` de «Suscríbete» e «Iniciar sesión». Claude reconoció que no vio el «aquí» falso de las cookies en la Fase 1.

### Checkpoint 6 · Formularios

**Qué revisar**

- Cada campo tiene una etiqueta visible y asociada (`label` + `for`/`id`). ([1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships), [3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions))
- Los campos obligatorios y los formatos se explican antes de rellenar.
- Errores en texto, junto al campo y con una indicación de cómo corregirlos. ([3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification), [3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion))
- Grupos de opciones con `fieldset` y `legend`. `autocomplete` en los datos personales. ([1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose))
- Sin límites de tiempo, o que se puedan ampliar. ([2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable))

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| 6.1 | Ningún campo tenía etiqueta asociada (0 de 11): solo placeholders; «Teléfono» era un `<label>` sin `for`, y «Documento» apuntaba a `dni` mientras el campo tenía un `id="telefono"` duplicado | Contacto · `Contact.jsx` | [1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) · [3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions) · [4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) | Crítica | **D1 · Opción A:** `<label for>` visible encima de cada campo (13 px); el placeholder solo queda como ejemplo (`nombre@ejemplo.com`, `12345678Z`); se corrige el `id` duplicado (T2) | Corregida | <em>Antes</em><br><img src="docs/capturas/cp6-form-antes.png" alt="Antes: formulario solo con placeholders" width="120"><br><em>Después</em><br><img src="docs/capturas/cp6-form-despues.png" alt="Después: etiquetas visibles, obligatorio y ayudas de formato" width="120"> |
| 6.2 | Radios de «¿Cómo prefieres que te contactemos?» sin grupo ni etiquetas | Contacto | 1.3.1 | Media | `<fieldset>` + `<legend>` y cada opción dentro de su `<label>` (T3) | Corregida |  |
| 6.3 | `autocomplete="off"` a propósito en Nombre, Apellidos y Email; Teléfono sin `autocomplete`; Email y Teléfono con `type="text"` | Contacto | [1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose) | Media | `given-name`, `family-name`, `email` y `tel`; `type="email"` y `type="tel"` (T4) | Corregida |  |
| 6.4 | Errores: solo «Error en el formulario», sin decir qué falla, sin anunciarse y sin mover el foco; los campos con error solo cambiaban el borde a rojo | Contacto | [3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification) · [3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion) · [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) | Crítica | **D3 · Opción A:** caja «Hay N errores en el formulario» con una lista de enlaces a cada campo; el foco salta a la caja al enviar; mensaje bajo cada campo (⚠ en rojo #c62828) con `aria-invalid` y `aria-describedby`. Los textos de los mensajes son borradores de Claude | Corregida | <em>Antes</em><br><img src="docs/capturas/cp6-errores-antes.png" alt="Antes: solo el mensaje Error en el formulario" width="120"><br><em>Después</em><br><img src="docs/capturas/cp6-errores-despues.png" alt="Después: caja con 6 errores enlazados y mensaje bajo cada campo" width="120"> |
| 6.5 | Obligatorios mal explicados: «Los campos en rojo son obligatorios», pero ninguno era rojo; Documento, Mensaje y la casilla eran obligatorios sin avisar | `Contact.jsx:59` | 3.3.2 · 1.4.1 | Alta | **D2 · Opción A:** «(obligatorio)» en la etiqueta de cada campo obligatorio, `required`, y la introducción reescrita | Corregida |  |
| 6.6 | Formatos sin explicar antes de rellenar: Teléfono (9 cifras), Documento (8 cifras + letra), Fecha, Mensaje (50 caracteres como mínimo) y Archivo (5 MB) | Contacto | 3.3.2 | Media | Texto de ayuda bajo cada etiqueta, asociado con `aria-describedby` (T5) | Corregida |  |
| 6.7 | El formulario se borraba entero cada 120 segundos sin avisar | `Contact.jsx` (temporizador) | [2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) | Crítica | **D4 · Opción A:** se quita el límite de tiempo, el contador y la frase «Tienes un tiempo limitado» | Corregida |  |
| 6.8 | Controles falsos que no se podían usar con teclado: desplegable «Motivo», casilla de privacidad y botón de adjuntar (sin `<input type="file">`); no había `<form>` e Intro no enviaba | Contacto | [2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard) · 4.1.2 | Crítica | **D5 · Opción A:** `<select>` nativo; `<input type="checkbox">` y `<input type="file">` con su etiqueta (T6); `<form noValidate>` con «Enviar» como `type="submit"` (T1) | Corregida |  |
| 6.9 | CAPTCHA en imagen sin alternativa que no dependa de la vista (y el código ni siquiera comprobaba lo escrito) | Contacto | [1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) | Alta | **D6 · Opción B:** se quita el CAPTCHA y se añade un «campo trampa» oculto contra el spam, que no exige nada a las personas | Corregida |  |
| 6.10 | Envío correcto comunicado solo con un «✓» | `Contact.jsx` | [4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages) · 1.1.1 | Media | Encabezado «Mensaje enviado» y el texto «Gracias por escribirnos. La redacción revisará tu mensaje.» (borrador); el foco va al encabezado; el ✓ queda como decoración (T7) | Corregida |  |
| 6.11 | «Borrar», con el mismo estilo que «Enviar», borraba todo sin confirmar | Contacto | (buena práctica) | Baja | **D7 · Opción A:** estilo secundario (fondo blanco, borde y texto azul #3d6a87, 5,82:1) | Corregida |  |
| 6.12 | El banner de cookies, fijo abajo, tapa el final del formulario y puede ocultar el campo con el foco | Contacto (y toda la web) | [2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum) | Media | Corregido en los Checkpoints 7 y 8 (fila 7.4): el banner ya no es fijo y no tapa nada | Corregida |  |

**Verificación:** `npm run build` correcto. Un script en el navegador confirmó que los 13 controles tienen etiqueta asociada, que no hay `id` duplicados, el `autocomplete` y las ayudas con `aria-describedby`. Al enviar vacío aparece «Hay 6 errores en el formulario», el foco va a la caja, los 6 campos quedan con `aria-invalid` y su mensaje asociado, y el primer enlace lleva el foco al campo sin cambiar de página. Un envío correcto (con `requestSubmit`, equivalente a pulsar Intro) muestra «Mensaje enviado» con el foco en el encabezado. **Pendiente de hacer a mano:** recorrer el formulario solo con teclado, enviarlo con VoiceOver (qué lee en el resumen y en cada campo), probar el autorrelleno del navegador y validar los textos de los mensajes.

**IA vs. criterio:** Claude analizó campo por campo y detectó también problemas que no se veían a simple vista: el `id` duplicado, el `autocomplete="off"` puesto a propósito, el borrado silencioso cada 120 s y un CAPTCHA que no comprobaba nada. Propuso 7 decisiones con opciones y 7 arreglos técnicos, y acepté todas las recomendadas: D1 A, D2 A, D3 A, D4 A, D5 A, D6 B, D7 A y T1–T7. Para revisar con criterio propio: los textos de los mensajes de error y de envío, que son borradores, y si la validación debería ser más flexible (aceptar el DNI en minúscula o el teléfono con espacios). Claude dejó fuera esto último a propósito para no ampliar el alcance.

### Checkpoints 7 y 8 · Layout, reflujo y navegación con teclado

**Qué revisar**

- Se puede hacer zoom. Al 200 % el texto sigue siendo legible. ([1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text))
- A 320 px de ancho no hay scroll horizontal. ([1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow))
- Objetivos táctiles de al menos 24 × 24 px. ([2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum))
- Todo se puede usar solo con el teclado y sin trampas. ([2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard), [2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap))
- Los menús, modales y pop-ups se abren y se cierran con el teclado (Esc), y el foco vuelve a su sitio.
- Nada fijo tapa el elemento que tiene el foco. ([2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum))

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| 7.1 | Foco visible en los elementos interactivos | Toda la web | [2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible) | — | Ya corregido en el Checkpoint 5 (fila 5.4). Se comprobó de nuevo | Corregida |  |
| 7.2 | Pop-up de newsletter: aparecía a los 6 s sin mover el foco; con él abierto, la página de detrás seguía recibiendo el foco y él no; Esc no lo cerraba, el foco se perdía al cerrarlo, no se anunciaba como diálogo y el email no tenía etiqueta | `NewsletterPopup.jsx` | [2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard) · [2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order) · [4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) · [3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions) | Crítica | **D1 · Opción A:** `<dialog>` nativo con `showModal()` y `aria-labelledby`: el foco entra, lo de detrás queda bloqueado, Esc lo cierra y el navegador devuelve el foco a donde estaba; etiqueta visible «Tu email» con `type="email"` y `autocomplete` | Corregida |  |
| 7.3 | Menú lateral: en el código iba detrás de «Iniciar sesión», así que el foco saltaba a la derecha antes de entrar; el foco no entraba al abrirlo ni volvía a ☰ al cerrarlo, y Esc no lo cerraba | `TopBar.jsx` | 2.4.3 · [1.3.2](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence) · 2.1.1 | Alta | **D2 · Opción A:** el panel va justo después de ☰ en el código; al abrirlo, el foco va a «Cerrar menú»; Esc o cualquier opción lo cierran y devuelven el foco a ☰ (T3) | Corregida |  |
| 7.4 | Banner de cookies fijo abajo: tapaba el elemento con el foco, ocupaba más de media pantalla a 320 px y era lo último al tabular | `CookieBanner.jsx`, `App.jsx`, `styles.css` | [2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum) · 2.4.3 | Alta | **D3 · Opción B:** barra normal arriba del todo (sin `position: fixed`), justo después del enlace de salto: nunca tapa el contenido y «Rechazar» queda a 2 Tabs del principio | Corregida | <em>Antes</em><br><img src="docs/capturas/cp7-cookies-antes.png" alt="Antes: a 375 px el banner fijo de cookies tapa media pantalla" width="120"><br><em>Después</em><br><img src="docs/capturas/cp7-cookies-despues.png" alt="Después: barra de cookies arriba, sin tapar el contenido" width="120"> |
| 7.5 | Zoom bloqueado en el móvil: `maximum-scale=1, user-scalable=no` y `width=1200` | `index.html:5` | [1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text) | Crítica | `<meta name="viewport" content="width=device-width, initial-scale=1">` (T1) | Corregida |  |
| 7.6 | Sin reflujo: a 320 px el documento medía 1200 px de ancho (`body { min-width: 1200px }`, `.app` de 1200 px, columnas fijas, artículo de 700 px, Contacto de 1000 px y anuncio de 970 px) | `styles.css` | [1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow) | Crítica | **D4 · Opción A, diseño adaptable:** anchos máximos en lugar de fijos; corte a 900 px (portada a 2 columnas, «Lo último» y pie a 3) y a 600 px (una columna, cabecera centrada, logo más pequeño); el SVG del gráfico y el anuncio se ajustan al ancho; `min-width: 0` en las rejillas para que los textos largos no las ensanchen | Corregida (el diseño en móvil es nuevo: pendiente de revisarlo con criterio propio) | <em>Antes</em><br><img src="docs/capturas/cp7-reflujo-antes.png" alt="Antes: a 375 px el diseño de 1200 px queda cortado" width="120"><br><em>Después</em><br><img src="docs/capturas/cp7-reflujo-despues.png" alt="Después: diseño a una columna que cabe en la pantalla" width="120"> |
| 7.7 | Controles demasiado pequeños: puntos del carrusel de 7 × 7 px separados 6 px; enlaces del pie de 15 px de alto separados 6 px; iconos de compartir de 20 px | `Carousel`, `Footer`, `Article` | [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) | Media | Área de clic de 24 × 24 px en los puntos, con el punto visible de 7 px; botones de compartir de 24 px; enlaces del pie con 25 px de alto (T2) | Corregida |  |
| 7.8 | Trampas de teclado | — | [2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap) | — | No se encontró ninguna | Sin barrera |  |

**Verificación:** `npm run build` correcto. En el navegador:

- **Reflujo:** a 320 px de ancho, el documento mide 320 px en las 3 páginas (antes, 1200). A 768 px mide 768 px, con 2 columnas.
- **Escritorio:** se mantiene el diseño anterior, con la barra de cookies arriba.
- **Menú ☰:** con eventos simulados, el foco va a «Cerrar menú» al abrirlo, y Esc lo cierra y devuelve el foco a ☰.
- **Pop-up:** se abre como modal (`:modal`) con el foco dentro, y al cerrarlo el foco vuelve a la noticia que lo tenía.
- **Puntos del carrusel:** miden 24 px.

Durante la medición se detectó y corrigió que «Lo más leído» ensanchaba la columna hasta 974 px. **Pendiente de hacer a mano:** zoom real al 200 %, prueba en un móvil de verdad (ampliar con los dedos y girar la pantalla), recorrido completo con el Tab real, y revisar el diseño en móvil.

**IA vs. criterio:** Claude comprobó que el foco visible ya estaba resuelto, encontró las dos rupturas del orden de foco (menú lateral y pop-up) y midió el ancho real a 320 px y el tamaño de cada control. Avisó de que el reflujo era el cambio más grande del proyecto y ofreció opciones de alcance. Acepté todas las recomendadas: D1 A, D2 A, D3 B, D4 A y T1–T3. Decisiones de diseño que conviene revisar: la barra de cookies arriba en lugar de fija abajo, y cómo se ve la portada en móvil (cabecera en varias líneas, menú de secciones en 3 filas, tamaño del logo).

### Revisión adicional · 1. Perceptible (nivel A)

Revisión de las 9 casillas de «1. Perceptible» del nivel A de CHECKLIST.md, hecha después de los 7 checkpoints del curso.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| P.1 | Barra de mercados: si el valor subía o bajaba solo se distinguía por el color verde o rojo (sin signo ni flecha) | Portada · `Home.jsx` | [1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) | Alta | **D1 · Opción A:** flecha ▲/▼ (oculta a los lectores de pantalla con `aria-hidden`) y signo +/−, que se lee como «más» o «menos»: «▲ +0,84 %», «▼ −0,32 %» | Corregida | <em>Antes</em><br><img src="docs/capturas/p1-mercados-antes.png" alt="Antes: subidas y bajadas solo en verde o rojo" width="120"><br><em>Después</em><br><img src="docs/capturas/p1-mercados-despues.png" alt="Después: flecha y signo más o menos" width="120"> |
| P.2 | Mapa del artículo: para saber qué región es cuál había que distinguir rojo de verde | `public/img/mapa.svg`, `styles.css` (`.sw.red`) | 1.4.1 | Alta | **D2 · Opción A:** rayado diagonal oscuro (`<pattern>` del SVG) en las 4 regiones «más afectadas» y en su cuadrado de la leyenda; las verdes quedan lisas | Corregida | <em>Antes</em><br><img src="docs/capturas/cp4-mapa-antes.png" alt="Antes: regiones solo rojas o verdes" width="120"><br><em>Después</em><br><img src="docs/capturas/cp4-mapa-despues.png" alt="Después: regiones afectadas rayadas" width="120"> |
| P.3 | Gráfico de emisiones: la barra de previsión solo se distinguía por el color (la tabla ya decía «previsión») | `EmissionsChart.jsx`, `styles.css` (`.legend-prevision`) | 1.4.1 | Media | **D3 · Opción A:** rayado diagonal en la barra de 2026 y en el cuadrado «Previsión» de la leyenda | Corregida | <em>Antes</em><br><img src="docs/capturas/cp1-grafico-antes.png" alt="Antes: previsión solo en otro color" width="120"><br><em>Después</em><br><img src="docs/capturas/cp1-grafico-despues.png" alt="Después: barra de previsión rayada" width="120"> |
| P.4 | El ticker duplica sus 5 titulares para que la animación sea continua, y un lector de pantalla los leía dos veces | `Ticker.jsx` | [1.3.2](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence) | Media | La segunda copia lleva `aria-hidden="true"`; visualmente no cambia nada (T1) | Corregida |  |
| P.5 | El «●» de «● EN DIRECTO» podía leerse como «círculo negro» | `Ticker.jsx` | [1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content) | Baja | `<span aria-hidden="true">` (T2) | Corregida |  |
| P.6 | Las migas del artículo eran un texto suelto («Portada › EN VIVO») | `Article.jsx` | [1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) | Baja | `<nav aria-label="Migas de pan">` con una lista `<ol>`; el separador › se genera con CSS y no se lee (T3) | Corregida |  |
| P.7 | Podcast «El podcast de la mañana» (episodio 214): «Sin transcripción disponible»; además, el reproductor no tiene audio y los botones no hacen nada | Portada · `Home.jsx` | [1.2.1](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded) | Alta | **D4 · Opción B:** sin cambios de código. Es una tarea de contenido: la redacción tiene que aportar la transcripción real (no se inventa) y publicar un reproductor que funcione | Pendiente |  |
| P.8 | Casillas que se cumplen o no aplican: 1.1.1 (Checkpoint 4), 1.3.3 (Checkpoint 3); sin vídeos (1.2.2 y 1.2.3 no aplican) ni audio automático (1.4.2 no aplica) | Toda la web | [1.2.2](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded) · [1.2.3](https://www.w3.org/WAI/WCAG22/Understanding/audio-description-or-media-alternative-prerecorded) · [1.4.2](https://www.w3.org/WAI/WCAG22/Understanding/audio-control) | — | — | Sin barrera |  |

**Verificación:** `npm run build` correcto. En el navegador se comprobó:
- Los 5 valores de la barra de mercados muestran flecha y signo.
- 5 elementos del ticker quedan ocultos a los lectores de pantalla y 5 visibles (antes se leían 10).
- La barra de 2026 usa el patrón rayado.
- Las migas están en una `<nav>` con su `aria-label`.
- El mapa y el gráfico se revisaron a ojo: el rayado se ve y coincide con la leyenda.

**Pendiente de hacer a mano:** la emulación de daltonismo de Chrome DevTools (deuteranopia, protanopia y acromatopsia) y la lectura con VoiceOver de la barra de mercados y del ticker.

**IA vs. criterio:** Claude revisó las 9 casillas, detectó que el ticker se leía dos veces y comprobó que el texto de una subida y el de una bajada eran idénticos. Propuso rayados para el mapa y el gráfico. Se negó a inventar la transcripción del podcast porque el audio no existe, y recomendó dejarla como tarea de contenido. Acepté todas las recomendadas: D1 A, D2 A, D3 A, D4 B y T1–T3. Claude añadió «(rayada)» a la leyenda del gráfico sin que se hubiera aprobado y lo revirtió antes de terminar.

### Revisión adicional · 2. Operable (nivel A)

Revisión de las 14 casillas de «2. Operable» del nivel A de CHECKLIST.md, hecha después de los 7 checkpoints del curso.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| O.1 | Desplegable del menú de secciones: si se abría pasando el ratón, Esc solo lo cerraba cuando el foco estaba dentro del menú, así que no se podía cerrar sin mover el puntero | `NavBar.jsx` | [1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus) (AA; no es de «2. Operable», salió en esta revisión) | Baja | Mientras el desplegable está abierto, Esc lo cierra esté donde esté el foco (escucha de teclado en el documento, solo mientras está abierto) | Corregida |
| O.2 | Las 14 casillas se cumplen o no aplican, gracias a los checkpoints anteriores: teclado (2.1.1), sin trampas (2.1.2), sin límite de tiempo (2.2.1), pausa del movimiento (2.2.2), sin destellos (2.3.1), enlace de salto como primer elemento (2.4.1), título único (2.4.2), orden de foco sin `tabindex` positivos (2.4.3), enlaces descriptivos (2.4.4), acciones al soltar (2.5.2) y nombre accesible que contiene el texto visible (2.5.3). No aplican 2.1.4, 2.5.1 ni 2.5.4 | Toda la web | [2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard) · [2.4.1](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks) · [2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled) · [2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order) · [2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) | — | — | Sin barrera |
| O.3 | Enlaces del pie, «Suscríbete», «Iniciar sesión» y «Comentarios» apuntan a `#`: el texto es claro, pero esas páginas no existen | `Footer.jsx`, `TopBar.jsx`, `Article.jsx` | [2.4.4](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context) | Baja | Sin cambios: falta crear las páginas (es contenido, no una barrera de código) | Pendiente (contenido) |

**Verificación:** `npm run build` correcto. En las 3 páginas se comprobó que el enlace de salto es el primer elemento, que cada página tiene su título, que no hay `tabindex` positivos y que ningún control tiene un `aria-label` que no contenga su texto visible. Una búsqueda en el código confirmó que todos los controladores de clic están en `<button>` o `<a href>`. Desplegable: con eventos simulados, se abre al pasar el ratón y se cierra con Esc aunque el foco esté en una noticia; también se cierra con Esc desde el propio menú. **Pendiente de hacer a mano:** recorrido completo con el Tab real y VoiceOver; abrir el desplegable con el ratón y pulsar Esc sin moverlo. Limpieza menor: la regla `@keyframes blink` ya no la usa nada.

**IA vs. criterio:** Claude comprobó una a una las 14 casillas y confirmó que los checkpoints anteriores ya las cubrían. En la revisión encontró un fallo de otra sección (1.4.13), y decidí corregirlo.

### Revisión adicional · 4. Robusto (nivel A)

Revisión de la casilla de «4. Robusto» del nivel A de CHECKLIST.md. Con ella termina la revisión de las 4 secciones del nivel A.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado |
|---|---|---|---|---|---|---|
| R.1 | Nombre, rol y valor de los controles en las 3 páginas: 0 controles visibles sin nombre, 0 `id` duplicados, 0 referencias ARIA rotas y 0 elementos con `aria-hidden` que reciban el foco. Los estados se exponen (`aria-expanded`, `aria-current`, `aria-invalid`) | Toda la web | [4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value) | — | — | Sin barrera |
| R.2 | Las subsecciones del desplegable (Política, Sociedad…) tenían cursor de mano y parecían enlaces, pero eran `<span>` sin destino | `NavBar.jsx`, `styles.css` (`.mega-link`) | 4.1.2 · [1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships) | Baja | **D1 · Opción A:** lista `<ul>` de texto, sin cursor de mano (esas páginas no existen) | Corregida |
| R.3 | La edición actual (ESPAÑA) solo se indicaba con negrita | `TopBar.jsx` | 1.3.1 | Baja | **D2 · Opción A:** texto oculto «(edición actual)» para lectores de pantalla (`.sr-only`); visualmente no cambia | Corregida |
| R.4 | Botones con rol y nombre correctos pero sin función (es un prototipo): Reproducir y Volumen del podcast, Jugar y Ayuda, Compartir, Guardar y Regalar, «IR» del buscador | `Home.jsx`, `Article.jsx`, `TopBar.jsx` | 4.1.2 (no lo incumplen) | Baja | **D3 · Opción A:** sin cambios; pendiente de programar su función (si «Guardar» funciona, debe llevar `aria-pressed`) | Pendiente (funcionalidad) |

**Verificación:** `npm run build` correcto. Un script en el navegador hizo las comprobaciones de la fila R.1 en las 3 páginas. También confirmó que el desplegable muestra una `<ul>` con 4 elementos sin cursor de mano, y que el texto accesible de la edición es «ESPAÑA (edición actual)» sin que cambie el aspecto. **Pendiente de hacer a mano:** VoiceOver o NVDA (cómo anuncia cada control) y pasar el validador HTML del W3C.

**IA vs. criterio:** Claude comprobó automáticamente nombres, `id` y referencias ARIA, y señaló dos detalles menores y los botones sin función. Recomendó no desactivar esos botones con `disabled`, porque desaparecerían del orden de Tab sin explicación. Acepté todas las recomendadas: D1 A, D2 A y D3 A.

### Revisión adicional · Animación

Revisión de la sección «Animación» de la guía rápida de CHECKLIST.md.

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| AN.1 | Con el ticker parado (al pulsar «Pausar» o con «reducir movimiento» activado) solo se veían 3 de los 5 titulares en una pantalla de 1031 px (como mucho 1 a 320 px); el resto quedaba oculto por `overflow: hidden` | `Ticker.jsx`, `styles.css` (`.ticker-static`) | [2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide) | Media | **D1 · Opción A:** al pararlo, el ticker muestra los 5 titulares fijos (sin duplicar), ocupando las líneas que haga falta; «Reanudar» vuelve al movimiento | Corregida | <em>Después</em><br><img src="docs/capturas/an1-ticker-despues.png" alt="Después: ticker pausado con los 5 titulares a la vista" width="120"> |
| AN.2 | El ticker y el carrusel solo comprobaban «reducir movimiento» al cargar la página | `Ticker.jsx`, `Carousel.jsx` | [2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) (AAA) | Baja | Arrancan parados si el ajuste está activo, y escuchan el evento `change` para pararse si se activa con la página abierta (T1) | Corregida |  |
| AN.3 | Regla `@keyframes blink` sin usar desde que el punto «EN VIVO» dejó de parpadear | `styles.css` | — | — | Eliminada (limpieza, T2) | Corregida |  |
| AN.4 | Sin destellos (2.3.1) y sin vídeo de fondo (no aplica) | Toda la web | [2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold) | — | — | Sin barrera |  |

**Verificación:** `npm run build` correcto. En el navegador, al pulsar «Pausar» el ticker pasa de 10 elementos (5 + 5 duplicados) a 5, los 5 quedan a la vista y la franja crece de 32 a 46 px. «Reanudar» vuelve a la animación con 10 elementos. **Pendiente de hacer a mano:** activar «Reducir movimiento» en el sistema (Mac: Ajustes → Accesibilidad → Pantalla), recargar y comprobar que el ticker y el carrusel arrancan parados con todos los titulares a la vista; activarlo con la página abierta y comprobar que se paran solos. El navegador integrado no permite simular ese ajuste.

**IA vs. criterio:** Claude midió cuántos titulares quedaban a la vista con el ticker parado y detectó que parar el movimiento escondía información. Acepté todas las recomendadas: D1 A, T1 y T2.

### Revisión adicional · Móvil / táctil

Revisión de la sección «Móvil / táctil» de la guía rápida de CHECKLIST.md, con el navegador en modo móvil vertical (375 × 812) y horizontal (812 × 375).

| # | Barrera | Dónde | Criterio WCAG | Gravedad | Corrección | Estado | Captura |
|---|---|---|---|---|---|---|---|
| MT.1 | Orientación: nada la bloquea. En horizontal las 3 páginas se adaptan (812 px de ancho), y el pop-up, que mide más que la pantalla, tiene su propio desplazamiento con el botón visible | Toda la web | [1.3.4](https://www.w3.org/WAI/WCAG22/Understanding/orientation) | — | — | Sin barrera |  |
| MT.2 | Reflujo: el documento mide 375 px en vertical, igual que la pantalla, en las 3 páginas (corregido en los Checkpoints 7 y 8) | Toda la web | [1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow) | — | — | Sin barrera |  |
| MT.3 | Tamaño de los controles: en nivel AA (24 px o espacio suficiente) ya se cumplía; en nivel AAA (44 px), el criterio al que enlaza el CHECKLIST, no llegaban 66 de 73 controles de la portada (menú, secciones, iconos, enlaces del pie, campos…) | `styles.css` | [2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced) (AAA) · [2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) (AA) | Baja | **D1 · Opción A, solo en pantallas táctiles:** bloque `@media (pointer: coarse)` que da un área de pulsación de 44 × 44 px como mínimo a iconos, botones, secciones del menú, enlaces del pie, campos, radios, casilla y botones del pop-up y de las cookies. Con ratón no cambia nada. Los enlaces dentro de una frase quedan exentos | Corregida | <em>Con ratón</em><br><img src="docs/capturas/mt3-raton.png" alt="Con ratón: menú de secciones compacto" width="120"><br><em>Pantalla táctil</em><br><img src="docs/capturas/mt3-tactil.png" alt="En pantalla táctil: secciones con 44 px de alto" width="120"> |
| MT.4 | Espacio para desplazarse: en el móvil cada noticia es un enlace que ocupa todo el ancho, así que casi toda la portada es zona de enlace; quedan libres los márgenes laterales de 20 px | Portada | (buena práctica) | Baja | Sin cambios: deslizar sobre un enlace desplaza sin abrirlo; habría que probarlo con personas con temblor | Pendiente de verificar |  |

**Verificación:** `npm run build` correcto. Con la emulación de móvil táctil (`pointer: coarse` activo), un script midió 0 controles por debajo de 44 × 44 px en portada (59), artículo (54) y Contacto (63), excluidos los enlaces dentro de frases. Las noticias ocupan su tarjeta entera (335 × 211 px), y sigue sin haber desplazamiento horizontal. En escritorio (`pointer: coarse` inactivo) los tamaños no cambian: Menú 22 px, secciones 15 px de alto, puntos 24 px. **Pendiente de hacer a mano:** probarlo en un móvil real (girarlo, pulsar con el dedo y comprobar que el menú y el pie se ven bien con el nuevo espaciado).

**IA vs. criterio:** Claude midió en modo móvil y comprobó que, en nivel AA, las 4 casillas ya se cumplían. Avisó de que el enlace del CHECKLIST apunta al criterio de 44 px (AAA) y de que llegar a él cambiaba el diseño en el móvil. Elegí la opción A, solo en pantallas táctiles. Al medir, Claude detectó 4 controles que se le habían pasado (iconos sociales, logo, «Estilo» y «Portada») y los añadió.

---

## Resumen final

### Limitaciones conocidas

Barreras que quedan sin resolver, a quién afectan y si hay alguna alternativa.

| Barrera | A quién afecta | Alternativa | Prioridad |
|---|---|---|---|
| El podcast no tiene transcripción y su reproductor no reproduce audio (fila P.7, criterio 1.2.1, nivel A) | Personas sordas o con hipoacusia, y quien no puede activar el sonido | Ninguna por ahora: la redacción tiene que publicar la transcripción real | Alta |
| El anuncio «Hoteles Brisa» es una imagen con texto dentro (criterio 1.4.5, nivel AA). Tiene `alt` con el mismo texto, pero no se ha revisado si debería ser texto real | Personas con baja visión que amplían o cambian colores y tipografías | El texto alternativo transcribe el anuncio | Media |
| Enlaces del pie, «Suscríbete», «Iniciar sesión», «Comentarios» y la página de condiciones apuntan a `#` porque esas páginas no existen (fila O.3) | Todo el mundo | Ninguna: hay que crear las páginas | Media |
| Botones del prototipo sin función: reproducir y volumen del podcast, Jugar, Ayuda, Compartir, Guardar, Regalar, «IR» del buscador (fila R.4) | Todo el mundo | Ninguna: hay que programar su función | Media |
| Texto justificado en el resumen principal y en el artículo (fila 3.10, criterio 1.4.8, nivel AAA) | Personas con dislexia; crea huecos entre palabras en el móvil | — | Baja |
| En el móvil casi toda la portada es zona de enlace (fila MT.4) | Personas con temblor que pueden pulsar sin querer al desplazarse | Márgenes laterales de 20 px libres; sin verificar con personas | Baja |
| Criterios AA que el CHECKLIST no cubre y que no se han revisado: espaciado del texto (1.4.12), navegación e identificación coherentes (3.2.3 y 3.2.4), mensajes de estado (4.1.3, solo en parte) | Sin determinar | — | Media |

### Cómo informar de una barrera

> ✏️ **Borrador de Claude: revísalo.**

Abre un *issue* en [el repositorio del proyecto](https://github.com/BrunoPauer/Accesibilidad/issues) y cuéntanos qué intentabas hacer, en qué página, qué ocurrió y qué navegador o tecnología de apoyo usabas. No hace falta que nos digas si tienes una discapacidad.

### Cómo se ha probado

| Navegador | Tecnología de apoyo | Qué se probó | Fecha |
|---|---|---|---|
| Chromium 156 (navegador integrado de Claude Code) | Ninguna | Scripts propios en las 3 páginas: contraste de cada texto, jerarquía de encabezados, landmarks, `alt`, nombres de controles, orden de tabulación, etiquetas del formulario, `id` duplicados y referencias ARIA, tamaño de los controles | 2026-11-29 |
| Chromium 156 | axe-core 4.10.2 (reglas WCAG 2.0, 2.1 y 2.2, niveles A y AA) | Portada, artículo y Contacto: 0 violaciones. Quedan contrastes «por revisar a mano» donde la herramienta no puede calcular el fondo (texto sobre fotos y degradados, textos del gráfico SVG, flechas decorativas) | 2026-11-29 |
| Validador HTML del W3C (Nu) | — | HTML generado de las 3 páginas: 1 error, el favicon `data:` sin codificar (no afecta a la accesibilidad), y 1 aviso informativo de Vite | 2026-11-29 |
| Chromium 156 con emulación | Emulación móvil táctil | Vertical (375 × 812) y horizontal (812 × 375); ventana de 640 px (equivale al zoom del 200 % en 1280 px) y de 320 px: sin desplazamiento horizontal; controles de 44 px en pantallas táctiles | 2026-11-29 |
| Chromium 156 con filtros | Filtros de color SVG (no la emulación de DevTools) | Deuteranopia, protanopia, acromatopsia y desenfoque: subidas y bajadas de bolsa, mapa y gráfico se distinguen por flecha o rayado | 2026-11-29 |
| Chromium 156 | Teclado (eventos reales y simulados) | Foco visible tras navegar, foco a `<main>` al cambiar de página, menú ☰ y pop-up con Esc y retorno del foco. El recorrido completo con el Tab real **no** se ha hecho | 2026-11-29 |
| **Pendiente** | VoiceOver o NVDA | Escuchar encabezados, landmarks, controles, errores del formulario y la voz en español | — |
| **Pendiente** | Móvil real | Girar el dispositivo, ampliar con dos dedos, pulsar con el dedo y desplazarse | — |
| **Pendiente** | Ajustes del sistema | «Reducir movimiento» activado y brillo al mínimo | — |

### Reflexión: IA y criterio humano

- **¿Qué resolvió bien la IA?** `{{}}`
- **¿Qué tuviste que corregir o descartar, y por qué?** `{{}}`
- **¿Qué solo pudiste comprobar tú (con teclado, lector de pantalla o probando con personas)?** `{{}}`
- **¿Qué harías distinto desde el primer boceto (shift left)?** `{{}}`

> 🗒️ **Notas de Claude para tu reflexión: un punto de partida, no el texto final.** Las respuestas de arriba tienen que ser tuyas.
>
> - **Lo que hizo la IA:** midió (contrastes, encabezados, orden de tabulación, tamaños), inventarió barreras en el código, propuso opciones de diseño con pros y contras y aplicó los cambios aprobados. En cada checkpoint aceptaste las recomendaciones.
> - **Errores de la propia IA que se detectaron:** la leyenda del mapa dejó de coincidir con el mapa tras el Checkpoint 1; el `alt` «Delegados» en masculino genérico; «Lo más leído» ensanchaba la columna a 320 px; el «aquí» falso de las cookies y los iconos sociales sin tamaño táctil no se vieron en la primera pasada; y añadió «(rayada)» a una leyenda sin aprobación (lo revirtió).
> - **Lo que la IA no hizo a propósito:** inventar la transcripción del podcast, decidir qué comunica cada imagen (los `alt` son borradores) y dar la web por «accesible».
> - **Lo que solo puedes comprobar tú:** VoiceOver, el teclado real, el móvil real y si los textos reescritos mantienen la voz del periódico.
> - **Para pensar en el *shift left*:** casi todas las barreras nacieron en el diseño (grises claros, `div` como botones, anchos fijos de 1200 px, información solo con color) y habrían sido más baratas de evitar en el primer boceto.

### Historial de cambios

| Fecha | Cambio | Checkpoint |
|---|---|---|
| 2026-11-29 | Contraste de textos y controles; iconos sociales sin opacidad | 1 |
| 2026-11-29 | `h1` por página, jerarquía de encabezados, landmarks, enlace de salto, `<title>` y `lang="es"` | 2 |
| 2026-11-29 | Lenguaje claro, referencias sensoriales, textos sin truncar, lenguaje inclusivo, enlaces descriptivos | 3 |
| 2026-11-29 | Textos alternativos, gráfico con tabla de datos, leyenda del mapa con texto, nombres de botones con icono | 4 |
| 2026-11-29 | Botones y enlaces reales, foco visible, orden de foco, pausa del movimiento, sin pestañas nuevas | 5 |
| 2026-11-29 | Formulario de Contacto: etiquetas, errores, autocompletar, controles nativos, sin límite de tiempo, sin CAPTCHA | 6 |
| 2026-11-29 | Pop-up como `<dialog>`, menú lateral, barra de cookies, zoom permitido, diseño adaptable, tamaño de controles | 7 y 8 |
| 2026-11-29 | Uso del color (mercados, mapa, gráfico), ticker sin duplicados, migas | 1. Perceptible |
| 2026-11-29 | Desplegable con Esc global; subsecciones como texto; edición actual anunciada | 2. Operable · 4. Robusto |
| 2026-11-29 | Ticker con todos los titulares al pausar; «reducir movimiento» en vivo; 44 px en pantallas táctiles | Animación · Móvil |
