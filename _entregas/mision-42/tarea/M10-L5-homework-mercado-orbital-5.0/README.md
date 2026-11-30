# 🎨 MO-502 · Personaliza tu Mercado Orbital

![Proyecto](https://img.shields.io/badge/Proyecto-Mercado%20Orbital%205.0-61dafb?style=for-the-badge)
![Tipo](https://img.shields.io/badge/Tipo-Tarea%20fin%20de%20m%C3%B3dulo-f43f5e?style=for-the-badge)
![Puntos](https://img.shields.io/badge/Puntos-50-22c55e?style=for-the-badge)
![Tiempo](https://img.shields.io/badge/Tiempo-m%C3%A1x.%201%20hora-fbbf24?style=for-the-badge)
![Concepto](https://img.shields.io/badge/Concepto-Context%20API-8b5cf6?style=for-the-badge)
![Gestor](https://img.shields.io/badge/Gestor-pnpm-f59e0b?style=for-the-badge)

---

## 🎯 Misión

Es la tarea que cierra el Módulo 2. Tu Mercado Orbital va a tener **temas de color** que cambian toda la tienda con un clic, un **resumen de tu nave** siempre visible en el encabezado, y un estilo propio que diseñas tú.

Usas lo de esta semana (`createContext`, `Provider`, `useContext`) y lo que ya sabes de CSS.

> ⚠️ **No se crea un proyecto nuevo.** Trabajas sobre tu **Mercado Orbital 5.0 de la clase**, con el ejercicio MO-501 ya resuelto (el Constructor de naves funcionando). Si no lo terminaste, pídele al profe la solución del ejercicio y parte de ahí.

## 🧭 Contexto

- 🧱 `NaveContext` ya existe y guarda tu nave. En esta tarea creas un segundo contexto: `TemaContext`.
- 🪟 `main.jsx` queda con los dos Provider uno dentro del otro: `BrowserRouter`, `NaveProvider`, `TemaProvider` y `App`.
- 🎨 El tema cambia una **variable CSS** (`--color-acento`). Todo lo que use esa variable cambia de color solo.
- 📴 Nada de CDN: ni Google Fonts ni librerías de CSS. Todo se hace con tu CSS y fuentes que ya están en el computador.

## 🏅 Puntos

| Ticket | Qué haces | Puntos |
| --- | --- | --- |
| 🟦 1 | `TemaContext` y `TemaProvider` | 10 |
| 🟩 2 | `SelectorTema` | 8 |
| 🟨 3 | Aplicar el tema | 8 |
| 🟧 4 | Personalización visual | 14 |
| 🟪 5 | `ResumenNave` | 10 |
| | **Total** | **50** |
| ⭐ | Bonus: nave pura | sin puntos |

⏱️ **Tiempo estimado:** unos 50 a 60 minutos. Si un ticket se te atasca más de 10 minutos, sigue con el siguiente y vuelves.

---

## 🎫 Tickets

### 🟦 Ticket 1 · `TemaContext` (10 pts)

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

### 🟩 Ticket 2 · `SelectorTema` (8 pts)

1. Crea `src/components/SelectorTema.jsx`.
2. Pinta un botón por tema: `cian`, `ambar`, `violeta` y `verde`. Te sirve un arreglo con los cuatro nombres y `map`.
3. Lee `cambiarTema` con `useContext(TemaContext)`. Al hacer clic en un botón, llámala con el tema de ese botón.
4. Usa `<SelectorTema />` dentro de `Encabezado`. El Hangar (`LayoutHangar`) no tiene `Encabezado`, así que ahí no se ve y no hace falta.

✅ **Listo cuando** se ven los cuatro botones en el encabezado de Inicio, Catálogo, Taller y Constructor, y al hacer clic en uno no sale ningún error en la consola. El cambio de color se ve en el Ticket 3.

### 🟨 Ticket 3 · Aplicar el tema (8 pts)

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

### 🟧 Ticket 4 · Personalización visual (14 pts)

Aquí diseñas tú. Todo va en `src/tema.css` y con variables CSS. Mínimo:

1. **Paleta (3 pts):** los cuatro temas definen al menos dos variables (por ejemplo `--color-acento` y `--color-borde`, o `--color-panel`). Los colores tienen que verse distintos entre temas y el texto tiene que leerse.
2. **Tipografía propia (2 pts):** cambia `font-family` con una pila de fuentes del sistema (por ejemplo `"Trebuchet MS", "Segoe UI", system-ui, sans-serif`) o con un `@font-face` que apunte a un archivo dentro del proyecto. Sin `<link>` ni `@import` a internet.
3. **Tarjetas de producto (3 pts):** rediseña `.tarjeta`. Cambia al menos tres cosas: borde, fondo, sombra, radio o un efecto al pasar el mouse. Usa tus variables.
4. **Botones (3 pts):** los botones tienen estado `:hover` visible, y `:focus-visible` visible al navegar con la tecla Tab. Ambos usan `--color-acento`.
5. **Espaciado y bordes coherentes (3 pts):** define `--espacio` y `--radio` y úsalos en Catálogo, Taller y Constructor. Los paneles de las tres páginas tienen el mismo radio y el mismo espacio entre tarjetas.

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

### 🟪 Ticket 5 · `ResumenNave` (10 pts)

1. Crea `src/components/ResumenNave.jsx`. No recibe props.
2. Lee `nave` con `useContext(NaveContext)`.
3. Saca las piezas elegidas con `Object.values(nave)` y `filter(Boolean)`.
4. Suma el `costo` de esas piezas con `reduce`.
5. Muestra exactamente este texto: `Tu nave: N piezas · X cr`, con `N` la cantidad de piezas elegidas y `X` el costo total.
6. Usa `<ResumenNave />` dentro de `Encabezado`.

✅ **Listo cuando** el encabezado dice `Tu nave: 0 piezas · 0 cr` al empezar, pasa a `Tu nave: 1 piezas · 600 cr` si eliges el `Casco Mirlo`, y sigue mostrando tu nave al ir al Catálogo y volver con el menú (sin recargar la página: al recargar la nave se vacía, es normal).

---

## ⭐ Bonus (sin puntos)

![Bonus](https://img.shields.io/badge/Bonus-sin%20puntos-8b5cf6?style=flat-square)

En `PanelStats`, muestra la etiqueta **Nave de exploradora**, **Nave de carga** o **Nave de combate** cuando las 4 piezas elegidas son de la misma clase (el campo `clase` de cada pieza). Con menos de 4 piezas o con clases mezcladas no se muestra nada.

---

## 📋 Rúbrica (50 puntos)

| Ticket | Criterio que se revisa | Puntos |
| --- | --- | --- |
| 🟦 1 | `TemaContext` exportado con `createContext(null)` | 2 |
| 🟦 1 | `TemaProvider` con estado `tema` que arranca en `"cian"` | 3 |
| 🟦 1 | `cambiarTema(nuevo)` actualiza el estado y va en el `value` junto con `tema` | 3 |
| 🟦 1 | `TemaProvider` envuelve a `<App />` en `main.jsx`, dentro de `NaveProvider` | 2 |
| 🟩 2 | `SelectorTema` en `src/components/` con un botón por cada tema (cian, ambar, violeta, verde) | 3 |
| 🟩 2 | El clic llama `cambiarTema` con el tema de ese botón, leído con `useContext` | 3 |
| 🟩 2 | Se usa dentro de `Encabezado` y se ve en las páginas de la tienda (Inicio, Catálogo, Taller y Constructor) | 2 |
| 🟨 3 | `LayoutTienda` lee `tema` con `useContext` | 2 |
| 🟨 3 | El `div.app` lleva `data-tema={tema}` | 2 |
| 🟨 3 | El CSS define `--color-acento` en `.app` (cian) y en `[data-tema="ambar"]`, `[data-tema="violeta"]` y `[data-tema="verde"]` | 2 |
| 🟨 3 | Al menos dos elementos usan `var(--color-acento)` y cambian de color al cambiar de tema | 2 |
| 🟧 4 | Paleta: los 4 temas (cian en `.app` y los otros tres con `[data-tema]`) definen al menos 2 variables cada uno, distintos y legibles | 3 |
| 🟧 4 | Tipografía propia con fuentes del sistema o archivo local, sin CDN | 2 |
| 🟧 4 | Tarjetas de producto rediseñadas (3 cambios visibles o más) con variables | 3 |
| 🟧 4 | Botones con `:hover` y `:focus-visible` visibles usando `--color-acento` | 3 |
| 🟧 4 | `--espacio` y `--radio` aplicados igual en Catálogo, Taller y Constructor | 3 |
| 🟪 5 | `ResumenNave` en `src/components/`, sin props, lee `nave` con `useContext(NaveContext)` | 3 |
| 🟪 5 | Cuenta las piezas elegidas con `Object.values` y `filter(Boolean)` | 2 |
| 🟪 5 | Suma el costo con `reduce` | 2 |
| 🟪 5 | Muestra `Tu nave: N piezas · X cr` en el `Encabezado` y se actualiza al elegir piezas | 3 |
| | **Total** | **50** |

La rúbrica con la forma de revisar cada criterio está en `rubrica-notion.md`.

## 📦 Cómo entregas

Sube tu proyecto como siempre y agrega el enlace en la fila de **Mercado Orbital 5.0** de tu base. No subas `node_modules`.
