// ===== INICIO · Solución Tarea, Extra =====
import { Link } from "react-router";

// Página 404 de la zona del hangar: se pinta dentro de LayoutHangar
function PaginaHangarNoEncontrada() {
    return (
        <section>
            <img src="/img/hangar/kuma-perdido.webp" alt="Kuma busca algo frente a una compuerta cerrada" className="kuma-perdido" />
            <h2>Esta zona del hangar no existe</h2>
            <p>Revisen el menú lateral o vuelvan al estado del hangar.</p>
            <Link to="/hangar">Ir al estado del hangar</Link>
        </section>
    );
}

// ===== FIN · Tarea, Extra =====

export default PaginaHangarNoEncontrada;
