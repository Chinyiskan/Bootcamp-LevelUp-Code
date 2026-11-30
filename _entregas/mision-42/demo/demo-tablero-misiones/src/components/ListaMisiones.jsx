import { misiones } from "../data/misiones.js";
import TarjetaMision from "./TarjetaMision.jsx";

// ListaMisiones tampoco usa a piloto: lo recibe y se lo pasa a cada TarjetaMision
function ListaMisiones({ piloto }) {
    return (
        <ul className="lista-misiones">
            {misiones.map((mision) => (
                <TarjetaMision key={mision.id} mision={mision} piloto={piloto} />
            ))}
        </ul>
    );
}

export default ListaMisiones;
