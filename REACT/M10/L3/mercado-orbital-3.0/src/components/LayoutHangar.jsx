// ===== INICIO · Solución Tarea, Ticket 1 =====
// NavLink se suma a este import en el Ticket 3
import { Link, NavLink, Outlet } from "react-router";
// ===== FIN · Tarea, Ticket 1 =====

// ===== INICIO · Solución Tarea, Ticket 1 =====
// Zona del hangar: menú lateral y un hueco para la página de cada ruta, sin el encabezado de la tienda
function LayoutHangar() {
    return (
        <div className="hangar">
            <aside className="menu-hangar">
                <Link to="/" className="volver-tienda">Volver a la tienda</Link>
                <h2>Zona del hangar</h2>
                <nav>
                    {/* ===== INICIO · Solución Tarea, Ticket 3 ===== */}
                    <NavLink to="/hangar" end>Estado del hangar</NavLink>
                    <NavLink to="/hangar/reparaciones">Reparaciones</NavLink>
                    {/* ===== FIN · Tarea, Ticket 3 ===== */}
                </nav>
            </aside>

            <main className="contenido-hangar">
                <Outlet />
            </main>
        </div>
    );
}

// ===== FIN · Tarea, Ticket 1 =====

export default LayoutHangar;
