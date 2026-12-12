# SPEC 02 — Listado de niños

> **Estado:** Implemented
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-11
> **Objetivo:** Portar `references/pantallas/ninos.dc.html` a la ruta `/ninos` como listado de la sala con buscador en cliente y navegación real entre Feed y Niños.

## Por qué existe este spec

Es la primera pantalla del staff fuera de `/`. También introduce tres piezas que las próximas pantallas van a reutilizar: la navegación real del sidebar (ítem activo y `Link`), un `AlertBadge` genérico para consideraciones y un ancho de contenido configurable en `AppShell` (760px para el feed, 880px para Niños).

Además separa los datos por dominio (`mock-session`, `mock-feed`, `mock-children`) antes de que `mock-feed.ts` se convierta en el cajón de todo.

## Scope

**In:**

- Nueva ruta `app/ninos/page.tsx` (`/ninos`) con header "GESTIÓN / Niños", CTA inerte "Agregar niño", buscador, separador de sala y grilla de 8 tarjetas.
- `AppShell` con prop `width` (`"feed"` = 760px, `"wide"` = 880px).
- `Sidebar` con prop `activeItem`; Feed (`/`) y Niños (`/ninos`) pasan a ser `Link` reales con `aria-current="page"`; Avisos y Mi cuenta siguen inertes.
- `Child` guarda `birthDate` en ISO; la edad se calcula contra una fecha de referencia fija.
- `Child` guarda `considerations` con tipo y descripción; el detalle se muestra en un tooltip.
- `AlertBadge` genérico en `components/ui`: solo icono de alerta, tono coral y tooltip nativo.
- Extender `Accent` con `Rose`, `Leaf`, `Sun` y `Lilac`, con sus pares fondo/texto.
- Extraer `SessionUser` y `RoomSummary` a `lib/mock-session.ts`, y `Accent` a `lib/accent.ts`.
- `lib/mock-children.ts` con el tipo `Child` y los 8 niños de la referencia.
- Buscador en cliente por nombre, insensible a mayúsculas y tildes, con estado vacío.
- Actualizar `roomSummary.childrenCount` de 12 a 8 para que feed y Niños coincidan.
- Metadata propia de `/ninos`.
- Adaptación responsive: 2 columnas desde `sm`, 1 columna por debajo; sidebar ya oculta bajo `lg`.

**Out of scope (para specs futuros):**

- Perfil del niño (`perfil-nino.dc.html`), alta (`agregar-nino.dc.html`) y vincular padre (`vincular-padre.dc.html`).
- Rutas `/ninos/[id]` o `/ninos/nuevo`, incluso como placeholder.
- Ver el detalle completo de las consideraciones fuera del tooltip.
- Editar o eliminar niños.
- Filtros por edad, sala o consideración; orden alfabético; paginación.
- Persistencia, base de datos, API routes o server actions.
- Autenticación, sesión y roles.
- Navegación mobile con barra inferior.
- Las otras 13 pantallas de `references/pantallas/`.
- Dark mode.

## Data model

```ts
// lib/accent.ts
export enum Accent {
  Coral = "coral",
  Sky = "sky",
  Lavender = "lavender",
  Sand = "sand",
  Rose = "rose",
  Leaf = "leaf",
  Sun = "sun",
  Lilac = "lilac",
}
```

```ts
// lib/mock-session.ts
export type SessionUser = {
  name: string; // "Caro Giménez"
  initials: string; // "C"
  roleLabel: string; // "Maestra · Soles"
  room: string; // "Sala Soles"
  roomShort: string; // "Soles"
};

export type RoomSummary = {
  roomLabel: string; // "Sala Soles"
  childrenCount: number; // 8
  dateLabel: string; // "martes 17 jun"
};

export const sessionUser: SessionUser;
export const roomSummary: RoomSummary;

// Fecha del escenario mock: 2025-06-17 fue martes y coincide con dateLabel.
export const referenceDate = "2025-06-17";
```

```ts
// lib/mock-children.ts
export enum ConsiderationKind {
  Allergy = "alergia",
  PendingLink = "vinculo",
  Other = "otro",
}

export type ChildConsideration = {
  kind: ConsiderationKind;
  label: string; // descripción completa para el tooltip
};

export type Child = {
  id: string; // "mateo-fernandez"
  name: string; // "Mateo Fernández"
  initials: string; // "M"
  accent: Accent;
  birthDate: string; // "2022-03-14", ISO YYYY-MM-DD
  linkedParents: number; // 2
  considerations: ChildConsideration[];
};

export const children: Child[]; // exactamente 8, en el orden de la referencia
```

