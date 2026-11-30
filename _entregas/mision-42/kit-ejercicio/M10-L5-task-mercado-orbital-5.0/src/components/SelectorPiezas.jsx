import { URL_API } from "../config.js";
import { iniciarArrastre, terminarArrastre } from "../kit/arrastre.js"; // ya viene hecho: arrastrar y soltar
// TODO 1: importa useContext (de "react") y NaveContext (de "../context/NaveContext.jsx").

const CATEGORIAS = ["chasis", "casco", "motor", "alas", "arma"];

// MO-501 · Ticket 2: al tocar una pieza, se manda a la nave.
function SelectorPiezas({ piezas }) {
    // TODO 2: lee elegirPieza del contexto.
    //         Pista: const { elegirPieza } = useContext(NaveContext);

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
                                    // TODO 3: al hacer clic, llama a elegirPieza con esta pieza.
                                    //         Pista: onClick={() => elegirPieza(pieza)}
                                    onClick={() => {}}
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
