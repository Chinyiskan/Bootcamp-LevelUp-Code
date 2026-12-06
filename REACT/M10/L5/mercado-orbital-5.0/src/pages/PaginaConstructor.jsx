import { useState, useEffect } from "react";
import { URL_API } from "../config.js";
import SelectorPiezas from "../components/SelectorPiezas.jsx";
import VistaNave from "../components/VistaNave.jsx";
import PanelStats from "../components/PanelStats.jsx";
import Visor3D from "../kit/escena/Visor3D.jsx";
import ZonaSoltar from "../components/ZonaSoltar.jsx";
import GuardarNave from "../components/GuardarNave.jsx";
import NaveGuardada from "../components/NaveGuardada.jsx";
import { useNaveKit } from "../kit/useNaveKit.js";
import { leerNaves, guardarNave, borrarNave } from "../kit/navesGuardadas.js";
import "./PaginaConstructor.css";

// Página de "/taller/constructor". Pide las piezas a la API y pinta los tres componentes del constructor.
// El fetch con cargando, error y éxito es el mismo de PaginaProducto: ya viene hecho.
// Esta página no recibe props ni guarda la nave: SelectorPiezas, VistaNave y PanelStats la leen del contexto.
function PaginaConstructor() {
    const [piezas, setPiezas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // ----- Código del kit: arrastrar, guardar y cargar naves. No es parte de los tickets -----
    const { elegirPieza } = useNaveKit();
    const [guardadas, setGuardadas] = useState(leerNaves);
    const [cola, setCola] = useState([]);

    // Cargar una nave guardada: se coloca una pieza por render, para que cada elegirPieza vea la nave ya actualizada
    useEffect(() => {
        if (cola.length === 0) return;
        elegirPieza(cola[0]);
        setCola(cola.slice(1));
    }, [cola]);
    // ----- Fin del código del kit -----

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
            <p className="constructor-intro">Elige una pieza por categoría. Arrástrala al visor o tócala, y la nave se arma pieza por pieza.</p>

            <div className="constructor-rejilla">
                <SelectorPiezas piezas={piezas} />
                <div className="columna-nave">
                    <ZonaSoltar piezas={piezas}>
                        <Visor3D />
                    </ZonaSoltar>
                    <VistaNave />
                    <GuardarNave onGuardar={(nombre, nave) => setGuardadas(guardarNave(nombre, nave))} />
                </div>
                <PanelStats />
            </div>

            {guardadas.length > 0 && (
                <div className="hangar-guardadas">
                    <h3>Tus naves guardadas</h3>
                    <div className="lista-guardadas">
                        {guardadas.map((guardada) => (
                            <NaveGuardada
                                key={guardada.id}
                                guardada={guardada}
                                piezas={piezas}
                                onCargar={setCola}
                                onBorrar={(id) => setGuardadas(borrarNave(id))}
                            />
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}

export default PaginaConstructor;
