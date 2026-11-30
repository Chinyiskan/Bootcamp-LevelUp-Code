// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Piezas low poly con sombreado plano, hechas con formas básicas de three.js.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CHASIS, PALETA } from "./anclas.js";

function Material({ color, emisivo, intensidad = 0.9, ...resto }) {
    return (
        <meshStandardMaterial
            color={color}
            flatShading
            roughness={0.65}
            metalness={0.25}
            emissive={emisivo ?? "#000000"}
            emissiveIntensity={emisivo ? intensidad : 0}
            {...resto}
        />
    );
}

// Cilindro tumbado a lo largo de X (r = radio, l = largo, lados = caras)
function Tubo({ r, rf = r, l, lados = 8, ...props }) {
    return (
        <mesh rotation={[0, 0, -Math.PI / 2]} {...props}>
            <cylinderGeometry args={[rf, r, l, lados]} />
            {props.children}
        </mesh>
    );
}

function Caja({ tam, pos = [0, 0, 0], rot = [0, 0, 0], color, emisivo }) {
    return (
        <mesh position={pos} rotation={rot}>
            <boxGeometry args={tam} />
            <Material color={color} emisivo={emisivo} />
        </mesh>
    );
}

// ---------- CHASIS: el cuerpo, centrado en el origen ----------
export function Chasis({ clase }) {
    const p = PALETA[clase];
    const { largo: L, ancho: W, alto: H } = CHASIS[clase];

    if (clase === "carga") {
        return (
            <group>
                <Caja tam={[L, H * 2, W * 2]} color="#7388a0" />
                <Caja tam={[L + 0.1, 0.16, W * 2 + 0.1]} pos={[0, -H + 0.08, 0]} color={p.sombra} />
                {[-1.2, 0, 1.2].map((x) => (
                    <Caja key={x} tam={[0.22, H * 2 + 0.12, W * 2 + 0.12]} pos={[x, 0, 0]} color={p.sombra} />
                ))}
                <Caja tam={[L - 0.4, 0.1, 0.5]} pos={[0, H + 0.03, 0]} color={p.acento} emisivo={p.acento} />
                {[-1, 1].map((s) => (
                    <Caja key={s} tam={[1.2, 0.16, 0.06]} pos={[0.3, 0, s * (W + 0.08)]} color={p.acento} emisivo={p.acento} />
                ))}
            </group>
        );
    }

    if (clase === "combate") {
        return (
            <group>
                <Caja tam={[L, H * 2, W * 1.6]} color={p.cuerpo} />
                {[-1, 1].map((s) => (
                    <group key={s}>
                        <Caja tam={[L * 0.7, H * 1.5, 0.28]} pos={[-0.15, -0.05, s * (W * 0.8 + 0.1)]} rot={[s * 0.18, 0, 0]} color={p.sombra} />
                        <Caja tam={[0.7, 0.12, 0.1]} pos={[0.5, 0.1, s * (W * 0.8 + 0.28)]} color={p.acento} emisivo={p.acento} />
                    </group>
                ))}
                <Caja tam={[1.1, 0.35, 0.08]} pos={[-0.6, H + 0.15, 0]} rot={[0, 0, 0.22]} color={p.acento} />
                <Caja tam={[L - 0.5, 0.06, 0.3]} pos={[0.2, H + 0.02, 0]} color={p.acento} emisivo={p.acento} />
            </group>
        );
    }

    // exploradora: casco hexagonal alargado
    return (
        <group>
            <Tubo r={W} rf={W * 0.9} l={L} lados={6}>
                <Material color={p.cuerpo} />
            </Tubo>
            <Tubo r={W + 0.04} l={0.18} lados={6} position={[-0.7, 0, 0]}>
                <Material color={p.acento} emisivo={p.acento} intensidad={0.5} />
            </Tubo>
            <Tubo r={W + 0.04} l={0.18} lados={6} position={[0.7, 0, 0]}>
                <Material color={p.acento} emisivo={p.acento} intensidad={0.5} />
            </Tubo>
            <Caja tam={[0.9, 0.3, 0.06]} pos={[-0.5, H * 0.95, 0]} rot={[0, 0, 0.25]} color={p.sombra} />
        </group>
    );
}

