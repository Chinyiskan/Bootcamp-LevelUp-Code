// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Rodea a VistaNave. Al soltar una pieza arrastrada llama a elegirPieza, igual que el clic del Ticket 2.
import { useState, useEffect, useRef } from "react";
import { useNaveKit } from "../kit/useNaveKit.js";
import { terminarArrastre } from "../kit/arrastre.js";

function ZonaSoltar({ piezas, children }) {
    const { nave, elegirPieza } = useNaveKit();
    const [sobre, setSobre] = useState(false);
    const [nuevo, setNuevo] = useState("");
    const anterior = useRef(nave);

    // Cuando un slot cambia de pieza, se marca 0,6 s para animar cómo encaja
    useEffect(() => {
        const cambiado = Object.keys(nave).find((slot) => nave[slot] && nave[slot].id !== anterior.current[slot]?.id);
        anterior.current = nave;
        if (!cambiado) return;
        setNuevo(cambiado);
        const temporizador = setTimeout(() => setNuevo(""), 600);
        return () => clearTimeout(temporizador);
    }, [nave]);

    function sobrevolar(evento) {
        if (!evento.dataTransfer.types.includes("text/plain")) return;
        evento.preventDefault(); // sin esto el navegador no deja soltar
        setSobre(true);
    }

    function soltar(evento) {
        evento.preventDefault();
        setSobre(false);
        const pieza = piezas.find((p) => p.id === evento.dataTransfer.getData("text/plain"));
        if (pieza) elegirPieza(pieza);
        terminarArrastre();
    }

    return (
        <div
            className={`zona-soltar${sobre ? " sobre" : ""}`}
            data-nuevo={nuevo}
            onDragOver={sobrevolar}
            onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget) && setSobre(false)}
            onDrop={soltar}
        >
            {children}
        </div>
    );
}

export default ZonaSoltar;
