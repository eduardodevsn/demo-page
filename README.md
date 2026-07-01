# Tutto Calcio — Sitio web + CMS propio

Sitio web para Tutto Calcio Espresso Bar (Whitestone, Queens) con un panel de
administración incorporado para editar todo el contenido sin tocar código:
textos, precios del menú, fotos, horarios y enlaces de pedido.

## Qué incluye

- **Sitio público**: Inicio, Menú, Nosotros, Contacto — diseño propio (no plantilla de Wix).
- **CMS headless propio**: todo el contenido vive en `data/content.json` y se edita
  desde `/admin`.
- **Panel de administración** (`/admin`): login con contraseña, edición de:
  - Datos del negocio (nombre, teléfono, dirección, horarios, links de pedido)
  - Portada (título, bajada, imagen, botón)
  - Sección "Nosotros"
  - Sección "Día de partido"
  - Menú completo (categorías y platos, agregar/quitar)
  - Galería de fotos
  - Subida de imágenes directo desde tu computadora (sin depender de URLs externas)

## Cómo correrlo localmente

```bash
npm install
npm run dev
```

Abrí `http://localhost:3000` para el sitio y `http://localhost:3000/admin` para el panel.

**Contraseña de administrador por defecto:** `tuttocalcio2026`
(cambiala antes de publicar, ver abajo).

## Configuración antes de publicar

Creá un archivo `.env.local` en la raíz del proyecto:

```
ADMIN_PASSWORD=elegí-una-contraseña-segura
ADMIN_SESSION_SECRET=una-cadena-larga-y-aleatoria
```

## Cómo publicarlo (importante)

Este sitio guarda el contenido en un archivo JSON en el servidor
(`data/content.json`) y las fotos subidas en `public/uploads/`. Esto funciona
perfecto en:

- Un servidor propio o VPS (DigitalOcean, Hetzner, etc.) corriendo `npm run build && npm start`
- Un contenedor Docker con un volumen persistente para `data/` y `public/uploads/`

**No funciona en Vercel/Netlify tal cual está**, porque esas plataformas usan
funciones serverless con sistema de archivos temporal — los cambios guardados
desde el panel se perderían. Si más adelante quieren alojarlo ahí, el único
cambio necesario es reemplazar `lib/contentStore.js` para que lea/escriba en
una base de datos (por ejemplo Postgres en Supabase o Neon) en vez de un
archivo local — el resto del sitio y el panel de admin no cambian.

## Estructura

```
data/content.json       ← toda la base de datos del sitio (el "CMS")
lib/contentStore.js      ← lee/escribe el contenido
lib/auth.js               ← login del panel admin
pages/                     ← páginas públicas + panel /admin
components/                ← componentes visuales del sitio
components/admin/          ← componentes del panel de edición
public/uploads/             ← fotos subidas desde el panel
```
