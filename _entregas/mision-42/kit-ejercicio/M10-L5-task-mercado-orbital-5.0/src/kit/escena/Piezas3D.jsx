// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Piezas low poly con sombreado plano (estilo PS2): bloques biselados, revoluciones, paneles, luces y brillos.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CHASIS, PALETA } from "./anclas.js";

// ---------- utilidades ----------
let texturaBrillo;
function brillo() {
    if (!texturaBrillo) {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const g = c.getContext("2d");
        const d = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        d.addColorStop(0, "rgba(255,255,255,1)");
        d.addColorStop(0.35, "rgba(255,255,255,0.45)");
        d.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = d;
        g.fillRect(0, 0, 64, 64);
        texturaBrillo = new THREE.CanvasTexture(c);
    }
    return texturaBrillo;
}

// Textura procedural de desgaste (paneles, rayones, remaches y manchas). Sirve de mapa de rugosidad y de relieve.
let texturaDesgaste;
function desgaste() {
    if (!texturaDesgaste) {
        const N = 256;
        const c = document.createElement("canvas");
        c.width = c.height = N;
        const g = c.getContext("2d");
        g.fillStyle = "#b4b4b4";
        g.fillRect(0, 0, N, N);
        let semilla = 7;
        const azar = () => ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
        for (let i = 0; i < 1400; i++) {
            const v = 150 + Math.floor(azar() * 80);
            g.fillStyle = `rgba(${v},${v},${v},0.25)`;
            g.fillRect(azar() * N, azar() * N, 1 + azar() * 3, 1 + azar() * 3);
        }
        g.strokeStyle = "rgba(255,255,255,0.35)";
        for (let i = 0; i < 70; i++) {
            g.lineWidth = 0.5 + azar();
            const x = azar() * N, y = azar() * N, l = 6 + azar() * 30, an = azar() * Math.PI;
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l);
            g.stroke();
        }
        g.strokeStyle = "rgba(20,20,20,0.9)";
        g.lineWidth = 2;
        g.strokeRect(1, 1, N - 2, N - 2);
        g.beginPath();
        g.moveTo(N / 2, 0); g.lineTo(N / 2, N * 0.45);
        g.moveTo(0, N * 0.7); g.lineTo(N * 0.6, N * 0.7);
        g.stroke();
        g.fillStyle = "rgba(30,30,30,0.9)";
        [[10, 10], [N - 10, 10], [10, N - 10], [N - 10, N - 10]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 2.4, 0, 6.3); g.fill(); });
        texturaDesgaste = new THREE.CanvasTexture(c);
        texturaDesgaste.wrapS = texturaDesgaste.wrapT = THREE.RepeatWrapping;
        texturaDesgaste.anisotropy = 4;
    }
    return texturaDesgaste;
}

// Material PBR: metal pintado con rugosidad y relieve de desgaste. Con "emisivo" también brilla.
function Mat({ color, emisivo, intensidad = 1, metal = 0.3, rug = 0.45, liso, ...resto }) {
    const t = liso ? undefined : desgaste();
    return (
        <meshPhysicalMaterial
            color={color}
            clearcoat={liso ? 0 : 0.55}
            clearcoatRoughness={0.28}
            roughness={rug}
            metalness={metal}
            roughnessMap={t}
            bumpMap={t}
            bumpScale={0.6}
            emissive={emisivo ?? "#000000"}
            emissiveIntensity={emisivo ? intensidad : 0}
            {...resto}
        />
    );
}

// Bloque con aristas biseladas: atrapa la luz y deja de verse como una caja
function Bloque({ tam, pos = [0, 0, 0], rot = [0, 0, 0], color, emisivo, intensidad, bisel = 0.04, metal }) {
    return (
        <RoundedBox args={tam} radius={Math.min(bisel, Math.min(...tam) / 2 - 0.001)} smoothness={3} position={pos} rotation={rot}>
            <Mat color={color} emisivo={emisivo} intensidad={intensidad} metal={metal} />
        </RoundedBox>
    );
}

