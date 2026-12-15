# Ernesto Jimenez — CV y web personal

Sitio estático sobre arquitectura de software y liderazgo técnico. La rama `main` está [publicada en GitHub Pages](https://ernestojim.github.io/cv-ernesto-jimenez/); esta rama contiene una propuesta visual de **cuaderno de arquitectura** para revisar antes de publicarla. Los casos se describen de manera general para respetar la confidencialidad de proyectos y clientes.

## Características

- Portada de cuaderno, índice lateral, fichas de decisiones y diagramas abstractos, adaptados a escritorio y móvil.
- Contenido en español e inglés, con cambio de idioma sin recargar la página.
- Botón **Imprimir / PDF** que abre el diálogo de impresión del navegador. La hoja de estilos incluye una versión A4 con información adicional de trayectoria y contacto.
- Navegación por secciones, enlaces de contacto y metadatos para compartir la página.

## Archivos

| Archivo | Función |
| --- | --- |
| `index.html` | Contenido en español, estructura y metadatos. |
| `styles.css` | Diseño responsivo y estilos de impresión. |
| `script.js` | Traducción al inglés, preferencia de idioma y botón de impresión. |
| `favicon.svg` | Icono del sitio. |
| `assets/logos/` | Recursos heredados; la página actual no los utiliza. |

No hay dependencias de compilación. Se cargan Newsreader, IBM Plex Sans e IBM Plex Mono desde Google Fonts, con alternativas del sistema.

## Vista local

Desde la raíz del repositorio:

```bash
python3 -m http.server 5500
```

Abre [http://localhost:5500](http://localhost:5500). También puedes usar cualquier servidor de archivos estáticos.

## Edición y publicación

1. Actualiza el texto español en `index.html` y su traducción inglesa en `script.js` para los elementos con `data-i18n` o `data-i18n-aria`.
2. Si cambias `styles.css`, `script.js` o `favicon.svg`, incrementa el valor `?v=` de sus referencias en `index.html` para que GitHub Pages y los navegadores carguen la nueva versión.
3. Comprueba escritorio, móvil, ambos idiomas y la impresión A4.
4. Publica los cambios en la rama `main`. GitHub Pages sirve la raíz del repositorio.

Antes de añadir contenido, confirma que los nombres, cifras y detalles de clientes pueden hacerse públicos. No incluyas documentos fuente o fotografías que no deban publicarse en el repositorio.
