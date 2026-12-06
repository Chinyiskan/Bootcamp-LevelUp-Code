// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Medidas y colores del visor 3D. La nave mira hacia +X (derecha): cabina al frente, motor atrás.
// Todas las piezas se miden contra el chasis, así que cualquier combinación encaja como fichas de Lego:
// - largo: de la cola al frente. ancho y alto son MEDIDAS DEL SOCKET (mitad del ancho y mitad del alto de las caras de conexión).
// - Casco y motor arrancan siempre en la cara del chasis (x = ±largo/2) y se ajustan a ese ancho y alto.
// - techo: altura de la parte de arriba del chasis, donde se asienta el arma.
export const CHASIS = {
    exploradora: { largo: 2.8, ancho: 0.44, alto: 0.44, techo: 0.5 },
    carga: { largo: 3.4, ancho: 0.66, alto: 0.62, techo: 0.64 },
    combate: { largo: 3.0, ancho: 0.52, alto: 0.46, techo: 0.52 },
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
    const { largo, techo } = medidasDe(nave);
    return {
        chasis: [0, 0, 0],
        casco: [largo / 2, 0, 0],
        motor: [-largo / 2, 0, 0],
        alas: [-0.1, 0, 0],
        arma: [0.2, techo - 0.02, 0],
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
