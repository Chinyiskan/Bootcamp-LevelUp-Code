// Ya viene listo. Se muestra mientras el pedido a la base de datos está en camino.
function Cargando() {
    return (
        <div className="estado cargando" role="status">
            <span className="anillo" aria-hidden="true"></span>
            <p className="estado-titulo">Consultando el atlas</p>
            <p className="estado-detalle">Pidiendo los registros a la base de datos...</p>
        </div>
    );
}

export default Cargando;
