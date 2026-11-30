import { misiones } from "../data/misiones.js";
import TarjetaMision from "./TarjetaMision.jsx";

// ListaMisiones ya no recibe ni pasa piloto. Las misiones las importa ella misma
function ListaMisiones() {
    return (
        <ul className="lista-misiones">
            {misiones.map((mision) => (
                <TarjetaMision key={mision.id} mision={mision} />
            ))}
        </ul>
    );
}

export default ListaMisiones;
