# Mercado Orbital 3.0 · Solución sugerida (M10 · L3)

Solución de referencia de la semana: ejercicio en clase (MO-301) y tarea (MO-302) resueltos. Hay más de una forma correcta de hacerlo.

```bash
pnpm install
pnpm dev
```

## Dónde está cada solución

| Ticket | Archivo |
| --- | --- |
| Clase 1 · Una URL para cada página | `src/main.jsx` (`BrowserRouter`) y `src/App.jsx` (`Routes` y `Route`) |
| Clase 2 · Menú con NavLink | `src/components/Encabezado.jsx` |
| Clase 3 · LayoutTienda con Outlet | `src/components/LayoutTienda.jsx` y `src/App.jsx` |
| Clase 4 · Página 404 | `src/App.jsx` (ruta `*`) |
| Clase extra · Seguir comprando | `src/components/PanelCarrito.jsx` |
| Tarea 1 · LayoutHangar | `src/components/LayoutHangar.jsx` y `src/App.jsx` |
| Tarea 2 · Rutas del hangar | `src/pages/PaginaHangar.jsx`, `src/pages/PaginaReparaciones.jsx` y `src/App.jsx` |
| Tarea 3 · Ida y vuelta | `src/components/Encabezado.jsx` y `src/components/LayoutHangar.jsx` (`NavLink` y `end`) |
| Tarea extra · 404 del hangar | `src/pages/PaginaHangarNoEncontrada.jsx` y `src/App.jsx` |

Cada solución está entre comentarios `INICIO` y `FIN`. Lo de las semanas anteriores sigue ahí, marcado como `L1, ...` y `L2, ...`.

## Rutas

| Dirección | Página | Layout |
| --- | --- | --- |
| `/` | `PaginaInicio` | `LayoutTienda` |
| `/catalogo` | `PaginaCatalogo` | `LayoutTienda` |
| `/taller` | `PaginaTaller` | `LayoutTienda` |
| `/hangar` | `PaginaHangar` | `LayoutHangar` |
| `/hangar/reparaciones` | `PaginaReparaciones` | `LayoutHangar` |
| cualquier otra | `PaginaNoEncontrada` | `LayoutTienda` |
| `/hangar/lo-que-sea` | `PaginaHangarNoEncontrada` | `LayoutHangar` |

El estado, el `fetch` del catálogo y el carrito siguen en `App`. React Router está en la versión 7 (`pnpm add react-router@7`).
