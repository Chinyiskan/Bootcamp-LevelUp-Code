// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
import { URL_API } from "../config.js";

const SLOTS = ["chasis", "casco", "motor", "alas", "arma"];

export function totalesDe(piezas) {
    const sumar = (campo) => piezas.reduce((suma, pieza) => suma + pieza[campo], 0);
    return { ataque: sumar("ataque"), velocidad: sumar("velocidad"), blindaje: sumar("blindaje"), costo: sumar("costo") };
}

// Miniatura de una nave guardada: usa las mismas posiciones que el plano, a escala chica
function NaveGuardada({ guardada, piezas, onCargar, onBorrar }) {
    const elegidas = SLOTS.map((slot) => piezas.find((p) => p.id === guardada.piezas[slot]));
    const completa = elegidas.every(Boolean);
    const totales = totalesDe(elegidas.filter(Boolean));

    return (
        <article className="nave-guardada">
            <div className="miniatura">
                <div className="slots">
                    {SLOTS.map((slot, i) => (
                        <div key={slot} className={`slot slot-${slot}`}>
                            {elegidas[i] && <img src={`${URL_API}/${elegidas[i].imagen}`} alt="" />}
                        </div>
                    ))}
                </div>
            </div>
            <h4>{guardada.nombre}</h4>
            <p className="nave-guardada-stats">
                Atq {totales.ataque} · Vel {totales.velocidad} · Blin {totales.blindaje} · {totales.costo} cr
            </p>
            <div className="nave-guardada-botones">
                <button className="boton-agregar" onClick={() => onCargar(elegidas)} disabled={!completa}>Cargar</button>
                <button className="boton-secundario" onClick={() => onBorrar(guardada.id)}>Borrar</button>
            </div>
        </article>
    );
}

export default NaveGuardada;
