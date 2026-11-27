# Ink Society · Práctica 3.1: Maquetación Responsive con SASS y Vite

## Autor

- Sergio Álvarez Casasola

## Práctica y asignatura

- **Práctica:** 3.1 · Maquetación Responsive con SASS y Vite
- **Asignatura:** Diseño de Interfaces Web
- **Curso:** 2º DAW

## Descripción

Página web de **Ink Society**, un estudio de tatuaje ficticio, maquetada a partir del prototipo diseñado en Figma. Consta de dos páginas:

- **Inicio (`index.html`):** cabecera con navegación, hero con galería de trabajos, sección de artistas residentes y pie con estudios, horario y redes sociales.
- **Formulario (`formulario.html`):** formulario para reservar una sesión de tatuaje.

La maquetación se ha hecho **mobile-first**: los estilos base son los de la versión móvil y la versión de escritorio se añade con media queries a partir de un ancho mínimo.

### Tecnologías y conceptos aplicados

- **Vite** como entorno de desarrollo y para compilar el proyecto en la carpeta `docs`.
- **SASS** dividido en parciales y cargado con `@use` y `@forward` (sin el obsoleto `@import`):
  - `_variables.scss`: variables exportadas desde Figma con el plugin *variables2css* (colores, tipografías, tamaños, bordes, rejilla y espaciados).
  - `_mixins.scss`: gestor de media queries `respond-to` basado en un mapa de breakpoints, y mixins para botones, tarjetas, títulos y flexbox.
  - `_globals.scss`: reenvía las variables y los mixins al resto de parciales.
  - `_layout.scss`: estilos base, contenedor, rejilla de 4 columnas en móvil y 12 en escritorio, y clases de espaciado.
  - `_components.scss`: botón, etiquetas de estado, tarjetas de artista y campos de formulario.
  - `_header.scss`, `_footer.scss`, `_inicio.scss` y `_formulario.scss`: estilos de cada zona y página.
- **Mapas, listas y bucles** de SASS (`@each`, `@for`) para breakpoints, estados, espaciados y columnas.
- **HTML semántico** (`header`, `nav`, `main`, `section`, `article`, `footer`, `address`, `fieldset`).
- **Transiciones y animaciones** en botones, enlaces, tarjetas y en la entrada del hero.

### Estructura del proyecto

```
practicaTattoo/
├── docs/                  # Versión compilada para GitHub Pages
├── src/
│   ├── assets/            # Imágenes y logo
│   ├── public/            # Favicon
│   ├── styles/
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   ├── _globals.scss
│   │   ├── _layout.scss
│   │   ├── _components.scss
│   │   ├── _header.scss
│   │   ├── _footer.scss
│   │   ├── _inicio.scss
│   │   ├── _formulario.scss
│   │   └── main.scss
│   ├── index.html
│   ├── formulario.html
│   └── main.js
├── package.json
└── vite.config.js
```

## Instrucciones de ejecución

Requisitos: tener instalado [Node.js](https://nodejs.org/).

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/SergioAlvarezCasasola22/practicaTattoo.git
   cd practicaTattoo
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Arrancar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abrir la dirección que muestra la terminal (normalmente http://localhost:5173).

4. Generar la versión de producción en la carpeta `docs`:

   ```bash
   npm run build
   ```

> **Nota:** el proyecto debe abrirse con Vite (`npm run dev`) y no con Live Server, porque los estilos están escritos en SCSS y es Vite quien los compila a CSS.

## Enlaces

- **Repositorio en GitHub:** https://github.com/SergioAlvarezCasasola22/practicaTattoo
- **Página desplegada en GitHub Pages:** https://sergioalvarezcasasola22.github.io/practicaTattoo/
- **Prototipo en Figma:** https://www.figma.com/design/tzfKAn7N5sY7ETHs0OYyDB/Pr%C3%A1ctica-1.1
