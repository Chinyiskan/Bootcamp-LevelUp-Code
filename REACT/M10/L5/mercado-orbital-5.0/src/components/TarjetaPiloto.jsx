import { Link } from "react-router";

// Pinta un piloto. Recibe el objeto completo por props y enlaza a su página de detalle.
function TarjetaPiloto({ piloto }) {
    return (
        <article className="tarjeta">
            <span className="etiqueta">{piloto.nave}</span>
            <h3>{piloto.nombre}</h3>
            <p>{piloto.rango}</p>
            <p className="precio">{piloto.misiones} misiones</p>
            <Link to={`/pilotos/${piloto.id}`} className="boton-ficha">
                Ver perfil
            </Link>
        </article>
    );
}

export default TarjetaPiloto;
