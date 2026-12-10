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

- Trigger tipo `form-select` con input interno, placeholder superpuesto y chevron.
- Listado flotante (Floating UI) debajo del trigger.
- En movil, icono de lupa a la izquierda del chevron; no se muestra en escritorio.
- Tap fuera o sobre una opcion cierra. Tap en el campo, el trigger o la lupa no cierra.

## Integraciones y dependencias

- Layout global carga `dropdown-1.1.0/dropdown.js`.
- Proveedores por vista (in-memory o HTTP).
- Estilos propios + Bootstrap en el shadow root.

## Archivos clave

- `SEINMX/wwwroot/dropdown-1.1.0/dropdown.js`
- `SEINMX/wwwroot/dropdown-1.1.0/dropdown.css`
- `SEINMX/wwwroot/dropdown-1.1.0/dataProviders.js`
- `Docs/Technical/wwwroot/dropdown-1.1.0/dropdown.js.md`

## Riesgos / consideraciones

- iOS no muestra teclado si el `focus()` del input no va en el mismo gesto del usuario.
- Un overlay sobre el input (placeholder sin `pointer-events: none`) abre el combo sin activar busqueda.
- El boton de lupa es un atajo, no el unico camino; el tap en el campo debe seguir abriendo teclado.

## Registro de cambios del contexto

- **2026-12-09** — Correccion de busqueda tactil en iPhone/Chrome: el placeholder ya no intercepta el tap, el
  combo no se cierra al retocar el campo, y en movil hay un boton de lupa que enfoca el input. Motivo: el
  listado se abria pero el teclado no, y solo se podian elegir opciones precargadas.