// ---------- CASCO (cabina): se cuelga del frente del chasis y crece hacia +X ----------
export function Casco({ clase, chasis }) {
    const p = PALETA[clase];
    const { ancho: W, alto: H } = CHASIS[chasis];

    if (clase === "carga") {
        return (
            <group>
                <Caja tam={[1.0, H * 1.7, W * 1.7]} pos={[0.5, -H * 0.1, 0]} color={p.cuerpo} />
                <Caja tam={[0.12, H * 0.8, W * 1.2]} pos={[1.02, H * 0.25, 0]} color={p.cristal} emisivo={p.cristal} intensidad={0.7} />
                <Caja tam={[0.9, 0.1, W * 1.75]} pos={[0.5, H * 0.75, 0]} color={p.acento} />
                <Caja tam={[0.2, 0.2, 0.2]} pos={[1.05, -H * 0.55, W * 0.6]} color={p.acento} emisivo={p.acento} />
                <Caja tam={[0.2, 0.2, 0.2]} pos={[1.05, -H * 0.55, -W * 0.6]} color={p.acento} emisivo={p.acento} />
            </group>
        );
    }

    if (clase === "combate") {
        return (
            <group>
                <Tubo r={W * 0.95} rf={0.04} l={2.0} lados={4} position={[1.0, 0, 0]} rotation={[Math.PI / 4, 0, -Math.PI / 2]}>
                    <Material color={p.cuerpo} />
                </Tubo>
                <mesh position={[0.65, H * 0.8, 0]} scale={[1.5, 0.6, 0.8]}>
                    <icosahedronGeometry args={[0.4, 0]} />
                    <Material color={p.cristal} emisivo={p.cristal} intensidad={0.6} />
                </mesh>
                <Caja tam={[1.2, 0.05, 0.12]} pos={[0.9, 0.02, 0]} color={p.acento} emisivo={p.acento} />
            </group>
        );
    }

    return (
        <group>
            <Tubo r={W} rf={0.05} l={1.5} lados={6} position={[0.75, 0, 0]}>
                <Material color={p.cuerpo} />
            </Tubo>
            <mesh position={[0.5, H * 0.85, 0]} scale={[1.5, 0.75, 0.9]}>
                <icosahedronGeometry args={[0.35, 0]} />
                <Material color={p.cristal} emisivo={p.cristal} intensidad={0.6} />
            </mesh>
            <Tubo r={W + 0.03} l={0.14} lados={6} position={[0.1, 0, 0]}>
                <Material color={p.acento} emisivo={p.acento} intensidad={0.5} />
            </Tubo>
        </group>
    );
}

