# 🚀 MO-501 · Una nave con memoria

![Proyecto](https://img.shields.io/badge/Proyecto-Mercado%20Orbital%205.0-61dafb?style=for-the-badge)
![Tipo](https://img.shields.io/badge/Tipo-Ejercicio%20en%20clase-0ea5e9?style=for-the-badge)
![Tiempo](https://img.shields.io/badge/Tiempo-35--40%20min-fbbf24?style=for-the-badge)
![Concepto](https://img.shields.io/badge/Concepto-Context%20API-8b5cf6?style=for-the-badge)
![Gestor](https://img.shields.io/badge/Gestor-pnpm-f59e0b?style=for-the-badge)


<div align="center">

<img src="assets/nova-motor.gif" width="380" alt="Nova arreglando el motor de iones mientras Kuma alumbra">

</div>

---

## 🎯 Misión

El Taller de Nova estrena el **Constructor de naves**: eliges una pieza en una lista (tocándola o arrastrándola) y la nave se va armando entera en un visor 3D, con sus stats. Hoy hay tres componentes que tienen que compartir la misma nave (`SelectorPiezas`, `VistaNave` y `PanelStats`) y no están conectados.

Tu trabajo: guardar la nave en un **contexto** (`NaveContext`) y hacer que esos tres componentes lo usen, sin pasar props.

## 🧭 Contexto

- 📍 La página `/taller/constructor` ya viene hecha: pide las piezas a la API y maneja cargando, error y éxito, igual que `PaginaProducto`.
- 🧩 Ahora mismo los botones no hacen nada, la lista de la nave dice Vacío y los stats marcan 0.
- 🎮 El juego ya viene armado: un visor 3D (three.js) donde las cinco piezas se juntan en una sola nave, con cámara que gira, arrastrar y soltar, ponerle nombre y guardarla en el navegador. Está en `src/kit/`, `ZonaSoltar.jsx`, `GuardarNave.jsx` y `NaveGuardada.jsx`, marcado como código del kit. No lo tocas: todo eso se enciende solo cuando conectas el contexto.
- 🔁 Lo que viste en la teoría: `createContext`, `Provider`, `value` y `useContext`.

### 🌐 API de piezas

Las piezas vienen de una API propia publicada en Vercel: <https://mercado-orbital-api.vercel.app> (documentación y código en [mercado-orbital-api](https://github.com/Chinyiskan/mercado-orbital-api)). La URL ya está puesta en `src/config.js`, así que no tienes que tocar nada.

Si la API no responde o no tienes internet, cambia la línea de `src/config.js` por `export const URL_API = "";`. Así el proyecto lee `public/piezas.json` y `public/img/piezas/`, que vienen en esta misma carpeta. Cuando vuelva la conexión, regresa a la URL de Vercel.

### 📦 La carpeta de piezas

Las piezas viven en `public/piezas.json` (los datos) y `public/img/piezas/` (las imágenes). Son 15: una por cada combinación de categoría y clase.

| Categoría | exploradora | carga | combate |
| --- | --- | --- | --- |
| 🧱 chasis | `chasis-exploradora` | `chasis-carga` | `chasis-combate` |
| 🪖 casco | `casco-exploradora` | `casco-carga` | `casco-combate` |
| 🔥 motor | `motor-exploradora` | `motor-carga` | `motor-combate` |
| ✈️ alas | `alas-exploradora` | `alas-carga` | `alas-combate` |
| 🔫 arma | `arma-exploradora` | `arma-carga` | `arma-combate` |

Cada pieza del JSON es un objeto así:

```json
{ "id": "casco-exploradora", "nombre": "Casco Mirlo", "categoria": "casco", "clase": "exploradora",
  "ataque": 1, "velocidad": 5, "blindaje": 3, "costo": 600, "imagen": "img/piezas/casco-exploradora.webp" }
```

La imagen de cada pieza se llama igual que su `id` (`img/piezas/<id>.webp`). La `categoria` es el slot de la nave donde va.

## 🛠️ Antes de empezar

1. Abre tu **Mercado Orbital 4.0** (el mismo proyecto de la semana pasada, no uno nuevo) y, en su terminal, instala el visor 3D una sola vez: `pnpm add three @react-three/fiber @react-three/drei @react-three/postprocessing`.
2. Copia las carpetas `src` y `public` de este kit encima de las tuyas. Si te pregunta por archivos repetidos, elige reemplazar (se reemplaza `PaginaTaller.jsx`).
3. En la terminal del proyecto: `pnpm dev`.
4. Abre `/taller`. Ahora hay un botón **Construir una nave**.

| Archivo del kit | Qué hacer |
| --- | --- |
| `src/context/NaveContext.jsx` | ✏️ Completar (Ticket 1) |
| `src/components/SelectorPiezas.jsx` | ✏️ Completar (Ticket 2) |
| `src/components/VistaNave.jsx` | ✏️ Completar (Ticket 3) |
| `src/components/PanelStats.jsx` | ✏️ Completar (Ticket 4) |
| `src/pages/PaginaConstructor.jsx` y `.css` | ✅ Ya vienen hechos |
| `src/pages/PaginaTaller.jsx` | ✅ Ya viene hecho (suma el botón) |
| `src/config.js` | ✅ Ya viene hecho |
| `public/piezas.json` y `public/img/piezas/` | ✅ Ya vienen hechos |
| `src/main.jsx` y `src/App.jsx` | ✏️ Los editas tú, en el Ticket 1 |

---

## 🎫 Tickets

### 🟦 Ticket 1 · El Provider

![Obligatorio](https://img.shields.io/badge/Obligatorio-22c55e?style=flat-square)

1. Abre `src/context/NaveContext.jsx` y resuelve los TODO 1, 2, 3 y 5: crea el contexto, el estado `nave`, la función `elegirPieza` y devuelve los hijos dentro de `NaveContext.Provider` con `value={{ nave, elegirPieza, reiniciarNave }}`.
2. En `src/main.jsx`, agrega `import { NaveProvider } from "./context/NaveContext.jsx";` y envuelve `<App />` con él, dentro de `<BrowserRouter>`:

```jsx
<BrowserRouter>
    <NaveProvider>
        <App />
    </NaveProvider>
</BrowserRouter>
```

3. En `src/App.jsx`, importa `PaginaConstructor` (está en `./pages/PaginaConstructor.jsx`) y agrega esta ruta dentro del `LayoutTienda`, justo debajo de la ruta `taller` y antes de la ruta `*`:

```jsx
<Route path="taller/constructor" element={<PaginaConstructor />} />
```

✅ **Listo cuando**
- En `/taller` el botón **Construir una nave** abre `/taller/constructor`.
- La página muestra las 15 piezas en cinco grupos (chasis, casco, motor, alas, arma) y no hay errores rojos en la consola.

### 🟩 Ticket 2 · Elegir una pieza

![Obligatorio](https://img.shields.io/badge/Obligatorio-22c55e?style=flat-square)

1. Abre `src/components/SelectorPiezas.jsx` y resuelve sus TODO: importa `useContext` y `NaveContext`.
2. Lee `elegirPieza` del contexto con `useContext(NaveContext)`.
3. En el `onClick` del botón de cada pieza llama a `elegirPieza(pieza)`.

✅ **Listo cuando**
- Al hacer clic en una pieza no sale ningún error en la consola.
- Todavía no se ve nada en pantalla: el resultado aparece en el Ticket 3. Si tienes React DevTools, en `NaveProvider` el estado aparece como `State` y guarda la pieza que tocaste.

### 🟨 Ticket 3 · Ver la nave

![Obligatorio](https://img.shields.io/badge/Obligatorio-22c55e?style=flat-square)

1. Abre `src/components/VistaNave.jsx` y resuelve sus TODO: importa `useContext` y `NaveContext`.
2. Lee `nave` del contexto y borra la nave de mentira que viene en el esqueleto.
3. En cada fila, si hay pieza muestra su nombre; si es `null`, deja el texto **Vacío**. Los estilos de la lista ya vienen en el CSS.

✅ **Listo cuando**
- Debajo del visor, la lista **Tu nave** tiene 5 filas (chasis, casco, motor, alas, arma) y todas dicen **Vacío** al entrar.
- Al elegir una pieza, su nombre aparece en su fila de la lista. El visor 3D arma la nave con las piezas elegidas desde el Ticket 2; la lista es tu Ticket 3.
- Arrastrar una pieza al visor funciona igual que tocarla.
- Si eliges otra pieza de la misma categoría, reemplaza a la anterior.
- Si vas al Catálogo con el menú y vuelves al Constructor con el menú (sin recargar la página), la nave sigue armada. Al recargar con F5 o escribir la dirección se vacía: es normal.

### 🟧 Ticket 4 · Stats de la nave

![Obligatorio](https://img.shields.io/badge/Obligatorio-22c55e?style=flat-square)

1. Abre `src/components/PanelStats.jsx` y resuelve sus TODO: importa `useContext` y `NaveContext`, y lee `nave`.
2. Saca las piezas elegidas con `Object.values(nave)` y `filter(Boolean)`.
3. Suma ataque, velocidad, blindaje y costo con `reduce`.

✅ **Listo cuando**
- Con la nave vacía todo marca 0 y `Piezas: 0 de 5`.
- Al elegir el `Casco Mirlo` marca ataque 1, velocidad 5, blindaje 3, costo 600 cr y `Piezas: 1 de 5`.
- Al agregar el `Cañón de pulsos` el ataque sube a 10 y el costo a 2400 cr.
- Al cambiar una pieza por otra de su categoría, los números se recalculan.

### 🟪 Extra · Reiniciar nave

![Extra](https://img.shields.io/badge/Extra-sin%20puntos-8b5cf6?style=flat-square)

1. En `NaveContext.jsx` escribe `reiniciarNave` (TODO 4) para volver a la nave vacía.
2. En `PanelStats.jsx` agrega un botón **Reiniciar nave** que la llame (TODO 5).

✅ **Listo cuando**
- Con piezas elegidas, el botón **Reiniciar nave** deja los 5 slots en **Vacío** y los stats en 0.

---

## 💡 Si algo falla

| Síntoma | Qué mirar |
| --- | --- |
| `Cannot destructure property 'elegirPieza' of 'useContext(...)' as it is null` | Falta el `NaveProvider` en `main.jsx`, o el componente quedó fuera de él |
| El mismo error justo después de guardar `NaveContext.jsx`, con el Constructor abierto | Es el hot reload de Vite al recrear el contexto. Recarga la página con F5 |
| Hago clic y no pasa nada | ¿`elegirPieza` está en el `onClick` y `NaveProvider` lo pone en el `value`? |
| La nave se borra al cambiar de página | `NaveProvider` tiene que envolver a `<App />`, no estar dentro de una página |
| Al elegir una pieza se borran las de los otros slots | Dentro de `setNave` copia con `{ ...nave, [pieza.categoria]: pieza }` |
| Página en blanco en todas las rutas, `Cannot read properties of null (reading 'Provider')` | Falta el TODO 1: `NaveContext` sigue en `null` |