Datos de los 8 niños, en orden de presentación:

| Nombre          | Accent  | Nacimiento   | Padres | Consideraciones                       |
| --------------- | ------- | ------------ | ------ | ------------------------------------- |
| Mateo Fernández | `Sky`   | `2022-03-14` | 2      | `Allergy` · "Alergia al maní"         |
| Sofía Méndez    | `Rose`  | `2023-01-22` | 1      | —                                     |
| Benjamín Ruiz   | `Leaf`  | `2021-11-05` | 2      | —                                     |
| Valentina Soto  | `Sun`   | `2023-04-09` | 0      | `PendingLink` · "Padres sin vincular" |
| Tomás Díaz      | `Lilac` | `2022-02-27` | 1      | `Allergy` · "Alergia a la lactosa"    |
| Emma Castro     | `Rose`  | `2023-03-18` | 1      | —                                     |
| Lucas Romero    | `Sky`   | `2021-09-30` | 1      | —                                     |
| Olivia Vega     | `Leaf`  | `2023-05-12` | 1      | —                                     |

Convenciones:

- `birthDate` es un string ISO `YYYY-MM-DD`; no existe `ageYears` en el modelo.
- La edad se calcula con `getAgeYears(birthDate, referenceDate)` y se muestra como `"${ageYears} años"`.
- `getAgeYears` vive en `lib/age.ts`, compara en UTC y devuelve los años cumplidos. No se usa una librería de fechas.
- `referenceDate` es fija (`2025-06-17`), no la fecha real del sistema. Así las capturas y la hidratación son deterministas.
- `linkedParents` solo alimenta el subtítulo y no genera el badge. La consideración `PendingLink` se guarda explícitamente.
- Subtítulo: `"${ageYears} años · ${parentsLabel}"`, con `parentsLabel` = `"sin padres vinculados"` si es 0, `"1 padre vinculado"` si es 1, y `"${n} padres vinculados"` en el resto.
- El badge aparece solo si `considerations.length > 0`. Se muestra uno por niño, aunque haya varias consideraciones.
- El tooltip y el `aria-label` del badge son `considerations.map((c) => c.label).join(" · ")`.
- El orden del array es el orden de la grilla. No se ordena alfabéticamente.
- La búsqueda compara solo `name`, normalizado con `toLocaleLowerCase("es")` y sin diacríticos (`normalize("NFD").replace(/[\u0300-\u036f]/g, "")`). Así "sofia", "SOFÍA" y "Sofía" encuentran a Sofía.
- El contador del separador refleja la lista visible: "8 niños" al inicio, "1 niño" al filtrar uno. Usa singular/plural.

Contratos de componentes:

```tsx
<AppShell
  width="wide"
  sidebar={
    <Sidebar user={sessionUser} room={roomSummary} activeItem="children" />
  }
>
  <ChildrenHeader />
  <ChildrenDirectory
    roomLabel={roomSummary.roomLabel}
    children={children}
    referenceDate={referenceDate}
  />
</AppShell>
```

```tsx
<ChildCard child={child} referenceDate={referenceDate} />

<AlertBadge label="Alergia al maní" />
```

Tokens nuevos en `app/globals.css` (`@theme`):

| Token                                                  | Valor                 |
| ------------------------------------------------------ | --------------------- |
| `--color-accent-rose` / `--color-accent-rose-ink`      | `#F4B8CC` / `#C44A7A` |
| `--color-accent-leaf` / `--color-accent-leaf-ink`      | `#B9DEC4` / `#3E8B62` |
| `--color-accent-sun` / `--color-accent-sun-ink`        | `#F4DC8E` / `#9A7B1E` |
| `--color-accent-lilac` / `--color-accent-lilac-ink`    | `#C9B6E8` / `#7B5FC0` |
| `--color-alert-caution` / `--color-alert-caution-soft` | `#D9684A` / `#FBD8CC` |

`Avatar` suma el tamaño `xl` (`size-12 text-[19px]`, 48px) y los estilos de los cuatro acentos nuevos. `Accent.Sky` sigue usando `accent-sky` / `accent-sky-ink`. No se agregan tokens rosa para alertas: el badge usa un único tono coral.

