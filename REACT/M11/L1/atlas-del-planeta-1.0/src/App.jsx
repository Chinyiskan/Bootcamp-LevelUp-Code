import { useState, useEffect } from "react";
// ===== INICIO · L1, Clase, Ticket 1 =====
import { supabase } from "./lib/supabase.js";
// ===== FIN · L1, Clase, Ticket 1 =====
import Encabezado from "./components/Encabezado.jsx";
import Catalogo from "./components/Catalogo.jsx";
// ===== INICIO · L1, Tarea, Ticket 4 =====
import ListaZonas from "./components/ListaZonas.jsx";
// ===== FIN · L1, Tarea, Ticket 4 =====

function App() {
    // Los mismos tres estados de la Misión 39: los datos, si está cargando y el mensaje de error
    const [registros, setRegistros] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    // ===== INICIO · L1, Clase, Ticket 2 =====
    // Pide los registros del atlas a la tabla "registros" de Supabase, ordenados por nombre
    async function cargarRegistros() {
        setCargando(true);
        setError("");

        const { data, error } = await supabase
            .from("registros")
            .select("*")
            .order("nombre");

        // ===== INICIO · L1, Clase, Ticket 3 =====
        // Supabase no lanza excepciones: si algo falla, lo devuelve en "error"
        if (error) {
            setError(error.message);
        } else {
            setRegistros(data);
        }
        // ===== FIN · L1, Clase, Ticket 3 =====

        setCargando(false);
    }

    // El pedido sale una vez, al montar el componente
    useEffect(() => {
        cargarRegistros();
    }, []);
    // ===== FIN · L1, Clase, Ticket 2 =====

    return (
        <div className="app">
            <Encabezado total={registros.length} />
            <Catalogo
                registros={registros}
                cargando={cargando}
                error={error}
                onReintentar={cargarRegistros}
            />

            {/* ===== INICIO · L1, Tarea, Ticket 4 ===== */}
            <section className="zonas">
                <h2>Zonas del planeta</h2>
                <ListaZonas />
            </section>
            {/* ===== FIN · L1, Tarea, Ticket 4 ===== */}
        </div>
    );
}

export default App;
