// ===== INICIO · L1, Tarea, Ticket 3 =====
function TarjetaZona({ zona }) {
    return (
        <article className="tarjeta-zona">
            <h3>{zona.nombre}</h3>
            <p className="zona-clima">Clima: {zona.clima}</p>
            <p className="zona-descripcion">{zona.descripcion}</p>
        </article>
    );
}

export default TarjetaZona;
// ===== FIN · L1, Tarea, Ticket 3 =====
