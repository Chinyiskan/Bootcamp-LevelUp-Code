// Ya viene listo. Pinta un registro como una carta.
// Si el registro no tiene imagen todavía, muestra un icono según el tipo.

const ETIQUETA_RAREZA = {
    comun: "Común",
    rara: "Rara",
    legendaria: "Legendaria",
};

function IconoTipo({ tipo }) {
    if (tipo === "mineral") {
        return (
            <svg className="icono-tipo" viewBox="0 0 48 48" aria-hidden="true">
                <polygon points="24,4 42,18 24,44 6,18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                <polyline points="6,18 42,18" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <polyline points="17,18 24,4 31,18 24,44 17,18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
        );
    }

    return (
        <svg className="icono-tipo" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M8 40 C8 18 22 8 40 8 C40 28 30 40 8 40 Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M8 40 L28 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
    );
}

function FichaRegistro({ registro }) {
    const { nombre, tipo, zona, rareza, peligro, descripcion, imagen } = registro;

    return (
        <article className={`ficha rareza-${rareza}`}>
            <div className={`ficha-imagen tipo-${tipo}`}>
                {imagen ? <img src={imagen} alt={nombre} loading="lazy" /> : <IconoTipo tipo={tipo} />}
                <span className="ficha-tipo">{tipo}</span>
            </div>

            <div className="ficha-cuerpo">
                <h3>{nombre}</h3>
                <p className="ficha-zona">{zona}</p>
                <p className="ficha-descripcion">{descripcion}</p>

                <div className="ficha-datos">
                    <span className="insignia-rareza">{ETIQUETA_RAREZA[rareza]}</span>
                    <span className="peligro" aria-label={`Peligro ${peligro} de 5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                            <span key={n} className={n <= peligro ? "pip activo" : "pip"}></span>
                        ))}
                    </span>
                </div>
            </div>
        </article>
    );
}

export default FichaRegistro;
