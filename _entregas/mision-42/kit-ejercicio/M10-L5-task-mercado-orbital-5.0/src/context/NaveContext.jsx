import { createContext, useState } from "react";

// MO-501 · Ticket 1: el contexto de la nave.
// Mientras no lo resuelvas, NaveContext vale null y NaveProvider solo deja pasar a sus hijos.

// TODO 1: crea el contexto con createContext(null) y exporta la constante como NaveContext.
//         Pista: export const NaveContext = createContext(...);
export const NaveContext = null;

// Una nave son cinco slots. Cada slot guarda la pieza elegida (un objeto) o null.
const NAVE_VACIA = { chasis: null, casco: null, motor: null, alas: null, arma: null };

export function NaveProvider({ children }) {
    // TODO 2: crea el estado nave con useState(NAVE_VACIA).
    //         Pista: const [nave, setNave] = useState(...);

    // TODO 3: escribe elegirPieza(pieza). Guarda la pieza en el slot pieza.categoria.
    //         Pista: setNave({ ...nave, [pieza.categoria]: pieza }). El spread copia la nave, no la modifiques directo.
    function elegirPieza(pieza) {}

    // TODO 4 (extra): escribe reiniciarNave() para volver a NAVE_VACIA.
    function reiniciarNave() {}

    // TODO 5: en lugar de devolver children, devuélvelos dentro de <NaveContext.Provider value={...}>.
    //         El value es un objeto con tres cosas: nave, elegirPieza y reiniciarNave.
    return children;
}
