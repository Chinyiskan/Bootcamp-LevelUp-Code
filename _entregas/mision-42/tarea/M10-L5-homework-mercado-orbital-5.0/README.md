# 🎨 MO-502 · Personaliza tu Mercado Orbital

![Proyecto](https://img.shields.io/badge/Proyecto-Mercado%20Orbital%205.0-61dafb?style=for-the-badge)
![Tipo](https://img.shields.io/badge/Tipo-Tarea%20fin%20de%20m%C3%B3dulo-f43f5e?style=for-the-badge)
![Puntos](https://img.shields.io/badge/Puntos-50-22c55e?style=for-the-badge)
![Tiempo](https://img.shields.io/badge/Tiempo-m%C3%A1x.%201%20hora-fbbf24?style=for-the-badge)
![Concepto](https://img.shields.io/badge/Concepto-Context%20API-8b5cf6?style=for-the-badge)
![Gestor](https://img.shields.io/badge/Gestor-pnpm-f59e0b?style=for-the-badge)


<div align="center">

<img src="assets/nova-lectura.gif" width="380" alt="Nova leyendo un manual con audífonos mientras Kuma duerme">

</div>

---

## 🎯 Misión

Es la tarea que cierra el Módulo 2. Tu Mercado Orbital va a tener **temas de color** que cambian toda la tienda con un clic, un **resumen de tu nave** siempre visible en el encabezado, un toque de estilo propio y una **sección nueva** de la tienda que inventas tú, con su lista, su página de detalle y su menú.

Usas lo de esta semana (`createContext`, `Provider`, `useContext`) y repites lo de las semanas anteriores: componentes con props, listas con `map` y `key`, rutas, rutas con `:id`, `useParams` y `Link`.

> ⚠️ **No se crea un proyecto nuevo.** Trabajas sobre tu **Mercado Orbital 5.0 de la clase**, con el ejercicio MO-501 ya resuelto (el Constructor de naves funcionando). Si no lo terminaste, pídele al profe la solución del ejercicio y parte de ahí.

## 🧭 Contexto

- 🧱 `NaveContext` ya existe y guarda tu nave. En esta tarea creas un segundo contexto: `TemaContext`.
- 🪟 `main.jsx` queda con los dos Provider uno dentro del otro: `BrowserRouter`, `NaveProvider`, `TemaProvider` y `App`.
- 🎨 El tema cambia una **variable CSS** (`--color-acento`). Todo lo que use esa variable cambia de color solo.
- 🌐 Las piezas del Constructor vienen de la API de Vercel: <https://mercado-orbital-api.vercel.app> (código y documentación en [mercado-orbital-api](https://github.com/Chinyiskan/mercado-orbital-api)). La URL está en `src/config.js`. Si no responde, cambia esa línea por `export const URL_API = "";` y el proyecto lee `public/piezas.json` y `public/img/piezas/`.
- 📴 Nada de CDN: ni Google Fonts ni librerías de CSS. Todo se hace con tu CSS y fuentes que ya están en el computador.

## 🏅 Puntos

| Ticket | Qué haces | Puntos |
| --- | --- | --- |
| 🟦 1 | `TemaContext` y `TemaProvider` | 8 |
| 🟩 2 | `SelectorTema` | 6 |
| 🟨 3 | Aplicar el tema | 7 |
| 🟧 4 | Personalización visual | 6 |
| 🟪 5 | `ResumenNave` | 8 |
| 🟥 6 | Tu sección nueva (lista, detalle y rutas) | 15 |
| | **Total** | **50** |
| ⭐ | Bonus: nave pura | sin puntos |

El Ticket 6 es obligatorio y vale casi un tercio de la nota. Practicas lo que ya viste en las semanas anteriores para que no se te olvide.

⏱️ **Tiempo estimado:** alrededor de 1 hora (tickets 1 a 3: 20 min, ticket 4: 8 min, ticket 5: 7 min, ticket 6: 20 min). Si un ticket se te atasca más de 10 minutos, sigue con el siguiente y vuelves. Si vas justo de tiempo, haz el 6 antes que el 4.

---

## 🎫 Tickets

### 🟦 Ticket 1 · `TemaContext` (8 pts)

1. Crea `src/context/TemaContext.jsx`.
2. Exporta `TemaContext`, creado con `createContext(null)`.
3. Exporta `TemaProvider({ children })` con el estado `tema`. Arranca en `"cian"`.
4. Escribe `cambiarTema(nuevo)`, que guarda el tema nuevo.
5. Pasa `{ tema, cambiarTema }` en el `value` del Provider.
6. En `src/main.jsx`, envuelve `<App />` con `TemaProvider`, dentro de `NaveProvider`:

```jsx
<BrowserRouter>
    <NaveProvider>
        <TemaProvider>
            <App />
        </TemaProvider>
    </NaveProvider>
</BrowserRouter>
```

✅ **Listo cuando** la tienda sigue abriendo sin errores en la consola. El cambio de tema se ve a partir del Ticket 3.

### 🟩 Ticket 2 · `SelectorTema` (6 pts)

1. Crea `src/components/SelectorTema.jsx`.
2. Pinta un botón por tema: `cian`, `ambar`, `violeta` y `verde`. Te sirve un arreglo con los cuatro nombres y `map`.
3. Lee `cambiarTema` con `useContext(TemaContext)`. Al hacer clic en un botón, llámala con el tema de ese botón.
4. Usa `<SelectorTema />` dentro de `Encabezado`. El Hangar (`LayoutHangar`) no tiene `Encabezado`, así que ahí no se ve y no hace falta.

✅ **Listo cuando** se ven los cuatro botones en el encabezado de Inicio, Catálogo, Taller y Constructor, y al hacer clic en uno no sale ningún error en la consola. El cambio de color se ve en el Ticket 3.

### 🟨 Ticket 3 · Aplicar el tema (7 pts)

1. En `LayoutTienda.jsx`, lee `tema` con `useContext(TemaContext)`.
2. Pon `data-tema={tema}` en el `div` con clase `app`.
3. Crea `src/tema.css` e impórtalo en `main.jsx` **después** de `App.css`: `import "./tema.css";`. Así tus reglas ganan a las de `App.css`.
4. En `tema.css` define `--color-acento` en `.app` y en cada tema:

```css
.app {
    --color-acento: #61dafb;
}

.app[data-tema="ambar"] {
    --color-acento: #ffb020;
}
```

5. Haz lo mismo para `violeta` y `verde`.
6. Usa `var(--color-acento)` en al menos dos cosas, por ejemplo el título `.encabezado h1` y el botón `.boton-carrito`:

```css
.encabezado h1 {
    color: var(--color-acento);
}
```

✅ **Listo cuando** al hacer clic en cada tema cambia el atributo `data-tema` del `div.app` (míralo en las DevTools, pestaña Elements) y esas dos cosas cambian de color. El tema se mantiene al ir de Catálogo a Taller con el menú (sin recargar la página).

### 🟧 Ticket 4 · Personalización visual (6 pts)

Aquí le pones tu estilo. Todo va en `src/tema.css` y con variables CSS. Mínimo:

1. **Paleta (2 pts):** los cuatro temas definen al menos dos variables (por ejemplo `--color-acento` y `--color-borde`). Los colores tienen que verse distintos entre temas y el texto tiene que leerse.
2. **Tipografía propia (1 pt):** cambia `font-family` con una pila de fuentes del sistema, por ejemplo `"Trebuchet MS", "Segoe UI", system-ui, sans-serif`. Sin `<link>` ni `@import` a internet.
3. **Tarjetas de producto (2 pts):** rediseña `.tarjeta`. Cambia al menos tres cosas: borde, fondo, sombra, radio o un efecto al pasar el mouse. Usa tus variables.
4. **Botones (1 pt):** los botones tienen `:hover` visible y `:focus-visible` visible al navegar con la tecla Tab. Ambos usan `--color-acento`.

Un punto de partida para la paleta. Si vas justo de tiempo, úsala tal cual:

| Tema | `--color-acento` | `--color-borde` |
| --- | --- | --- |
| cian | `#61dafb` | `#1f4d6b` |
| ambar | `#ffb020` | `#6b4a1f` |
| violeta | `#b79cff` | `#4c3d8f` |
| verde | `#4ade80` | `#1f6b43` |

Un esqueleto de `:focus-visible` por si no lo recuerdas:

```css
.app button:focus-visible,
.app a:focus-visible {
    outline: 3px solid var(--color-acento);
    outline-offset: 3px;
}
```

✅ **Listo cuando** cambias de tema y se ve distinto en Catálogo, Taller y Constructor, y con la tecla Tab puedes ver dónde está el foco en cada botón.

### 🟪 Ticket 5 · `ResumenNave` (8 pts)

1. Crea `src/components/ResumenNave.jsx`. No recibe props.
2. Lee `nave` con `useContext(NaveContext)`.
3. Saca las piezas elegidas con `Object.values(nave)` y `filter(Boolean)`.
4. Suma el `costo` de esas piezas con `reduce`.
5. Muestra exactamente este texto: `Tu nave: N piezas · X cr`, con `N` la cantidad de piezas elegidas y `X` el costo total.
6. Usa `<ResumenNave />` dentro de `Encabezado`.

✅ **Listo cuando** el encabezado dice `Tu nave: 0 piezas · 0 cr` al empezar, pasa a `Tu nave: 1 piezas · 600 cr` si eliges el `Casco Mirlo`, y sigue mostrando tu nave al ir al Catálogo y volver con el menú (sin recargar la página: al recargar la nave se vacía, es normal).

---

### 🟥 Ticket 6 · Tu sección nueva (15 pts)

Inventa una sección nueva para la tienda. El tema lo eliges tú: pilotos, planetas, rutas de viaje, estaciones, mascotas de nave, lo que quieras mientras sirva para la estación. Lo que se califica es que uses lo que ya viste, no el tema.

Si no se te ocurre nada, aquí van ideas. Escoge una o inventa la tuya:

| Idea | Qué lista | Datos que puedes poner |
| --- | --- | --- |
| Planetas | Destinos de la estación | nombre, clima, distancia, descripción |
| Rutas de viaje | Trayectos entre estaciones | origen, destino, duración, precio |
| Mascotas de nave | Compañeros para el viaje | nombre, especie, habilidad, descripción |
| Estaciones | Otras estaciones del sector | nombre, sector, servicios, descripción |
| Misiones | Encargos para los pilotos | título, recompensa, dificultad, descripción |
| Tu idea | Lo que quieras que sirva para la estación | mínimo 3 datos por elemento |

1. **Datos (2 pts).** Crea `src/data/<tu-tema>.js` que exporte un arreglo con **4 elementos o más**. Cada uno lleva un `id` único (número) y al menos tres datos más: nombre, descripción y alguno más. Si prefieres, puedes dejarlo en `public/` como JSON y leerlo con `fetch`.
2. **Tarjeta con props (3 pts).** Crea un componente nuevo en `src/components/` (por ejemplo `TarjetaPiloto.jsx`). Recibe el elemento por props y muestra al menos tres datos.
3. **Lista (3 pts).** Crea una página nueva en `src/pages/` que pinte una tarjeta por cada elemento con `map` y `key={elemento.id}`. No uses el índice como `key`.
4. **Rutas y menú (3 pts).** En `App.jsx`, dentro de las rutas de la tienda y **antes** de la ruta `*`, agrega una ruta para la lista (por ejemplo `pilotos`) y una ruta con parámetro (por ejemplo `pilotos/:id`). En `Encabezado`, agrega un `NavLink` a la lista.
5. **Detalle (2 pts).** Crea la página de detalle. Lee el `id` con `useParams`, busca el elemento con `find` (el `id` de la URL llega como texto: compáralo con `Number(id)`) y muestra todos sus datos. Si el `id` no existe, muestra un mensaje en vez de romper la página.
6. **Navegación (2 pts).** Cada tarjeta lleva un `Link` a su detalle. El detalle tiene un `Link` (o un botón con `useNavigate`) para volver a la lista.

El patrón es el mismo que ya usas en Catálogo: la lista de tarjetas y la página `producto/:id`. Te sirve de modelo, pero tu sección va aparte y con tus propios archivos.

✅ **Listo cuando** el menú tiene tu sección nueva, ves al menos 4 tarjetas, al tocar una llegas a su detalle con el `id` en la dirección (por ejemplo `/pilotos/2`), puedes volver, y si escribes un `id` que no existe (`/pilotos/99`) aparece un mensaje y no una pantalla en blanco.

---

## ⭐ Bonus (sin puntos)

![Bonus](https://img.shields.io/badge/Bonus-sin%20puntos-8b5cf6?style=flat-square)

En `PanelStats`, muestra la etiqueta **Nave de exploradora**, **Nave de carga** o **Nave de combate** cuando las 5 piezas elegidas son de la misma clase (el campo `clase` de cada pieza). Con menos de 5 piezas o con clases mezcladas no se muestra nada.

---

## 📋 Rúbrica (50 puntos)

| Ticket | Criterio que se revisa | Puntos |
| --- | --- | --- |
| 🟦 1 | `TemaContext` exportado con `createContext(null)` | 2 |
| 🟦 1 | `TemaProvider` con estado `tema` que arranca en `"cian"` | 2 |
| 🟦 1 | `cambiarTema(nuevo)` actualiza el estado y va en el `value` junto con `tema` | 2 |
| 🟦 1 | `TemaProvider` envuelve a `<App />` en `main.jsx`, dentro de `NaveProvider` | 2 |
| 🟩 2 | `SelectorTema` en `src/components/` con un botón por cada tema (cian, ambar, violeta, verde) | 2 |
| 🟩 2 | El clic llama `cambiarTema` con el tema de ese botón, leído con `useContext` | 2 |
| 🟩 2 | Se usa dentro de `Encabezado` y se ve en las páginas de la tienda | 2 |
| 🟨 3 | `LayoutTienda` lee `tema` con `useContext` | 2 |
| 🟨 3 | El `div.app` lleva `data-tema={tema}` | 2 |
| 🟨 3 | El CSS define `--color-acento` en `.app` (cian) y en los otros tres `[data-tema]` | 2 |
| 🟨 3 | Al menos dos elementos usan `var(--color-acento)` y cambian de color al cambiar de tema | 1 |
| 🟧 4 | Paleta: los 4 temas definen al menos 2 variables, distintos y legibles | 2 |
| 🟧 4 | Tipografía propia con fuentes del sistema, sin CDN | 1 |
| 🟧 4 | Tarjetas de producto rediseñadas (3 cambios visibles o más) con variables | 2 |
| 🟧 4 | Botones con `:hover` y `:focus-visible` visibles usando `--color-acento` | 1 |
| 🟪 5 | `ResumenNave` en `src/components/`, sin props, lee `nave` con `useContext(NaveContext)` | 2 |
| 🟪 5 | Cuenta las piezas elegidas con `Object.values` y `filter(Boolean)` | 2 |
| 🟪 5 | Suma el costo con `reduce` | 2 |
| 🟪 5 | Muestra `Tu nave: N piezas · X cr` en el `Encabezado` y se actualiza al elegir piezas | 2 |
| 🟥 6 | Datos: arreglo con 4 elementos o más, `id` único y 3 datos más | 2 |
| 🟥 6 | Tarjeta: componente nuevo que recibe props y muestra 3 datos o más | 3 |
| 🟥 6 | Lista con `map` y `key={id}` (no el índice) | 3 |
| 🟥 6 | Rutas: lista y `:id` dentro de las rutas de la tienda, y `NavLink` en el menú | 3 |
| 🟥 6 | Detalle con `useParams` y `find`, y mensaje si el `id` no existe | 2 |
| 🟥 6 | `Link` de cada tarjeta al detalle y `Link` o `useNavigate` para volver | 2 |
| | **Total** | **50** |

La rúbrica con la forma de revisar cada criterio está en `rubrica-notion.md`.

## 📦 Cómo entregas

Sube tu proyecto como siempre y agrega el enlace en la fila de **Mercado Orbital 5.0** de tu base. No subas `node_modules`.
