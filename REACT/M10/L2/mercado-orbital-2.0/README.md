# Mercado Orbital 2.0 · Solución sugerida (M10 · L2)

Solución de referencia de la semana: ejercicio en clase (MO-201) y tarea (MO-202) resueltos. Hay más de una forma correcta de hacerlo.

```bash
pnpm install
pnpm dev
```

## Dónde está cada solución

| Ticket | Archivo |
| --- | --- |
| Clase 1 · El catálogo llega del servidor | `src/App.jsx` |
| Clase 2 · Cargando | `src/App.jsx` y `src/components/Catalogo.jsx` |
| Clase 3 · Error con reintentar | `src/App.jsx` y `src/components/Catalogo.jsx` |
| Clase 4 · Vacío | `src/components/Catalogo.jsx` |
| Clase extra · PanelPruebas | `src/App.jsx` (estado `url`, efecto con `[url]`) |
| Tarea 1 · Botón Ver ficha | `src/components/TarjetaProducto.jsx`, `src/components/Catalogo.jsx`, `src/App.jsx` (estado `fichaId`) |
| Tarea 2 · La ficha pide sus datos | `src/components/FichaProducto.jsx` |
| Tarea 3 · Cargando y error en la ficha | `src/components/FichaProducto.jsx` |
| Tarea extra · Agregar desde la ficha y Agotado | `src/components/FichaProducto.jsx` y `src/App.jsx` (props `producto` y `onAgregar`) |

Cada solución está entre comentarios `INICIO` y `FIN`. Los efectos de la Misión 38 siguen ahí, marcados como `L1, Ticket N`.

## El servidor de la estación

`vite.config.js` trae el plugin `servidorEstacion`: todo lo que empiece por `/api/` tarda 900 ms y, si el archivo no existe en `public/api/`, responde 404 con un JSON de error. Solo corre con `pnpm dev`. Con `pnpm build` y `pnpm preview` el catálogo llega sin retraso y la URL rota devuelve el `index.html`.

Para probar error y vacío sin tocar código, usar el select "Servidor de pruebas" (Extra de la clase). Para probar el error de la ficha, cambiar un momento `id={fichaId}` por `id={99}` en `App.jsx`.

`src/data/productos.js` ya no existe: el catálogo viene de `public/api/productos.json`.
