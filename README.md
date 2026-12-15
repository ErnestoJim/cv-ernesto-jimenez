# Ernesto Jimenez — CV y web personal

Sitio estático sobre arquitectura de software y liderazgo técnico, publicado en [GitHub Pages](https://ernestojim.github.io/cv-ernesto-jimenez/). Presenta una selección de trabajos, trayectoria, especialidades y formas de contacto. Los casos se describen de manera general para respetar la confidencialidad de proyectos y clientes.

## Características

- Diseño tipográfico adaptable a escritorio y móvil.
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

No hay dependencias de compilación. Se cargan las fuentes DM Sans y Manrope desde Google Fonts, con alternativas del sistema.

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