## Implementation plan

1. Crear `lib/accent.ts` con los 4 acentos actuales y mover ahí `Accent`; actualizar imports en `lib/mock-feed.ts`, `components/ui/avatar.tsx`, `components/feed/post-card.tsx`, `components/feed/composer.tsx` y `components/layout/sidebar.tsx`. Verificar que el feed sigue igual con `npm run build`.
2. Crear `lib/mock-session.ts` con `SessionUser`, `RoomSummary`, `sessionUser`, `roomSummary` (`childrenCount: 8`) y `referenceDate = "2025-06-17"`; actualizar imports en `app/page.tsx`, `components/feed/feed-header.tsx`, `components/feed/post-card.tsx`, `components/feed/composer.tsx` y `components/layout/sidebar.tsx`. Verificar que `/` muestra "8 niños".
3. Agregar los tokens de acentos y alerta a `app/globals.css`, extender el enum `Accent` y `ACCENT_STYLES`, y sumar `xl` a `SIZE_STYLES` en `components/ui/avatar.tsx`. Verificar build.
4. Crear `lib/age.ts` con `getAgeYears(birthDate, referenceDate)` usando `Date.UTC`, incluyendo el ajuste cuando el cumpleaños todavía no ocurrió en el año de referencia. Verificar los casos `2022-06-17 → 3` y `2022-06-18 → 2` contra `2025-06-17`.
5. Crear `components/ui/alert-badge.tsx`: círculo coral de 28px con `TriangleAlert`, `role="img"`, `aria-label` y `title` con el texto recibido. Sin texto visible, sin estado y sin `"use client"`.
6. Crear `lib/mock-children.ts` con `ConsiderationKind`, `ChildConsideration`, `Child` y los 8 niños de la tabla. Verificar que `npx tsc --noEmit` pasa.
7. Crear `components/children/child-card.tsx`: avatar `xl`, nombre en Fredoka 16px, edad calculada con `getAgeYears`, subtítulo con pluralización, `AlertBadge` cuando hay consideraciones y tarjeta inerte (`<article>` dentro de `<li>`), sin chevron ni hover de elevación.
8. Crear `components/children/children-directory.tsx` con `"use client"`: input de búsqueda, normalización, separador "SALA SOLES" con contador visible, grilla de 2 columnas desde `sm` y mensaje "No encontramos niños con ese nombre." cuando no hay coincidencias.
9. Agregar la prop `width` a `AppShell` (default `"feed"`) y crear `app/ninos/page.tsx` con metadata "OpenDayCare · Niños", `ChildrenHeader` ("GESTIÓN", "Niños", botón inerte "Agregar niño") y `ChildrenDirectory` dentro de `AppShell width="wide"`. Verificar `/ninos` por URL.
10. Agregar `activeItem` a `Sidebar`, convertir Feed y Niños en `Link` con `aria-current`, dejar Avisos y Mi cuenta como botones inertes, y pasar `activeItem="feed"` desde `/` y `"children"` desde `/ninos`. Verificar navegación en ambos sentidos.
11. Pasar responsive, levantar `npm run dev`, comparar `/ninos` con `references/pantallas/ninos.dc.html` a 1280×800 y guardar `.playwright-mcp/ninos.png`; ajustar espaciados y verificar que no hay scroll horizontal a 1280 ni a 390px.

## Acceptance criteria

