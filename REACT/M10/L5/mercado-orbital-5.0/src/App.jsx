import { useState, useEffect } from "react";
// ===== INICIO · L3, Clase, Ticket 1 =====
import { Routes, Route } from "react-router";
import PaginaInicio from "./pages/PaginaInicio.jsx";
import PaginaCatalogo from "./pages/PaginaCatalogo.jsx";
import PaginaTaller from "./pages/PaginaTaller.jsx";
// ===== FIN · L3, Clase, Ticket 1 =====
// ===== INICIO · L3, Clase, Ticket 3 =====
import LayoutTienda from "./components/LayoutTienda.jsx";
// ===== FIN · L3, Clase, Ticket 3 =====
// ===== INICIO · L3, Clase, Ticket 4 =====
import PaginaNoEncontrada from "./pages/PaginaNoEncontrada.jsx";
// ===== FIN · L3, Clase, Ticket 4 =====
// ===== INICIO · L3, Tarea, Ticket 1 =====
import LayoutHangar from "./components/LayoutHangar.jsx";
// ===== FIN · L3, Tarea, Ticket 1 =====
// ===== INICIO · L3, Tarea, Ticket 2 =====
import PaginaHangar from "./pages/PaginaHangar.jsx";
import PaginaReparaciones from "./pages/PaginaReparaciones.jsx";
// ===== FIN · L3, Tarea, Ticket 2 =====
// ===== INICIO · L3, Tarea, Extra =====
import PaginaHangarNoEncontrada from "./pages/PaginaHangarNoEncontrada.jsx";
// ===== FIN · L3, Tarea, Extra =====
import PanelCarrito from "./components/PanelCarrito.jsx";
import Aviso from "./components/Aviso.jsx";
// ===== INICIO · L4, Clase, Ticket 1 =====
import PaginaProducto from "./pages/PaginaProducto.jsx";
// ===== FIN · L4, Clase, Ticket 1 =====
// ===== INICIO · Solución Clase, Ticket 1 =====
import PaginaConstructor from "./pages/PaginaConstructor.jsx";
// ===== INICIO · Solución Tarea, Ticket 6 =====
import PaginaPilotos from "./pages/PaginaPilotos.jsx";
import PaginaPiloto from "./pages/PaginaPiloto.jsx";
// ===== FIN · Tarea, Ticket 6 =====
// ===== FIN · Clase, Ticket 1 =====

// El catálogo lo publica el servidor de la estación en esta URL.
// Para probar error y vacío, cámbiala por "/api/productos-roto.json" o "/api/productos-vacio.json".
const URL_CATALOGO = "/api/productos.json";

function App() {
    // Estado de la tienda. Todo el estado sigue en App: las páginas lo reciben por props.
    const [carrito, setCarrito] = useState([]);
    const [aviso, setAviso] = useState("");
    const [carritoAbierto, setCarritoAbierto] = useState(false);

    // ===== INICIO · L2, Ticket 1 =====
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    // ===== FIN · L2, Ticket 1 =====

    // ===== INICIO · L2, Extra =====
    const [url, setUrl] = useState(URL_CATALOGO);
    // ===== FIN · L2, Extra =====

    // L4, Clase, Ticket 2: se quitó fichaId. La ficha ahora es la página /producto/:id

    // ===== INICIO · L2, Ticket 1 =====
    // Pide el catálogo al servidor de la estación (con cargando, error y response.ok de los Tickets 2 y 3)
    async function cargarCatalogo() {
        setCargando(true);
        setError("");

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`El servidor respondió ${response.status}`);
            }

            const datos = await response.json();
            setProductos(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }

    // El pedido sale cada vez que cambia la url (Extra)
    useEffect(() => {
        cargarCatalogo();
    }, [url]);
    // ===== FIN · L2, Ticket 1 =====

    // Valores calculados a partir del carrito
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
        <>
            {/* ===== INICIO · L3, Clase, Ticket 1 ===== */}
            {/* Los Tickets 3 y 4 modifican este bloque: están marcados adentro */}
            <Routes>
                {/* ===== INICIO · L3, Clase, Ticket 3 ===== */}
                <Route
                    element={
                        <LayoutTienda
                            totalUnidades={totalUnidades}
                            onAbrirCarrito={() => setCarritoAbierto(true)}
                        />
                    }
                >
                    <Route
                        index
                        element={
                            <PaginaInicio
                                productos={productos}
                                cargando={cargando}
                                error={error}
                                onReintentar={cargarCatalogo}
                                onAgregar={agregarAlCarrito}
                            />
                        }
                    />
                    <Route
                        path="catalogo"
                        element={
                            <PaginaCatalogo
                                productos={productos}
                                cargando={cargando}
                                error={error}
                                onReintentar={cargarCatalogo}
                                onAgregar={agregarAlCarrito}
                                // L2, Extra: el selector de PanelPruebas
                                url={url}
                                onCambiarUrl={setUrl}
                            />
                        }
                    />
                    <Route path="taller" element={<PaginaTaller />} />
                    {/* ===== INICIO · Solución Clase, Ticket 1 ===== */}
                    <Route path="taller/constructor" element={<PaginaConstructor />} />
                    {/* ===== FIN · Clase, Ticket 1 ===== */}
                    {/* ===== INICIO · L4, Clase, Ticket 1 ===== */}
                    <Route path="producto/:id" element={<PaginaProducto productos={productos} onAgregar={agregarAlCarrito} />} />
                    {/* ===== FIN · L4, Clase, Ticket 1 ===== */}
                    {/* ===== INICIO · Solución Tarea, Ticket 6 ===== */}
                    <Route path="pilotos" element={<PaginaPilotos />} />
                    <Route path="pilotos/:id" element={<PaginaPiloto />} />
                    {/* ===== FIN · Tarea, Ticket 6 ===== */}
                    {/* ===== INICIO · L3, Clase, Ticket 4 ===== */}
                    <Route path="*" element={<PaginaNoEncontrada />} />
                    {/* ===== FIN · L3, Clase, Ticket 4 ===== */}
                </Route>
                {/* ===== FIN · L3, Clase, Ticket 3 ===== */}
                {/* ===== INICIO · L3, Tarea, Ticket 1 ===== */}
                <Route path="hangar" element={<LayoutHangar />}>
                    {/* ===== INICIO · L3, Tarea, Ticket 2 ===== */}
                    <Route index element={<PaginaHangar />} />
                    <Route path="reparaciones" element={<PaginaReparaciones />} />
                    {/* ===== FIN · L3, Tarea, Ticket 2 ===== */}
                    {/* ===== INICIO · L3, Tarea, Extra ===== */}
                    <Route path="*" element={<PaginaHangarNoEncontrada />} />
                    {/* ===== FIN · L3, Tarea, Extra ===== */}
                </Route>
                {/* ===== FIN · L3, Tarea, Ticket 1 ===== */}
            </Routes>
            {/* ===== FIN · L3, Clase, Ticket 1 ===== */}

            <Aviso mensaje={aviso} />

            {carritoAbierto && (
                <PanelCarrito
                    items={carrito}
                    total={totalPrecio}
                    onCerrar={() => setCarritoAbierto(false)}
                    onQuitar={quitarDelCarrito}
                />
            )}

            {/* L4, Clase, Ticket 2: aquí estaba el modal FichaProducto con fichaId */}
        </>
    );
}

export default App;
