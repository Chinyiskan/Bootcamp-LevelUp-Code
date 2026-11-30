# Guía de la demo en vivo · Tablero de misiones (Misión 42)

Duración: 20 minutos. Ejemplo común de la presentación y del simulador (m2-s05). No resuelve el ejercicio de la nave: aquí el contexto es `PilotoContext`; el ejercicio usa `NaveContext` en el Taller.

## Antes de la clase

```bash
pnpm install
pnpm dev
```

- El proyecto parte con prop drilling: `piloto` vive en `App` y viaja por props. Hay dos rutas: `/` (el tablero) y `/mision/:id` (`PaginaMision`).
- La solución completa está en `solucion/src/`. No la copies hasta el final: sirve para comparar si algo se enreda.
- Tener abierta la consola del navegador.

## Línea de tiempo

La app nunca queda rota más de un minuto: primero se agrega el contexto (la app sigue funcionando con las props), luego se pasa cada componente a `useContext`, y al final se borran las props.

| Min | Qué se hace | Qué se escribe o se muestra |
| --- | --- | --- |
| 0-2 | Abrir el tablero | Se ve "Lía · Cadete" en la cabecera. Aceptar una misión: "Asignada a Lía · Cadete". Abrir "Ver misión" (`/mision/3`): también sale el piloto. Pregunta: "¿cuántos componentes tocan los datos del piloto?" |
| 2-5 | Mostrar el prop drilling | Abrir `App.jsx`, `Tablero.jsx`, `ListaMisiones.jsx`, `TarjetaMision.jsx`. Resaltar que `Tablero` y `ListaMisiones` no usan `piloto` y solo lo pasan |
| 5-6 | Sentir el dolor | "Agrego un componente `InsigniaPiloto` dentro de `TarjetaMision`": habría que pasarle `piloto` otra vez. Se cuenta, no se escribe |
| 6-8 | `createContext` | Crear `src/context/PilotoContext.jsx` con `import { createContext, useState } from "react";` y `export const PilotoContext = createContext(null);` |
| 8-11 | El Provider | En el mismo archivo, `PilotoProvider({ children })` con `const [piloto, setPiloto] = useState({ nombre: "Lía", rango: "Cadete" });`, la función `ascender()` (`setPiloto({ ...piloto, rango: "Piloto" })`) y `<PilotoContext.Provider value={{ piloto, ascender }}>{children}</PilotoContext.Provider>` |
| 11-12 | Envolver | En `main.jsx`: `<BrowserRouter><PilotoProvider><App /></PilotoProvider></BrowserRouter>`. La app sigue igual: todavía usa las props |
| 12-15 | `useContext` | En `Cabecera.jsx`: `const { piloto, ascender } = useContext(PilotoContext);`. Lo mismo (solo `piloto`) en `TarjetaMision.jsx` y `PaginaMision.jsx`. La app sigue funcionando |
| 15-16 | Quitar las props | Borrar `piloto` de `App.jsx` y de los `element` de las rutas, de `Tablero` y de `ListaMisiones`. Borrar el parámetro `piloto` de los componentes que ya leen el contexto. `ListaMisiones` ya importa `misiones`, así que no hay que pasarle nada |
| 16-17 | `ascender` | Botón "Ascender" en `Cabecera` con `onClick={ascender}`. Aceptar una misión, hacer clic: cambian la cabecera y la tarjeta |
| 17-18 | Sobrevive a la ruta | Ir a "Ver misión" y volver con el enlace (sin recargar): el rango sigue en "Piloto". Recargar con F5: vuelve a "Cadete", porque el estado vive en memoria |
| 18-19 | Romperlo | En `main.jsx`, importar `Cabecera` y ponerla al lado del Provider, dentro de `BrowserRouter`: `<PilotoProvider><App /></PilotoProvider><Cabecera />`. Recargar: `Cannot destructure property 'piloto' of 'useContext(...)' as it is null.` Explicar: sin Provider arriba, `useContext` devuelve `null`. Borrar la línea y recargar |
| 19-20 | Cuándo sí y cuándo no | Contexto para lo que muchos componentes leen (piloto, tema, idioma). Para algo que lee un solo hijo, props. Una línea: "si el contexto crece mucho, hay librerías como Zustand". Puente: "en el ejercicio la nave de tu Taller va a vivir en un contexto" |

## Qué decir en cada punto clave

- Min 4: "Tablero y ListaMisiones son carteros: reciben `piloto` y se lo pasan a otro sin abrirlo".
- Min 6: "`createContext(null)` crea un canal. El `null` es lo que llega si nadie lo conectó".
- Min 9: "El Provider guarda el estado y ofrece el `value`. Todo lo que esté adentro puede leerlo".
- Min 17: "Cuando el `value` cambia, se repintan los componentes que leen ese contexto".
- Min 18: "El Provider está arriba de las rutas, por eso no se desmonta al cambiar de página".
- Min 19: "Mismo error que vas a ver en el ejercicio si olvidas envolver `<App />`".

## Si vas atrasado

- Salta el minuto 5-6 y muestra el error del minuto 18-19 sin escribirlo. La demo queda en 18 minutos.
- Si ya tienes la solución a mano, copia `solucion/src/context/PilotoContext.jsx` y explica línea por línea en vez de escribirla.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `src/` | Starter con prop drilling |
| `solucion/src/` | Mismos archivos resueltos con `PilotoContext` (se copian encima de `src/`) |
| `src/data/misiones.js` | Las 6 misiones de la Estación Umbral (las mismas del simulador) |
