# Contexto de Feature

## Proposito

Combobox reutilizable `<cb-dropdown>` para seleccionar un valor de catalogo con busqueda (memoria o remoto).
Sustituye un `<select>` cuando el catalogo no cabe en las opciones precargadas de `open()`.

## Alcance actual

- Componente nativo (Custom Element) en `SEINMX/wwwroot/dropdown-1.1.0/`.
- Usado en cotizacion, orden de compra y producto (cliente, producto, etc.).
- En movil (`max-width: 768px`) muestra un boton de lupa que enfoca el input para abrir el teclado.

## Reglas de negocio y flujo actual

- Al abrir se piden opciones iniciales con `dataProvider.open()`.
- Filtrar el catalogo completo requiere escribir en el input (`dataProvider.search`).
- Si el teclado no aparece, el usuario solo ve el precargado y no puede buscar.

## UI/UX actual

- Trigger `div.form-select` (no `<button>`) con input interno, placeholder superpuesto y chevron.
- Listado flotante (Floating UI) debajo del trigger; solo un combo abierto a la vez.
- En movil, icono de lupa a la izquierda del chevron; no se muestra en escritorio.
- Tap fuera o sobre una opcion cierra. Tap en el campo, el trigger o la lupa no cierra.

## Integraciones y dependencias

- Layout global carga `dropdown-1.1.0/dropdown-1.1.2.js`.
- Proveedores por vista (in-memory o HTTP).
- Estilos propios + Bootstrap en el shadow root.

## Archivos clave

- `SEINMX/wwwroot/dropdown-1.1.0/dropdown-1.1.2.js`
- `SEINMX/wwwroot/dropdown-1.1.0/dropdown-1.1.2.css`
- `SEINMX/wwwroot/dropdown-1.1.0/dataProviders.js`
- `Docs/Technical/wwwroot/dropdown-1.1.0/dropdown.js.md`

## Riesgos / consideraciones

- iOS no muestra teclado si el `focus()` del input no va en el mismo gesto del usuario, o si el input esta
  anidado en un `<button>`.
- Un overlay sobre el input (placeholder sin `pointer-events: none`) abre el combo sin activar busqueda.
- El boton de lupa es un atajo; el tap en el campo debe abrir teclado. Al abrir un combo se cierran los demas.
- iPhone cachea el modulo ES por URL: hay que versionar el nombre del archivo, no solo el contenido.

## Registro de cambios del contexto

- **2026-12-09** — Correccion de busqueda tactil en iPhone/Chrome: el placeholder ya no intercepta el tap, el
  combo no se cierra al retocar el campo, y en movil hay un boton de lupa que enfoca el input. Motivo: el
  listado se abria pero el teclado no, y solo se podian elegir opciones precargadas.
- **2026-12-09** — Trigger `div`, cierre de otros combos al abrir, JS/CSS `1.1.1` anti-cache. Motivo: el
  primer tap no abria teclado, las listas se encimaban, y el navegador servia el script viejo.
- **2026-12-09** — `blur`+`focus` si el input sigue activo tras cerrar el teclado; assets `1.1.2`.
  Motivo: iOS deja el foco en el combo y el tap simple no reabre el teclado.
