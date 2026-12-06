// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Escena 3D de la nave con react-three-fiber. Recibe la nave por props (la lee Visor3D del contexto).
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls, PerformanceMonitor, Stars } from "@react-three/drei";
import { Bloom, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { anclasDe, medidasDe, ENTRADA } from "./anclas.js";
import Fusionar from "./Fusionar.jsx";
import { Chasis, Casco, Motor, Alas, Arma } from "./Piezas3D.jsx";

const GHOST = { chasis: [3, 1.1, 1.1], casco: [0.9, 0.7, 0.7], motor: [0.9, 0.7, 0.7], alas: [1.2, 0.1, 1.6], arma: [0.9, 0.35, 0.5] };

// La pieza llega desde su lado y encaja en su anclaje
function Encaje({ categoria, posicion, children }) {
    const ref = useRef();
    const t0 = useRef(null);
    useFrame(({ clock }) => {
        if (!ref.current) return;
        if (t0.current === null) t0.current = clock.elapsedTime;
        const k = Math.min((clock.elapsedTime - t0.current) / 0.55, 1);
        const suave = 1 - Math.pow(1 - k, 3);
        const [ex, ey, ez] = ENTRADA[categoria];
        ref.current.position.set(posicion[0] + ex * (1 - suave), posicion[1] + ey * (1 - suave), posicion[2] + ez * (1 - suave));
        ref.current.scale.setScalar(1 + 0.25 * (1 - suave));
    });
    return <group ref={ref}>{children}</group>;
}

// Hueco vacío: marca dónde va la pieza y se enciende cuando arrastras una de esa categoría
function Hueco({ categoria, posicion, activo }) {
    const ref = useRef();
    useFrame(({ clock }) => {
        if (ref.current) ref.current.material.opacity = activo ? 0.35 + Math.sin(clock.elapsedTime * 6) * 0.15 : 0.12;
    });
    const [x, y, z] = posicion;
    const desplazar = categoria === "arma" ? 0.17 : 0;
    return (
        <mesh ref={ref} position={[x, y + desplazar, z]}>
            <boxGeometry args={GHOST[categoria]} />
            <meshBasicMaterial color={activo ? "#61dafb" : "#4a90b8"} transparent opacity={0.12} depthWrite={false} />
        </mesh>
    );
}

function Nave({ nave, arrastrando, sombras }) {
    const anclas = anclasDe(nave);
    const grupo = useRef();
    // Marca todas las mallas para proyectar y recibir sombras (se repite al cambiar piezas)
    useLayoutEffect(() => {
        grupo.current?.traverse((o) => {
            if (o.isMesh) {
                o.castShadow = sombras;
                o.receiveShadow = sombras;
            }
        });
    });
    const { chasis: dChasis } = { chasis: nave.chasis?.clase ?? "exploradora" };

    const piezas = {
        chasis: nave.chasis && <Chasis clase={nave.chasis.clase} />,
        casco: nave.casco && <Casco clase={nave.casco.clase} chasis={dChasis} />,
        motor: nave.motor && <Motor clase={nave.motor.clase} chasis={dChasis} />,
        alas: nave.alas && <Alas clase={nave.alas.clase} chasis={dChasis} />,
        arma: nave.arma && <Arma clase={nave.arma.clase} chasis={dChasis} />,
    };

    return (
        <group ref={grupo}>
            {Object.keys(piezas).map((cat) =>
                nave[cat] ? (
                    <Encaje key={nave[cat].id} categoria={cat} posicion={anclas[cat]}>
                        <Fusionar>{piezas[cat]}</Fusionar>
                    </Encaje>
                ) : (
                    <Hueco key={cat} categoria={cat} posicion={anclas[cat]} activo={arrastrando === cat} />
                ),
            )}
        </group>
    );
}

let texSombra;
function sombraBlanda() {
    if (!texSombra) {
        const c = document.createElement("canvas");
        c.width = c.height = 128;
        const g = c.getContext("2d");
        const d = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        d.addColorStop(0, "rgba(0,0,0,0.75)");
        d.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = d;
        g.fillRect(0, 0, 128, 128);
        texSombra = new THREE.CanvasTexture(c);
    }
    return texSombra;
}

// Plataforma de hangar: disco hexagonal, anillos con luces y sombra blanda bajo la nave
function Plataforma({ y, largo }) {
    const luces = useRef();
    useFrame(({ clock }) => {
        if (luces.current) luces.current.rotation.y = clock.elapsedTime * 0.25;
    });
    return (
        <group position={[0, y, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} receiveShadow>
                <circleGeometry args={[3.6, 6]} />
                <meshStandardMaterial color="#0d2236" roughness={0.55} metalness={0.6} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
                <ringGeometry args={[3.0, 3.25, 6]} />
                <meshBasicMaterial color="#2aa3d6" />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
                <ringGeometry args={[1.8, 1.86, 6]} />
                <meshBasicMaterial color="#1c5c86" />
            </mesh>
            <mesh position={[0, -0.07, 0]}>
                <cylinderGeometry args={[3.75, 3.9, 0.12, 6]} />
                <meshStandardMaterial color="#13304a" roughness={0.5} metalness={0.7} />
            </mesh>
            <group ref={luces}>
                {Array.from({ length: 6 }, (_, i) => {
                    const a = (i / 6) * Math.PI * 2;
                    return (
                        <mesh key={i} position={[Math.cos(a) * 3.62, 0.06, Math.sin(a) * 3.62]}>
                            <icosahedronGeometry args={[0.09, 0]} />
                            <meshBasicMaterial color={i % 2 ? "#ffb347" : "#61dafb"} />
                        </mesh>
                    );
                })}
            </group>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} scale={[largo * 0.62, 1.7, 1]}>
                <planeGeometry args={[2.4, 1.6]} />
                <meshBasicMaterial map={sombraBlanda()} transparent depthWrite={false} />
            </mesh>
        </group>
    );
}

// Fondo: degradado de nebulosa, estrellas y un planeta low poly a lo lejos
function Fondo() {
    const geo = useMemo(() => {
        const g = new THREE.SphereGeometry(60, 16, 12);
        const col = [];
        const arriba = new THREE.Color("#100a2c");
        const medio = new THREE.Color("#050d20");
        const abajo = new THREE.Color("#02050b");
        const pos = g.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const t = pos.getY(i) / 60;
            const c = t > 0 ? medio.clone().lerp(arriba, t) : medio.clone().lerp(abajo, -t);
            col.push(c.r, c.g, c.b);
        }
        g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
        return g;
    }, []);
    return (
        <group>
            <mesh geometry={geo}>
                <meshBasicMaterial vertexColors side={THREE.BackSide} fog={false} />
            </mesh>
            <Stars radius={50} depth={25} count={900} factor={3.2} fade speed={0.4} />
            <group position={[-16, 9, -26]}>
                <mesh>
                    <icosahedronGeometry args={[5, 1]} />
                    <meshStandardMaterial color="#6a3fb5" flatShading roughness={0.9} emissive="#2a1260" emissiveIntensity={0.5} />
                </mesh>
                <mesh rotation={[1.2, 0.2, 0.3]}>
                    <ringGeometry args={[7, 9.5, 24]} />
                    <meshBasicMaterial color="#b38cff" transparent opacity={0.35} side={THREE.DoubleSide} />
                </mesh>
            </group>
        </group>
    );
}

