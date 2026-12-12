# SPEC 01 — Feed del staff como home

> **Estado:** Implementado
> **Depende de:** — (ninguno; es el primer spec del repo)
> **Fecha:** 2026-12-09
> **Objetivo:** Portar `references/pantallas/feed.dc.html` a la ruta `/` como feed estático del staff, con el shell de navegación reutilizable, Tailwind v4 y componentes propios.

## Por qué existe este spec

El repo es todavía el scaffold de `create-next-app`: no hay componentes, ni rutas, ni datos. Este spec establece las tres bases que las próximas 14 pantallas van a reutilizar: tokens de diseño en `@theme`, un shell staff (`AppShell` + `Sidebar`) y las primitivas del feed (`PostCard`, `Avatar`, `PostBadge`). Por eso la fidelidad visual con la referencia es un criterio de aceptación y no un detalle estético.

## Scope

**In:**

- Reemplazar `app/page.tsx` por la pantalla de feed del staff.
- Definir la paleta crema/coral, tipografías y sombras como tokens en `app/globals.css` (`@theme`).
- Cambiar `app/layout.tsx` de Geist a Fredoka (títulos) + Nunito (cuerpo) vía `next/font/google`, `lang="es"` y metadata propia.
- Shell staff reutilizable: `AppShell` (dos columnas) y `Sidebar` (logo, CTA, nav de 4 ítems, footer de usuario).
- Bloque de saludo, composer y separador de sección.
- `PostCard` con los tres tipos de publicación (logro, actividad con foto, anuncio), con badge, audiencia, cuerpo y footer de acciones.
- Datos falsos tipados en `lib/mock-feed.ts`.
- Iconos con `lucide-react`.
- Adaptación mínima a mobile: sidebar oculta por debajo de `lg`.

**Out of scope (para specs futuros):**

- Login, activación de cuenta, sesión, roles y cualquier noción de usuario autenticado.
- Rutas reales para crear publicación, detalle, foto, niños, avisos y mi cuenta.
- Base de datos, API routes, server actions o fetching de datos.
- Interactividad: dar like, comentar, abrir el composer.
- Barra de navegación inferior para mobile.
- Las otras 14 pantallas de `references/pantallas/` (incluido el feed de familia).
- Dark mode.

## Data model

```ts
// lib/mock-feed.ts
export enum Accent {
  Coral = "coral",
  Sky = "sky",
  Lavender = "lavender",
  Sand = "sand",
}

export enum PostKind {
  Achievement = "logro",
  Activity = "actividad",
  Announcement = "anuncio",
}

export type PostAuthor = {
  name: string; // "Mateo", "Anuncio general"
  initials: string; // "M"; ignorado cuando kind === PostKind.Announcement
  accent: Accent;
};

export type Post = {
  id: string;
  kind: PostKind;
  author: PostAuthor;
  audience: string; // se renderiza como "Para: {audience}"
  time: string; // "14:20", ya formateado
  publishedByCurrentUser: boolean;
  body: string;
  photoLabel?: string; // solo actividad con foto
  reactions: number;
  comments: number;
};

export type SessionUser = {
  name: string; // "Caro Giménez"
  initials: string; // "C"
  roleLabel: string; // "Maestra · Soles"
  room: string; // "Sala Soles"
  roomShort: string; // "Soles"
};

export type RoomSummary = {
  roomLabel: string; // "Sala Soles"
  childrenCount: number; // 12
  dateLabel: string; // "martes 17 jun"
};

export const sessionUser: SessionUser;
export const roomSummary: RoomSummary;
export const feedPosts: Post[]; // exactamente 3, en orden: logro, actividad, anuncio
```

Convenciones:

- `kind` decide copy y colores del badge (`LOGRO` / `ACTIVIDAD` / `ANUNCIO`) y si hay bloque de foto. Se compara siempre contra miembros del enum (`PostKind.Announcement`), nunca contra strings literales.
- `Accent` mapea 1:1 a los pares fondo/texto de la referencia: `Accent.Coral` → `coral` `#F2937A`/`#fff`, `Accent.Sky` → `sky` `#A9D9E8`/`#1F7A93`, `Accent.Lavender` → `lavender` `#CCD8F4`/`#4E72C8`, `Accent.Sand` → `sand` `#FBE3D8`/`#D9583C`.
- Los enums son valores de runtime: sus strings (`"logro"`, `"coral"`, …) son el contrato que después consume la DB o la API. Los nombres de los miembros van en inglés; los valores, en español.
- Horas y fecha son strings de presentación; no hay manejo de fechas ni zona horaria en este spec.

Contrato de componentes:

