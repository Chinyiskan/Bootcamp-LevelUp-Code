import TarjetaPiloto from "../components/TarjetaPiloto.jsx";
import { pilotos } from "../data/pilotos.js";

// Página de la dirección "/pilotos": una tarjeta por piloto, con map y key.
function PaginaPilotos() {
    return (
        <section>
            <h2 className="titulo-pagina">Pilotos de la estación</h2>
            <div className="catalogo">
                {pilotos.map((piloto) => (
                    <TarjetaPiloto key={piloto.id} piloto={piloto} />
                ))}
            </div>
        </section>
    );
}

export default PaginaPilotos;
