import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase.js";
import Cargando from "./Cargando.jsx";
import ErrorAtlas from "./ErrorAtlas.jsx";
import AtlasVacio from "./AtlasVacio.jsx";
import TarjetaZona from "./TarjetaZona.jsx";

function ListaZonas() {
    // ===== INICIO · L1, Tarea, Ticket 1 =====
    const [zonas, setZonas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    // ===== FIN · L1, Tarea, Ticket 1 =====

    // ===== INICIO · L1, Tarea, Extra =====
    const [verTodas, setVerTodas] = useState(true);
    // ===== FIN · L1, Tarea, Extra =====

    // ===== INICIO · L1, Tarea, Ticket 1 =====
    async function cargarZonas() {
        setCargando(true);
        setError("");

        let consulta = supabase.from("zonas").select("*").order("nombre");

        // ===== INICIO · L1, Tarea, Extra =====
        if (!verTodas) {
            consulta = consulta.limit(3);
        }
        // ===== FIN · L1, Tarea, Extra =====

        const { data, error } = await consulta;

        if (error) {
            setError(error.message);
        } else {
            setZonas(data);
        }

        setCargando(false);
    }

    useEffect(() => {
        cargarZonas();
    }, [verTodas]);
    // ===== FIN · L1, Tarea, Ticket 1 =====

    // ===== INICIO · L1, Tarea, Ticket 2 =====
    if (cargando) return <Cargando />;

    if (error !== "") return <ErrorAtlas mensaje={error} onReintentar={cargarZonas} />;

    if (zonas.length === 0) return <AtlasVacio />;
    // ===== FIN · L1, Tarea, Ticket 2 =====

    return (
        <>
            <div className="rejilla-zonas">
                {zonas.map((zona) => (
                    <TarjetaZona key={zona.id} zona={zona} />
                ))}
            </div>

            {/* ===== INICIO · L1, Tarea, Extra ===== */}
            <button className="boton-reintentar" onClick={() => setVerTodas(!verTodas)}>
                {verTodas ? "Ver solo 3" : "Ver todas"}
            </button>
            {/* ===== FIN · L1, Tarea, Extra ===== */}
        </>
    );
}

export default ListaZonas;