- [x] `npm run build` termina sin errores de TypeScript.
- [x] `npm run lint` termina sin errores.
- [x] `/` sigue mostrando el feed con sus 3 publicaciones y ahora dice "8 niños".
- [x] `/ninos` responde 200 y su título es `OpenDayCare · Niños`; `/` conserva `OpenDayCare · Feed`.
- [x] A 1280px, `/ninos` muestra sidebar de 248px y contenido centrado de 880px máximo.
- [x] La grilla usa 2 columnas desde 640px y 1 columna por debajo; no hay scroll horizontal a 1280px ni a 390px.
- [x] El header muestra "GESTIÓN" en `brand-strong`, el h1 "Niños" en Fredoka y el CTA "Agregar niño" como `button` inerte con icono de suma.
- [x] El buscador tiene placeholder "Buscar niño…" y nombre accesible; "sofia" deja solo a Sofía Méndez.
- [x] La búsqueda ignora mayúsculas y tildes: "SOFÍA", "sofia" y "Sofia" dan el mismo resultado.
- [x] "zzz" no muestra tarjetas y sí el mensaje "No encontramos niños con ese nombre."
- [x] El separador muestra "SALA SOLES", una línea y el contador visible: "8 niños" al inicio, "1 niño" al filtrar uno.
- [x] Se renderizan 8 tarjetas en este orden: Mateo, Sofía, Benjamín, Valentina, Tomás, Emma, Lucas y Olivia.
- [x] Ningún `Child` tiene `ageYears`; todos tienen `birthDate` en ISO y el tipo lo exige.
- [x] Las edades se calculan desde `birthDate` contra `referenceDate`: Mateo muestra 3 años, Sofía 2, Valentina 2 y Tomás 3.
- [x] Cada tarjeta muestra un avatar de 48px con su inicial y par de color, el nombre en Fredoka 16px y el subtítulo `"N años · …"`.
- [x] El subtítulo usa "sin padres vinculados", "1 padre vinculado" o "2 padres vinculados" según corresponda, sin errores de plural.
- [x] Solo Mateo, Valentina y Tomás muestran `AlertBadge`; los otros cinco no muestran ningún badge.
- [x] El badge es un círculo coral de 28px con un triángulo de alerta, sin texto visible.
- [x] El badge de Mateo tiene `title` y `aria-label` "Alergia al maní"; el de Tomás "Alergia a la lactosa"; el de Valentina "Padres sin vincular".
- [x] No aparece ningún texto visible "MANÍ", "LACTOSA" ni "VINCULAR" en las tarjetas.
- [x] Ninguna tarjeta es enlace ni botón, y ninguna muestra chevron.
- [x] En `/ninos`, "Niños" es el único ítem con `aria-current="page"` y el estilo activo; "Feed" es un enlace a `/`.
- [x] En `/`, "Feed" es el activo y "Niños" enlaza a `/ninos`.
- [x] "Avisos" y "Mi cuenta" siguen siendo botones inertes con `aria-disabled`, y "Nueva publicación" sigue inerte.
- [x] No hay hex literales en el JSX nuevo: todos los colores salen de tokens de `@theme`.
- [x] `Accent` se importa desde `lib/accent.ts`, `SessionUser`/`RoomSummary`/`referenceDate` desde `lib/mock-session.ts`, y `Child`/`children` desde `lib/mock-children.ts`; no quedan imports de esos símbolos desde `lib/mock-feed.ts`.
- [x] `"use client"` aparece únicamente en `components/children/children-directory.tsx`.
- [x] Existe `.playwright-mcp/ninos.png` y la pantalla coincide con `references/pantallas/ninos.dc.html` en sidebar, header, buscador, separador, grilla y tarjetas.

## Decisions

