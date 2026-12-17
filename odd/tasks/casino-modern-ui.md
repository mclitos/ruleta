# UI Casino moderno para la ruleta

Adaptar el artboard `design/propuestas-ruleta/01-casino.html` a React, Tailwind y Framer Motion usando los tokens de `design/system.md`, sin romper la lógica de sorteo ni los tests actuales.

## Specs

- **S1**: "Implement the design artboard design/propuestas-ruleta/01-casino.html"
- **S2**: "Artboard: design/propuestas-ruleta/01-casino.html"
- **S3**: "Title: Casino moderno"
- **S4**: "Tradeoff: El rodillo ocupa el escenario; el historial queda debajo."
- **S5**: "Implement it in the project's real stack. Use the artboard as the visual spec: map its parts to the project's existing components and styles, and do not copy the artboard HTML verbatim."
- **S6**: "Take colors, typography, spacing, radius and shadows from design/system.md, the project's token source."
- **S7**: "haz que sean 5 nombres". "cuando la ruleta es girando ya viene en rojo el ganado no me gusta eso , puedes hacer que el color rojo del ganado se ponga justo cuando se detenga"
- **S8**: "que los ganadores el recuadro salga de colores usando la paleta que tenemos"
- **S9**: "Report progress with the gentle_design tool: action \"handoff\", target \"propuestas-ruleta/01-casino.html\", status \"in_progress\" when you start; status \"implemented\" when it is done, with previewUrl set to the running app's loopback URL (localhost, 127.0.0.1 or [::1]) when one is running, so the canvas can compare it with the artboard."

## Tasks

- T1 | S5, S7, S8 | inline | 8de0822 | rojo confirmado — 3 fallos de Casino por elementos ausentes, 21 pruebas anteriores en verde.
- T2 | S1-S7 | inline | 8de0822 | verificado — cinco filas, ganador centrado y resaltado al finalizar; ronda centrada en el encabezado.
- T3 | S8 | inline | 8de0822 | verificado — 7 colores y contraste AA; 24 e2e y 84 unitarios pasaron.
- T4 | S1-S9 | inline | 8de0822 | verificación funcional completa; revisión independiente pendiente por PATH.

## Log

- **L1**: Implement the design artboard design/propuestas-ruleta/01-casino.html

Artboard: design/propuestas-ruleta/01-casino.html
Title: Casino moderno
Tradeoff: El rodillo ocupa el escenario; el historial queda debajo.

Implement it in the project's real stack. Use the artboard as the visual spec: map its parts to the project's existing components and styles, and do not copy the artboard HTML verbatim.
Take colors, typography, spacing, radius and shadows from design/system.md, the project's token source.

Report progress with the gentle_design tool: action "handoff", target "propuestas-ruleta/01-casino.html", status "in_progress" when you start; status "implemented" when it is done, with previewUrl set to the running app's loopback URL (localhost, 127.0.0.1 or [::1]) when one is running, so the canvas can compare it with the artboard.
This design is not linked to an ODD feature document: size it under the project's ODD rules as usual.
This handoff itself commits nothing.
- **L2**: "haz que sean 5 nombres" (comentario de diseño `qdcp2sqe` en `design/propuestas-ruleta/01-casino.html`).
- **L3**: "que los ganadores el recuadro salga de colores usando la paleta que tenemos" (comentario de diseño `rzq81qs4`).
- **L4**: Inicio de handoff registrado con `gentle_design` (`in_progress`). El artboard elegido es `design/propuestas-ruleta/01-casino.html`; la ventana de stream conserva su rodillo clásico.
- **L5**: "para haz el plan y espera al reset de la 5 horas". Implementación pausada a pedido; el primer intento de `npm run test:e2e -- casino-ui.spec.js` agotó 30 s y dejó un `vite preview` huérfano, que se cerró. Plan acordado: (1) ejecutar el e2e nuevo y confirmar rojo; (2) implementar escenario centrado y rodillo casino de cinco filas en `App.jsx`, `Reel.jsx` y `SpinControls.jsx`, conservando el `Reel` clásico para `StreamView`; (3) rediseñar `WinnersPanel.jsx` como panel horizontal inferior con tarjetas de la paleta y contraste AA; (4) actualizar documentación y metadatos, ejecutar unitarios, e2e, build y Docker, y reportar `handoff` como `implemented` con la URL de preview. No continuar hasta el reset de cuota.

- **L6**: «dale comencemos». Retomado en la rama de diseño.

- **L7**: El verificador independiente no arrancó por `node` ausente en su PATH. El proceso principal usa NVM v24.14.0. Los e2e de stream pasaron.

- **L8**: `npm test` 84/84, `npm run test:e2e` 24/24, build correcto y Docker healthy. Capturas con cinco filas y ganador centrado sin desborde a 360 px (claro) y 1440 px (oscuro). Handoff `implemented` en http://localhost:8125. Sin commit de implementación. El primer assess requiere declarar los archivos nuevos.

- **L9**: «cuando la ruleta es girando ya viene en rojo el ganado no me gusta eso , puedes hacer que el color rojo del ganado se ponga justo cuando se detenga». Reproducido y corregido en la rama Casino de AnimatedStrip con `revealed`. 25 e2e en verde, build y Docker healthy.

- **L10**: «el texto Ronda 4 12 juegos .... , este texto , se puede poner arriba entre Ruleta de rifas y el icono de sonido , centrado si es posible». Datos en Header entre logo y controles, segunda línea en pantallas angostas. 26 e2e aprobados, build correcto, Docker healthy.

- **L11**: «perfecto ya trabaja bien , pasa a main este branch queda aprovado». Cortes: maquetas `9cec5c6`, control Casino y pruebas T1–T4 `8de0822`, ajustes iniciales y demo opcional `aa389b7` (88 unitarios, 27 e2e, build correcto y Docker healthy). Se conserva la limitación de revisión independiente de L7.
