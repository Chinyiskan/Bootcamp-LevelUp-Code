// TODO 1: importa useContext (de "react") y NaveContext (de "../context/NaveContext.jsx").

// MO-501 · Ticket 3: la lista de la nave. Una fila por categoría, con el nombre de la pieza elegida o "Vacío".
// El visor 3D dibuja la nave; esta lista confirma qué pieza hay en cada slot.
function VistaNave() {
    // TODO 2: lee nave del contexto.
    //         Pista: const { nave } = useContext(NaveContext);

    // Mientras no leas la nave del contexto, esta nave de mentira deja todos los slots vacíos.
    // TODO 3: borra esta línea cuando tengas nave del contexto.
    const nave = { chasis: null, casco: null, motor: null, alas: null, arma: null };

    return (
        <div className="vista-nave">
            <h3>Tu nave</h3>
            <ul className="lista-slots">
                {Object.entries(nave).map(([slot, pieza]) => (
                    <li key={slot} className={pieza ? "slot-lleno" : "slot-hueco"}>
                        <span className="slot-nombre">{slot}</span>
                        {/* TODO 4: si el slot tiene pieza, muestra su nombre; si es null, deja el texto "Vacío".
                            Pista: <span className="slot-pieza">{pieza ? pieza.nombre : "Vacío"}</span> */}
                        <span className="slot-pieza">Vacío</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default VistaNave;
