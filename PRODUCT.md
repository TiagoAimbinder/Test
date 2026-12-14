# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Productor agropecuario:** dueño o contratista que evalúa equipar sus sembradoras con un dosificador de precisión.
- **Fabricante OEM de maquinaria agrícola:** evalúa integrar Simpliseedty de fábrica en sus sembradoras.
- **Distribuidor / concesionario:** parte de la red de BPB que revende el producto y necesita material para mostrarlo.

El sitio existe en español (`index.html`) e inglés (`index-english.html`) para alcanzar también compradores del exterior.

## Product Purpose

Sitio de una página que presenta Simpliseedty, el dosificador de semillas de precisión de BPB Group (B.P.B. Mediterránea S.A., Villa María, Córdoba). Cumple dos funciones a la vez:

1. **Generar consultas:** el formulario de contacto es la conversión.
2. **Respaldo comercial:** material que vendedores y distribuidores usan para mostrar el producto.

Éxito = consultas calificadas recibidas y un sitio que el equipo comercial pueda mostrar con confianza.

## Positioning

El foco del sitio es el **Simpliseedty S1**. Concepto: "Del disco al fondo del surco": el recorrido de una semilla por el S1, donde cada ventaja es una etapa. Tagline propuesto: "Del disco al fondo del surco. Simplificá tu siembra." Diferencial central: la **transición disco-correa patentada por BPB**. Desarrollo argentino con propuesta muy competitiva. Competidor de referencia: Precision Planting. Respaldo de BPB: ISO 9001, +25 patentes, desde 1991.

Reglas de mensaje (storyboard del S1): sin frases grandilocuentes ni absolutas; única excepción aprobada: "sincronización perfecta" (sistema disco-correa). Mensajes a instalar: eficiente; alta singulación; presión positiva; transición patentada; correa de serie; al fondo del surco; electrónica + ISOBUS; adaptable; competitivo y argentino.

## Capabilities and Constraints

**Modelo:** el sitio presenta el **S1**. El **S2** es otro modelo, anunciado como "Próximamente" en el brochure de 2025; el back-up en tiempo real (99%) y el manejo de pre-emergentes/fertilizantes líquidos figuran ahí y no en el storyboard del S1, así que **no se publican** en el sitio del S1 (decisión del usuario, 2026-10-20; no está confirmado que sean exclusivos del S2).

Fuente principal: `assets/material/Animacion S1 2026 - Borrador.pptx` (storyboard y ficha técnica del S1), publicación aprobada por el usuario el 2026-10-20. Complementa: brochure 2025 (`assets/material/Brochure Simpliseedty - Comercial.pdf`).

Funcionamiento del S1:

- Ingreso de semilla y de aire; presión de aire positiva con bajo consumo de aire.
- Alta singulación: disco de 36 slots, una semilla por slot; el resto vuelve a la zona baja.
- Transición disco-correa patentada por BPB: sincronización perfecta a cualquier velocidad y condición; todo accionado por un solo motor eléctrico por línea, con tren de engranajes interno.
- Correa de 64 slots incluida de serie: la semilla viaja contenida, sensada y controlada; entrega al fondo del surco sin vibraciones ni rebotes.
- Electrónica de empresas líderes; compatibilidad ISOBUS (se integra al monitor que ya usa el productor). Incluye corte línea por línea, corte por secciones automático, dosificación variable según prescripción, compensación en curvas y monitoreo semilla por semilla.
- Adaptable a cualquier sembradora y condición de siembra; maíz, soja y maní. Fácil de usar, calibración ágil, diseñado para bajo mantenimiento.

Ficha técnica del S1:

| Dato | Valor |
|---|---|
| Caudal de aire | 190–210 m³/h |
| Presión de aire | 10–30 mbar |
| Tipos de semilla | Maíz, soja, maní |
| Slots por disco | 36 |
| Slots de correa | 64 |
| Motor | DOGA 311, consumo máx. 2,05 A @ 24 V |
| Peso neto (con motor) | 7,32 kg |
| Regulación de enrase | Progresiva |
| Regulación de guillotina | 3 puntos fijos + puntos intermedios |
| Sistema disco-correa | Transición patentada por BPB |
| Conectividad | ISOBUS |
| Velocidad de siembra | Hasta 18 km/h (brochure 2025) |
| Medidas | 38 cm × 162 cm (unidad confirmada por el usuario) |

Reemplazos de textos anteriores: "Sin mantenimiento" → "bajo mantenimiento" (regla de no absolutos). Ya no se usan: "Muchas semillas en simultáneo", "Bajo consumo" genérico, "Revolucionamos el sistema de siembra moderno" (frase grandilocuente).

No publicable: "Las otras marcas son feas" (texto borrador del brochure). Pendiente de confirmar cómo mencionar el "soporte técnico directo desde fábrica".

Técnico:

