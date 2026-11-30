// ===== INICIO · Solución Tarea, Ticket 1 =====
import { createContext, useState } from "react";

export const TemaContext = createContext(null);

// El tema es un texto: "cian", "ambar", "violeta" o "verde". Arranca en "cian"
export function TemaProvider({ children }) {
    const [tema, setTema] = useState("cian");

    function cambiarTema(nuevo) {
        setTema(nuevo);
    }

    return (
        <TemaContext.Provider value={{ tema, cambiarTema }}>
            {children}
        </TemaContext.Provider>
    );
}
// ===== FIN · Tarea, Ticket 1 =====
