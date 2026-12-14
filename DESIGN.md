---
name: Simpliseedty
description: El S1 a gran escala como objeto héroe, sobre un lote de noche y un negro de escenario.
colors:
  green: "#62bb46"
  green-hover: "#7ccb63"
  green-mark: "rgba(98, 187, 70, .14)"
  green-ring: "rgba(98, 187, 70, .22)"
  stage: "#0a0b0a"
  graphite: "#141614"
  rule: "#262826"
  rule-strong: "#3a3d3a"
  bone: "#edede6"
  stone: "#8a8f86"
  stone-soft: "#a9aca3"
  guide-line: "rgba(237, 237, 230, .45)"
  danger: "#e2826f"
typography:
  mark:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "min(92svh, 62vw)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: "-0.04em"
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6vw, 5.5rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  note-value:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  lede:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.55
  small:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.55
  tag:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0"
rounded:
  sm: "4px"
  md: "6px"
  lg: "12px"
  pill: "100px"
  dot: "50%"
spacing:
  gutter: "clamp(16px, 4vw, 64px)"
  section: "clamp(80px, 12vw, 160px)"
  section-head: "clamp(40px, 6vw, 72px)"
  columns: "clamp(32px, 6vw, 96px)"
  plaque-row: "15px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "{colors.stage}"
    rounded: "{rounded.md}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.green-hover}"
    textColor: "{colors.stage}"
  button-pill:
    backgroundColor: "{colors.green}"
    textColor: "{colors.stage}"
    rounded: "{rounded.pill}"
    padding: "6px 7px 6px 26px"
    height: "56px"
  button-pill-hover:
    backgroundColor: "{colors.green-hover}"
    textColor: "{colors.stage}"
  button-pill-icon:
    backgroundColor: "{colors.stage}"
    textColor: "{colors.green}"
    rounded: "{rounded.dot}"
    size: "42px"
  link-arrow:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    padding: "10px 2px"
  link-arrow-hover:
    textColor: "{colors.green}"
  button-header:
    backgroundColor: "{colors.green}"
    textColor: "{colors.stage}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "40px"
  feature-note:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    typography: "{typography.note-value}"
  feature-note-accent:
    textColor: "{colors.green}"
  note-dot:
    backgroundColor: "{colors.green}"
    rounded: "{rounded.dot}"
    size: "9px"
  view-chip:
    backgroundColor: "transparent"
    textColor: "{colors.stone-soft}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  view-chip-pressed:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.stage}"
  input:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.bone}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.stone-soft}"
    typography: "{typography.tag}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  tag-accent:
    backgroundColor: "transparent"
    textColor: "{colors.green}"
    typography: "{typography.tag}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  film-frame:
    backgroundColor: "{colors.graphite}"
    rounded: "{rounded.lg}"
---

# Design System: Simpliseedty

## Overview

**Creative North Star: "La pieza sobre el lote de noche"**

El S1 es el objeto héroe: un render frontal enorme que sangra por el borde inferior, parado sobre un lote de soja de noche graduado en oscuro, con un "S1" gigante en Verde S1 tenue detrás, que asoma a ambos lados. Todo lo demás (titulares, datos, formulario) es el mobiliario alrededor de la pieza y nunca compite con ella. El texto vive sobre el negro, en hueso y gris piedra.

Fuera del hero, la página es un stand de exposición sobrio: negro de escenario, secciones separadas por reglas de 1px y datos ordenados como en una placa de museo (etiqueta gris a la izquierda, dato a la derecha). La profundidad se arma solo por capas (render sobre letras sobre lote, render sobre piso en el mecanismo); la única sombra del sistema es la del render. Un único acento, el Verde S1 del storyboard y los renders 2026, marca acción, medida y la designación "S1".

Se rechaza la landing agtech con foto de lote a pleno color, grilla de íconos y split hero genérico, y el mundo menta/Raleway anterior. Simpliseedty va en clave oscura dentro de la familia BPB (Manrope en todos los sitios del grupo, un color de acento por marca).

