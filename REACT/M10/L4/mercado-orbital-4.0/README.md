# Mercado Orbital 4.0 · Solución sugerida (M10 · L4)

Solución de referencia de la semana: ejercicio en clase (MO-401) y tarea (MO-402) resueltos. Hay más de una forma correcta de hacerlo.

```bash
pnpm install
pnpm dev
```

## Dónde está cada solución

| Ticket | Archivo |
| --- | --- |
| Clase 1 · Una ruta para todas las piezas | `src/pages/PaginaProducto.jsx` (`useParams`) y `src/App.jsx` (ruta `producto/:id`) |
| Clase 2 · Un enlace para cada tarjeta | `src/components/TarjetaProducto.jsx` (`Link`) y `src/App.jsx` (se quitó `fichaId`) |
| Clase 3 · Pedir la ficha con el `id` | `src/pages/PaginaProducto.jsx` (`fetch` con `[id]`) |
| Clase 4 · Agregar y seguir comprando | `src/pages/PaginaProducto.jsx` (`useNavigate`) |
| Clase extra · Pieza anterior y siguiente | `src/pages/PaginaProducto.jsx` |
| Tarea 1 · Leer la categoría | `src/pages/PaginaCatalogo.jsx` (`useSearchParams`) |
| Tarea 2 y 3 · Botones y botón activo | `src/pages/PaginaCatalogo.jsx` (`CATEGORIAS`, `setSearchParams`, clase `activo`) |
| Tarea extra · Categoría como enlace | `src/pages/PaginaProducto.jsx` (`Link` con la clase `etiqueta`) |

Cada solución está entre comentarios `INICIO` y `FIN`. Lo de las semanas anteriores sigue ahí, marcado como `L1, ...`, `L2, ...` y `L3, ...`.

## Rutas

| Dirección | Página | Layout |
| --- | --- | --- |
| `/` | `PaginaInicio` | `LayoutTienda` |
| `/catalogo` | `PaginaCatalogo` | `LayoutTienda` |
| `/catalogo?categoria=Energía` | `PaginaCatalogo` filtrada | `LayoutTienda` |
| `/producto/3` | `PaginaProducto` | `LayoutTienda` |
| `/taller` | `PaginaTaller` | `LayoutTienda` |
| `/hangar` | `PaginaHangar` | `LayoutHangar` |
| `/hangar/reparaciones` | `PaginaReparaciones` | `LayoutHangar` |
| `/producto` sin número y cualquier otra | `PaginaNoEncontrada` | `LayoutTienda` |
| `/hangar/lo-que-sea` | `PaginaHangarNoEncontrada` | `LayoutHangar` |

El estado, el `fetch` del catálogo y el carrito siguen en `App`. `FichaProducto` ya no existe: la ficha es la página `/producto/:id`. La ficha de cada pieza se pide a `/api/fichas/<id>.json`. React Router está en la versión 7 (`pnpm add react-router@7`).
