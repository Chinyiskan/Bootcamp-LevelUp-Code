# Solución de la semana · Misión 43 · Atlas del Planeta 1.0

Carpeta: `atlas-del-planeta-1.0/` (clase y tarea resueltas). Va al repo del curso en `REACT/M11/L1/atlas-del-planeta-1.0`.

## Probarla
1. Crea el proyecto Supabase con `../supabase/GUIA-SUPABASE-CAMILO.md`.
2. En la carpeta: copia `.env.example` como `.env`, pega la URL y la llave publishable.
3. `pnpm install` y `pnpm dev`.

Debes ver 12 fichas y, debajo, las 5 zonas.

## Qué incluye
- Clase (AT-101): `src/lib/supabase.js` y `src/App.jsx` con los Tickets 1 a 3. El Ticket 4 es cambiar el nombre de la tabla; el Extra (`.eq`) no está aplicado.
- Tarea (AT-102): `ListaZonas.jsx`, `TarjetaZona.jsx`, sección en `App.jsx`, estilos en `App.css`, `RESPUESTAS.md` y el Extra del botón Ver todas.
- Marcadores `INICIO` y `FIN` con ticket, igual que en el Mercado Orbital.

## Probado
`pnpm build` y recorrido con navegador contra un servidor que imita la API de Supabase sobre un Postgres real con `setup.sql`: 12 fichas, 5 zonas, Extra (3 y 5 zonas), error de tabla, llave inválida, sin servidor y lista vacía por RLS. Sin errores de consola. Contra un Supabase real: pendiente, lo confirmas tú.