**Key Characteristics:**
- El render del producto es el elemento más grande de cada vista donde aparece y el único con sombra.
- Lote de noche como suelo del hero, graduado en oscuro y enmascarado hacia el negro arriba y abajo.
- "S1" gigante en una sola pieza, en verde al 14%, detrás del producto.
- Un solo acento, el Verde S1, el mismo verde del cabezal del producto.
- Anotaciones de plano técnico y placas de exhibición: sin caja, líneas y reglas de 1px, dato en 800, bajada en gris.
- Manrope en una sola familia, titulares en 800 con tracking negativo.
- Una sola secuencia de carga: el render se asienta, el "S1" sube desde el campo y las anotaciones se dibujan punto, línea y dato.
- En el mecanismo el producto gira en su pedestal: cada punto del recorrido muestra una de las seis vistas del render.

## Colors

Un negro de escenario casi neutro con un tinte verde mínimo, textos en hueso y piedra, y un único verde saturado que viene del producto.

### Primary
- **Verde S1** (green): el verde del storyboard del S1, el del cabezal del dosificador. Fondo del botón principal (Consultar), hover de links, selección y caret, foco visible, estado de envío correcto, cotas de medida, el punto final de las líneas guía, la designación "S1" en el texto y el acento de anotaciones y etiquetas. Es la única voz cromática de la interfaz.
- **Verde S1 Encendido** (green-hover): solo el hover del botón principal; el verde se aclara, no se oscurece.
- **Verde S1 Tenue** (green-mark): el "S1" gigante del hero. Nunca para texto legible ni para otra superficie.
- **Anillo Verde** (green-ring): el anillo de 4px alrededor del punto de una anotación.

### Neutral
- **Negro Escenario** (stage): fondo de página; también el texto sobre el verde, el círculo de la píldora y el texto del chip de vista activo.
- **Grafito** (graphite): piso del escenario del mecanismo (degradado grafito a negro), fondo de campos y del marco del video.
- **Regla** (rule): divisores de 1px entre filas de placa, bordes de sección, borde inferior del header al hacer scroll, borde de chips de vista en reposo.
- **Regla Marcada** (rule-strong): regla que cierra el título de una placa, borde de campos y de etiquetas, thumb del scrollbar.
- **Hueso** (bone): texto principal, titulares y link con flecha; fondo del chip de vista activo.
- **Piedra** (stone): etiquetas de placa (dt), unidades, títulos inactivos del recorrido.
- **Línea Guía** (guide-line): hueso al 45%, la línea de 1px que une cada anotación con el producto y el subrayado del link con flecha.
- **Piedra Clara** (stone-soft): subtítulos, ledes y párrafos de apoyo, bajadas de anotación, placeholders, links de navegación en reposo, chips y etiquetas en reposo.

### Tertiary
- **Error Terracota** (danger): solo para validación de formulario (borde del campo inválido, mensaje de error, estado de envío fallido).

### Named Rules
**The Verde S1 Rule.** El verde existe porque el producto es verde. Se usa para acción (botón principal, hover, foco), medida (cotas), confirmación y el punto de las líneas guía y la designación "S1" (en texto o como marca tenue del hero); nunca como fondo de sección, degradado ambiental ni decoración ajena al nombre del producto.

**The Producto Primero Rule.** El render es lo más grande de la vista y lo único con sombra. El lote, el "S1" tenue y las anotaciones están detrás o alrededor; ninguno lo tapa ni le disputa contraste.

## Typography

**Display Font:** Manrope (con system-ui, sans-serif)
**Body Font:** Manrope (con system-ui, sans-serif)

**Character:** Una sola familia geométrica, la de todo BPB Group. Los titulares en 800 con tracking negativo dan peso de cartel; el cuerpo en 400 con interlineado amplio queda en segundo plano, en piedra clara.

