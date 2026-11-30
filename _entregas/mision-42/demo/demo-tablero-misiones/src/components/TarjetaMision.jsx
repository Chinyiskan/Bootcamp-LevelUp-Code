import { useState } from "react";
import { Link } from "react-router";

// TarjetaMision sí usa a piloto: muestra a quién se le asigna la misión
function TarjetaMision({ mision, piloto }) {
    const [aceptada, setAceptada] = useState(false);

    return (
        <li className={aceptada ? "tarjeta-mision aceptada" : "tarjeta-mision"}>
            <h3>{mision.titulo}</h3>
            <p className="datos">
                {mision.zona} · faltan {mision.dias} días · {mision.encargado}
            </p>
            <Link to={`/mision/${mision.id}`} className="enlace-mision">Ver misión</Link>
            {aceptada ? (
                <p className="asignada">Asignada a {piloto.nombre} · {piloto.rango}</p>
            ) : (
                <button onClick={() => setAceptada(true)}>Aceptar misión</button>
            )}
        </li>
    );
}

export default TarjetaMision;
