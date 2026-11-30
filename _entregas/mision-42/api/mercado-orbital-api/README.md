# API del Mercado Orbital

Sitio estático con JSON puro. Sirve las 15 piezas del Constructor de naves (Mercado Orbital 5.0).

## Contenido

| Archivo | Para qué |
| --- | --- |
| `piezas.json` | Arreglo de 15 piezas: `id, nombre, categoria, clase, ataque, velocidad, blindaje, costo, imagen` |
| `img/piezas/<id>.webp` | Una imagen por pieza (512x512, fondo transparente) |
| `vercel.json` | CORS abierto (`Access-Control-Allow-Origin: *`) y caché corta (60 s) |
| `index.html` | Lista las piezas, para comprobar a ojo que la API responde |
| `validar.py` | Revisa que el JSON esté bien: `python3 validar.py` |

Categorías: `chasis`, `casco`, `motor`, `alas`, `arma`. Clases: `exploradora` (velocidad), `carga` (blindaje), `combate` (ataque). Cada combinación categoría + clase existe una vez, y el `id` es `<categoria>-<clase>`.

## Imágenes: son placeholder

Las 15 imágenes de `img/piezas/` son bloques de color con el id escrito. Se reemplazan por las definitivas con el mismo nombre de archivo (se llaman igual que el `id`, por ejemplo `casco-exploradora.webp`), 512x512, fondo transparente, `.webp`. No hay que tocar el JSON.

## Publicar en Vercel

1. Sube esta carpeta a un repo nuevo (por ejemplo `mercado-orbital-api`).
2. En Vercel, New Project, elige el repo. No hay build ni framework: Framework Preset en `Other`, sin Build Command.
3. La URL queda como `https://mercado-orbital-api.vercel.app` (la que te dé Vercel).
4. Prueba `https://<tu-url>/piezas.json` en el navegador.

En el proyecto del alumno solo cambia la última línea de `src/config.js` (el nombre del proyecto en Vercel puede salir distinto; usa la URL que te dé):

```js
export const URL_API = "https://mercado-orbital-api.vercel.app";
```
