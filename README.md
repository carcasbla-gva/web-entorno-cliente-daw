# Entorno Cliente · DAW

Plataforma estática de consulta desarrollada con Astro, TypeScript, Tailwind CSS y MDX. No ofrece cuentas, backend ni entrega de ejercicios: las actividades se entregan por Aules.

## Desarrollo

- Requisitos: Node.js 22.23.4 o posterior y npm.
- `npm install` — instalar dependencias.
- `npm run dev` — servidor local.
- `npm run build` — sitio estático en `dist/`.
- `npm run preview` — previsualizar la compilación.
- `npm run check:links` y `npm run check:content` — comprobar rutas y organización básica del contenido.

## Contenidos originales

Los seis temas aparecen numerados de abajo hacia arriba según el orden solicitado: 1 JavaScript, 2 Ajax, 3 jQuery, 4 TypeScript, 5 Herramientas Frontend y 6 Angular. Descripciones y presentación son orientativas, no textos oficiales del programa. Los 35 PDF se conservaron y cada uno tiene una página de lectura propia; las páginas de teoría y práctica sirven como índice. El registro del material y la lista de cotejo están en `src/data/source-audit.json` y `src/data/audit-checklist.md`.

`npm run convert:source` regenera las transcripciones con Poppler `pdftotext` (se puede indicar otra ubicación con `PDFTOTEXT`). `npm run extract:images` vuelca imágenes incrustadas y `npm run optimize:images` las reduce; estos procesos no cotejan imagen con su contexto.

**La extracción automática no es una conversión revisada.** Se encontraron 402 páginas con texto, pero no se verificó visualmente cada página. Tablas, listas, fragmentos de código, diagramas, imágenes y OCR pueden requerir reconstrucción o corrección manual. No marcar el material como completo antes del cotejo indicado en la lista de revisión.

## GitHub Pages — publicación manual

El sitio está configurado para `https://carcasbla-gva.github.io/web-entorno-cliente-daw/` (`site` y `base` en `astro.config.mjs`). No hay workflows de GitHub Actions.

1. Ejecutá `npm run build`; previsualizá con `npm run preview`.
2. En la rama de publicación copiá **el contenido de `dist/`** a `docs/` y configurá Settings → Pages → Deploy from a branch → `/docs`. GitHub Pages no permite elegir una carpeta arbitraria `dist/` de la rama como origen.
3. Verificá en Settings → Pages la URL y probá páginas e imágenes internas. No se publicó ni se subió nada desde este entorno.

## Estructura

- `src/pages/` — inicio, seis presentaciones de tema, teoría, práctica y lista de revisión.
- `src/layouts/`, `src/components/` — plantilla y componentes reutilizables.
- `src/content/lessons/` — Markdown integrado en la colección Astro.
- `src/data/` — metadatos de temas y registros de conversión.
- `public/images/` — imágenes extraídas de los PDF, pendientes de cotejo contextual.
