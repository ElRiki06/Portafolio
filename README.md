# CV interactivo — José Ricardo Aguilar Valdez

Portafolio estático en React + TypeScript, preparado para Cloudflare Pages.

## Desarrollo local

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

En Cloudflare Pages usa `npm run build` como comando de compilación y `dist` como directorio de salida. `public/_redirects` permite que las rutas `/proyectos/:slug` carguen directamente.

## Contenido y privacidad

- El portafolio sirve el mismo CV en español desde ambos idiomas. En inglés, el enlace indica el idioma del PDF.
- La ficha de PSI-NERGY enlaza la demo pública. La ficha de Setlist-Tempo recibe consultas por correo sobre el APK.
- El pie enlaza el repositorio público del portafolio y comunica que su código está pendiente de publicación.
- El retrato se podrá integrar cuando se seleccione la foto y se acuerde el encuadre.

El sitio no carga analítica ni contenido externo opcional. Las preferencias persistentes son el idioma y la elección explícita de privacidad. «Seguir sin elegir» cierra el aviso sin escribir una preferencia.
