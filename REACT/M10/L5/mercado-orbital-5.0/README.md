# Mercado Orbital 5.0 · Solución sugerida (M10 · L5)

Solución de referencia de la semana: ejercicio en clase (MO-501) y tarea (MO-502) resueltos. Hay más de una forma correcta de hacerlo.

```bash
pnpm install
pnpm dev
```

## Dónde está cada solución

| Ticket | Archivo |
| --- | --- |
| Clase 1 · El Provider | `src/context/NaveContext.jsx`, `src/main.jsx` (`NaveProvider`) y `src/App.jsx` (ruta `taller/constructor`) |
| Clase 2 · Elegir una pieza | `src/components/SelectorPiezas.jsx` (`useContext` y `elegirPieza`) |
| Clase 3 · Ver la nave | `src/components/VistaNave.jsx` |
| Clase 4 · Stats de la nave | `src/components/PanelStats.jsx` (`Object.values`, `filter`, `reduce`) |
| Clase extra · Reiniciar nave | `NaveContext.jsx` (`reiniciarNave`) y `PanelStats.jsx` (botón) |
| Tarea 1 · `TemaContext` | `src/context/TemaContext.jsx` y `src/main.jsx` (`TemaProvider`) |
| Tarea 2 · `SelectorTema` | `src/components/SelectorTema.jsx` y `src/components/Encabezado.jsx` |
| Tarea 3 · Aplicar el tema | `src/components/LayoutTienda.jsx` (`data-tema`) y `src/tema.css` (`--color-acento` por tema) |
| Tarea 4 · Personalización visual | `src/tema.css` (paleta, tipografía local, tarjetas, botones, espaciado) |
| Tarea 5 · `ResumenNave` | `src/components/ResumenNave.jsx` y `src/components/Encabezado.jsx` |
| Tarea bonus · Nave pura | `src/components/PanelStats.jsx` (etiqueta "Nave de ...") |

Cada solución está entre comentarios `INICIO` y `FIN`. Lo de las semanas anteriores sigue ahí, marcado como `L1, ...`, `L2, ...`, `L3, ...` y `L4, ...`.

## Rutas

| Dirección | Página | Layout |
| --- | --- | --- |
| `/` | `PaginaInicio` | `LayoutTienda` |
| `/catalogo` | `PaginaCatalogo` | `LayoutTienda` |
| `/producto/3` | `PaginaProducto` | `LayoutTienda` |
| `/taller` | `PaginaTaller` | `LayoutTienda` |
| `/taller/constructor` | `PaginaConstructor` | `LayoutTienda` |
| `/hangar` | `PaginaHangar` | `LayoutHangar` |
| `/hangar/reparaciones` | `PaginaReparaciones` | `LayoutHangar` |
| cualquier otra | `PaginaNoEncontrada` | `LayoutTienda` |
| `/hangar/lo-que-sea` | `PaginaHangarNoEncontrada` | `LayoutHangar` |

## Estado

- `NaveContext` guarda la nave (`casco`, `motor`, `alas`, `arma`) y la leen `SelectorPiezas`, `VistaNave`, `PanelStats` y `ResumenNave`.
- `TemaContext` guarda el tema y lo leen `SelectorTema` y `LayoutTienda`.
- El orden en `main.jsx` es `BrowserRouter > NaveProvider > TemaProvider > App`.
- El carrito, el catálogo y su `fetch` siguen en `App` con props. No se pasaron a contexto.

## Piezas y API

`PaginaConstructor` pide `${URL_API}/piezas.json`. Con `URL_API = ""` en `src/config.js`, las piezas salen de `public/piezas.json` y `public/img/piezas/`. Para usar la API de Vercel se cambia solo esa línea.

La tipografía de `tema.css` usa fuentes del sistema: el proyecto no carga nada de internet.
