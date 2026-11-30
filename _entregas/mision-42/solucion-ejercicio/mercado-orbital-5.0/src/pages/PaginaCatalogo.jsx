// ===== INICIO · L4, Tarea, Ticket 1 =====
import { useSearchParams } from "react-router";
// ===== FIN · L4, Tarea, Ticket 1 =====
import Catalogo from "../components/Catalogo.jsx";
import PanelPruebas from "../components/PanelPruebas.jsx";

// ===== INICIO · L4, Tarea, Ticket 2 =====
const CATEGORIAS = ["Propulsión", "Defensa", "Energía", "Equipo", "Navegación", "Armamento"];
// ===== FIN · L4, Tarea, Ticket 2 =====

// Recibe del padre lo mismo que recibía Catalogo y se lo pasa.
// url y onCambiarUrl son opcionales: solo se usan si hiciste el Extra de la Misión 39 (PanelPruebas).
function PaginaCatalogo({ productos, cargando, error, onReintentar, onAgregar, url, onCambiarUrl }) {
    // ===== INICIO · L4, Tarea, Ticket 1 =====
    const [searchParams, setSearchParams] = useSearchParams();
    const categoria = searchParams.get("categoria");

    // Sin categoría en la URL (null) se muestra todo; con categoría, solo las piezas de esa categoría
    const lista = categoria ? productos.filter((p) => p.categoria === categoria) : productos;
    // ===== FIN · L4, Tarea, Ticket 1 =====

    return (
        <section>
            <h2 className="titulo-pagina">Catálogo de repuestos</h2>

            {onCambiarUrl !== undefined && <PanelPruebas url={url} onCambiarUrl={onCambiarUrl} />}

            {/* ===== INICIO · L4, Tarea, Ticket 2 ===== */}
            <div className="filtros">
                <button
                    className={!categoria ? "activo" : ""} // L4, Tarea, Ticket 3
                    onClick={() => setSearchParams({})}
                >
                    Todas
                </button>
                {CATEGORIAS.map((nombre) => (
                    <button
                        key={nombre}
                        className={categoria === nombre ? "activo" : ""} // L4, Tarea, Ticket 3
                        onClick={() => setSearchParams({ categoria: nombre })}
                    >
                        {nombre}
                    </button>
                ))}
            </div>
            {/* ===== FIN · L4, Tarea, Ticket 2 ===== */}

            <Catalogo
                productos={lista}
                cargando={cargando}
                error={error}
                onReintentar={onReintentar}
                onAgregar={onAgregar}
            />
        </section>
    );
}

export default PaginaCatalogo;
