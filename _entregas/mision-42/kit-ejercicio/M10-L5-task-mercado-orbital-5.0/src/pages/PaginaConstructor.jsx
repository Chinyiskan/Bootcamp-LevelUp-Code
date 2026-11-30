import { useState, useEffect } from "react";
import { URL_API } from "../config.js";
import SelectorPiezas from "../components/SelectorPiezas.jsx";
import VistaNave from "../components/VistaNave.jsx";
import PanelStats from "../components/PanelStats.jsx";
import "./PaginaConstructor.css";

// Página de "/taller/constructor". Pide las piezas a la API y pinta los tres componentes del constructor.
// El fetch con cargando, error y éxito es el mismo de PaginaProducto: ya viene hecho.
// Esta página no recibe props ni guarda la nave: SelectorPiezas, VistaNave y PanelStats la leen del contexto.
function PaginaConstructor() {
    const [piezas, setPiezas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    async function cargarPiezas() {
        setCargando(true);
        setError("");

        try {
            const response = await fetch(`${URL_API}/piezas.json`);

            if (!response.ok) {
                throw new Error(`El servidor respondió ${response.status}`);
            }

            const datos = await response.json();
            setPiezas(datos);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }

    useEffect(() => {
        cargarPiezas();
    }, []);

    if (cargando) return <p className="pagina-estado">Cargando piezas...</p>;

    if (error !== "") {
        return (
            <div className="pagina-estado">
                <p>No se pudieron traer las piezas ({error}).</p>
                <button className="boton-agregar" onClick={cargarPiezas}>Reintentar</button>
            </div>
        );
    }

    return (
        <section className="constructor">
            <h2 className="titulo-pagina">Constructor de naves</h2>
            <p className="constructor-intro">Elige una pieza por categoría. La nave se arma sola en el plano.</p>

            <div className="constructor-rejilla">
                <SelectorPiezas piezas={piezas} />
                <VistaNave />
                <PanelStats />
            </div>
        </section>
    );
}

export default PaginaConstructor;
