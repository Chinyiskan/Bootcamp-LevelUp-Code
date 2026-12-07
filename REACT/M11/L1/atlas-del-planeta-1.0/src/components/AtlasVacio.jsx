// Ya viene listo. Se muestra cuando la consulta salió bien pero no trajo ningún registro.
function AtlasVacio() {
    return (
        <div className="estado vacio" role="status">
            <svg className="icono-estado" viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
                <rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="3" y1="11" x2="21" y2="11" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="estado-titulo">El atlas está vacío</p>
            <p className="estado-detalle">La consulta funcionó, pero no devolvió ningún registro.</p>
        </div>
    );
}

export default AtlasVacio;
