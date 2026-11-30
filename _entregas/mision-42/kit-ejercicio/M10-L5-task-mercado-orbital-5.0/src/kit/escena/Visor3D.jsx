// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Visor de la nave: 3D con cámara orbital y, si el equipo no soporta WebGL, el plano 2D (VistaNave).
// La escena 3D se carga en diferido: no pesa hasta que se abre el Constructor.
import { Component, lazy, Suspense, useEffect, useState } from "react";
import { useNaveKit } from "../useNaveKit.js";

const Escena3D = lazy(() => import("./Escena3D.jsx"));

function hayWebGL() {
    try {
        const lienzo = document.createElement("canvas");
        return Boolean(lienzo.getContext("webgl2") || lienzo.getContext("webgl"));
    } catch {
        return false;
    }
}

// Si la escena falla al pintar, se cae al plano 2D en vez de dejar la página en blanco
class RespaldoSiFalla extends Component {
    state = { fallo: false };
    static getDerivedStateFromError() {
        return { fallo: true };
    }
    componentDidCatch() {
        this.props.alFallar?.();
    }
    render() {
        return this.state.fallo ? null : this.props.children;
    }
}

function Visor3D({ plano }) {
    const { nave } = useNaveKit();
    const [soporta, setSoporta] = useState(hayWebGL);
    const [vista, setVista] = useState("3d");
    const [arrastrando, setArrastrando] = useState("");
    const [calidad, setCalidad] = useState("auto");

    // Lee qué categoría se está arrastrando (lo marca kit/arrastre.js en <body>)
    useEffect(() => {
        const leer = () => setArrastrando(document.body.dataset.arrastrando ?? "");
        const observador = new MutationObserver(leer);
        observador.observe(document.body, { attributes: true, attributeFilter: ["data-arrastrando"] });
        return () => observador.disconnect();
    }, []);

    const en3d = soporta && vista === "3d";

    return (
        <div className="visor">
            <div className="visor-cabecera">
                <h3>{en3d ? "Visor 3D" : "Plano de la nave"}</h3>
                {soporta && (
                    <div className="visor-pestanas" role="group" aria-label="Tipo de vista">
                        <button className={vista === "3d" ? "activa" : ""} onClick={() => setVista("3d")}>3D</button>
                        <button className={vista === "2d" ? "activa" : ""} onClick={() => setVista("2d")}>Plano 2D</button>
                    </div>
                )}
            </div>

            {en3d ? (
                <div className="visor-3d">
                    <RespaldoSiFalla alFallar={() => setSoporta(false)}>
                        <Suspense fallback={<p className="visor-cargando">Preparando el visor...</p>}>
                            <Escena3D nave={nave} arrastrando={arrastrando} calidad={calidad} />
                        </Suspense>
                    </RespaldoSiFalla>
                    <label className="visor-calidad">
                        Calidad
                        <select value={calidad} onChange={(e) => setCalidad(e.target.value)}>
                            <option value="auto">Auto</option>
                            <option value="alta">Alta</option>
                            <option value="media">Media</option>
                            <option value="baja">Baja</option>
                        </select>
                    </label>
                    <p className="visor-ayuda">Arrastra para girar · rueda para acercar</p>
                </div>
            ) : (
                plano
            )}
            {!soporta && <p className="visor-ayuda">Tu equipo no soporta 3D: se muestra el plano 2D.</p>}
        </div>
    );
}

export default Visor3D;
