# Web de David Ortega

Sitio web estático hecho con HTML, CSS y JavaScript. No necesita instalar paquetes ni compilarse.

## Archivos principales

- `index.html`: página y contenido principal.
- `estilos.css`: presentación y adaptación a móvil.
- `david_ortega_datos.js`: datos de proyectos e imágenes.
- `david_ortega_funciones.js`: navegación e interacciones.
- `imgs/`: imágenes de obras, noticias, menú y redes sociales.

Conserva las rutas y mayúsculas/minúsculas de los nombres de `imgs/`, ya que los archivos se cargan mediante rutas relativas.

## Ejecutar en local

Abre `index.html` en un navegador. También puedes iniciar un servidor estático desde esta carpeta en Windows:

```powershell
py -m http.server 8000
```

Después visita `http://localhost:8000`. La página carga jQuery desde una CDN, por lo que esa dependencia requiere conexión a Internet.

## Contenido del repositorio

El repositorio contiene la versión actual de la web. `.gitignore` excluye carpetas antiguas, plantillas sin uso, metadatos de FrontPage y archivos de control del hosting; no son necesarios para editar o probar el sitio actual.
