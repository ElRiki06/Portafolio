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

## Personalización pendiente

- Colocar el retrato aprobado como `public/media/profile.webp` e integrarlo en el bloque de portada que actualmente muestra las iniciales.
- Configurar `VITE_PORTFOLIO_REPO_URL` con la URL del repositorio público de este sitio antes de compilar la publicación final. Mientras esté vacío, el footer lo muestra como pendiente y no enlaza a otro repositorio.
- Añadir el enlace público de PSI-NERGY; la ficha señala que existe una demo, pero el ZIP no trae su URL.
- Incorporar el APK de Setlist-Tempo cuando se decida publicar el artefacto. Por ahora la ficha permite solicitarlo por correo.
- Revisar/actualizar los enlaces y el contenido de CV y experiencia cuando cambien.

No hay analítica ni recursos de terceros cargados por defecto. Las únicas preferencias persistentes son idioma y la elección de contenido opcional del aviso de privacidad.
