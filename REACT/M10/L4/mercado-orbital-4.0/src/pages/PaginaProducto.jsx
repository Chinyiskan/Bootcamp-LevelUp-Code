import "./PaginaProducto.css";
// ===== INICIO · Solución Clase, Ticket 1 =====
import { useParams } from "react-router";
// ===== FIN · Clase, Ticket 1 =====
// ===== INICIO · Solución Clase, Ticket 3 =====
import { useState, useEffect } from "react";
import { Link } from "react-router";
// ===== FIN · Clase, Ticket 3 =====
// ===== INICIO · Solución Clase, Ticket 4 =====
import { useNavigate } from "react-router";
// ===== FIN · Clase, Ticket 4 =====

// Página de la dirección "/producto/:id". Una sola página sirve para todas las piezas:
// lo que cambia es el número que viene en la URL.
// Recibe la lista del catálogo (para el precio y la imagen) y la función del carrito.
function PaginaProducto({ productos, onAgregar }) {
    // ===== INICIO · Solución Clase, Ticket 1 =====
    const { id } = useParams();
    // ===== FIN · Clase, Ticket 1 =====

    // ===== INICIO · Solución Clase, Ticket 3 =====
    const [ficha, setFicha] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    async function cargarFicha() {
        setCargando(true);
        setError("");

        try {
            const response = await fetch(`/api/fichas/${id}.json`);

            if (!response.ok) {
                throw new Error(`El servidor respondió ${response.status}`);
            }

            const datos = await response.json();
            setFicha(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }

    // [id]: al pasar de /producto/3 a /producto/4 la página no se desmonta, y el efecto tiene que volver a pedir
    useEffect(() => {
        cargarFicha();
    }, [id]);

    // La ficha no trae precio ni imagen: se buscan en el catálogo. Number(id) porque useParams entrega texto
    const producto = productos.find((p) => p.id === Number(id));
    // ===== FIN · Clase, Ticket 3 =====

    // ===== INICIO · Solución Clase, Ticket 4 =====
    const navigate = useNavigate();

    // Agrega al carrito y vuelve al catálogo. Se llama desde un evento, nunca mientras se pinta
    function agregarYSeguir() {
        onAgregar(producto);
        navigate("/catalogo");
    }
    // ===== FIN · Clase, Ticket 4 =====

    // ===== INICIO · Solución Clase, Ticket 3 =====
    if (cargando) return <p className="pagina-estado">Cargando ficha...</p>;

    if (error !== "") {
        return (
            <div className="pagina-estado">
                <p>Esa pieza no está en el almacén ({error}).</p>
                <Link to="/catalogo" className="enlace-volver">Volver al catálogo</Link>
            </div>
        );
    }

    return (
        <article className="pagina-producto">
            {producto && <img src={producto.imagen} alt={producto.nombre} className="producto-imagen" />}

            <div className="producto-datos">
                <h2>{ficha.nombre}</h2>
                {/* ===== INICIO · Solución Tarea, Extra ===== */}
                {producto && (
                    <Link to={`/catalogo?categoria=${producto.categoria}`} className="etiqueta">
                        {producto.categoria}
                    </Link>
                )}
                {/* ===== FIN · Tarea, Extra ===== */}
                <p className="producto-fabricante">Fabricante: {ficha.fabricante}</p>
                <p>{ficha.descripcion}</p>

                <h3>Compatibilidad</h3>
                <ul>
                    {ficha.compatibilidad.map((nave) => (
                        <li key={nave}>{nave}</li>
                    ))}
                </ul>

                <p>Stock: {ficha.stock} unidades</p>
                {ficha.stock === 0 && <span className="agotado">Agotado</span>}
                {producto && <p className="precio">{producto.precio} cr</p>}

                {/* ===== INICIO · Solución Clase, Ticket 4 ===== */}
                <button className="boton-agregar" disabled={ficha.stock === 0 || !producto} onClick={agregarYSeguir}>
                    Agregar y seguir comprando
                </button>
                {/* ===== FIN · Clase, Ticket 4 ===== */}

                {/* ===== INICIO · Solución Clase, Extra ===== */}
                <div className="navegacion-pieza">
                    {Number(id) > 1 && <Link to={`/producto/${Number(id) - 1}`}>Pieza anterior</Link>}
                    {Number(id) < productos.length && <Link to={`/producto/${Number(id) + 1}`}>Pieza siguiente</Link>}
                </div>
                {/* ===== FIN · Clase, Extra ===== */}
            </div>
        </article>
    );
    // ===== FIN · Clase, Ticket 3 =====
}

export default PaginaProducto;