// Sólido de revolución a lo largo de X. perfil: [[x, radio], ...]
function Revol({ perfil, lados = 8, pos = [0, 0, 0], rot = [0, 0, 0], escala = [1, 1, 1], color, emisivo, intensidad, metal, doble }) {
    const n = lados <= 4 ? lados : lados * 2;
    const geo = useMemo(() => new THREE.LatheGeometry(perfil.map(([x, r]) => new THREE.Vector2(r, x)), n), [perfil, n]);
    return (
        <group position={pos} rotation={rot} scale={escala}>
            <mesh geometry={geo} rotation={[0, 0, -Math.PI / 2]}>
                <Mat color={color} emisivo={emisivo} intensidad={intensidad} metal={metal} side={doble ? THREE.DoubleSide : THREE.FrontSide} />
            </mesh>
        </group>
    );
}

// Luz pequeña con halo
function Luz({ pos, color, r = 0.05, halo = 0.45 }) {
    return (
        <group position={pos}>
            <mesh>
                <icosahedronGeometry args={[r, 0]} />
                <meshBasicMaterial color={color} />
            </mesh>
            <sprite scale={[halo * 0.7, halo * 0.7, halo * 0.7]}>
                <spriteMaterial map={brillo()} color={color} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
        </group>
    );
}

// Hilera de remaches a lo largo de un eje
function Remaches({ pos, n = 5, sep = 0.3, eje = "x", color = "#2b3441", r = 0.028 }) {
    return (
        <group position={pos}>
            {Array.from({ length: n }, (_, i) => {
                const o = (i - (n - 1) / 2) * sep;
                const p = eje === "x" ? [o, 0, 0] : eje === "y" ? [0, o, 0] : [0, 0, o];
                return (
                    <mesh key={i} position={p}>
                        <icosahedronGeometry args={[r, 0]} />
                        <Mat color={color} metal={0.3} />
                    </mesh>
                );
            })}
        </group>
    );
}

// Cúpula de cristal con aro
function Cupula({ pos, tam = [1, 0.7, 0.9], r = 0.4, color, aro }) {
    return (
        <group position={pos}>
            <mesh scale={tam}>
                <icosahedronGeometry args={[r, 2]} />
                <Mat color={color} emisivo={color} intensidad={0.35} metal={0.95} rug={0.06} liso />
            </mesh>
            <mesh scale={[tam[0] * 1.02, 0.12, tam[2] * 1.02]} position={[0, -r * tam[1] * 0.5, 0]}>
                <cylinderGeometry args={[r, r * 1.1, 1, 16]} />
                <Mat color={aro} />
            </mesh>
        </group>
    );
}

