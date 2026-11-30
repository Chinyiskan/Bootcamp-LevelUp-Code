// ===== INICIO · Solución Clase, Ticket 2 =====
import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";
// ===== FIN · Clase, Ticket 2 =====
import { URL_API } from "../config.js";
import { iniciarArrastre, terminarArrastre } from "../kit/arrastre.js";

const CATEGORIAS = ["chasis", "casco", "motor", "alas", "arma"];

// Lista las piezas agrupadas por categoría. Al tocar una, la manda a la nave (también se pueden arrastrar al plano: eso ya viene hecho).
function SelectorPiezas({ piezas }) {
    // ===== INICIO · Solución Clase, Ticket 2 =====
    const { elegirPieza } = useContext(NaveContext);
    // ===== FIN · Clase, Ticket 2 =====

    return (
        <div className="selector-piezas">
            {CATEGORIAS.map((categoria) => (
                <div key={categoria} className="grupo-piezas">
                    <h3>{categoria}</h3>
                    <div className="lista-piezas">
                        {piezas
                            .filter((pieza) => pieza.categoria === categoria)
                            .map((pieza) => (
                                <button
                                    key={pieza.id}
                                    className="boton-pieza"
                                    draggable
                                    onDragStart={(e) => iniciarArrastre(e, pieza)}
                                    onDragEnd={terminarArrastre}
                                    // ===== INICIO · Solución Clase, Ticket 2 =====
                                    onClick={() => elegirPieza(pieza)}
                                    // ===== FIN · Clase, Ticket 2 =====
                                >
                                    <img src={`${URL_API}/${pieza.imagen}`} alt="" width="56" height="56" />
                                    <span className="pieza-nombre">{pieza.nombre}</span>
                                    <span className={`pieza-clase clase-${pieza.clase}`}>{pieza.clase}</span>
                                </button>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default SelectorPiezas;
