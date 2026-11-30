// TODO 1: importa useContext (de "react") y NaveContext (de "../context/NaveContext.jsx").

// MO-501 · Ticket 4: suma los números de las piezas elegidas.
function PanelStats() {
    // TODO 2: lee nave del contexto (y reiniciarNave si haces el extra).

    // TODO 3: arma la lista de piezas elegidas.
    //         Pista: Object.values(nave) da las 4 piezas (algunas null). filter(Boolean) deja solo las que existen.
    const elegidas = [];

    // TODO 4: suma un campo de todas las elegidas con reduce.
    //         Pista: elegidas.reduce((suma, pieza) => suma + pieza[campo], 0)
    const sumar = (campo) => 0;

    const totales = {
        ataque: sumar("ataque"),
        velocidad: sumar("velocidad"),
        blindaje: sumar("blindaje"),
        costo: sumar("costo"),
    };

    return (
        <div className="panel-stats">
            <h3>Stats de la nave</h3>
            <p className="stats-piezas">Piezas: {elegidas.length} de 4</p>
            <ul>
                <li>Ataque <b>{totales.ataque}</b></li>
                <li>Velocidad <b>{totales.velocidad}</b></li>
                <li>Blindaje <b>{totales.blindaje}</b></li>
                <li>Costo <b>{totales.costo} cr</b></li>
            </ul>
            {/* TODO 5 (extra): botón "Reiniciar nave" que llame a reiniciarNave.
                Pista: <button className="boton-agregar" onClick={reiniciarNave}>Reiniciar nave</button> */}
        </div>
    );
}

export default PanelStats;
