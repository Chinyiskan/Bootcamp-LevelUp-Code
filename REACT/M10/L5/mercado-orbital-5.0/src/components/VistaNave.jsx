// ===== INICIO · Solución Clase, Ticket 3 =====
import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";
// ===== FIN · Clase, Ticket 3 =====
import { URL_API } from "../config.js";

// Plano de la nave: las cuatro piezas se colocan juntas, cada una en su posición (motor atrás, chasis al centro, cabina al frente, alas y arma arriba).
// Cada slot muestra la pieza elegida o un hueco vacío.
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
                    <div key={slot} className={`slot slot-${slot}`}>
                        {pieza ? (
                            <img src={`${URL_API}/${pieza.imagen}`} alt={pieza.nombre} width="200" height="200" />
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