### Hierarchy
- **Mark** (800, min(92svh, 62vw), 0.8, -0.04em): el "S1" del hero en una sola pieza, en verde tenue, decorativo (`aria-hidden`). Solo en el hero; 92vw en mobile.
- **Display** (800, clamp(2.25rem, 4.6vw, 4.5rem), 1, -0.03em): el titular del hero, centrado y balanceado, máximo ~22ch (dos líneas en ES y EN).
- **Headline** (800, clamp(2rem, 3.6vw, 3.25rem), 1.05): títulos de sección (h2).
- **Title** (800, clamp(1.75rem, 2.8vw, 2.5rem), 1.08): cada punto del recorrido del mecanismo, máximo ~18ch.
- **Figure** (800, clamp(3rem, 6vw, 5.5rem), 0.9, -0.04em, cifras tabulares): la cifra destacada de un punto (10–30 mbar, 36 slots); la unidad va al 40% en piedra.
- **Note value** (800, 1.5rem, 1.1, -0.01em, tabular): el dato de una anotación del hero (1.25rem a 1100px, 1.125rem en mobile); la bajada va a 0.9375rem en piedra clara.
- **Lede** (400, 1.1875rem, 1.55): línea de apoyo bajo un h2, en piedra clara, hasta 58ch. En el hero el subtítulo va a 1.125rem (hasta 62ch, con "Simpliseedty S1" en hueso 700 y "S1" en verde) y la línea del pie a 1.0625rem (hasta 32ch).
- **Body** (400, 1.0625rem, 1.55): texto corrido; párrafos del recorrido a 1.125rem y hasta 42ch.
- **Label** (600, 0.9375rem): navegación, etiquetas de campo, bajadas de anotación (400), títulos de columna del footer (700).
- **Small** (500, 0.875rem): subtítulo de placa, línea base del footer, mensajes de error.
- **Tag** (700, 0.8125rem): etiquetas en línea al final de un título ("Patentado").

### Named Rules
**The Dato Tabular Rule.** Todo dato numérico de placa, anotación, canal o cifra usa `font-variant-numeric: tabular-nums` y va en 600 a 800; la etiqueta o bajada que lo acompaña va en peso regular y en piedra.

**The Una Familia Rule.** Manrope es la única tipografía. La jerarquía sale de peso (400 a 800), tamaño y color, no de una segunda familia ni de mayúsculas espaciadas.

## Layout

Contenedor centrado de 1360px máximo con gutter fluido (spacing.gutter). Las secciones se separan con padding vertical generoso (spacing.section) y una regla de 1px arriba; el encabezado de sección (máx. 760px) deja spacing.section-head antes del contenido.

El hero es una composición por capas, de alto fijo max(100svh, 720px): el lote ocupa el 74% inferior; el "S1" tenue arranca 8svh debajo del header, centrado detrás del producto; el titular y el subtítulo (hasta 62ch) van centrados arriba; el render frontal va en el flujo debajo de ellos (122svh de alto, 4svh de margen, centrado) y sangra por abajo, de modo que nunca pisa el subtítulo; cuatro anotaciones viven dentro de la caja del render y se posicionan respecto del producto, no de la ventana: a izquierda y derecha, separadas por `--gap` (20px) más su línea guía de largo `--reach` (clamp(56px, 7vw, 128px)), con alturas en % del alto del render (9%, 5%, 21%, 17%); al pie, la píldora y el link con flecha a la izquierda y la línea de apoyo alineada a la derecha.

Las demás grillas son asimétricas en fracciones: mecanismo 6fr / 5fr, ficha técnica y contacto 5fr / 6fr, grupo 6fr / 5fr, con separación spacing.columns. Header fijo de 72px (64px en mobile) con `scroll-padding-top` igual a su altura. El mecanismo es un scrollytelling: la columna del escenario queda sticky a la altura de la ventana mientras los puntos (72svh cada uno) pasan al costado.

