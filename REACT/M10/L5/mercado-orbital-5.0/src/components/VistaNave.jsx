// ===== INICIO · Solución Clase, Ticket 3 =====
import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";
// ===== FIN · Clase, Ticket 3 =====
import { URL_API } from "../config.js";

// Plano de la nave: cuatro slots en rejilla de 2x2. Cada slot muestra la pieza elegida o "Vacío".
function VistaNave() {
    // ===== INICIO · Solución Clase, Ticket 3 =====
    const { nave } = useContext(NaveContext);
    // ===== FIN · Clase, Ticket 3 =====

    return (
        <div className="vista-nave">
            <h3>Plano de la nave</h3>
            <div className="slots">
                {/* ===== INICIO · Solución Clase, Ticket 3 ===== */}
                {Object.entries(nave).map(([slot, pieza]) => (
                    <div key={slot} className="slot">
                        <span className="slot-nombre">{slot}</span>
                        {pieza ? (
                            <img src={`${URL_API}/${pieza.imagen}`} alt={pieza.nombre} width="96" height="96" />
                        ) : (
                            <span className="slot-vacio">Vacío</span>
                        )}
                    </div>
                ))}
                {/* ===== FIN · Clase, Ticket 3 ===== */}
            </div>
        </div>
    );
}

export default VistaNave;
