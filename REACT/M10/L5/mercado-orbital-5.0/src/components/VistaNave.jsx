// ===== INICIO · Solución Clase, Ticket 3 =====
import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";
// ===== FIN · Clase, Ticket 3 =====

// Lista de la nave: una fila por categoría, con el nombre de la pieza elegida o "Vacío".
// El visor 3D dibuja la nave; esta lista es la que confirma qué pieza hay en cada slot.
function VistaNave() {
    // ===== INICIO · Solución Clase, Ticket 3 =====
    const { nave } = useContext(NaveContext);
    // ===== FIN · Clase, Ticket 3 =====

    return (
        <div className="vista-nave">
            <h3>Tu nave</h3>
            <ul className="lista-slots">
                {/* ===== INICIO · Solución Clase, Ticket 3 ===== */}
                {Object.entries(nave).map(([slot, pieza]) => (
                    <li key={slot} className={pieza ? "slot-lleno" : "slot-hueco"}>
                        <span className="slot-nombre">{slot}</span>
                        <span className="slot-pieza">{pieza ? pieza.nombre : "Vacío"}</span>
                    </li>
                ))}
                {/* ===== FIN · Clase, Ticket 3 ===== */}
            </ul>
        </div>
    );
}

export default VistaNave;
