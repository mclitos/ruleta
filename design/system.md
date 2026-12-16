# Ruleta de rifas
Fuente de todas las tablas: `src/index.css`. Las maquetas usan el respaldo system-ui de ambas familias.

## Tailwind

| Token | Valor | Uso |
|---|---|---|
| `--font-sans` | `'Outfit Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif` | Tipografía |
| `--font-display` | `'Archivo Black', 'Outfit Variable', ui-sans-serif, system-ui, sans-serif` | Tipografía |
| `--color-bg` | `var(--bg)` | Fondo |
| `--color-bg-soft` | `var(--bg-soft)` | Fondo |
| `--color-surface` | `var(--surface)` | Fondo |
| `--color-surface-2` | `var(--surface-2)` | Fondo |
| `--color-line` | `var(--line)` | Bordes |
| `--color-ink` | `var(--ink)` | Texto |
| `--color-ink-soft` | `var(--ink-soft)` | Texto |
| `--color-accent` | `var(--accent)` | Acción |
| `--color-accent-ink` | `var(--accent-ink)` | Texto |
| `--color-danger` | `var(--danger)` | Peligro |

## Claro

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#f4f1ea` | Fondo |
| `--bg-soft` | `#ece6d9` | Fondo |
| `--surface` | `#fffdf8` | Fondo |
| `--surface-2` | `#f3eee3` | Fondo |
| `--line` | `#e3dbcc` | Bordes |
| `--ink` | `#191532` | Texto |
| `--ink-soft` | `#635c7c` | Texto |
| `--accent` | `#f2b400` | Acción |
| `--accent-ink` | `#221900` | Texto |
| `--danger` | `#d92d43` | Peligro |
| `--reel-bg` | `#e9e2d3` | Rodillo |
| `--reel-shade` | `rgba(25, 21, 50, 0.22)` | Rodillo |
| `--grid` | `rgba(25, 21, 50, 0.055)` | Fondo |
| `--glow-a` | `rgba(124, 58, 237, 0.18)` | Luz ambiental |
| `--glow-b` | `rgba(225, 29, 46, 0.14)` | Luz ambiental |
| `--glow-c` | `rgba(242, 180, 0, 0.24)` | Luz ambiental |
| `--veil` | `rgba(25, 21, 50, 0.55)` | Superposición |

## Oscuro

| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#070714` | Fondo |
| `--bg-soft` | `#0a0a1c` | Fondo |
| `--surface` | `#101026` | Fondo |
| `--surface-2` | `#17172f` | Fondo |
| `--line` | `#292948` | Bordes |
| `--ink` | `#f6f4ff` | Texto |
| `--ink-soft` | `#a29ec6` | Texto |
| `--accent` | `#ffcf3f` | Acción |
| `--accent-ink` | `#1d1500` | Texto |
| `--danger` | `#ff5c72` | Peligro |
| `--reel-bg` | `#08081a` | Rodillo |
| `--reel-shade` | `rgba(0, 0, 0, 0.65)` | Rodillo |
| `--grid` | `rgba(255, 255, 255, 0.045)` | Fondo |
| `--glow-a` | `rgba(124, 58, 237, 0.42)` | Luz ambiental |
| `--glow-b` | `rgba(225, 29, 46, 0.28)` | Luz ambiental |
| `--glow-c` | `rgba(255, 207, 63, 0.18)` | Luz ambiental |
| `--veil` | `rgba(3, 3, 12, 0.7)` | Superposición |

## Componentes y medidas
En `src/index.css`: tarjeta rounded-3xl, borde line y surface/85. Campos rounded-xl, px-4 py-3; etiqueta 11px, 800, espaciado 0.18em. Cuerpo 500. Foco 2px con separación de 3px. Botón de acento con tinta accent-ink. En `src/lib/settings.js`, paleta clásica: #8e1f3f, #e11d2e, #f97316, #f5b800, #17a34a, #2563eb, #7c3aed.
## Sombras
`src/index.css`: tarjeta 0 24px 60px -32px rgba(0, 0, 0, 0.45); rodillo inset 0 ±30px 40px -26px var(--reel-shade).
## Movimiento
`src/index.css`: tema 0.4s ease; luces 22s y 30s, brillo 2.8s ease-in-out. Con movimiento reducido se apagan y las transiciones duran 0.01ms. Sin escalonado declarado.
