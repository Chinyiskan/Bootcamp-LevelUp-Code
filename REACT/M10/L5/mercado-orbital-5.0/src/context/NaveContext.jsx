// ===== INICIO · Solución Clase, Ticket 1 =====
import { createContext, useState } from "react";

// createContext(null): el valor por defecto es null, lo que usa un componente que lee el contexto sin Provider arriba
export const NaveContext = createContext(null);

// Una nave son cinco slots. Cada slot guarda la pieza elegida (un objeto) o null
const NAVE_VACIA = { chasis: null, casco: null, motor: null, alas: null, arma: null };

// El Provider guarda el estado de la nave y se lo ofrece a todo lo que tenga adentro
export function NaveProvider({ children }) {
    const [nave, setNave] = useState(NAVE_VACIA);

    // Guarda la pieza en el slot de su categoría. El spread copia la nave: nunca se muta el objeto del estado
    function elegirPieza(pieza) {
        setNave({ ...nave, [pieza.categoria]: pieza });
    }

    // ===== INICIO · Solución Clase, Extra =====
    function reiniciarNave() {
        setNave(NAVE_VACIA);
    }
    // ===== FIN · Clase, Extra =====

    return (
        <NaveContext.Provider value={{ nave, elegirPieza, reiniciarNave }}>
            {children}
        </NaveContext.Provider>
    );
}
// ===== FIN · Clase, Ticket 1 =====
