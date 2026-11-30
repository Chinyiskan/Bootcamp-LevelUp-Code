import Cabecera from "./Cabecera.jsx";
import ListaMisiones from "./ListaMisiones.jsx";

// Tablero ya no recibe ni pasa piloto
function Tablero() {
    return (
        <div className="tablero">
            <Cabecera />
            <ListaMisiones />
        </div>
    );
}

export default Tablero;
