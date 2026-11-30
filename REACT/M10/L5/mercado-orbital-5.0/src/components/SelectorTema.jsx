// ===== INICIO · Solución Tarea, Ticket 2 =====
import { useContext } from "react";
import { TemaContext } from "../context/TemaContext.jsx";

const TEMAS = ["cian", "ambar", "violeta", "verde"];

// Un botón por tema. El que coincide con el tema actual se marca como activo
function SelectorTema() {
    const { tema, cambiarTema } = useContext(TemaContext);

    return (
        <div className="selector-tema" role="group" aria-label="Tema de color">
            {TEMAS.map((nombre) => (
                <button
                    key={nombre}
                    className={`boton-tema tema-${nombre}${tema === nombre ? " activo" : ""}`}
                    aria-pressed={tema === nombre}
                    onClick={() => cambiarTema(nombre)}
                >
                    {nombre}
                </button>
            ))}
        </div>
    );
}
// ===== FIN · Tarea, Ticket 2 =====

export default SelectorTema;