function Llama({ r, largo, color, nucleo = "#ffffff" }) {
    const a = useRef();
    const b = useRef();
    const h = useRef();
    useFrame(({ clock }) => {
        const t = clock.elapsedTime;
        const f = 1 + Math.sin(t * 31 + r * 11) * 0.1 + Math.sin(t * 13) * 0.08;
        if (a.current) a.current.scale.set(f, 1 + Math.sin(t * 19 + r) * 0.12, f);
        if (b.current) b.current.scale.set(f * 0.9, 1 + Math.sin(t * 27) * 0.1, f * 0.9);
        if (h.current) h.current.scale.setScalar(r * 3.4 * (0.9 + 0.1 * Math.sin(t * 24)));
    });
    return (
        <group>
            <mesh ref={a} position={[-largo / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <coneGeometry args={[r * 0.85, largo, 7, 1, true]} />
                <meshBasicMaterial color={color} transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
            </mesh>
            <mesh ref={b} position={[-largo * 0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <coneGeometry args={[r * 0.5, largo * 0.6, 6, 1, true]} />
                <meshBasicMaterial color={nucleo} transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
            </mesh>
            <sprite ref={h} position={[-0.05, 0, 0]}>
                <spriteMaterial map={brillo()} color={color} transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
        </group>
    );
}

// Collar de conexión: anillo pegado a la cara del chasis. Mismo tamaño que el socket, así casco y motor encajan en cualquier chasis.
// lado = 1 para el casco (hacia adelante) y -1 para el motor (hacia atrás).
function Collar({ clase, chasis, lado, color }) {
    const { ancho: W, alto: H } = CHASIS[chasis];
    const grosor = 0.12;
    if (chasis === "exploradora") {
        return <Revol perfil={[[0, W], [lado * grosor, W]]} lados={8} color={color} metal={0.3} />;
    }
    return <Bloque tam={[grosor, H * 2, W * 2]} pos={[lado * grosor / 2, 0, 0]} color={color} bisel={0.03} metal={0.3} />;
}

function ChasisCombate() {
    const p = PALETA.combate;
    const { largo: L, ancho: W, alto: H } = CHASIS.combate;
    // Cuña angular: las caras de adelante y de atrás miden exactamente 2W x 2H (el socket)
    const perfil = useMemo(() => {
        const l = L / 2;
        const f = new THREE.Shape();
        f.moveTo(-l, -H); f.lineTo(-l, H); f.lineTo(-0.5, H + 0.1); f.lineTo(0.6, H + 0.04); f.lineTo(l, H);
        f.lineTo(l, -H); f.lineTo(0.5, -H - 0.1); f.lineTo(-0.6, -H - 0.06);
        f.closePath();
        const g = new THREE.ExtrudeGeometry(f, { depth: W * 2 - 0.1, bevelEnabled: true, bevelSize: 0.05, bevelOffset: -0.05, bevelThickness: 0.05, bevelSegments: 1 });
        g.translate(0, 0, -(W - 0.05));
        return g;
    }, [L, W, H]);
    return (
        <group>
            <mesh geometry={perfil}>
                <Mat color={p.cuerpo} metal={0.25} />
            </mesh>
            {[-1, 1].map((s) => (
                <group key={s}>
                    <Bloque tam={[L * 0.62, H * 1.5, 0.08]} pos={[-0.2, -0.02, s * (W + 0.03)]} color={p.sombra} bisel={0.03} />
                    <Bloque tam={[0.7, 0.08, 0.05]} pos={[0.3, 0.16, s * (W + 0.08)]} color={p.acento} emisivo={p.acento} intensidad={0.9} bisel={0.015} />
                    {[0, 1, 2].map((i) => (
                        <Bloque key={i} tam={[0.06, 0.24, 0.04]} pos={[-0.7 + i * 0.16, -0.05, s * (W + 0.07)]} color="#ff9a4d" emisivo="#ff7a1a" intensidad={1} bisel={0.01} />
                    ))}
                </group>
            ))}
            <Bloque tam={[1.2, 0.34, 0.07]} pos={[-0.7, H + 0.2, 0]} rot={[0, 0, 0.3]} color={p.acento} bisel={0.02} />
            <Bloque tam={[L - 0.7, 0.05, 0.22]} pos={[0.2, H + 0.07, 0]} color={p.acento} emisivo={p.acento} intensidad={0.8} bisel={0.015} />
            <Bloque tam={[1.5, 0.05, 0.5]} pos={[0.5, -H - 0.1, 0]} color={p.sombra} bisel={0.02} />
            <Greebles pos={[-0.5, H + 0.1, 0]} tam={[1.6, 0.4]} n={8} seed={11} color={p.sombra} alto={0.06} />
            <Luz pos={[1.2, 0.1, W + 0.02]} color={p.llama} r={0.045} halo={0.35} />
            <Luz pos={[1.2, 0.1, -W - 0.02]} color={p.llama} r={0.045} halo={0.35} />
        </group>
    );
}


// Detalles pequeños (tapas, cajas de servicio) repartidos con semilla fija: dan escala y complejidad a las superficies grandes
function Greebles({ pos, tam, n = 8, seed = 3, color, alto = 0.07 }) {
    const items = useMemo(() => {
        let s = seed * 9301 + 49297;
        const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
        return Array.from({ length: n }, () => ({ x: (r() - 0.5) * tam[0], z: (r() - 0.5) * tam[1], w: 0.08 + r() * 0.2, d: 0.08 + r() * 0.16, h: alto * (0.5 + r()) }));
    }, [tam, n, seed, alto]);
    return (
        <group position={pos}>
            {items.map((g, i) => (
                <Bloque key={i} tam={[g.w, g.h, g.d]} pos={[g.x, g.h / 2, g.z]} color={color} bisel={0.015} />
            ))}
        </group>
    );
}

// ---------- CHASIS: el cuerpo, centrado en el origen ----------
export function Chasis({ clase }) {
    const p = PALETA[clase];
    const { largo: L, ancho: W, alto: H } = CHASIS[clase];

    if (clase === "carga") {
        const postes = [-1.35, -0.45, 0.45, 1.35];
        return (
            <group>
                <Bloque tam={[L, H * 2, W * 2]} color={p.cuerpo} bisel={0.09} />
                <Bloque tam={[L + 0.1, 0.14, W * 2 + 0.1]} pos={[0, -H + 0.04, 0]} color={p.sombra} bisel={0.05} />
                {postes.map((x) => (
                    <Bloque key={x} tam={[0.16, H * 2 + 0.1, W * 2 + 0.1]} pos={[x, 0, 0]} color={p.sombra} bisel={0.05} />
                ))}
                {[-1, 1].map((s) => (
                    <group key={s}>
                        {[-1, 0, 1].map((i) => (
                            <group key={i}>
                                <Bloque tam={[0.7, 0.9, 0.05]} pos={[i * 1.0 - 0.0, 0.05, s * (W + 0.03)]} color="#566a80" bisel={0.02} />
                                <Remaches pos={[i * 1.0, -0.33, s * (W + 0.07)]} n={3} sep={0.22} />
                            </group>
                        ))}
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <Bloque key={i} tam={[0.16, 0.12, 0.04]} pos={[-0.9 + i * 0.36, -H + 0.22, s * (W + 0.06)]} color={i % 2 ? p.sombra : p.acento} emisivo={i % 2 ? undefined : p.acento} intensidad={0.35} bisel={0.01} />
                        ))}
                    </group>
                ))}
                <Bloque tam={[L - 0.3, 0.06, 0.14]} pos={[0, H + 0.03, W * 0.6]} color={p.acento} emisivo={p.acento} intensidad={0.5} bisel={0.02} />
                <Bloque tam={[L - 0.3, 0.06, 0.14]} pos={[0, H + 0.03, -W * 0.6]} color={p.acento} emisivo={p.acento} intensidad={0.5} bisel={0.02} />
                {[-1, 1].map((s) => [-1, 1].map((t) => <Luz key={`${s}${t}`} pos={[t * (L / 2 - 0.1), H + 0.06, s * (W - 0.1)]} color={p.acento} r={0.06} halo={0.5} />))}
                <Greebles pos={[0, H + 0.0, 0]} tam={[2.4, 0.9]} n={12} seed={7} color={p.sombra} alto={0.1} />
            </group>
        );
    }

    if (clase === "combate") {
        return <ChasisCombate />;
    }
    // exploradora: fuselaje fusiforme de ocho caras
    // Los extremos miden exactamente W (el socket); el vientre se abulta un poco en el medio
    const casco = [[-1.4, W], [-1.2, W * 1.1], [-0.6, W * 1.15], [0.5, W * 1.15], [1.0, W * 1.1], [1.4, W]];
    return (
        <group>
            <Revol perfil={casco} lados={8} color={p.cuerpo} metal={0.25} />
            {[-0.7, 0.8].map((x) => (
                <Revol key={x} perfil={[[x - 0.07, W * 1.15], [x + 0.07, W * 1.15]]} lados={8} escala={[1, 1.1, 1.1]} color={p.acento} emisivo={p.acento} intensidad={0.8} />
            ))}
            {[-1, 1].map((s) => (
                <group key={s}>
                    <Revol perfil={[[-0.5, 0.12], [0, 0.17], [0.6, 0.09]]} lados={6} pos={[-0.1, -0.15, s * W * 1.05]} color={p.sombra} />
                    <Bloque tam={[1.0, 0.04, 0.04]} pos={[0.1, 0.12, s * W * 1.12]} color={p.acento} emisivo={p.acento} intensidad={0.9} bisel={0.01} />
                    <Bloque tam={[0.5, 0.2, 0.03]} pos={[-0.2, 0.2, s * W * 1.12]} color="#cfdbe6" bisel={0.01} />
                </group>
            ))}
            <Bloque tam={[1.3, 0.34, 0.06]} pos={[-0.5, H * 1.05, 0]} rot={[0, 0, 0.22]} color={p.sombra} bisel={0.02} />
            <Bloque tam={[1.6, 0.06, 0.3]} pos={[0.1, -H * 1.12, 0]} color={p.sombra} bisel={0.02} />
            <Remaches pos={[0.25, H * 1.15 - 0.02, 0]} n={5} sep={0.22} color="#7f93a6" />
            <Greebles pos={[-0.1, H * 1.1, 0]} tam={[1.6, 0.4]} n={9} seed={4} color={p.sombra} />
            <Luz pos={[0.9, H * 0.7, W * 0.62]} color={p.acento} r={0.04} halo={0.35} />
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
                <Collar clase={clase} chasis={chasis} lado={1} color={p.sombra} />
                <Bloque tam={[1.0, H * 1.8, W * 1.8]} pos={[0.5, -H * 0.05, 0]} color={p.cuerpo} bisel={0.09} />
                <Bloque tam={[0.55, 0.3, W * 1.5]} pos={[0.8, H * 0.78, 0]} rot={[0, 0, -0.5]} color={p.sombra} bisel={0.05} />
                <Bloque tam={[0.08, H * 0.7, W * 1.35]} pos={[1.03, H * 0.35, 0]} rot={[0, 0, 0.0]} color={p.cristal} emisivo={p.cristal} intensidad={0.4} bisel={0.02} metal={0.95} />
                <Bloque tam={[0.14, 0.2, W * 1.9]} pos={[1.02, -H * 0.62, 0]} color={p.sombra} bisel={0.05} />
                {[0, 1, 2, 3].map((i) => (
                    <Bloque key={i} tam={[0.03, 0.14, 0.5]} pos={[1.08, -H * 0.12 - 0.0, -0.4 + i * 0.27 - 0.0]} color="#3a4658" bisel={0.005} />
                ))}
                {[-1, 1].map((s) => (
                    <Luz key={s} pos={[1.06, -H * 0.45, s * W * 0.7]} color="#fff2c4" r={0.07} halo={0.6} />
                ))}
                <Bloque tam={[0.9, 0.06, W * 1.6]} pos={[0.5, H * 0.92, 0]} color={p.acento} emisivo={p.acento} intensidad={0.4} bisel={0.015} />
                <Luz pos={[0.55, H * 1.1, 0]} color="#ffb347" r={0.07} halo={0.7} />
                <Remaches pos={[0.5, -H * 0.8, W * 0.92]} n={4} sep={0.22} />
                <Remaches pos={[0.5, -H * 0.8, -W * 0.92]} n={4} sep={0.22} />
            </group>
        );
    }

    if (clase === "combate") {
        return (
            <group>
                <Collar clase={clase} chasis={chasis} lado={1} color={p.sombra} />
                <Revol perfil={[[0.05, W * 1.0], [0.5, W * 0.85], [1.4, W * 0.4], [2.1, 0.04]]} lados={4} rot={[Math.PI / 4, 0, 0]} escala={[1, H / W, 1]} color={p.cuerpo} metal={0.25} />
                <mesh position={[0.7, H * 0.6, 0]} scale={[1.7, 0.55, 0.8]}>
                    <icosahedronGeometry args={[0.4, 1]} />
                    <Mat color={p.cristal} emisivo="#8d5cff" intensidad={0.5} metal={0.95} rug={0.06} liso />
                </mesh>
                <Bloque tam={[0.9, 0.04, 0.12]} pos={[1.0, 0.1, 0]} color={p.acento} emisivo={p.acento} intensidad={0.9} bisel={0.01} />
                {[-1, 1].map((s) => (
                    <group key={s}>
                        <mesh position={[0.9, -0.02, s * 0.42]} rotation={[0, s * 0.5, 0]}>
                            <boxGeometry args={[0.55, 0.035, 0.28]} />
                            <Mat color={p.sombra} />
                        </mesh>
                        <mesh position={[1.9, 0.02, s * 0.08]} rotation={[0, 0, -Math.PI / 2]}>
                            <cylinderGeometry args={[0.012, 0.012, 0.5, 4]} />
                            <Mat color="#c9d3e6" metal={0.9} />
                        </mesh>
                        <Luz pos={[0.3, -0.05, s * (W * 0.95)]} color={p.acento} r={0.045} halo={0.35} />
                    </group>
                ))}
                <Luz pos={[2.1, 0, 0]} color="#c9a6ff" r={0.04} halo={0.4} />
            </group>
        );
    }

    return (
        <group>
            <Collar clase={clase} chasis={chasis} lado={1} color={p.sombra} />
            <Revol perfil={[[0.05, W * 1.0], [0.4, W * 0.9], [1.0, W * 0.55], [1.6, W * 0.2], [1.95, 0.03]]} lados={8} escala={[1, H / W, 1]} color={p.cuerpo} metal={0.25} />
            <Cupula pos={[0.5, H * 0.66, 0]} tam={[1.7, 0.75, 0.95]} r={W * 0.75} color={p.cristal} aro="#c4d4e2" />
            <Revol perfil={[[0.14, W * 0.97], [0.28, W * 0.93]]} lados={8} escala={[1, H / W, 1]} color={p.acento} emisivo={p.acento} intensidad={0.8} />
            {[-1, 1].map((s) => (
                <group key={s}>
                    <Bloque tam={[0.5, 0.03, 0.2]} pos={[0.9, 0.0, s * W * 0.8]} rot={[0, s * -0.35, 0]} color="#cfdbe6" bisel={0.01} />
                    <Luz pos={[0.8, 0.12, s * W * 0.72]} color={p.acento} r={0.035} halo={0.3} />
                </group>
            ))}
            <Luz pos={[1.95, 0, 0]} color={p.llama} r={0.04} halo={0.45} />
        </group>
    );
}

