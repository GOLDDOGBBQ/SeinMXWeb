# Documento tecnico

## Archivo fuente

`SEINMX/Views/Shared/_Layout.cshtml`

## Responsabilidad

Layout principal autenticado: navbar, sidebar AdminLTE, scripts globales (Bootstrap, AdminLTE,
cb-dropdown, core JS).

## Donde se usa

`_ViewStart.cshtml` de las areas y vistas que no definen otro layout.

## Dependencias

- AdminLTE 4 + Bootstrap 5
- `dropdown-1.1.2.js` (modulo ES)
- `js/core/sidebar-toggle-ios.js` (despues de adminlte.js)

## Flujo interno / comportamiento

- El hamburguesa es `<button type="button" class="nav-link">` con `data-lte-toggle="sidebar"` (no
  `<a href="#">`).
- `cb-dropdown` se carga por nombre versionado para evitar cache en iOS.

## Contratos y efectos secundarios

`TempData` de toasts se renderiza en este layout; las vistas no deben repetir esos bloques.

## Consideraciones para modificarlo

- Al cambiar el combo, subir el numero en el nombre del archivo JS/CSS y en el `src` de este layout.
- El script iOS del sidebar debe quedar despues de `adminlte.js`.

## Registro de cambios del documento

- **2026-12-09** — Hamburguesa a `<button>`; carga `dropdown-1.1.1.js` y `sidebar-toggle-ios.js`.
  Motivo: cache del combo en iPhone y menu que no respondia al tap.
- **2026-12-09** — `dropdown-1.1.2.js`; el icono del menu no captura pointer-events. Motivo: el tap
  corto no abría el sidebar.
