# Mercado Orbital 5.0 · Solución del ejercicio en clase (M10 · L5)

Solución de control de MO-501 "Una nave con memoria". Es el 4.0 más el Constructor de naves.

```bash
pnpm install
pnpm dev
```

| Ticket | Archivo |
| --- | --- |
| Clase 1 · Provider | `src/context/NaveContext.jsx`, `src/main.jsx` (`NaveProvider`) y `src/App.jsx` (ruta `taller/constructor`) |
| Clase 2 · Elegir una pieza | `src/components/SelectorPiezas.jsx` (`useContext` y `elegirPieza`) |
| Clase 3 · Ver la nave | `src/components/VistaNave.jsx` |
| Clase 4 · Stats | `src/components/PanelStats.jsx` (`Object.values`, `filter`, `reduce`) |
| Clase extra · Reiniciar | `NaveContext.jsx` (`reiniciarNave`) y `PanelStats.jsx` (botón) |

Ya vienen hechos: `PaginaConstructor.jsx` (fetch con cargando, error y éxito), `PaginaConstructor.css`, `PaginaTaller.jsx` (enlace), `src/config.js`, `public/piezas.json` y `public/img/piezas/`.

Las piezas se piden a `${URL_API}/piezas.json`. Con `URL_API = ""` salen de `public/`. Para usar la API de Vercel se cambia solo esa línea de `src/config.js`.
