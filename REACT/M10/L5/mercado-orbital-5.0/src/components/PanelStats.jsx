// ===== INICIO · Solución Clase, Ticket 4 =====
import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";
// ===== FIN · Clase, Ticket 4 =====

// Suma los números de las piezas elegidas y los muestra.
function PanelStats() {
    // ===== INICIO · Solución Clase, Ticket 4 =====
    const { nave, reiniciarNave } = useContext(NaveContext);

    // Object.values(nave) da las cuatro piezas (o null). filter(Boolean) deja solo las elegidas
    const elegidas = Object.values(nave).filter(Boolean);
    const sumar = (campo) => elegidas.reduce((suma, pieza) => suma + pieza[campo], 0);

    const totales = {
        ataque: sumar("ataque"),
        velocidad: sumar("velocidad"),
        blindaje: sumar("blindaje"),
        costo: sumar("costo"),
    };
    // ===== FIN · Clase, Ticket 4 =====

    // ===== INICIO · Solución Tarea, Bonus =====
    // Nave pura: las 4 piezas son de la misma clase
    const clases = elegidas.map((pieza) => pieza.clase);
    const clasePura = elegidas.length === 4 && clases.every((clase) => clase === clases[0]) ? clases[0] : null;
    // ===== FIN · Tarea, Bonus =====

    return (
        <div className="panel-stats">
            <h3>Stats de la nave</h3>
            <p className="stats-piezas">Piezas: {elegidas.length} de 4</p>
            {/* ===== INICIO · Solución Tarea, Bonus ===== */}
            {clasePura && <p className="etiqueta-nave">Nave de {clasePura}</p>}
            {/* ===== FIN · Tarea, Bonus ===== */}
            <ul>
                <li>Ataque <b>{totales.ataque}</b></li>
                <li>Velocidad <b>{totales.velocidad}</b></li>
                <li>Blindaje <b>{totales.blindaje}</b></li>
                <li>Costo <b>{totales.costo} cr</b></li>
            </ul>
            {/* ===== INICIO · Solución Clase, Extra ===== */}
            <button className="boton-agregar" onClick={reiniciarNave}>Reiniciar nave</button>
            {/* ===== FIN · Clase, Extra ===== */}
        </div>
    );
}

export default PanelStats;