```tsx
<AppShell sidebar={<Sidebar user={sessionUser} room={roomSummary} />}>
  <FeedHeader user={sessionUser} room={roomSummary} />
  <Composer user={sessionUser} />
  <PostCard post={post} currentUser={sessionUser} />
</AppShell>
```

Tokens en `app/globals.css` (`@theme`; las fuentes van en `@theme inline` porque referencian variables de `next/font`):

| Token                                        | Valor                                                                            |
| -------------------------------------------- | -------------------------------------------------------------------------------- |
| `--color-cream`                              | `#F6ECDF` (fondo de app)                                                         |
| `--color-surface`                            | `#FFFDF9` (tarjetas y sidebar)                                                   |
| `--color-line`                               | `#ECE0D0`                                                                        |
| `--color-line-soft`                          | `#F0E6D8`                                                                        |
| `--color-divider`                            | `#E7DAC8`                                                                        |
| `--color-ink`                                | `#3F362E`                                                                        |
| `--color-ink-soft`                           | `#4A4038`                                                                        |
| `--color-muted`                              | `#94887B`                                                                        |
| `--color-muted-strong`                       | `#8A7C6D`                                                                        |
| `--color-placeholder`                        | `#A89A8B`                                                                        |
| `--color-brand`                              | `#EE8164`                                                                        |
| `--color-brand-light`                        | `#F4977E`                                                                        |
| `--color-brand-strong`                       | `#D9583C`                                                                        |
| `--color-brand-deep`                         | `#C5503A`                                                                        |
| `--color-brand-soft`                         | `#FBE3D8`                                                                        |
| `--color-sky` / `--color-sky-soft`           | `#2E89A6` / `#C7E7F1`                                                            |
| `--color-leaf` / `--color-leaf-soft`         | `#3E9B6C` / `#CFEBD8`                                                            |
| `--color-lavender` / `--color-lavender-soft` | `#4E72C8` / `#CCD8F4`                                                            |
| `--font-display` / `--font-sans`             | Fredoka / Nunito                                                                 |
| `--shadow-card`, `--shadow-cta`              | `0 4px 16px -12px rgb(120 90 60 / .5)`, `0 8px 18px -8px rgb(238 129 100 / .75)` |

## Implementation plan

1. Instalar `lucide-react` y verificar que `npm run build` sigue pasando con el scaffold intacto.
2. En `app/globals.css` reemplazar los tokens del scaffold por la tabla de arriba y aplicar base (`bg-cream`, `text-ink`, `font-sans`, scrollbar fina). En `app/layout.tsx` cargar Fredoka y Nunito con `next/font/google`, borrar el bloque `prefers-color-scheme`, poner `lang="es"` y metadata `OpenDayCare · Feed`. Verificación: `/` responde con la tipografía y el fondo nuevos.
3. Crear `lib/mock-feed.ts` con los tipos y los datos: usuario "Caro Giménez", sala "Soles" con 12 niños y fecha "martes 17 jun", y 3 publicaciones con estructura equivalente a la referencia (logro, actividad con foto, anuncio) pero nombres y textos propios.
4. Crear `components/ui/avatar.tsx` (iniciales + variantes de `Accent`) y `components/feed/post-badge.tsx` (punto + label según `kind`).
5. Crear `components/feed/post-card.tsx`: cabeza con avatar, nombre, hora, "publicado por vos" y badge; línea "Para: …"; cuerpo; placeholder de foto con borde punteado para `actividad`; footer con corazón relleno, comentarios y "Editar". Renderizar los 3 posts en `app/page.tsx` para verlos.
6. Crear `components/layout/sidebar.tsx` (logo, CTA "Nueva publicación", nav con "Feed" activo y `aria-current="page"`, footer con usuario y botón de salida) y `components/layout/app-shell.tsx` (sidebar fija de 248px, main scrolleable, columna de 760px centrada). Envolver la página.
7. Crear `components/feed/feed-header.tsx` y `components/feed/composer.tsx`, y ensamblar el orden final: saludo → composer → "PUBLICADO HOY" → lista.
8. Pasar responsive: `hidden lg:flex` en la sidebar, paddings y tamaños de fuente reducidos en mobile, sin scroll horizontal.
9. Levantar `npm run dev`, comparar contra `references/screenshots/feed.png` a 1280×800 y guardar `.playwright-mcp/feed-home.png`; ajustar espaciados hasta que coincida. Borrar los imports y assets del scaffold que queden sin uso.

## Acceptance criteria

