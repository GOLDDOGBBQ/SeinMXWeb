# Documento tecnico

## Archivo fuente

`SEINMX/wwwroot/js/core/sidebar-toggle-ios.js`

## Responsabilidad

Complemento de AdminLTE PushMenu: no colapsar el menu cuando `resize` no cruza el breakpoint 992.
El tap del hamburguesa queda en el `click` nativo de AdminLTE.

## Donde se usa

Cargado en `Views/Shared/_Layout.cshtml` inmediatamente despues de `adminlte.js`.

## Dependencias

- `window.adminlte.PushMenu` (export UMD de AdminLTE 4)
- Elementos `[data-lte-toggle="sidebar"]` en la navbar

## Flujo interno / comportamiento

### Tap

No intercepta `pointerup` ni `click`. Un `preventDefault` ahi exigia dejar el icono apretado en Android/iOS.
El icono FA (`svg`/`i`) tiene `pointer-events: none` en el layout para que el tap caiga en el `button`.

### Breakpoint

Sustituye `PushMenu.prototype.addSidebarBreakPoint`:

- Primera llamada parcheada: memoriza si el viewport es movil; en movil no vuelve a `collapse()` (el
  HTML ya trae `sidebar-collapse`); en desktop si corre la logica original (`expand`).
- Llamadas siguientes: si sigue al mismo lado de 992, no hace nada. Solo al cruzar el breakpoint corre
  el metodo original.

## Contratos y efectos secundarios

- No cambia Tema ni el dropdown de usuario.
- Si `adminlte.PushMenu` no existe, el script no hace nada (el click nativo de AdminLTE sigue).

## Consideraciones para modificarlo

- Mantener la carga **despues** de `adminlte.js`.
- No bajar el debounce por debajo del intervalo tipico click-despues-de-pointerup en iOS.

## Registro de cambios del documento

- **2026-12-09** — Script creado. Motivo: en iPhone el hamburguesa no abria el menu o se cerraba al
  dispararse `resize` (teclado / barra).
- **2026-12-09** — Se quito el `pointerup` sintetico. Motivo: el tap corto no abría el menu; hacia falta
  dejar el icono apretado.
