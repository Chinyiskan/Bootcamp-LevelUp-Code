// ===== INICIO · Solución Tarea, Ticket 2 =====
import { reparaciones } from "../data/reparaciones.js";

// Lista de reparaciones de Kuma (la hija /hangar/reparaciones)
function PaginaReparaciones() {
    return (
        <section>
            <h2>Reparaciones</h2>
            <ul className="lista-reparaciones">
                {reparaciones.map((reparacion) => (
                    <li key={reparacion.id} className="reparacion">
                        <img src={reparacion.imagen} alt={reparacion.nave} className="reparacion-nave" />
                        <div>
                            <strong>{reparacion.nave}</strong>
                            <span>{reparacion.pieza}</span>
                        </div>
                        <span className="reparacion-estado">{reparacion.estado}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

// ===== FIN · Tarea, Ticket 2 =====

export default PaginaReparaciones;
