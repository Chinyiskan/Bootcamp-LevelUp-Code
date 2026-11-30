import { createContext, useState } from "react";

export const PilotoContext = createContext(null);

export function PilotoProvider({ children }) {
    const [piloto, setPiloto] = useState({ nombre: "Lía", rango: "Cadete" });

    // Cambia el rango sin tocar el objeto anterior
    function ascender() {
        setPiloto({ ...piloto, rango: "Piloto" });
    }

    return (
        <PilotoContext.Provider value={{ piloto, ascender }}>
            {children}
        </PilotoContext.Provider>
    );
}
