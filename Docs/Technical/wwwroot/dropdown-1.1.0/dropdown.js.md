# Documento tecnico

## Archivo fuente

`SEINMX/wwwroot/dropdown-1.1.0/dropdown-1.1.2.js`

## Responsabilidad

Web component `cb-dropdown`: combobox con busqueda, listado flotante (Floating UI) y proveedores de datos
(`open` / `search` / `scroll`). Es el control de catalogo usado en formularios (cotizacion, orden de compra,
producto).

## Donde se usa

Cargado como modulo ES en `Views/Shared/_Layout.cshtml` (`dropdown-1.1.2.js`, nombre versionado para
evitar cache). El tag `<cb-dropdown>` aparece en vistas de cotizacion, orden de compra y producto.
Estilos: `dropdown-1.1.2.css` (shadow DOM).

## Dependencias

- `@floating-ui/dom` (CDN) para posicionar el listado
- `dataProviders.js` (`InMemoryDataProvider` por defecto)
- Proveedores remotos (p. ej. `clientsDataProvider-1.1.1.js`) asignados desde las vistas
- `dropdown-1.1.2.css` y Bootstrap dentro del shadow root
- Font Awesome 7 (icono de chevron y lupa), tipografia global de la pagina

## Flujo interno / comportamiento

### Apertura

El trigger es un `div.form-select.cb-dropdown-trigger` (no un `<button>`, para que el primer tap
en iOS sea un tap nativo al `input`).

- `pointerdown` tactil en el trigger: si el tap no cayo en el input, `preventDefault` + `focus`;
  abre el combo si esta cerrado.
- `pointerup` en el trigger llama a `#showDropdown`.
- `#showDropdown` cierra cualquier otro `cb-dropdown` abierto, oculta el placeholder (`is-open`),
  enfoca el input, llama `dataProvider.open()` y encola el listener de cierre en `document`.

La busqueda real solo ocurre en el evento `input` del `searchBox` (`dataProvider.search`).

### Foco y teclado movil

- El placeholder (`.cb-dropdown-placeholder`) tiene `pointer-events: none` para que el tap llegue al `input`.
- `pointerdown` / `pointerup` en el `input` re-enfocan el campo sin cerrar el listado.
- Un tap dentro del control (trigger, input, boton de lupa) no cierra; solo cierra un tap fuera o una opcion.

### Boton de busqueda en movil

Visible si `matchMedia('(max-width: 768px)')`. Es un `button` hermano del trigger. En `pointerdown`
evita tomar el foco (`preventDefault` + `stopPropagation`). En `pointerup` no detiene la
propagacion (para que el otro combo abierto se cierre), abre si hace falta y enfoca el input.

## Contratos y efectos secundarios

- `open()` pinta el catalogo inicial; el catalogo completo filtrable exige que el usuario pueda escribir
  (evento `input`).
- Cerrar limpia `searchBox.value` y restaura el texto del placeholder (seleccion o "Selecciona...").
- Evento `change` con `detail.selected` solo si cambio el valor al elegir opcion.

## Consideraciones para modificarlo

- iOS solo abre el teclado virtual si `input.focus()` ocurre de forma sincrona en el gesto del usuario.
  No insertar `await` ni timers antes del `focus()` de apertura.
- No poner `pointer-events` en el placeholder distinto de `none`: un tap en el span abre el combo sin activar
  el input.
- No convertir el trigger otra vez en `<button>`: anidar el input rompe el teclado en el primer tap iOS.
- El cierre usa `event.composedPath()` porque el listener vive en `document` y `event.target` se retargetea
  al host del shadow DOM.
- Al versionar el componente, cambiar el nombre de archivo JS/CSS y el `src` del layout; iOS cachea
  `dropdown.js` sin query string.

## Registro de cambios del documento

- **2026-12-09** — Foco/teclado en iPhone y Chrome movil: placeholder deja de interceptar el tap, el input se
  re-enfoca en el gesto tactil, un segundo tap en el campo ya no cierra el combo, y en viewport `max-width:
  768px` se muestra un boton de lupa que enfoca el input para abrir el teclado. Motivo: el listado se abria
  con `open()` pero `search()` no corria porque el teclado no aparecia.
- **2026-12-09** — Trigger pasa de `<button>` a `div`; primer tap tactil enfoca el input; al abrir se cierran
  los demas `cb-dropdown`; la lupa ya no hace `stopPropagation` en `pointerup`; archivos `dropdown-1.1.1.js`
  y `.css` para saltar cache. Motivo: el primer tap no abria teclado, las listas se encimaban, y iPhone
  servia el JS viejo.
- **2026-12-09** — Si el teclado se cerro a mano y el input sigue con foco, el siguiente tap hace
  `blur`+`focus` (`dropdown-1.1.2.js`). Motivo: iOS no reabre el teclado con un `focus()` repetido.
