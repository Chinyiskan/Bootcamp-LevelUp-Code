import Cargando from "./Cargando.jsx";
import ErrorAtlas from "./ErrorAtlas.jsx";
import AtlasVacio from "./AtlasVacio.jsx";
import FichaRegistro from "./FichaRegistro.jsx";

// Ya viene listo. Pinta uno de los cuatro estados: cargando, error, vacío o éxito.
// Es el mismo orden de la Misión 39: el primer return que se cumple termina la función.
function Catalogo({ registros, cargando, error, onReintentar }) {
    if (cargando) return <Cargando />;

    if (error !== "") return <ErrorAtlas mensaje={error} onReintentar={onReintentar} />;

    // Va después del error: con error, registros también está en [] y ganaría el mensaje equivocado
    if (registros.length === 0) return <AtlasVacio />;

    return (
        <main className="catalogo">
            {registros.map((registro) => (
                <FichaRegistro key={registro.id} registro={registro} />
            ))}
        </main>
    );
}

export default Catalogo;
