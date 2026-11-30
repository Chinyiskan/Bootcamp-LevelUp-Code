# Rúbrica MO-502 · Personaliza tu Mercado Orbital (50 puntos)

Para pegar en `Criterio o rúbrica` de la fila "Mercado Orbital 5.0" de cada alumno. Cada criterio es todo o nada, salvo donde dice lo contrario. Se revisa con el proyecto corriendo (`pnpm dev`) y abriendo los archivos.

## Ticket 1 · TemaContext (10)

- [ ] 2 · `src/context/TemaContext.jsx` exporta `TemaContext` creado con `createContext(null)`.
- [ ] 3 · `TemaProvider` se exporta con `useState("cian")` (se revisa en el código; `data-tema` se califica en el Ticket 3).
- [ ] 3 · `cambiarTema(nuevo)` existe y `value` lleva `tema` y `cambiarTema`.
- [ ] 2 · En `main.jsx`, `TemaProvider` envuelve a `<App />` y está dentro de `NaveProvider`.

## Ticket 2 · SelectorTema (8)

- [ ] 3 · `src/components/SelectorTema.jsx` pinta 4 botones: cian, ambar, violeta y verde (2 puntos si faltan uno o dos).
- [ ] 3 · Cada botón llama `cambiarTema` con su tema, leído con `useContext(TemaContext)`.
- [ ] 2 · Se ve en el `Encabezado` en Inicio, Catálogo, Taller y Constructor.

## Ticket 3 · Aplicar el tema (8)

- [ ] 2 · `LayoutTienda` lee `tema` con `useContext(TemaContext)`.
- [ ] 2 · El `div.app` tiene `data-tema={tema}`. En DevTools, Elements, el atributo cambia al hacer clic en cada botón.
- [ ] 2 · El CSS define `--color-acento` en `.app` y en `[data-tema="ambar"]`, `[data-tema="violeta"]` y `[data-tema="verde"]` (1 punto si falta alguno).
- [ ] 2 · Al menos dos elementos usan `var(--color-acento)` y cambian de color al cambiar de tema.

## Ticket 4 · Personalización visual (14)

- [ ] 3 · Paleta: los 4 temas (cian en `.app` y los otros tres con `[data-tema]`) definen 2 variables o más, los colores se distinguen y el texto se lee (2 puntos si solo hay acento en los 4; 1 punto si hay 2 o 3 temas).
- [ ] 2 · Tipografía: `font-family` propio con fuentes del sistema o `@font-face` con archivo del proyecto (1 punto). Sin `<link>`, `@import` ni `url(http...)` a internet: busca "http" en `index.html` y en los CSS (1 punto).
- [ ] 3 · Tarjetas: `.tarjeta` cambia 3 propiedades visibles o más respecto a `App.css` (borde, fondo, sombra, radio, hover) y usa al menos una variable.
- [ ] 3 · Botones: `:hover` visible en al menos 3 tipos de botón (1 punto), `:focus-visible` visible con Tab (1 punto), hover y focus usan `--color-acento` (1 punto).
- [ ] 3 · Espaciado y bordes: `--espacio` y `--radio` definidos y usados; Catálogo, Taller y Constructor tienen el mismo radio de paneles y el mismo espacio entre tarjetas (1 punto por página).

## Ticket 5 · ResumenNave (10)

- [ ] 3 · `src/components/ResumenNave.jsx` no recibe props y lee `nave` con `useContext(NaveContext)`.
- [ ] 2 · Saca las piezas elegidas con `Object.values(nave)` y `filter(Boolean)`.
- [ ] 2 · Suma `costo` con `reduce`.
- [ ] 3 · El `Encabezado` muestra `Tu nave: N piezas · X cr`. Con el `Casco Mirlo` dice `Tu nave: 1 piezas · 600 cr` y se actualiza al elegir o cambiar piezas.

## Bonus (sin puntos)

- [ ] `PanelStats` muestra "Nave de exploradora", "Nave de carga" o "Nave de combate" solo cuando las 4 piezas son de la misma clase.

## Total

`__ / 50`

Si no compila (`pnpm build` falla), se califica solo lo que se pueda ver en el código.
