// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Campo para ponerle nombre a la nave y botón Guardar. La nave se guarda en el navegador.
import { useState } from "react";
import { useNaveKit } from "../kit/useNaveKit.js";

function GuardarNave({ onGuardar }) {
    const { nave } = useNaveKit();
    const [nombre, setNombre] = useState("");
    const [aviso, setAviso] = useState("");

    const faltan = Object.entries(nave).filter(([, pieza]) => !pieza).map(([slot]) => slot);
    const lista = faltan.length === 0 && nombre.trim() !== "";

    function guardar(evento) {
        evento.preventDefault();
        if (!lista) return;
        onGuardar(nombre.trim(), nave);
        setAviso(`"${nombre.trim()}" quedó guardada.`);
        setNombre("");
    }

    return (
        <form className="guardar-nave" onSubmit={guardar}>
            <label htmlFor="nombre-nave">Nombre de la nave</label>
            <div className="guardar-fila">
                <input
                    id="nombre-nave"
                    type="text"
                    value={nombre}
                    maxLength={24}
                    placeholder="Por ejemplo: Halcón del Norte"
                    onChange={(e) => { setNombre(e.target.value); setAviso(""); }}
                />
                <button type="submit" className="boton-agregar" disabled={!lista}>Guardar nave</button>
            </div>
            <p className="guardar-ayuda">
                {aviso !== "" ? aviso : faltan.length > 0 ? `Para guardarla faltan: ${faltan.join(", ")}.` : nombre.trim() === "" ? "Escríbele un nombre a tu nave." : "Lista para guardar."}
            </p>
        </form>
    );
}

export default GuardarNave;