// Calidad: 2 = sombras + bloom, 1 = solo sombras, 0 = básica. En "auto" baja sola si los cuadros por segundo caen.
const NIVELES = { alta: 2, media: 1, baja: 0 };

function Escena3D({ nave, arrastrando, calidad = "auto" }) {
    const { alto, largo } = medidasDe(nave);
    const [auto, setAuto] = useState(2);
    const nivel = calidad === "auto" ? auto : NIVELES[calidad];

    return (
        <Canvas
            shadows={nivel >= 1 ? "percentage" : false}
            dpr={nivel >= 2 ? [1, 1.75] : [1, 1.25]}
            camera={{ position: [6.2, 3.2, 7.4], fov: 36 }}
            gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }}
        >
            <PerformanceMonitor flipflops={2} onDecline={() => setAuto((n) => Math.max(0, n - 1))} />
            <fog attach="fog" args={["#07122a", 16, 44]} />
            <hemisphereLight args={["#cfeaff", "#2a1a4a", 0.35]} />
            <directionalLight
                position={[5, 8, 4]}
                intensity={2.6}
                color="#ffffff"
                castShadow={nivel >= 1}
                shadow-mapSize={[1024, 1024]}
                shadow-camera-left={-6}
                shadow-camera-right={6}
                shadow-camera-top={6}
                shadow-camera-bottom={-6}
                shadow-camera-near={1}
                shadow-camera-far={24}
                shadow-bias={-0.0002}
                shadow-normalBias={0.03}
            />
            <directionalLight position={[-6, 3, -5]} intensity={1.4} color="#5ac8ff" />
            <Environment resolution={256} frames={1} environmentIntensity={1.25}>
                <Lightformer form="rect" intensity={2.4} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 8, 1]} />
                <Lightformer form="rect" intensity={1.6} color="#5ac8ff" position={[-7, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} />
                <Lightformer form="rect" intensity={1.4} color="#ff9a5a" position={[7, 1, -4]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} />
                <Lightformer form="ring" intensity={1.2} color="#b38cff" position={[0, 2, -8]} scale={5} />
            </Environment>
            <Fondo />
            <Plataforma y={-(alto + 0.35) * 1.2} largo={largo} />
            <group scale={1.3}>
                <Nave nave={nave} arrastrando={arrastrando} sombras={nivel >= 1} />
            </group>
            <OrbitControls makeDefault enablePan={false} minDistance={4.5} maxDistance={14} maxPolarAngle={Math.PI * 0.55} autoRotate autoRotateSpeed={0.7} enableDamping />
            {nivel >= 2 && (
                <EffectComposer multisampling={4}>
                    <Bloom mipmapBlur intensity={0.55} luminanceThreshold={0.92} luminanceSmoothing={0.15} />
                    <ToneMapping />
                </EffectComposer>
            )}
        </Canvas>
    );
}

export default Escena3D;
