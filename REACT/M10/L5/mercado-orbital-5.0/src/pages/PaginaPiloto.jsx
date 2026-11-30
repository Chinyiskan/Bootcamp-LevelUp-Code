import { useParams, Link } from "react-router";
import { pilotos } from "../data/pilotos.js";

// Página de la dirección "/pilotos/:id". Una sola página sirve para todos los pilotos.
function PaginaPiloto() {
    const { id } = useParams();
    // useParams entrega texto: se pasa a número para compararlo con el id del dato
    const piloto = pilotos.find((p) => p.id === Number(id));

    if (!piloto) {
        return (
            <div className="pagina-estado">
                <p>Ese piloto no está registrado en la estación.</p>
                <Link to="/pilotos" className="enlace-volver">Volver a los pilotos</Link>
            </div>
        );
    }

    return (
        <article className="pagina-estado">
            <h2 className="titulo-pagina">{piloto.nombre}</h2>
            <span className="etiqueta">{piloto.nave}</span>
            <p>{piloto.rango} · {piloto.misiones} misiones</p>
            <p>{piloto.descripcion}</p>
            <Link to="/pilotos" className="enlace-volver">Volver a los pilotos</Link>
        </article>
    );
}

export default PaginaPiloto;
