// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Medidas y colores del visor 3D. La nave mira hacia +X (derecha): cabina al frente, motor atrás.
// Todas las piezas se miden contra el chasis, así que cualquier combinación encaja.

export const CHASIS = {
    exploradora: { largo: 2.8, ancho: 0.5, alto: 0.5 },
    carga: { largo: 3.6, ancho: 0.9, alto: 0.85 },
    combate: { largo: 3.0, ancho: 0.6, alto: 0.45 },
};

export const PALETA = {
    exploradora: { cuerpo: "#f4f9ff", sombra: "#8fb0d0", acento: "#1fb0f0", cristal: "#7df9ff", llama: "#4de1ff" },
    carga: { cuerpo: "#f0b02e", sombra: "#3d4b60", acento: "#ff6a1a", cristal: "#9af0ff", llama: "#ffb347" },
    combate: { cuerpo: "#d62b45", sombra: "#5a1426", acento: "#ffc83a", cristal: "#9af0ff", llama: "#ff9a3a" },
};

// Medidas del chasis elegido. Sin chasis se usa el de exploradora para que las demás piezas tengan dónde colgarse.
export function medidasDe(nave) {
    return CHASIS[nave.chasis?.clase] ?? CHASIS.exploradora;
}

// Punto de anclaje de cada categoría
export function anclasDe(nave) {
    const { largo, ancho, alto } = medidasDe(nave);
    return {
        chasis: [0, 0, 0],
        casco: [largo / 2, 0, 0],
        motor: [-largo / 2, 0, 0],
        alas: [-0.1, 0, 0],
        arma: [0.2, alto, 0],
    };
}

// De dónde llega cada pieza al encajar
export const ENTRADA = {
    chasis: [0, 2.5, 0],
    casco: [2.5, 0, 0],
    motor: [-2.5, 0, 0],
    alas: [0, 0.2, 2.5],
    arma: [0, 2.5, 0],
};
