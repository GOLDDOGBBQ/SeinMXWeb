# Documento tecnico

## Archivo fuente

`SEINMX/wwwroot/dropdown-1.1.0/dropdown.js`

## Responsabilidad

Web component `cb-dropdown`: combobox con busqueda, listado flotante (Floating UI) y proveedores de datos
(`open` / `search` / `scroll`). Es el control de catalogo usado en formularios (cotizacion, orden de compra,
producto).

## Donde se usa

Cargado como modulo ES en `Views/Shared/_Layout.cshtml`. El tag `<cb-dropdown>` aparece en vistas de
cotizacion, orden de compra y producto. Estilos: `dropdown.css` (shadow DOM).

## Dependencias

- `@floating-ui/dom` (CDN) para posicionar el listado
- `dataProviders.js` (`InMemoryDataProvider` por defecto)
- Proveedores remotos (p. ej. `clientsDataProvider-1.1.1.js`) asignados desde las vistas
- `dropdown.css` y Bootstrap dentro del shadow root
- Font Awesome 7 (icono de chevron y lupa), tipografia global de la pagina

## Flujo interno / comportamiento

### Apertura

`pointerup` en el trigger (`.cb-dropdown-trigger`) llama a `#showDropdown`:

1. Oculta el placeholder (clase `is-open`) y hace `searchBox.focus()` en el mismo gesto.
2. Llama `dataProvider.open()` (opciones precargadas; no es busqueda).
3. Encola en microtask el listener de cierre en `document` (`pointerup`).

La busqueda real solo ocurre en el evento `input` del `searchBox` (`dataProvider.search`).

### Foco y teclado movil

- El placeholder (`.cb-dropdown-placeholder`) tiene `pointer-events: none` para que el tap llegue al `input`.
- `pointerdown` / `pointerup` en el `input` re-enfocan el campo sin cerrar el listado.
- Un tap dentro del control (trigger, input, boton de lupa) no cierra; solo cierra un tap fuera o una opcion.

### Boton de busqueda en movil

Visible si `matchMedia('(max-width: 768px)')`. Es un `button` hermano del trigger (no anidado). En
`pointerdown` evita tomar el foco; en `pointerup` abre el combo si hace falta y enfoca el input en el mismo
gesto para que iOS muestre el teclado. En escritorio el boton queda `hidden`.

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
- No anidar el boton de lupa dentro del trigger (`<button>` dentro de `<button>`).
- El cierre usa `event.composedPath()` porque el listener vive en `document` y `event.target` se retargetea
  al host del shadow DOM.

## Registro de cambios del documento

- **2026-12-09** — Foco/teclado en iPhone y Chrome movil: placeholder deja de interceptar el tap, el input se
  re-enfoca en el gesto tactil, un segundo tap en el campo ya no cierra el combo, y en viewport `max-width:
  768px` se muestra un boton de lupa que enfoca el input para abrir el teclado. Motivo: el listado se abria
  con `open()` pero `search()` no corria porque el teclado no aparecia.
