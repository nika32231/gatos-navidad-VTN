# Felicitación navideña gatuna 🐱🎄

Felicitación navideña digital hecha con Astro y React. Tiene una cabecera, una tarjeta con el mensaje de felicitación, una cuenta atrás hasta Navidad, una galería de gatos y un pie con los deseos para 2027. El diseño se adapta a móvil y a ordenador.

## Componentes

**Astro (`src/components`)**
- `Cabecera.astro`: título principal de la felicitación.
- `Tarjeta.astro`: tarjeta con el mensaje. Recibe `titulo` y `mensaje` por props.
- `Galeria.astro`: galería con las fotos de los gatos.
- `Pie.astro`: pie de página con los deseos para el próximo año.

**React (`src/components`)**
- `Contador.jsx`: cuenta los días que faltan hasta Navidad. Recibe la fecha por la prop `fecha` y se activa con `client:load`.

**Otros**
- `src/layouts/Layout.astro`: estructura base de la página.
- `src/styles/global.css`: estilos globales.

## Cómo ejecutar el proyecto

1. Instala las dependencias:
   ```
   npm install
   ```
2. Arranca el servidor de desarrollo:
   ```
   npm run dev
   ```
3. Abre `http://localhost:4321` en el navegador.