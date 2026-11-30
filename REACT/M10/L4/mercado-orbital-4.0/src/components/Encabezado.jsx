import RelojEstacion from "./RelojEstacion.jsx";
// ===== INICIO · L3, Clase, Ticket 2 =====
import { NavLink } from "react-router";
// ===== FIN · L3, Clase, Ticket 2 =====

// Recibe cuántas unidades hay en el carrito y qué hacer al tocar el botón.
function Encabezado({ totalUnidades, onAbrirCarrito }) {
    return (
        <header className="encabezado">
            <div className="marca">
                <img src="/img/logo-mercado.png" alt="Logo del Mercado Orbital" className="logo" />
                <div>
                    <h1>Mercado Orbital</h1>
                    <p className="subtitulo">Repuestos del hangar de Nova · Estación Umbral</p>
                    {/* L1, Tarea, Ticket 2 */}
                    <RelojEstacion />
                </div>
            </div>

            {/* ===== INICIO · L3, Clase, Ticket 2 ===== */}
            <nav className="navegacion">
                <NavLink to="/">Inicio</NavLink>
                <NavLink to="/catalogo">Catálogo</NavLink>
                <NavLink to="/taller">Taller</NavLink>
                {/* ===== INICIO · L3, Tarea, Ticket 3 ===== */}
                <NavLink to="/hangar">Hangar</NavLink>
                {/* ===== FIN · L3, Tarea, Ticket 3 ===== */}
            </nav>
            {/* ===== FIN · L3, Clase, Ticket 2 ===== */}

            <button className="boton-carrito" onClick={onAbrirCarrito}>
                Carrito <span className="contador">{totalUnidades}</span>
            </button>
        </header>
    );
}

export default Encabezado;