- [x] `npm run build` termina sin errores de TypeScript.
- [x] `npm run lint` termina sin errores.
- [x] A 1280px de ancho, `/` muestra sidebar de 248px y columna de contenido centrada de 760px máximo.
- [x] Por debajo de 1024px la sidebar no se renderiza y no aparece scroll horizontal.
- [x] El `<html>` declara `lang="es"` y el título es `OpenDayCare · Feed`.
- [x] Los títulos, nombres y labels de sección usan Fredoka; el resto del texto usa Nunito; Geist ya no se carga.
- [x] No queda ningún hex literal en el JSX de la app: todos los colores salen de tokens.
- [x] La nav marca "Feed" como activo con `aria-current="page"`; los otros tres ítems son inertes.
- [x] El header muestra "GUARDERÍA · SALA SOLES", "Buenas, Caro" y "12 niños · martes 17 jun", tomados de `lib/mock-feed.ts`.
- [x] El composer muestra el avatar "C", el texto "Compartí un momento…" y el botón de cámara.
- [x] Se renderizan 3 publicaciones con badges LOGRO, ACTIVIDAD y ANUNCIO en sus colores respectivos.
- [x] La publicación de actividad muestra el placeholder de foto punteado de 200px con su label.
- [x] Cada tarjeta muestra "Para: …", su cuerpo, el contador de reacciones con corazón relleno, el de comentarios y "Editar".
- [x] El footer del sidebar muestra "Caro Giménez", "Maestra · Soles" y un control con nombre accesible "Cerrar sesión".
- [x] Ningún componente de `app/` ni de `components/` usa `"use client"` ni `useState`.
- [x] Ningún enlace navega a una ruta inexistente: los CTA y "Editar" son `button` o `href="#"`.
- [x] Existe `.playwright-mcp/feed-home.png` y su comparación visual con `references/screenshots/feed.png` no muestra diferencias de estructura, color ni jerarquía.

## Decisions

- **Sí:** `enum` en vez de union types para `PostKind` y `Accent`, con nombres de miembros en inglés y valores en español. Son valores de runtime, así que el badge y el color se resuelven con un lookup por enum en vez de cadenas sueltas.
- **Sí:** shell compuesto en `app/page.tsx`, no en `app/layout.tsx`. El feed de familia tendrá otro nav; forzar el shell staff en el root layout obligaría a desarmarlo después.
- **Sí:** `lucide-react` para iconos, con imports nombrados desde `lucide-react`. Turbopack hace tree-shaking; si el bundle se infla o falla la resolución en RSC, se cambia a `lucide-react/icons/<nombre>` (entry points por icono, recomendados por la doc para SSR).
- **Sí:** tokens semánticos en `@theme` en vez de valores arbitrary en el JSX. Las próximas 14 pantallas comparten la paleta.
- **Sí:** Fredoka/Nunito con `next/font/google`, que ya es el patrón del layout actual y evita el flash de fuente del `<link>` de la referencia.
- **Sí:** datos en `lib/mock-feed.ts` con tipos. Reemplazarlo por la DB será cambiar el origen, no las props.
- **Sí:** contenido genérico equivalente en vez de copiar los textos de la referencia. La fidelidad exigida es de estructura y estilo.
- **Sí:** todo server component. Sin estado no hay razón para `"use client"`.
- **Sí:** desktop fiel y sidebar oculta en mobile. Es la mínima adaptación que no inventa un diseño mobile que la referencia no tiene.
- **No:** barra inferior mobile. Necesita decisiones de navegación que merecen su propio spec.
- **No:** rutas placeholder para los destinos inexistentes. 404s silenciosos confunden más que botones inertes.
- **No:** `next/image` para la "foto". Es un placeholder rayado, no hay asset.
- **No:** shadcn/ui ni otra librería de componentes. Tailwind + componentes propios alcanza y evita arrastrar un sistema de diseño ajeno.
- **No:** dark mode. La referencia no lo tiene; se elimina el bloque del scaffold.

## Risks

| Riesgo                                                                          | Mitigación                                                                                                      |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `next/font` descarga Fredoka/Nunito en build y falla sin red                    | El build ya depende de la red por Geist; si molesta, se reemplaza por un `<link>` de Google Fonts en el layout. |
| El `Image` de lucide choca con `next/image` en el mismo archivo                 | Importar como `ImageIcon`.                                                                                      |
| Diferencias de render por fuente variable vs. estática                          | Ajustar `line-height` y `letter-spacing` sin tocar la estructura.                                               |
| `cacheComponents` + `partialPrefetching` obligan a Suspense con datos dinámicos | La página es 100% estática, no hay fetching ni `use cache` que declarar.                                        |

## What is **not** in this spec

- Autenticación, sesión y roles.
- Base de datos, API routes y server actions.
- Interactividad del feed (likes, comentarios, composer).
- Las otras 14 pantallas y el feed de familia.
- Navegación mobile con barra inferior.
- Dark mode.
