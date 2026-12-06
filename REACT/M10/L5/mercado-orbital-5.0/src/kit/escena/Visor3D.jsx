// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Visor de la nave: 3D con cámara orbital. Si el equipo no soporta WebGL, avisa y la lista de VistaNave sigue mostrando la nave.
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

// Si la escena falla al pintar, se muestra un aviso en vez de dejar la página en blanco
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

function Visor3D() {
    const { nave } = useNaveKit();
    const [soporta, setSoporta] = useState(hayWebGL);
    const [arrastrando, setArrastrando] = useState("");
    const [calidad, setCalidad] = useState("auto");

    // Lee qué categoría se está arrastrando (lo marca kit/arrastre.js en <body>)
    useEffect(() => {
        const leer = () => setArrastrando(document.body.dataset.arrastrando ?? "");
        const observador = new MutationObserver(leer);
        observador.observe(document.body, { attributes: true, attributeFilter: ["data-arrastrando"] });
        return () => observador.disconnect();
    }, []);

    return (
        <div className="visor">
            <div className="visor-cabecera">
                <h3>Visor 3D</h3>
            </div>

            {soporta ? (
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
                <p className="visor-sin3d">Tu equipo no soporta 3D. La lista de piezas de abajo sigue mostrando tu nave.</p>
            )}
        </div>
    );
}

export default Visor3D;
