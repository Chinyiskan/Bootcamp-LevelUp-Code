import { useContext } from "react";
import { PilotoContext } from "../context/PilotoContext.jsx";

function Cabecera() {
    const { piloto, ascender } = useContext(PilotoContext);

    return (
        <header className="cabecera">
            <h1>Tablero de misiones</h1>
            <p className="piloto">
                <b>{piloto.nombre}</b> · {piloto.rango}
                <button className="boton-ascender" onClick={ascender}>Ascender</button>
            </p>
        </header>
    );
}

export default Cabecera;