Breakpoints: a 1100px las líneas guía bajan a 40px, las anotaciones a 12rem de ancho máximo y el footer pasa a dos columnas. A 820px el hero se apila: titular, producto en una columna flex a ancho completo (render a 92svh, máx. 760px, con margen inferior de -30% de su alto y una máscara que funde el tubo a transparente entre 42% y 68%, para que las anotaciones nunca queden sobre el render), anotaciones en grilla 2×2 con regla superior de 1px (hueso al 30%) y el punto sobre la regla, línea de apoyo, la píldora a ancho completo (texto y círculo en extremos opuestos) y el link con flecha alineado a la izquierda; el "S1" tenue pasa a 92vw, 150px debajo del header. El mecanismo queda con el escenario sticky arriba (46svh) y el selector de vistas en scroll horizontal; todas las grillas pasan a una columna.

## Elevation & Depth

Sistema plano por capas. No hay tarjetas elevadas ni sombras de interfaz: la profundidad sale del orden de las capas. En el hero, el render va sobre el "S1" tenue y este sobre el lote, que se funde con el negro por una máscara (transparente arriba, opaco entre 42% y 72%, transparente abajo). En el mecanismo, el render se apoya en un piso (degradado grafito a negro con regla superior de 1px). El header es la única superficie con blur (negro al 72%, blur de 14px).

### Shadow Vocabulary
- **Sombra de render héroe** (`filter: drop-shadow(0 40px 60px rgba(0, 0, 0, .65))`): el render frontal del hero.
- **Sombra de render** (`filter: drop-shadow(0 28px 36px rgba(0, 0, 0, .55))`): las vistas del mecanismo.

### Named Rules
**The Una Sombra Rule.** La única sombra de profundidad del sistema es el `drop-shadow` sobre renders con fondo transparente. Botones, anotaciones, placas y campos quedan planos y se separan con líneas, reglas o bordes de 1px. El anillo del punto de anotación (`box-shadow: 0 0 0 4px` en green-ring) es un trazo, no una elevación.

**The Lote Enmascarado Rule.** La foto de lote es suelo, no fondo: siempre graduada en oscuro, enmascarada hacia el negro arriba y abajo y debajo del producto. Nunca a pleno color ni detrás del titular.

## Shapes

Geometría recta con esquinas apenas suavizadas. Botones, campos y el resto de controles usan 6px (rounded.md), salvo la píldora del hero (rounded.pill) con su círculo interior (rounded.dot); etiquetas, selector de idioma y anillo de foco 4px (rounded.sm); el marco del video 12px (rounded.lg); los chips de vista son píldoras (rounded.pill) y el punto de anotación es un círculo (rounded.dot). Las placas y listas no tienen caja: son filas abiertas con reglas horizontales de 1px. Las cotas de medida son líneas de 1px en verde con remates cortos, como en un plano; las anotaciones del hero siguen la misma lógica: línea de 1px que termina en un punto verde de 9px.

## Components

### Buttons
Firmes y compactos, sin ornamento.
- **Shape:** esquinas suaves (6px), altura mínima 48px, texto 700 a 1rem.
- **Primary:** fondo verde, texto negro escenario, padding horizontal 24px. Uno por bloque como máximo; es siempre la consulta.
- **Hover / Focus:** el verde se aclara (green-hover) en 0.2s; foco con contorno verde de 2px a 3px de distancia.
- **Header:** el primario en versión compacta (40px de alto, padding 18px).
- **Uso:** el botón de 6px es el primario de todo el sitio (header, ficha técnica, formulario). En el hero, el primario es la píldora (ver abajo).
- **Disabled / enviando:** opacidad 0.55 y cursor `progress`.

