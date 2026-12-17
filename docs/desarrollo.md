# Desarrollo

Guía para buildear, deployar y verificar cambios. La app no tiene backend ni base de
datos: el único artefacto es `dist/`.

## Requisitos

| Herramienta | Versión | Para qué |
| --- | --- | --- |
| Node | 20.19+ o 22.12+ | Lo que pide Vite 8 |
| npm | El del Node instalado | Dependencias y scripts |
| Docker + Compose | Opcional | Build y deploy como contenedor |

## Scripts

```bash
npm install
npm run dev       # http://localhost:5173 (host expuesto en la red local)
npm run build     # genera dist/
npm run preview   # sirve dist/ localmente
npm test          # tests de lógica pura de src/lib (node:test)
npm run test:e2e  # Playwright sobre la build, en el puerto 4173
npm run test:all  # las dos capas
```

No hay lint. `npm test` corre `node --test` sobre `src/lib/*.test.js`:
`sanitizeSettings`, `randomSpinDuration`, `secureRandomIndex`, `sanitizeWinners` y
los helpers del stream y de color. No hay DOM ni navegador en esos tests, así que
componentes y animaciones se verifican a mano (ver abajo).

Los imports relativos dentro de `src/lib` llevan extensión `.js` explícita para que
Node pueda cargar los módulos sin bundler.

### Tests de navegador (`e2e/`)

`npm run test:e2e` corre Playwright **contra la build de producción**, no contra el
dev server: el `webServer` de `playwright.config.js` hace `npm run build` y sirve
`dist/` con `vite preview` en el puerto 4173. Así se prueba el mismo artefacto que
sirve Docker. La primera vez hay que bajar el navegador:

```bash
npx playwright install chromium
```

Cubre lo que `node:test` no puede: giro completo con revelado, registro único en el
historial, `autoRemove`, persistencia al recargar, duración sorteada dentro del
rango (leída del `BroadcastChannel`), barra espaciadora, lista vacía, sincronía con
la ventana de stream, que el stream no escriba `localStorage`, `prefers-reduced-motion`
y el anuncio `aria-live` del ganador. `e2e/casino-ui.spec.js` verifica las cinco filas,
el ganador centrado, la posición del historial y el contraste de las tarjetas.

Los tests trabajan sobre la **pestaña activa**. El navegador frena una pestaña de
fondo, y ahí un click o un `fill` puede perderse sin error: `spin()` y los helpers
que escriben llaman a `page.bringToFront()` antes de interactuar. Además `fill`
sobre el textarea de participantes se descartaba de vez en cuando, así que se escribe
con teclado (`ControlOrMeta+a` + `insertText`) y se comprueba el valor antes de
guardar. Si un test escribe algo, que lo afirme antes de seguir.

Los artefactos de fallo (`test-results/`, `playwright-report/`) están ignorados por
git.

## Docker

Para probar cambios locales, compilá desde el repositorio:

```bash
docker compose -f compose.build.yaml up -d --build
# http://localhost:8125
```

O sin Compose:

```bash
docker build -t ruleta-de-rifas .
docker run --rm -p 8125:80 ruleta-de-rifas
```

La imagen es multi-etapa:

| Etapa | Imagen | Qué hace |
| --- | --- | --- |
| build | `node:24-alpine` | `npm ci` y `npm run build` |
| runtime | `nginx:1.27-alpine` | Sirve `dist/` con `nginx.conf` |

Tiene healthcheck cada 30 s contra `GET /healthz`, así que `docker compose -f compose.build.yaml ps` debe
mostrar `healthy`. El contenedor se llama `ruleta-de-rifas` y publica `8125:80`.

Cambiar sólo documentación no requiere rebuild; cambiar `src/` sí.

## Verificación de un cambio

Checklist mínima antes de dar algo por terminado:

- [ ] `npm run build` sin errores ni warnings nuevos.
- [ ] `docker compose -f compose.build.yaml up -d --build` y `docker compose -f compose.build.yaml ps` en `healthy`.
- [ ] Un giro completo revela un ganador y lo registra **una sola vez**.
- [ ] La configuración sobrevive a recargar.
- [ ] Si tocaste el modo stream: la ventana sigue a la pestaña de control y no
      reescribe `localStorage`.

### Verificación con navegador

Con Playwright (o el navegador a mano) se puede comprobar mucho sin mirar a ojo:

| Qué | Cómo |
| --- | --- |
| Rango de duración | Abrir un `BroadcastChannel('ruleta-stream:v1')` en la página y leer `duration` del mensaje `round` |
| Stream sincronizado | Girar en la pestaña de control y ver el mismo ganador en `?view=stream` |
| Fondo croma | Leer el color de `html` o `body`: `rgb(0, 177, 64)` con `bg=green`, `rgba(0, 0, 0, 0)` con `bg=transparent` |
| Persistencia | Leer `ruleta-rifas:settings:v1` antes y después de guardar |
| Logo oculto | Buscar `span[style*="box-shadow"]` en la fila del logo; con `aria-hidden` te comés el contenedor del reel |

## Gotchas

- **`autoRemove` activo borra participantes en cada giro de prueba.** Desactivalo
  antes de probar y restaurá la lista al terminar.
- **El historial sí persiste**, en `ruleta-rifas:winners:v1`. Para probar desde cero,
  limpiá esa clave además de la configuración, o usá **Limpiar** en el panel.
- **El panel renderiza sólo las últimas 80 entradas** aunque guarde 500. Si agregás
  algo por fila, mirá `VISIBLE_LIMIT` en `WinnersPanel`.
- **`navigator.clipboard` no existe en HTTP plano.** Por eso `copyText()` cae a un
  `textarea` + `document.execCommand('copy')` en accesos por IP de LAN.
- **Las dos ventanas del stream comparten perfil de navegador.** Otra máquina u otro
  navegador no ven el canal.
- **La fuente de navegador de OBS no sirve** para sincronizar: usá captura de ventana.
- **No edites `dist/` a mano.** Se regenera en cada build y en la imagen Docker.
- **El tema se aplica antes del paint** desde `index.html`; si agregás tokens de tema,
  revisá ese script inline además de `useTheme`.

## Deploy

Para usar la imagen publicada seguí el [README](../README.md#levantar-con-docker-compose).
`compose.yaml` descarga la imagen; `compose.build.yaml` compila el código local.

Para publicar desde `main`, en GitHub elegí **Actions → Publish image → Run workflow**.
El [workflow](../.github/workflows/publish.yml) usa el token temporal de GitHub
para publicar `ghcr.io/mclitos/ruleta:latest`. Node compila el sitio estático en
la arquitectura del constructor. Buildx lo copia a las imágenes de Nginx para
`linux/amd64` y `linux/arm64`, sin ejecutar binarios de la otra arquitectura.

La primera vez, comprobá que el paquete sea público en **Package settings**.
Verificá las plataformas con `docker buildx imagetools inspect ghcr.io/mclitos/ruleta:latest`.