- HTML/CSS/JS estático (SCSS compilado en `css/style.css`, jQuery, Swiper), servido desde un bucket S3. Sin build step ni framework.
- Formulario de contacto vía EmailJS (sin backend propio). Queda código legacy de `query_send.php` y en `contacto.html` que no se usa.
- Dos archivos HTML paralelos por idioma: todo cambio de contenido se replica en ambos.
- `bk/` es un backup de una versión anterior; no es autoridad.

## Brand Commitments

- Nombre: **Simpliseedty**, "Una marca de BPB Motion Group" (firma del brochure). Logo e isotipo en `img/` (versiones negra y blanca). El brochure usa además una versión del wordmark con "SEED" en verde; no está en el repo como archivo.
- **Verde S1 #62BB46** (paleta del storyboard; coincide con los renders 2026). Otros colores del storyboard para piezas de video: verde campo #2E7D32, carbón #2C3238, gris claro #EEF2EA, sol #F2C94C.
- El producto físico: cabezal verde, cuerpo grafito y puntera de acero; los renders son la imagen de marca más fuerte disponible.
- Brochure comercial vigente: campo de soja al atardecer en tonos verde/azul oscuro, render del producto, tipografía geométrica sans. Es la pieza de marca existente más cercana a la clave dark pedida.
- Voz: técnica y directa, orientada al productor. Español argentino en la versión ES.
- Toda comunicación externa requiere revisión humana antes de publicarse.

### Familia de sitios BPB

Simpliseedty tiene que leerse como parte del grupo. Sitios hermanos (referencia, revisados 2026-10-20):

- BPB Group: https://bpbargentina.com/es — fondo oscuro, acento rojo.
- B&P Motion Solutions: https://bypmotionsolutions.com/es — fondo claro, acento azul.
- B&P Agro Solutions: https://bypagrosolutions.com/es — fondo claro, acento verde.

Rasgos compartidos observados en los tres (trazabilidad, no receta visual):

- Tipografía Manrope en todo el sitio.
- Header: logo de marca + descriptor de sub-marca a la izquierda; selector de idioma con bandera ("ES") y menú hamburguesa a la derecha.
- Franja "Marcas que confían en nosotros" con logos de clientes debajo del hero.
- Bloque de calidad con "Certificado ISO 9001" y "Política de calidad"; bloque "Somos parte de BPB Group".
- Marquesina de valores ("Soluciones · Innovación · Crecimiento · Movimiento").
- Footer con Links / Marcas / Redes sociales, newsletter, email, teléfono, dirección y "©<año> BPB Group".
- Cada marca se distingue por un único color de acento sobre el sistema común.

**Restricción confirmada por el usuario:** Simpliseedty va en clave **dark**, a diferencia de las B&P, que son light. (BPB Group también es oscuro.)

Hoy Simpliseedty no figura en el menú "Marcas" de bpbargentina.com (solo Motion, Agro y Fasteners).

## Evidence on Hand

- Videos: `img/video-institucional-es.mp4`, `img/video-institucional.mp4`, `img/product.mp4`, `img/video.mp4`.
- Imágenes: `img/render-1.webp`, `img/product.png`, `img/slide.png`, `img/slide1.png`.
- Renders 2026 del S1 (los vigentes), recortados para web en `img/s1/` (8 vistas: 3/4 frente, 3/4 izquierda, 3/4 trasera con motor, frente, trasera, ambos laterales y superior). Originales 7680×4321 PNG en el escritorio del usuario (`Renders - Simp`).
- `img/renders/1-5.webp`: renders de una versión anterior del producto (verde apagado); ya no se usan en el sitio.
- Brochure comercial: `assets/material/Brochure Simpliseedty - Comercial.pdf`.
- No hay todavía cortes internos ni diagrama del mecanismo de dosificación.

Contacto (brochure + usuario): formulario EmailJS como canal principal; además se puede publicar celular/WhatsApp **+54 9 353 417-9774**, líneas rotativas (0353) 4648100, Av. Cnel. Larrabure 2250 (X5900), Villa María, Córdoba. Dominio: simpliseedty.com.

Las B&P muestran logos de clientes ("Marcas que confían en nosotros"); usarlos en Simpliseedty solo si se confirma que esos clientes usan Simpliseedty.

No hay en el repo testimonios, clientes nombrados, ensayos a campo ni comparativas medidas. No inventarlos: si hacen falta, pedirlos y documentarlos.

## Product Principles

1. **El S1 es el protagonista.** El recorrido de la semilla (del disco al fondo del surco) es el argumento; todo el contenido apunta a que eso se entienda.
2. **Sirve a tres lectores sin perder a ninguno:** el productor busca resultado en el lote, el OEM busca integración y confiabilidad, el distribuidor busca algo que pueda mostrar.
3. **Solo afirmaciones respaldadas.** Cifras y specs salen de material técnico de BPB, nunca de suposiciones.
4. **Contacto siempre a mano.** Toda sección debe dejar un camino corto hacia la consulta.
5. **Paridad de idiomas.** ES y EN dicen lo mismo.
