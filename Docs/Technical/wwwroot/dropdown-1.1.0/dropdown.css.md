# Documento tecnico

## Archivo fuente

`SEINMX/wwwroot/dropdown-1.1.0/dropdown.css`

## Responsabilidad

Estilos del shadow DOM de `cb-dropdown`: trigger, input de busqueda, placeholder, listado y boton de lupa
movil.

## Donde se usa

Cargado por `dropdown.js` como `<link>` dentro del shadow root del componente.

## Dependencias

- Variables Bootstrap (`--bs-border-*`, `--bs-primary`, `--bs-border-radius`)
- Font Awesome 7 Free (`\f107` chevron, `\f002` lupa)

## Flujo interno / comportamiento

- `.cb-dropdown-placeholder` se superpone al input con `pointer-events: none` para no comerse el tap.
- `.cb-dropdown.is-open .cb-dropdown-placeholder` oculta el placeholder mientras el combo esta abierto.
- `.cb-dropdown-search` esta oculto por defecto; en `max-width: 768px` y sin `[hidden]` se muestra a la
  izquierda del chevron. `[hidden]` fuerza `display: none` para que el atributo no lo pise la media query.
- El trigger usa la clase `.cb-dropdown-trigger` (no un `button` generico) para que el boton de lupa no
  herede el chevron.

## Contratos y efectos secundarios

Ninguno fuera del shadow DOM. El listado usa `position: absolute`; el wrapper es `position: relative`.

## Consideraciones para modificarlo

- Si se mueve o agranda la lupa, ajustar `padding-right` del trigger y del placeholder en la media query
  (`4.5rem`) para que el texto no quede bajo el icono.
- Mantener `pointer-events: none` en el placeholder; quitarlo rompe el teclado en iOS.

## Registro de cambios del documento

- **2026-12-09** — Placeholder con `pointer-events: none`, clase `is-open` para ocultarlo al abrir, trigger
  acotado a `.cb-dropdown-trigger`, y boton `.cb-dropdown-search` visible solo en movil. Motivo: el tap en
  iPhone caia en el span y no activaba el input; se anadio atajo de lupa.
