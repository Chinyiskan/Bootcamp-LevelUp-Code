// Cabecera sí usa a piloto: muestra el nombre y el rango
function Cabecera({ piloto }) {
    return (
        <header className="cabecera">
            <h1>Tablero de misiones</h1>
            <p className="piloto">
                <b>{piloto.nombre}</b> · {piloto.rango}
            </p>
        </header>
    );
}

export default Cabecera;
