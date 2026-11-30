# Rúbrica MO-502 · Personaliza tu Mercado Orbital (50 puntos)

Para pegar en `Criterio o rúbrica` de la fila "Mercado Orbital 5.0" de cada alumno. Cada criterio es todo o nada, salvo donde dice lo contrario. Se revisa con el proyecto corriendo (`pnpm dev`) y abriendo los archivos.

## Ticket 1 · TemaContext (8)

- [ ] 2 · `src/context/TemaContext.jsx` exporta `TemaContext` creado con `createContext(null)`.
- [ ] 2 · `TemaProvider` se exporta con `useState("cian")` (se revisa en el código; `data-tema` se califica en el Ticket 3).
- [ ] 2 · `cambiarTema(nuevo)` existe y `value` lleva `tema` y `cambiarTema`.
- [ ] 2 · En `main.jsx`, `TemaProvider` envuelve a `<App />` y está dentro de `NaveProvider`.

## Ticket 2 · SelectorTema (6)

- [ ] 2 · `src/components/SelectorTema.jsx` pinta 4 botones: cian, ambar, violeta y verde (1 punto si faltan uno o dos).
- [ ] 2 · Cada botón llama `cambiarTema` con su tema, leído con `useContext(TemaContext)`.
- [ ] 2 · Se ve en el `Encabezado` en Inicio, Catálogo, Taller y Constructor.

## Ticket 3 · Aplicar el tema (7)

- [ ] 2 · `LayoutTienda` lee `tema` con `useContext(TemaContext)`.
- [ ] 2 · El `div.app` tiene `data-tema={tema}`. En DevTools, Elements, el atributo cambia al hacer clic en cada botón.
- [ ] 2 · El CSS define `--color-acento` en `.app` y en `[data-tema="ambar"]`, `[data-tema="violeta"]` y `[data-tema="verde"]` (1 punto si falta alguno).
- [ ] 1 · Al menos dos elementos usan `var(--color-acento)` y cambian de color al cambiar de tema.

## Ticket 4 · Personalización visual (6)

- [ ] 2 · Paleta: los 4 temas definen 2 variables o más, los colores se distinguen y el texto se lee (1 punto si solo hay acento en los 4 temas).
- [ ] 1 · Tipografía: `font-family` propio con fuentes del sistema. Sin `<link>`, `@import` ni `url(http...)` a internet: busca "http" en `index.html` y en los CSS.
- [ ] 2 · Tarjetas: `.tarjeta` cambia 3 propiedades visibles o más respecto a `App.css` (borde, fondo, sombra, radio, hover) y usa al menos una variable (1 punto con 2 cambios).
- [ ] 1 · Botones: `:hover` y `:focus-visible` visibles con Tab, los dos con `--color-acento`.

## Ticket 5 · ResumenNave (8)

- [ ] 2 · `src/components/ResumenNave.jsx` no recibe props y lee `nave` con `useContext(NaveContext)`.
- [ ] 2 · Saca las piezas elegidas con `Object.values(nave)` y `filter(Boolean)`.
- [ ] 2 · Suma `costo` con `reduce`.
- [ ] 2 · El `Encabezado` muestra `Tu nave: N piezas · X cr`. Con el `Casco Mirlo` dice `Tu nave: 1 piezas · 600 cr` y se actualiza al elegir o cambiar piezas.

## Ticket 6 · Tu sección nueva (15)

El tema de la sección lo elige cada alumno. No se califica la idea, se califica que use lo visto.

- [ ] 2 · Datos: archivo en `src/data/` (o JSON en `public/` leído con `fetch`) con 4 elementos o más. Cada uno con `id` único y al menos 3 datos más (1 punto si hay menos de 4 elementos o ids repetidos).
- [ ] 3 · Tarjeta: componente nuevo en `src/components/` que recibe el elemento por props y muestra 3 datos o más (2 puntos si muestra menos de 3).
- [ ] 3 · Lista: página nueva que pinta una tarjeta por elemento con `map` y `key={id}`. Si la `key` es el índice, 2 puntos.
- [ ] 3 · Rutas: en `App.jsx`, dentro de las rutas de la tienda y antes de `*`, hay una ruta de lista (1), una ruta con `:id` (1) y un `NavLink` en el `Encabezado` (1). Se prueba tocando el menú.
- [ ] 2 · Detalle: usa `useParams` y `find` y muestra los datos (1 punto). Con un `id` que no existe (por ejemplo `/pilotos/99`) muestra un mensaje y no se rompe (1 punto).
- [ ] 2 · Navegación: cada tarjeta lleva un `Link` a su detalle (1) y el detalle tiene `Link` o `useNavigate` para volver a la lista (1).

Fallas comunes: usar `<a href>` en vez de `Link` (recarga la página y borra la nave), poner la ruta nueva después de `*`, comparar `id` de la URL (texto) con un número sin `Number()`, y `key` repetida o con el índice.

## Bonus (sin puntos)

- [ ] `PanelStats` muestra "Nave de exploradora", "Nave de carga" o "Nave de combate" solo cuando las 4 piezas son de la misma clase.

## Total

`__ / 50`

Si no compila (`pnpm build` falla), se califica solo lo que se pueda ver en el código.