// ---------- MOTOR: se cuelga de la parte de atrás y crece hacia -X ----------
function Tobera({ r, l = 0.7, y = 0, z = 0, p, llama = 0.9 }) {
    return (
        <group position={[0, y, z]}>
            <Revol perfil={[[0, r * 1.0], [-l * 0.4, r * 1.1], [-l, r * 1.35]]} lados={10} color={p.sombra} metal={0.3} doble />
            {[0.25, 0.5, 0.75].map((k) => (
                <Revol key={k} perfil={[[-l * k - 0.025, r * (1.05 + 0.3 * k)], [-l * k + 0.025, r * (1.05 + 0.3 * k)]]} lados={10} escala={[1, 1.12, 1.12]} color="#2b3441" metal={0.7} />
            ))}
            <Revol perfil={[[-l - 0.02, r * 1.4], [-l + 0.04, r * 1.4]]} lados={10} color={p.acento} emisivo={p.acento} intensidad={0.9} />
            <group position={[-l - 0.03, 0, 0]}>
                <Llama r={r} largo={llama} color={p.llama} />
            </group>
        </group>
    );
}

export function Motor({ clase, chasis }) {
    const p = PALETA[clase];
    const { ancho: W, alto: H } = CHASIS[chasis];

    if (clase === "carga") {
        const r = W * 0.36;
        return (
            <group>
                <Collar clase={clase} chasis={chasis} lado={-1} color={p.sombra} />
                <Bloque tam={[0.3, H * 1.9, W * 1.9]} pos={[-0.27, 0, 0]} color={p.sombra} bisel={0.06} />
                <Bloque tam={[0.5, 0.1, W * 1.5]} pos={[-0.3, H * 0.9, 0]} color="#2b3441" bisel={0.02} />
                <Tobera r={r} l={0.8} z={W * 0.5} p={p} llama={1.3} />
                <Tobera r={r} l={0.8} z={-W * 0.5} p={p} llama={1.3} />
                {[-1, 1].map((s) => (
                    <Bloque key={s} tam={[0.5, 0.1, 0.1]} pos={[-0.3, -H * 0.75, s * W * 0.5]} color={p.acento} emisivo={p.acento} intensidad={0.5} bisel={0.02} />
                ))}
            </group>
        );
    }
    if (clase === "combate") {
        return (
            <group>
                <Collar clase={clase} chasis={chasis} lado={-1} color={p.sombra} />
                <Bloque tam={[0.3, H * 1.9, W * 1.8]} pos={[-0.27, 0, 0]} color={p.sombra} bisel={0.05} />
                <Tobera r={W * 0.38} l={0.75} y={-H * 0.15} z={W * 0.5} p={p} llama={1.5} />
                <Tobera r={W * 0.38} l={0.75} y={-H * 0.15} z={-W * 0.5} p={p} llama={1.5} />
                <Tobera r={W * 0.3} l={0.9} y={H * 0.5} z={0} p={p} llama={1.8} />
                {[-1, 1].map((s) => (
                    <Bloque key={s} tam={[0.7, 0.04, 0.3]} pos={[-0.4, -H * 0.8, s * W * 0.7]} rot={[s * 0.3, 0, 0]} color={p.acento} bisel={0.01} />
                ))}
            </group>
        );
    }
    return (
        <group>
            <Collar clase={clase} chasis={chasis} lado={-1} color={p.sombra} />
            <Revol perfil={[[-0.1, W * 0.9], [-0.3, W * 0.72]]} lados={8} escala={[1, H / W, 1]} color={p.sombra} />
            <Tobera r={W * 0.6} l={0.8} y={0} p={p} llama={1.2} />
            {[-1, 1].map((s) => (
                <Bloque key={s} tam={[0.5, 0.04, 0.3]} pos={[-0.3, 0, s * W * 0.95]} rot={[s * 0.5, 0, 0]} color={p.cuerpo} bisel={0.01} />
            ))}
        </group>
    );
}

