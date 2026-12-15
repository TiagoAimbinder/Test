# Simpliseedty — Frontend

Sitio de Simpliseedty (simpliseedty.com): pantalla de entrada para elegir el modelo (S1 / S2) y landing del Simpliseedty S1.

Angular 17 (standalone + signals), Tailwind CSS v4 y ngx-translate. Las rutas se prerenderizan en el build, así que el resultado es un sitio estático listo para subir al bucket de S3.

## Requisitos

- Node 20 (probado con 20.12).
- `npm install` usa `legacy-peer-deps` (ver `.npmrc`): Angular 17 declara compatibilidad con Tailwind 3, pero funciona con Tailwind 4, igual que en BPB Store.
- Tailwind está fijado en `4.1.18`: desde la 4.2 necesita Node 20.19 o superior.

## Comandos

```bash
npm install
npm start            # desarrollo en http://localhost:4200
npm run build        # producción + prerender en dist/simpliseedty/browser
```

## Rutas

| Ruta | Página |
|---|---|
| `/` | Redirige a `/es` |
| `/es`, `/en` | Pantalla de entrada: elegir S1 o S2 |
| `/es/s1`, `/en/s1` | Landing del S1 |

Cada idioma tiene su prefijo, como en BPBGroup, BYPMotion y BYPAgro. Los textos están en `src/assets/i18n/{es,en}.json`.

## Estructura

```
src/
├── app/
│   ├── core/            models, services (idioma, SEO, EmailJS), guards, utils
│   ├── modules/         páginas: selector/ y s1/ (contenedores: datos, SEO y envíos)
│   └── shared/
│       ├── components/  atoms, molecules y organism (presentacionales)
│       └── directives/  seed-field (semillas en canvas de la pantalla de entrada)
├── assets/              i18n, imágenes del S1 y videos institucionales
├── env/                 dominio y claves públicas de EmailJS
└── styles.css           Tailwind + base del sitio
tailwind.config.js       tokens de diseño (colores, breakpoints, sombras)
```

## Formularios

El formulario de contacto y el "Avisarme cuando salga" del S2 envían por EmailJS con el mismo template (`template_lu9nxc4`). Los pedidos del S2 llegan con el nombre "Lista de espera S2".

## Publicación

Por ahora es manual: después de `npm run build`, subir el contenido de `dist/simpliseedty/browser/` al bucket.

- Los HTML (`index.html`, `es/index.html`, `es/s1/index.html`, …) conviene subirlos sin caché.
- Los `.js` y `.css` llevan hash en el nombre: se pueden cachear por un año.

La estructura de salida es la misma que la de BPB Store, así se puede sumar después el workflow de GitHub Actions a S3 + CloudFront.

## Material

`docs/material/` tiene el brochure comercial y el borrador de la animación del S1 (no se publican).
