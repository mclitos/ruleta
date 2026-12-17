# Ruleta de Rifas

Sorteo en vivo que corre entero en el navegador: girás un reel vertical estilo
tragamonedas, frena con inercia real, el nombre que queda en el centro gana y se
celebra con confeti y fanfarria. No hay backend: la configuración se guarda en
`localStorage` y el build es un sitio estático servido por Nginx en Docker.

Sirve para rifas en streaming o en una pantalla grande, con una **ventana de
stream** sin controles pensada para OBS o un segundo monitor.

## Levantar con Docker Compose

### Usar la imagen publicada sin compilar

Solo necesitás Docker con Compose. Docker selecciona la imagen para Linux
**x86-64 (amd64)** o **ARM64** sin que tengas que clonar el repositorio ni instalar Node.

En una carpeta vacía, creá un archivo `compose.yaml` con este contenido:

```yaml
services:
  ruleta:
    image: ghcr.io/mclitos/ruleta:latest
    ports:
      - "8125:80"
    restart: unless-stopped
```

Si preferís descargar el [mismo archivo](compose.yaml) en lugar de copiarlo, ejecutá:

```bash
curl -fsSLO https://raw.githubusercontent.com/mclitos/ruleta/main/compose.yaml
```

Desde la carpeta donde guardaste el archivo, levantá la ruleta:

```bash
docker compose up -d
docker compose ps
```

Abrí <http://localhost:8125> o usá la dirección del servidor. Si el puerto está
ocupado, cambiá el primer número de `8125:80`. No se requieren volúmenes:
la lista y el historial quedan en cada navegador, no en el contenedor.

Para actualizar, ejecutá `docker compose pull` y después `docker compose up -d`.
Para detener y retirar el contenedor, usá `docker compose down`.

### Alternativa: compilar desde el código fuente

Si querés probar cambios locales, usá
`docker compose -f compose.build.yaml up -d --build` en la raíz del repositorio
en lugar del comando de despliegue. Ambos usan el mismo puerto por defecto.

## Primer sorteo

1. **Agregar participantes**: pegá un nombre por línea y guardá. La lista empieza vacía; **Lista demo** es opcional.
2. **Girar ruleta** (o barra espaciadora).
3. Verificá: el ganador queda en la fila del centro, aparece en el bloque de
   arriba y se suma al historial con su hora.

## Qué hace

| Área | Qué resuelve |
| --- | --- |
| Reel | Cinco nombres visibles. Durante el giro ninguna fila se destaca; al frenar, el ganador aparece en rojo con borde dorado. El modo stream usa el mismo rodillo Casino sin controles ni historial |
| Sorteo | Ganador elegido con `crypto.getRandomValues` y rechazo de muestras; nada de `Math.random` en la selección |
| Duración | Rango configurable (1–15 s, pasos de 0,5 s); cada giro sortea un tiempo adentro |
| Ambientación | Tema claro/oscuro, paleta con presets (hasta 12 colores), sonidos sintetizados, confeti |
| Identidad | Título, frase y logo propio (URL o archivo local, con opción de ocultarlo) |
| Historial | Tarjetas debajo del rodillo, con hora y color por ronda según la paleta activa. Deslizá para ver las últimas 80 o copiá todo el historial (hasta 500) |
| Modo stream | Segunda ventana sincronizada, fondo normal, transparente o croma verde |
| Accesibilidad | Teclado, `aria-live` con el ganador y `prefers-reduced-motion` respetado |

## Documentación

| Guía | Para qué sirve |
| --- | --- |
| [docs/uso.md](docs/uso.md) | Configurar el sorteo, atajos, límites de cada ajuste y qué se guarda |
| [docs/modo-stream.md](docs/modo-stream.md) | Ventana de stream, fondos, OBS y limitaciones de la sincronización |
| [docs/como-funciona.md](docs/como-funciona.md) | Algoritmo del sorteo, armado de la tira y cierre de la ronda |
| [docs/arquitectura.md](docs/arquitectura.md) | Estructura del código, flujo de datos y decisiones de diseño |
| [docs/desarrollo.md](docs/desarrollo.md) | Requisitos, scripts, Docker y verificación de cambios |
| [BACKLOG.md](BACKLOG.md) | Pendientes acordados y la idea de ruleta 3D |

## Stack

| Pieza | Versión | Rol |
| --- | --- | --- |
| React | 19 | Interfaz y estado |
| Vite | 8 | Build y dev server |
| Tailwind | 4 | Estilos |
| Framer Motion | 14 | Animación del reel |
| Playwright | 1.59 | Tests de navegador (sólo desarrollo) |
| canvas-confetti | 1.9 | Confeti del ganador |

Sin dependencias de servidor. Las fuentes (Archivo Black y Outfit variable) se
sirven desde el propio bundle, así que no hay pedidos a Google Fonts.

## Verificación de un cambio

- [ ] `npm test` y `npm run test:e2e` terminan en verde.
- [ ] `npm run build` termina sin errores.
- [ ] `docker compose -f compose.build.yaml up -d --build` deja el contenedor `healthy`.
- [ ] En `http://localhost:8125` el giro revela un ganador y lo registra una sola vez.
- [ ] La configuración y el historial sobreviven a recargar la página.
- [ ] Si tocaste el modo stream, la ventana sigue a la pestaña de control.

## Siguiente paso

¿Primera vez en el código? Empezá por
[docs/arquitectura.md](docs/arquitectura.md) y después por
[docs/desarrollo.md](docs/desarrollo.md).

## Licencia

MIT. Podés usar, modificar y redistribuir el código citando la autoría. Ver
[LICENSE](LICENSE).
