import { useParams, Link } from "react-router";
import { misiones } from "../data/misiones.js";
import Cabecera from "../components/Cabecera.jsx";

// Página de "/mision/:id". Recibe a piloto por props, igual que Tablero
function PaginaMision({ piloto }) {
    const { id } = useParams();
    const mision = misiones.find((m) => m.id === Number(id));

    return (
        <div className="tablero">
            <Cabecera piloto={piloto} />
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
