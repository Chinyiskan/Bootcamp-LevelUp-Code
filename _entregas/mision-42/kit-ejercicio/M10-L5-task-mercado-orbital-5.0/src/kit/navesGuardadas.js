// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Guarda las naves en el navegador con localStorage (no se ve en clase todavía). Solo guarda los id de las piezas.
const CLAVE = "mercado-orbital-naves";
const MAXIMO = 8;

export function leerNaves() {
    try {
        const lista = JSON.parse(localStorage.getItem(CLAVE));
        return Array.isArray(lista) ? lista : [];
    } catch {
        return [];
    }
}

function escribirNaves(lista) {
    try {
        localStorage.setItem(CLAVE, JSON.stringify(lista));
    } catch {
        // navegador sin almacenamiento: la nave sigue armada, solo no se guarda
    }
}

// Devuelve la lista nueva, con la nave al principio
export function guardarNave(nombre, nave) {
    const piezas = Object.fromEntries(Object.entries(nave).map(([slot, pieza]) => [slot, pieza.id]));
    const lista = [{ id: Date.now(), nombre, piezas }, ...leerNaves()].slice(0, MAXIMO);
    escribirNaves(lista);
    return lista;
}

export function borrarNave(id) {
    const lista = leerNaves().filter((nave) => nave.id !== id);
    escribirNaves(lista);
    return lista;
}
