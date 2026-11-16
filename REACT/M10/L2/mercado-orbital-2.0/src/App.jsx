import { useState, useEffect } from "react";
import Encabezado from "./components/Encabezado.jsx";
import Catalogo from "./components/Catalogo.jsx";
import PanelCarrito from "./components/PanelCarrito.jsx";
import Aviso from "./components/Aviso.jsx";
import OfertaRelampago from "./components/OfertaRelampago.jsx";
// ===== INICIO · Solución Clase, Extra =====
import PanelPruebas from "./components/PanelPruebas.jsx";
// ===== FIN · Clase, Extra =====
// ===== INICIO · Solución Tarea, Ticket 1 =====
import FichaProducto from "./components/FichaProducto.jsx";
// ===== FIN · Tarea, Ticket 1 =====

// El catálogo ya no vive en src/data/productos.js: lo publica el servidor de la estación en esta URL.
// Para probar error y vacío, cámbiala por "/api/productos-roto.json" o "/api/productos-vacio.json".
const URL_CATALOGO = "/api/productos.json";

function App() {
    // Estado de la tienda (ya viene listo)
    const [carrito, setCarrito] = useState([]);
    const [aviso, setAviso] = useState("");
    const [carritoAbierto, setCarritoAbierto] = useState(false);

    // ===== INICIO · Solución Tarea, Ticket 1 =====
    // Id del producto cuya ficha está abierta; null = ninguna
    const [fichaId, setFichaId] = useState(null);
    // ===== FIN · Tarea, Ticket 1 =====

    // ===== INICIO · Solución Clase, Ticket 1 =====
    // Los tres estados del catálogo: la lista, si el pedido está en camino y el mensaje de error
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // ===== INICIO · Solución Clase, Extra =====
    // La URL ahora es estado: el PanelPruebas la cambia y el efecto vuelve a pedir
    const [url, setUrl] = useState(URL_CATALOGO);
    // ===== FIN · Clase, Extra =====

    // Pide el catálogo al servidor de la estación y lo guarda en estado
    async function cargarCatalogo() {
        // ===== INICIO · Solución Clase, Ticket 2 =====
        setCargando(true);
        // ===== FIN · Clase, Ticket 2 =====

        // ===== INICIO · Solución Clase, Ticket 3 =====
        setError("");

        try {
            // Extra: antes era fetch(URL_CATALOGO)
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`El servidor respondió ${response.status}`);
            }

            const datos = await response.json();
            setProductos(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            // Ticket 2: se apaga siempre, con éxito o con error
            setCargando(false);
        }
        // ===== FIN · Clase, Ticket 3 =====
    }

    // El pedido sale cuando App aparece. Extra: también cuando cambia la url (antes era [])
    useEffect(() => {
        cargarCatalogo();
    }, [url]);
    // ===== FIN · Clase, Ticket 1 =====

    // Valores calculados a partir del carrito (ya vienen listos)
    const totalUnidades = carrito.reduce((suma, item) => suma + item.cantidad, 0);
    const totalPrecio = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

    // Si el producto ya está en el carrito, le sube la cantidad; si no, lo agrega con cantidad 1
    function agregarAlCarrito(producto) {
        const yaEsta = carrito.some((item) => item.id === producto.id);

        if (yaEsta) {
            setCarrito(carrito.map((item) =>
                item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
            ));
        } else {
            setCarrito([...carrito, { ...producto, cantidad: 1 }]);
        }

        setAviso(`Agregaste ${producto.nombre} al carrito`);
    }

    function quitarDelCarrito(id) {
        setCarrito(carrito.filter((item) => item.id !== id));
    }

    // ===== INICIO · L1, Ticket 1 =====
    // La pestaña muestra cuántas unidades hay en el carrito
    useEffect(() => {
        document.title = `(${totalUnidades}) Mercado Orbital`;
    }, [totalUnidades]);
    // ===== FIN · L1, Ticket 1 =====

    // ===== INICIO · L1, Ticket 2 =====
    // El aviso se borra solo a los 2,5 segundos
    useEffect(() => {
        if (aviso === "") return;

        const id = setTimeout(() => {
            setAviso("");
        }, 2500);

        return () => clearTimeout(id);
    }, [aviso]);
    // ===== FIN · L1, Ticket 2 =====

    // ===== INICIO · L1, Ticket 3 =====
    // La tecla Escape cierra el panel del carrito
    useEffect(() => {
        function manejarTecla(e) {
            if (e.key === "Escape") {
                setCarritoAbierto(false);
            }
        }

        window.addEventListener("keydown", manejarTecla);

        return () => window.removeEventListener("keydown", manejarTecla);
    }, []);
    // ===== FIN · L1, Ticket 3 =====

    // ===== INICIO · L1, Extra =====
    // La tecla C abre y cierra el carrito. Lee carritoAbierto, así que va en el arreglo
    useEffect(() => {
        function alternarConC(e) {
            if (e.key === "c" || e.key === "C") {
                setCarritoAbierto(!carritoAbierto);
            }
        }

        window.addEventListener("keydown", alternarConC);

        return () => window.removeEventListener("keydown", alternarConC);
    }, [carritoAbierto]);
    // ===== FIN · L1, Extra =====

    return (
        <div className="app">
            <Encabezado
                totalUnidades={totalUnidades}
                onAbrirCarrito={() => setCarritoAbierto(true)}
            />

            <section className="bienvenida">
                <img src="/img/nova-tienda.png" alt="Nova en el mostrador del Mercado Orbital" />
                <div>
                    <h2>Bienvenido al puesto de Nova</h2>
                    <p>Repuestos revisados uno por uno en el hangar. Si algo falla, Kuma lo arregla.</p>
                </div>
            </section>

            {/* L1, Tarea, Ticket 1 */}
            <OfertaRelampago />

            {/* ===== INICIO · Solución Clase, Extra ===== */}
            <PanelPruebas url={url} onCambiarUrl={setUrl} />
            {/* ===== FIN · Clase, Extra ===== */}

            {/* Ticket 1 · Catalogo recibe los tres estados y la función para reintentar (Ticket 3). Tarea: onVerFicha */}
            <Catalogo
                productos={productos}
                cargando={cargando}
                error={error}
                onReintentar={cargarCatalogo}
                onAgregar={agregarAlCarrito}
                onVerFicha={setFichaId}
            />

            <Aviso mensaje={aviso} />

            {/* ===== INICIO · Solución Tarea, Ticket 1 ===== */}
            {fichaId !== null && (
                <FichaProducto
                    id={fichaId}
                    onCerrar={() => setFichaId(null)}
                    // ===== Solución Tarea, Extra: el producto del catálogo y la función del carrito =====
                    producto={productos.find((p) => p.id === fichaId)}
                    onAgregar={agregarAlCarrito}
                />
            )}
            {/* ===== FIN · Tarea, Ticket 1 ===== */}

            {carritoAbierto && (
                <PanelCarrito
                    items={carrito}
                    total={totalPrecio}
                    onCerrar={() => setCarritoAbierto(false)}
                    onQuitar={quitarDelCarrito}
                />
            )}
        </div>
    );
}

export default App;