- **Sí:** ruta `/ninos`, sin tilde. Las URLs no llevan `ñ` y coincide con el nombre del archivo de referencia.
- **Sí:** `birthDate` ISO y edad calculada. Guardar años obliga a actualizar registros cada cumpleaños y no permite ordenar por edad real.
- **Sí:** `referenceDate = "2025-06-17"` fija. Coincide con el "martes 17 jun" del feed, mantiene las edades de la referencia y evita diferencias entre servidor y cliente.
- **Sí:** `getAgeYears` en `lib/age.ts` con UTC. Es una función pura, sin dependencias, y el cálculo no depende de la zona horaria del navegador.
- **Sí:** `considerations` explícitas con `kind` y `label`. Alimentan un badge genérico y mañana pueden agruparse en el perfil.
- **Sí:** `linkedParents` separado de las consideraciones. El subtítulo necesita el número; el vínculo pendiente es una consideración editorial.
- **Sí:** la consideración de vínculo pendiente se guarda explícitamente en Valentina. El badge no se deriva de `linkedParents`, así ambos datos pueden evolucionar por separado.
- **Sí:** `AlertBadge` icon-only con `title` y `aria-label`. El dato no se ve a simple vista, pero la tarjeta queda limpia y el detalle aparece al pasar el mouse.
- **Sí:** un solo tono coral. Al no haber label visible, el rosa de VINCULAR deja de aportar información.
- **Sí:** un badge por niño aunque haya varias consideraciones; el tooltip las une con " · ".
- **Sí:** buscador funcional en cliente. Con 8 niños no hace falta servidor y evita un input que parece interactivo pero no hace nada.
- **Sí:** comparación sin tildes ni mayúsculas. "Sofía" se escribe con tilde; un filtro literal fallaría con "sofia".
- **Sí:** extender `Accent` y moverlo a `lib/accent.ts`. Lo comparten feed y niños, así que no puede quedar en `mock-feed.ts`.
- **Sí:** separar sesión, feed y niños en tres archivos. Cada pantalla nueva no agranda un único mock.
- **Sí:** `AppShell` con `width` por defecto `"feed"`. El feed no cambia y Niños obtiene sus 880px sin duplicar el `main`.
- **Sí:** copiar los 8 niños de la referencia con nombres, edades, padres y acentos. La comparación visual y de datos puede ser 1:1.
- **Sí:** unificar el contador en 8 y derivar el separador del array. Feed y Niños no pueden mostrar cantidades distintas.
- **Sí:** tarjetas inertes, sin chevron ni hover de elevación. El perfil no existe y una tarjeta que parece clickeable pero no navega es peor que una tarjeta claramente estática.
- **Sí:** `Link` de Next para Feed y Niños; Avisos y Mi cuenta siguen como `button` con `aria-disabled`.
- **Sí:** metadata por página. Sin eso `/ninos` hereda el título "OpenDayCare · Feed".
- **No:** tooltip CSS o con JavaScript. El nativo alcanza para este mock y no agrega un elemento focusable.
- **No:** campo `allergies` separado. Las alergias son consideraciones y no necesitan un canal propio.
- **No:** calcular la edad con la fecha real del sistema. Rompe la referencia y puede provocar diferencias de hidratación.
- **No:** rutas placeholder para perfil o alta. Se implementan en sus specs.
- **No:** orden alfabético. La referencia usa un orden propio y cambiarlo rompe la comparación.
- **No:** filtros por edad, padres o consideración. La búsqueda por nombre cubre esta spec.
- **No:** paginación. Son 8 niños.
- **No:** barra de navegación mobile. Sigue pendiente de un spec propio.
- **No:** reutilizar `PostBadge` para las alertas. Su API está atada a `PostKind`.

## Risks

| Riesgo                                                                             | Mitigación                                                                                                          |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `references/screenshots/ninos.png` está incompleta (contenido vacío y Feed activo) | Usar `ninos.dc.html` como fuente de verdad y `ninos2.png` como apoyo. No tomar `ninos.png` como criterio visual.    |
| El tooltip nativo no se ve en touch ni con foco de teclado                         | Aceptado para este mock; el perfil del niño mostrará las consideraciones completas.                                 |
| Una consideración `PendingLink` puede quedar desincronizada con `linkedParents`    | Los datos mock se cuidan a mano; el criterio de Valentina verifica el caso y la futura DB debería validar la regla. |
| Error de edad en el día exacto del cumpleaños                                      | `getAgeYears` compara mes y día en UTC; se verifican los casos `2022-06-17` y `2022-06-18` contra `2025-06-17`.     |
| El buscador cliente arrastra `ChildCard` y `AlertBadge` al bundle cliente          | Son presentacionales y sin APIs del browser; el costo es de bundle, no de comportamiento.                           |
| Mover `Accent` y `SessionUser` deja imports rotos                                  | Actualizar todos los consumidores en el mismo paso y verificar con `npx tsc --noEmit` y build.                      |
| La búsqueda con tildes no encuentra nombres                                        | Normalizar con `NFD` y quitar el rango `\u0300-\u036f` antes de comparar.                                           |
| `cacheComponents` + `partialPrefetching` con un componente cliente                 | La página es estática; el filtro no hace fetching ni usa datos dinámicos.                                           |
| Cambiar `childrenCount` a 8 afecta el feed                                         | Es intencional y está cubierto por un criterio de aceptación sobre `/`.                                             |
| El sidebar con `Link` cambia el layout o los estilos activos                       | Reutilizar las mismas clases actuales y verificar `/` y `/ninos` con `aria-current` en la captura.                  |

## What is **not** in this spec

- Perfil del niño con el detalle completo de las consideraciones.
- Alta de niño y vinculación de padres.
- Edición, eliminación o persistencia de niños.
- Filtros por edad, sala, padres o consideraciones.
- Paginación y orden alfabético.
- Autenticación, sesión y roles.
- Base de datos, API routes y server actions.
- Navegación mobile.
- Dark mode.
- Las otras pantallas de `references/pantallas/`.