// ---------- MOTOR: se cuelga de la parte de atrás y crece hacia -X ----------
function Llama({ r, l, color }) {
    const ref = useRef();
    useFrame(({ clock }) => {
        if (!ref.current) return;
        const t = clock.getElapsedTime();
        ref.current.scale.set(1 + Math.sin(t * 28 + r * 9) * 0.12, 1 + Math.sin(t * 17) * 0.18, 1);
    });
    return (
        <mesh ref={ref} position={[-l / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <coneGeometry args={[r * 0.8, l, 6]} />
            <meshBasicMaterial color={color} transparent opacity={0.85} />
        </mesh>
    );
}

function Tobera({ r, l = 0.7, y = 0, z = 0, p, llama = 0.9 }) {
    return (
        <group position={[0, y, z]}>
            <Tubo r={r * 1.15} rf={r} l={l} lados={8} position={[-l / 2, 0, 0]}>
                <Material color={p.sombra} />
            </Tubo>
            <Tubo r={r * 1.2} l={0.1} lados={8} position={[-l, 0, 0]}>
                <Material color={p.acento} emisivo={p.acento} intensidad={0.5} />
            </Tubo>
            <group position={[-l - 0.05, 0, 0]}>
                <Llama r={r} l={llama} color={p.llama} />
            </group>
        </group>
    );
}

export function Motor({ clase, chasis }) {
    const p = PALETA[clase];
    const { ancho: W, alto: H } = CHASIS[chasis];

    if (clase === "carga") {
        return (
            <group>
                <Caja tam={[0.25, H * 1.8, W * 1.8]} pos={[-0.12, 0, 0]} color={p.sombra} />
                <Tobera r={0.38} l={0.8} z={W * 0.5} p={p} llama={1.2} />
                <Tobera r={0.38} l={0.8} z={-W * 0.5} p={p} llama={1.2} />
            </group>
        );
    }
    if (clase === "combate") {
        return (
            <group>
                <Caja tam={[0.25, H * 2, W * 1.6]} pos={[-0.12, 0, 0]} color={p.sombra} />
                <Tobera r={0.2} l={0.7} y={0.05} z={W * 0.55} p={p} llama={1.3} />
                <Tobera r={0.2} l={0.7} y={0.05} z={-W * 0.55} p={p} llama={1.3} />
                <Tobera r={0.24} l={0.8} y={H * 0.7} z={0} p={p} llama={1.5} />
            </group>
        );
    }
    return (
        <group>
            <Caja tam={[0.2, W * 1.6, W * 1.6]} pos={[-0.1, 0, 0]} color={p.sombra} />
            <Tobera r={W * 0.6} l={0.75} p={p} llama={1.1} />
        </group>
    );
}

// ---------- ALAS: un par, una a cada lado del chasis ----------
const FORMAS = {
    exploradora: [[0.6, 0], [-0.9, 0], [-1.4, 2.0], [-0.9, 2.0]],
    carga: [[0.8, 0], [-1.0, 0], [-1.0, 1.1], [0.1, 1.1]],
    combate: [[0.2, 0], [-1.1, 0], [-1.5, 1.9], [0.6, 0.5]],
};

function Ala({ clase, lado }) {
    const p = PALETA[clase];
    const geometria = useMemo(() => {
        const forma = new THREE.Shape();
        FORMAS[clase].forEach(([x, y], i) => (i === 0 ? forma.moveTo(x, y) : forma.lineTo(x, y)));
        const g = new THREE.ExtrudeGeometry(forma, { depth: clase === "carga" ? 0.16 : 0.08, bevelEnabled: false });
        g.translate(0, 0, -0.04);
        return g;
    }, [clase]);
    const punta = FORMAS[clase][2];

    return (
        <group scale={[1, 1, lado]}>
            <mesh geometry={geometria} rotation={[Math.PI / 2, 0, 0]}>
                <Material color={p.cuerpo} side={THREE.DoubleSide} />
            </mesh>
            {clase === "carga" ? (
                <Tubo r={0.22} l={1.1} lados={8} position={[punta[0] + 0.15, 0, punta[1]]}>
                    <Material color={p.sombra} />
                </Tubo>
            ) : (
                <Caja tam={[0.8, 0.07, 0.1]} pos={[punta[0] + 0.15, 0, punta[1]]} color={p.acento} emisivo={p.acento} />
            )}
        </group>
    );
}

export function Alas({ clase, chasis }) {
    const { ancho } = CHASIS[chasis];
    return (
        <group>
            <group position={[0, 0, ancho * 0.8]}>
                <Ala clase={clase} lado={1} />
            </group>
            <group position={[0, 0, -ancho * 0.8]}>
                <Ala clase={clase} lado={-1} />
            </group>
        </group>
    );
}

// ---------- ARMA: va encima del chasis y apunta hacia +X ----------
export function Arma({ clase }) {
    const p = PALETA[clase];

    if (clase === "carga") {
        return (
            <group>
                <Tubo r={0.38} l={0.22} lados={8} position={[0, 0.11, 0]} rotation={[0, 0, 0]}>
                    <Material color={p.sombra} />
                </Tubo>
                <mesh position={[0, 0.22, 0]} scale={[1, 0.8, 1]}>
                    <icosahedronGeometry args={[0.34, 0]} />
                    <Material color={p.cuerpo} />
                </mesh>
                {[-1, 1].map((s) => (
                    <Tubo key={s} r={0.06} l={0.95} lados={6} position={[0.6, 0.27, s * 0.14]}>
                        <Material color={p.sombra} />
                    </Tubo>
                ))}
            </group>
        );
    }
    if (clase === "combate") {
        return (
            <group>
                <Caja tam={[1.0, 0.24, 0.34]} pos={[0, 0.12, 0]} color={p.sombra} />
                <Caja tam={[0.5, 0.12, 0.2]} pos={[-0.1, 0.3, 0]} color={p.cuerpo} />
                <Tubo r={0.09} l={2.0} lados={6} position={[1.1, 0.14, 0]}>
                    <Material color={p.cuerpo} />
                </Tubo>
                {[0.5, 0.9, 1.3].map((x) => (
                    <Tubo key={x} r={0.13} l={0.07} lados={6} position={[x, 0.14, 0]}>
                        <Material color={p.acento} emisivo={p.acento} intensidad={0.8} />
                    </Tubo>
                ))}
                <mesh position={[2.12, 0.14, 0]}>
                    <icosahedronGeometry args={[0.09, 0]} />
                    <meshBasicMaterial color={p.llama} />
                </mesh>
            </group>
        );
    }
    return (
        <group>
            <Caja tam={[0.5, 0.16, 0.24]} pos={[0, 0.08, 0]} color={p.sombra} />
            <Tubo r={0.055} l={1.0} lados={6} position={[0.6, 0.16, 0]}>
                <Material color={p.cuerpo} />
            </Tubo>
            <Tubo r={0.09} l={0.08} lados={6} position={[0.35, 0.16, 0]}>
                <Material color={p.acento} emisivo={p.acento} intensidad={0.8} />
            </Tubo>
            <mesh position={[1.12, 0.16, 0]}>
                <icosahedronGeometry args={[0.06, 0]} />
                <meshBasicMaterial color={p.cristal} />
            </mesh>
        </group>
    );
}
