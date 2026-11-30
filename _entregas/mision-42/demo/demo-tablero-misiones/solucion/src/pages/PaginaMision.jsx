import { useContext } from "react";
import { useParams, Link } from "react-router";
import { PilotoContext } from "../context/PilotoContext.jsx";
import { misiones } from "../data/misiones.js";
import Cabecera from "../components/Cabecera.jsx";

function PaginaMision() {
    const { id } = useParams();
    const { piloto } = useContext(PilotoContext);
    const mision = misiones.find((m) => m.id === Number(id));

    return (
        <div className="tablero">
            <Cabecera />
            {mision ? (
                <article className="detalle-mision">
                    <h2>{mision.titulo}</h2>
                    <p className="datos">
                        {mision.zona} · faltan {mision.dias} días · {mision.encargado}
                    </p>
                    <p className="asignada">Piloto asignado: {piloto.nombre} · {piloto.rango}</p>
                </article>
            ) : (
                <p className="datos">Esa misión no existe.</p>
            )}
            <Link to="/" className="enlace-mision">Volver al tablero</Link>
        </div>
    );
}

export default PaginaMision;