// ---------- ALAS: un par, una a cada lado del chasis ----------
const FORMAS = {
    exploradora: [[0.7, 0], [-0.9, 0], [-1.45, 2.0], [-1.05, 2.05], [0.1, 0.5]],
    carga: [[0.85, 0], [-1.05, 0], [-1.05, 1.1], [-0.2, 1.2], [0.35, 1.05]],
    combate: [[0.4, 0], [-1.2, 0], [-1.6, 1.9], [-1.0, 1.7], [-0.45, 0.85], [0.8, 0.5]],
};

function Ala({ clase, lado }) {
    const p = PALETA[clase];
    const geo = useMemo(() => {
        const forma = new THREE.Shape();
        FORMAS[clase].forEach(([x, y], i) => (i === 0 ? forma.moveTo(x, y) : forma.lineTo(x, y)));
        forma.closePath();
        const g = new THREE.ExtrudeGeometry(forma, { depth: clase === "carga" ? 0.14 : 0.06, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1 });
        g.translate(0, 0, -0.04);
        return g;
    }, [clase]);
    const f = FORMAS[clase];
    const punta = f[2];

    return (
        <group scale={[1, 1, lado]}>
            <mesh geometry={geo} rotation={[Math.PI / 2, 0, 0]}>
                <Mat color={p.cuerpo} metal={0.25} side={THREE.DoubleSide} />
            </mesh>
            {/* borde de ataque */}
            <Bloque tam={[Math.hypot(f[3][0] - f[0][0], f[3][1] - f[0][1]) * 0.9, 0.035, 0.05]} pos={[(f[0][0] + f[2][0]) / 2, 0.06, (f[0][1] + f[2][1]) / 2]} rot={[0, -Math.atan2(f[2][1] - f[0][1], f[2][0] - f[0][0]) + Math.PI, 0]} color={p.acento} emisivo={p.acento} intensidad={0.7} bisel={0.01} />
            <Greebles pos={[-0.4, 0.06, punta[1] * 0.35]} tam={[1.0, punta[1] * 0.5]} n={6} seed={clase.length} color={p.sombra} alto={0.05} />
            {/* flaps y líneas de panel */}
            {[0.35, 0.65].map((k) => (
                <Bloque key={k} tam={[0.5, 0.02, 0.025]} pos={[-0.55 - k * 0.2, 0.06, punta[1] * k]} color={p.sombra} bisel={0.005} />
            ))}
            {clase === "carga" && (
                <group position={[punta[0] + 0.1, 0, punta[1] + 0.1]}>
                    <Revol perfil={[[-0.5, 0.2], [-0.35, 0.24], [0.35, 0.24], [0.55, 0.12]]} lados={8} color={p.sombra} metal={0.25} />
                    <Revol perfil={[[0.55, 0.12], [0.6, 0.12]]} lados={8} color={p.acento} emisivo={p.acento} intensidad={0.8} />
                    <Luz pos={[0.3, 0.26, 0]} color={p.acento} r={0.05} halo={0.45} />
                </group>
            )}
            {clase === "exploradora" && <Luz pos={[punta[0] + 0.3, 0.05, punta[1]]} color="#ff5a5a" r={0.045} halo={0.4} />}
            {clase === "combate" && (
                <>
                    {[0.55, 1.15].map((k) => (
                        <group key={k} position={[-0.2 - k * 0.3, -0.1, k]}>
                            <mesh rotation={[0, 0, -Math.PI / 2]}>
                                <cylinderGeometry args={[0.06, 0.06, 0.7, 16]} />
                                <Mat color={p.sombra} metal={0.3} />
                            </mesh>
                            <mesh position={[0.4, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
                                <coneGeometry args={[0.06, 0.16, 6]} />
                                <Mat color={p.acento} emisivo={p.acento} intensidad={0.6} />
                            </mesh>
                        </group>
                    ))}
                    <Luz pos={[punta[0] + 0.1, 0.05, punta[1]]} color="#ff7a1a" r={0.045} halo={0.4} />
                </>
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
export function Arma({ clase, chasis }) {
    const p = PALETA[clase];
    // La torreta se escala con el ancho del chasis: ni gigante sobre uno fino ni diminuta sobre uno ancho
    const k = CHASIS[chasis].ancho / 0.52;
    return (
        <group scale={k}>
            <ArmaModelo clase={clase} p={p} />
        </group>
    );
}

function ArmaModelo({ clase, p }) {
    if (clase === "carga") {
        return (
            <group>
                <mesh position={[0, 0.07, 0]}>
                    <cylinderGeometry args={[0.42, 0.46, 0.14, 16]} />
                    <Mat color={p.sombra} metal={0.3} />
                </mesh>
                <mesh position={[0, 0.3, 0]} scale={[1, 0.8, 1]}>
                    <icosahedronGeometry args={[0.36, 2]} />
                    <Mat color={p.cuerpo} metal={0.25} />
                </mesh>
                <Bloque tam={[0.4, 0.22, 0.5]} pos={[-0.3, 0.22, 0]} color={p.sombra} bisel={0.04} />
                {[-1, 1].map((s) => (
                    <group key={s}>
                        <mesh position={[0.62, 0.32, s * 0.16]} rotation={[0, 0, -Math.PI / 2]}>
                            <cylinderGeometry args={[0.065, 0.075, 0.95, 16]} />
                            <Mat color={p.sombra} metal={0.7} />
                        </mesh>
                        <mesh position={[1.12, 0.32, s * 0.16]} rotation={[0, 0, -Math.PI / 2]}>
                            <cylinderGeometry args={[0.1, 0.1, 0.14, 16]} />
                            <Mat color="#2b3441" metal={0.7} />
                        </mesh>
                    </group>
                ))}
                <Luz pos={[0, 0.58, 0]} color={p.acento} r={0.05} halo={0.5} />
            </group>
        );
    }
    if (clase === "combate") {
        return (
            <group>
                <Bloque tam={[1.1, 0.26, 0.4]} pos={[0, 0.13, 0]} color={p.sombra} bisel={0.05} />
                <Bloque tam={[0.55, 0.14, 0.26]} pos={[-0.15, 0.32, 0]} color={p.cuerpo} bisel={0.03} />
                <Bloque tam={[0.9, 0.03, 0.12]} pos={[0.1, 0.27, 0]} color={p.acento} emisivo={p.acento} intensidad={1} bisel={0.01} />
                <mesh position={[1.2, 0.16, 0]} rotation={[0, 0, -Math.PI / 2]}>
                    <cylinderGeometry args={[0.085, 0.1, 2.0, 16]} />
                    <Mat color={p.cuerpo} metal={0.7} />
                </mesh>
                {[0.6, 1.0, 1.4].map((x) => (
                    <mesh key={x} position={[x, 0.16, 0]} rotation={[0, 0, -Math.PI / 2]}>
                        <cylinderGeometry args={[0.135, 0.135, 0.07, 16]} />
                        <Mat color={p.acento} emisivo={p.acento} intensidad={0.9} />
                    </mesh>
                ))}
                <Revol perfil={[[2.15, 0.12], [2.3, 0.15], [2.4, 0.12]]} lados={8} pos={[0, 0.16, 0]} color="#2b3441" metal={0.7} />
                <Luz pos={[2.4, 0.16, 0]} color={p.llama} r={0.05} halo={0.6} />
            </group>
        );
    }
    return (
        <group>
            <Bloque tam={[0.5, 0.14, 0.3]} pos={[-0.05, 0.07, 0]} color={p.sombra} bisel={0.03} />
            <mesh position={[0, 0.2, 0]}>
                <sphereGeometry args={[0.17, 16, 12]} />
                <Mat color={p.cuerpo} metal={0.25} />
            </mesh>
            {[-1, 1].map((s) => (
                <mesh key={s} position={[0.6, 0.22, s * 0.09]} rotation={[0, 0, -Math.PI / 2]}>
                    <cylinderGeometry args={[0.035, 0.05, 1.0, 16]} />
                    <Mat color={p.cuerpo} metal={0.3} />
                </mesh>
            ))}
            <Bloque tam={[0.12, 0.05, 0.28]} pos={[0.3, 0.22, 0]} color={p.acento} emisivo={p.acento} intensidad={0.9} bisel={0.01} />
            <Luz pos={[1.12, 0.22, 0.09]} color={p.cristal} r={0.04} halo={0.4} />
            <Luz pos={[1.12, 0.22, -0.09]} color={p.cristal} r={0.04} halo={0.4} />
        </group>
    );
}
