# Publicar Ruleta en GitHub y GHCR
Rama `feat/ghcr-multiarch`; integración por avance rápido. Verificar Compose, imagen y acceso anónimo.

## Specs
- S1 «subamos el projecto» y «subamolo a github».
- S2 «hagamos una imagen compatible con x86 y arm». Aprobado: `linux/amd64` y `linux/arm64`, `ghcr.io/mclitos/ruleta:latest`.
- S3 «actualizar el readme y crear el compose para poner lo requerido (yaml) para levantar el projecto».
- S4 «antes de subir presentame el yml para ver como estaria estructurado». Respuesta: «Aprobar con imagen pública».

## Tasks
- T1 | S2–S4 | inline | 34c53ab — Compose, imagen y guías.
- T2 | S1–S4 | inline | en curso — integrar, publicar y verificar GHCR.

## Log
- L1 perfecto subamos el projecto pero hagamos una imagen compatible con x86 y arm y subamolo a github ademas de actualizar el readme y crear el compose para poner lo requerido (yaml) para levantar el projecto , antes de subir presentame el yml para ver como estaria estructurado
- L2 Se presentó y aprobó `compose.yaml` con servicio `ruleta`, imagen pública, puerto `8125:80`, `restart: unless-stopped` y construcción local en `compose.build.yaml`.

- L3 Compose válido. Build ARM64 en caché y AMD64 healthy, /healthz ok. Aprobación nativa review-ba0d369c463b8468. El verificador separado no pudo iniciar: node fuera de PATH.