### Anotación de característica (signature)
Una nota de plano técnico, sin caja.
- **Contenido:** dato en note-value (hueso) y bajada corta en piedra clara a 0.9375rem; ancho al contenido (`max-content`), hasta 15rem (12rem a 1100px). La variante de acento pone el dato en verde ("Patentado").
- **Línea guía:** 1px en guide-line, de largo `--reach`, a la altura del dato, corriendo hacia el producto; termina en un punto Verde S1 de 9px con un anillo de 4px en green-ring. Las notas de la izquierda alinean el texto a la derecha.
- **Posición:** dentro de la caja del render, anclada al producto (`--gap` 20px + `--reach`), con alturas en % del render; así acompañan al producto en cualquier ventana.
- **Uso:** solo alrededor del render del hero, cuatro como máximo, sin tapar el producto. En mobile pasan a una grilla 2×2 con regla superior de 1px y el punto apoyado sobre la regla; la línea guía desaparece.

### Píldora del hero
El primario del hero, solo ahí, tal como se publicó.
- **Shape:** píldora (100px), altura mínima 56px, padding 6px 7px 6px 26px, texto 800 a 1rem.
- **Color:** fondo verde, texto negro escenario; a la derecha, un círculo de 42px en negro escenario con una flecha a la derecha en verde (SVG inline, trazo 2.2).
- **Hover:** el fondo pasa a green-hover y el círculo se corre 3px a la derecha (0.3s, ease-out). Con `prefers-reduced-motion` no se mueve.
- **Mobile:** ancho completo, texto a la izquierda y círculo a la derecha.

### Link con flecha
La acción secundaria del hero ("Ver cómo funciona").
- **Style:** texto 700 en hueso con flecha hacia abajo (SVG inline, trazo 2), padding 10px 2px y subrayado de 1px en guide-line.
- **Hover:** texto y subrayado pasan a verde; la flecha baja 2px (0.3s). Con `prefers-reduced-motion` no se mueve.
- **Mobile:** alineado a la izquierda, debajo de la píldora.

### Chips (selector de vistas)
- **Style:** píldora de 36px de alto, borde regla, texto piedra clara 600 a 0.875rem, sin fondo.
- **State:** en hover el texto pasa a hueso y el borde a regla marcada; el chip activo (`aria-pressed="true"`) se invierte: fondo hueso, texto negro escenario.

### Placa de exhibición (signature)
- **Estructura:** título en 800 a 1.125rem con subtítulo en piedra (small), cerrado por una regla marcada; luego filas con regla de 1px, etiqueta en piedra a la izquierda y dato en hueso 600 tabular a la derecha.
- **Padding de fila:** 15px (spacing.plaque-row) en toda placa; la ficha técnica sube el texto a 1.0625rem; los canales de contacto usan 18px.
- **Variantes:** la misma gramática sirve a los canales de contacto (dato en 700, verde en hover) y a la grilla de hechos del grupo (dos columnas con regla vertical, dato en 800 a 1.5rem).

### Inputs / Fields
- **Style:** fondo grafito, borde regla marcada de 1px, radio 6px, padding 14px 16px, texto 500 a 1rem, placeholder en piedra clara; etiqueta visible arriba en 600.
- **Focus:** borde verde y el fondo se oscurece apenas; con teclado, además contorno verde de 2px.
- **Error:** borde y mensaje en terracota (danger) debajo del campo; el estado del envío se anuncia en una línea (verde si salió bien, terracota si falló), que entra con un fundido de 0.25s.

### Navigation
- **Style:** header fijo translúcido con wordmark (200px, "SEED" en verde vía `--wordmark-seed`) a la izquierda; a la derecha links en piedra clara 600 a 0.9375rem, selector ES/EN (el idioma actual en hueso) y el botón Consultar.
- **Estado:** al hacer scroll aparece una regla inferior de 1px. Links pasan a hueso en hover.
- **Mobile:** a 820px se ocultan los links de sección; quedan wordmark (132px), idioma y Consultar.

### Hero de producto (signature)
Lote de noche enmascarado como suelo, "S1" gigante en verde tenue detrás, render frontal a 122svh en el flujo debajo del titular centrado, píldora y link con flecha al pie, y anotaciones con línea guía alrededor. Todo lo decorativo (lote, letras) es `aria-hidden`; el nombre del producto se lee en el subtítulo.

