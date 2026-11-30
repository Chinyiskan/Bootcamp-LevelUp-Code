// ===== INICIO · Solución Tarea, Ticket 5 =====
import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";

// Sin props: lee la nave del contexto y muestra cuántas piezas lleva y cuánto cuestan
function ResumenNave() {
    const { nave } = useContext(NaveContext);

    const elegidas = Object.values(nave).filter(Boolean);
    const costo = elegidas.reduce((suma, pieza) => suma + pieza.costo, 0);

    return <p className="resumen-nave">Tu nave: {elegidas.length} piezas · {costo} cr</p>;
}
// ===== FIN · Tarea, Ticket 5 =====

export default ResumenNave;
