# Presentaciones · Francisco Requena

Diapositivas de mis exposiciones, publicadas con GitHub Pages en
**https://franciscorequena.dev/slides/** con el mismo estilo que mi portafolio.

## Estructura

```
slides/
├── index.html            Portada con la lista de presentaciones
├── presentaciones.js     ✏️ Datos de cada presentación (lo único que editas para agregar una)
├── css/estilo.css        Estilos de la portada (paleta del portafolio)
├── temas/
│   ├── reveal-sangui.css Tema para presentaciones hechas con Reveal.js
│   └── marp-sangui.css   Tema para presentaciones hechas con Marp
├── presentaciones/       Los archivos .html de cada presentación
└── src/                  Fuentes en Markdown (Marp)
```

## Agregar una presentación

1. Copia el `.html` de la presentación a `presentaciones/`.
2. En `presentaciones.js`, copia un bloque `{ ... }` al inicio de la lista y cambia sus datos
   (título, descripción, curso o lugar, periodo, herramienta, número de diapositivas y temas).
   Usa `demo: true` si es solo una prueba: aparecerá abajo, en "Plantillas de prueba".
3. Sube los cambios. GitHub Pages la publica en uno o dos minutos.

## Hacer una presentación con el tema del portafolio

**Con Marp (Markdown):**

```md
---
marp: true
theme: sangui
paginate: true
---
# Mi presentación
```

El `---` debe ir en la **primera línea** del archivo, sin líneas en blanco antes.
Compila con:

```bash
npx @marp-team/marp-cli src/mi-presentacion.md --theme-set temas/marp-sangui.css -o presentaciones/mi-presentacion.html --html
```

**Con Reveal.js:** después de `reveal.css` y del tema `black.css`, agrega:

```html
<link rel="stylesheet" href="../temas/reveal-sangui.css">
```

En los dos temas, los títulos `##` llevan la barra dorada inclinada del menú del portafolio.
