# Contexto de Feature

## Proposito

Hacer que el boton de menu (hamburguesa) de AdminLTE abra y cierre el sidebar en iPhone al primer tap,
sin que un `resize` del visual viewport lo vuelva a colapsar.

## Alcance actual

- El control vive en `Views/Shared/_Layout.cshtml` (`data-lte-toggle="sidebar"`).
- AdminLTE `PushMenu` escucha `click` y, en cada `resize`, colapsa si el ancho es <= 992 px.
- `wwwroot/js/core/sidebar-toggle-ios.js` se carga despues de `adminlte.js`.

## Reglas de negocio y flujo actual

- En movil el body arranca con `sidebar-collapse`.
- El tap del hamburguesa debe alternar `sidebar-open` / `sidebar-collapse`.
- Un cambio de ancho que no cruce 992 px (teclado, barra de Safari/Chrome) no debe cerrar el menu.

## UI/UX actual

- Boton `type="button"` con icono de barras en la navbar oscura (no un `<a href="#">`).
- Tema y usuario siguen siendo dropdowns Bootstrap; no pasan por este script.

## Integraciones y dependencias

- `AdminLTE-4/js/adminlte.js` (`window.adminlte.PushMenu`).
- Clases `sidebar-expand-lg`, `sidebar-collapse`, `sidebar-open` en `body`.

## Archivos clave

- `SEINMX/Views/Shared/_Layout.cshtml`
- `SEINMX/wwwroot/js/core/sidebar-toggle-ios.js`
- `Docs/Technical/wwwroot/js/core/sidebar-toggle-ios.js.md`

## Riesgos / consideraciones

- No reemplazar `adminlte.js` entero: el parche es al prototipo `addSidebarBreakPoint`.
- Un upgrade de AdminLTE puede cambiar el export `adminlte.PushMenu`; hay que revalidar el script.
- El debounce de 400 ms evita doble toggle si iOS dispara `pointerup` y `click`.

## Registro de cambios del contexto

- **2026-12-09** — Hamburguesa como `<button>`, `pointerup` tactil y parche de breakpoint para ignorar
  resize de viewport iOS. Motivo: el menu no respondia al tap o se cerraba solo; hacia falta recargar.
- **2026-12-09** — Se dejo el click nativo (sin interceptar pointerup) y `pointer-events: none` en el
  icono. Motivo: en Android/iOS el tap corto no abría el menu.
