// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Lo usan los componentes del juego (soltar piezas, guardar naves) para leer la nave.
// Mientras NaveContext todavía sea null (antes del Ticket 1), devuelve una nave vacía y no rompe nada.
import { createContext, useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";

const SIN_CONTEXTO = createContext(null);
const VACIA = { chasis: null, casco: null, motor: null, alas: null, arma: null };
const SIN_PROVIDER = { nave: VACIA, elegirPieza: () => {}, reiniciarNave: () => {} };

export function useNaveKit() {
    const valor = useContext(NaveContext ?? SIN_CONTEXTO);
    return valor ?? SIN_PROVIDER;
}
