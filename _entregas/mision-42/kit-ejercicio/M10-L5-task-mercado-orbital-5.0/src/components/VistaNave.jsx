import { URL_API } from "../config.js";
// TODO 1: importa useContext (de "react") y NaveContext (de "../context/NaveContext.jsx").

// MO-501 · Ticket 3: el plano de la nave. Las cinco piezas se colocan juntas, cada una en su posición.
function VistaNave() {
    // TODO 2: lee nave del contexto.
    //         Pista: const { nave } = useContext(NaveContext);

    // Mientras no leas la nave del contexto, esta nave de mentira deja todos los slots vacíos.
    // TODO 3: borra esta línea cuando tengas nave del contexto.
    const nave = { chasis: null, casco: null, motor: null, alas: null, arma: null };

    return (
        <div className="vista-nave">
            <h3>Plano de la nave</h3>
            <div className="slots">
                {Object.entries(nave).map(([slot, pieza]) => (
                    <div key={slot} className={`slot slot-${slot}`}>
                        {/* TODO 4: si el slot tiene pieza, pinta su imagen; si es null, deja el texto "Vacío".
                            Pista: pieza ? <img src={`${URL_API}/${pieza.imagen}`} alt={pieza.nombre} width="200" height="200" /> : <span className="slot-vacio">Vacío</span> */}
                        <span className="slot-vacio">Vacío</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default VistaNave;
