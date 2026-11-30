import Cabecera from "./Cabecera.jsx";
import ListaMisiones from "./ListaMisiones.jsx";

// Tablero no usa a piloto: solo lo recibe para pasárselo a Cabecera y a ListaMisiones
function Tablero({ piloto }) {
    return (
        <div className="tablero">
            <Cabecera piloto={piloto} />
            <ListaMisiones piloto={piloto} />
        </div>
    );
}

export default Tablero;
