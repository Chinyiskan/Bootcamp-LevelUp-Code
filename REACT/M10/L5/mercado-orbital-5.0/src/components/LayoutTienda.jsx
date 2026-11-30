// ===== INICIO · L3, Clase, Ticket 3 =====
import { Outlet } from "react-router";
import Encabezado from "./Encabezado.jsx";
// ===== INICIO · Solución Tarea, Ticket 3 =====
import { useContext } from "react";
import { TemaContext } from "../context/TemaContext.jsx";
// ===== FIN · Tarea, Ticket 3 =====

// Lo que se repite en todas las páginas de la tienda: el encabezado.
// La página de cada ruta se pinta en el hueco de <Outlet />.
function LayoutTienda({ totalUnidades, onAbrirCarrito }) {
    // ===== INICIO · Solución Tarea, Ticket 3 =====
    const { tema } = useContext(TemaContext);
    // ===== FIN · Tarea, Ticket 3 =====

    return (
        <div className="app" data-tema={tema}> {/* Solución Tarea, Ticket 3: data-tema */}
            <Encabezado totalUnidades={totalUnidades} onAbrirCarrito={onAbrirCarrito} />
            <Outlet />
        </div>
    );
}
// ===== FIN · L3, Clase, Ticket 3 =====

export default LayoutTienda;
