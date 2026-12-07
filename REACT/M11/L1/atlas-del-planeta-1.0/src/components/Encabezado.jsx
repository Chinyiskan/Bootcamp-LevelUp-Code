// Ya viene listo. Recibe el total de registros para mostrarlo en la franja de datos.
function Encabezado({ total }) {
    return (
        <header className="encabezado">
            <p className="ceja">Misión de campo</p>
            <h1>Atlas de Meridia</h1>
            <p className="subtitulo">Especies y minerales registrados por el equipo en el planeta.</p>
            <p className="total">
                <span className="total-numero">{total}</span> registros
            </p>
        </header>
    );
}

export default Encabezado;