### Secuencia de carga (signature)
Un único momento de movimiento al cargar, solo CSS, una sola vez. El contenido es visible y completo aunque la animación no corra.
- **Render** (`s1-settle`): el S1 se asienta sobre el lote; opacidad 0 a 1, de `translateY(5svh) scale(.985)` a reposo, 0.95s ease-out con 0.1s de retardo.
- **"S1" tenue** (`mark-rise`): sube desde el campo; `clip-path: inset(100% 0 0 0)` a `inset(0)` y 3svh de desplazamiento a 0, 1.2s ease-out.
- **Anotaciones:** se dibujan como en un plano, en este orden: el punto aparece (escala 0 a 1, 0.35s, retardo `--d`), la línea guía se traza desde el lado del producto hacia afuera (`scaleX` 0 a 1, 0.5s, retardo `--d` + 0.12s, `transform-origin` del lado del producto) y al final se funde solo el texto (0.4s, retardo `--d` + 0.38s). `--d` escalona las cuatro notas cada 90ms desde 0.65s.
- **Reduced motion:** sin desplazamientos ni trazados; las anotaciones solo aparecen con un fundido de 0.3s.
- **Curva:** toda la secuencia usa ease-out (`cubic-bezier(.16, 1, .3, 1)`).

**The Una Vez Rule.** El movimiento de carga ocurre una sola vez, en el hero, y nunca condiciona la visibilidad del contenido. El resto del movimiento del sitio responde a una acción: el cruce de vistas del mecanismo (0.6s / 0.9s), el empujón de las flechas en hover, la regla del header al hacer scroll (0.3s) y el fundido de 0.25s del mensaje de estado del formulario.

### Escenario del mecanismo (signature)
Escenario negro con piso de grafito (18% inferior, regla superior de 1px). Seis vistas del render apoyadas al pie a altura completa; la vista apaisada (superior) se ajusta al ancho (92%, alto máximo 70%). Los renders se cruzan con opacidad (0.6s) y escala de 0.97 a 1 (0.9s) con `cubic-bezier(.16, 1, .3, 1)`; el título del punto activo pasa de piedra a hueso. Con `prefers-reduced-motion` las transiciones se anulan.

### Etiqueta
Borde sólido de 1px en regla marcada, texto piedra clara (tag), radio 4px, en línea al final de un título. La variante de acento (borde y texto verdes) marca un hecho distintivo del producto ("Patentado"). Es un dato sobre el contenido del título, no un rótulo de sección.

## Do's and Don'ts

### Do:
- **Do** dejar que el render del producto sea el elemento más grande de cada vista donde aparece y el único con sombra (`drop-shadow`).
- **Do** presentar datos como filas de placa: regla de 1px (rule), etiqueta en piedra a la izquierda, dato tabular en hueso a la derecha.
- **Do** reservar el verde (green) para acción, medida, confirmación y la designación "S1".
- **Do** graduar en oscuro y enmascarar hacia el negro cualquier foto de lote, y ponerla debajo del producto.
- **Do** anotar las características del hero como en un plano: dato y bajada sin caja, línea guía de 1px y punto verde hacia el producto.
- **Do** usar Manrope 800 con tracking negativo en todos los titulares.

### Don't:
- **Don't** usar una foto de lote a pleno color, detrás del titular o como argumento en lugar del producto.
- **Don't** usar grillas de íconos ni split hero genérico.
- **Don't** elevar botones, anotaciones, placas o campos con sombras, ni meter las anotaciones en tarjetas; separar con reglas o bordes de 1px.
- **Don't** introducir un segundo color de acento ni volver al menta/Raleway anterior.
- **Don't** usar el verde como fondo de sección o en degradados ambientales; la marca tenue es solo el "S1" del hero.
- **Don't** usar etiquetas como rótulos sobre títulos de sección; van en línea, solo para un hecho del contenido.
