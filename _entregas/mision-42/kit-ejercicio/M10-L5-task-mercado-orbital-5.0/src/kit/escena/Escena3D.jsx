// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Escena 3D de la nave con react-three-fiber. Recibe la nave por props (la lee Visor3D del contexto).
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { anclasDe, medidasDe, ENTRADA } from "./anclas.js";
import { Chasis, Casco, Motor, Alas, Arma } from "./Piezas3D.jsx";

const GHOST = { chasis: [3, 1.1, 1.1], casco: [0.9, 0.7, 0.7], motor: [0.9, 0.7, 0.7], alas: [1.2, 0.1, 1.6], arma: [0.9, 0.35, 0.5] };

// La pieza llega desde su lado y encaja en su anclaje
function Encaje({ categoria, posicion, children }) {
    const ref = useRef();
    const t0 = useRef(null);
    useFrame(({ clock }) => {
        if (!ref.current) return;
        if (t0.current === null) t0.current = clock.getElapsedTime();
        const k = Math.min((clock.getElapsedTime() - t0.current) / 0.55, 1);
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
        if (ref.current) ref.current.material.opacity = activo ? 0.35 + Math.sin(clock.getElapsedTime() * 6) * 0.15 : 0.12;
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

function Nave({ nave, arrastrando }) {
    const anclas = anclasDe(nave);
    const { chasis: dChasis } = { chasis: nave.chasis?.clase ?? "exploradora" };

    const piezas = {
        chasis: nave.chasis && <Chasis clase={nave.chasis.clase} />,
        casco: nave.casco && <Casco clase={nave.casco.clase} chasis={dChasis} />,
        motor: nave.motor && <Motor clase={nave.motor.clase} chasis={dChasis} />,
        alas: nave.alas && <Alas clase={nave.alas.clase} chasis={dChasis} />,
        arma: nave.arma && <Arma clase={nave.arma.clase} />,
    };

    return (
        <group>
            {Object.keys(piezas).map((cat) =>
                nave[cat] ? (
                    <Encaje key={nave[cat].id} categoria={cat} posicion={anclas[cat]}>
                        {piezas[cat]}
                    </Encaje>
                ) : (
                    <Hueco key={cat} categoria={cat} posicion={anclas[cat]} activo={arrastrando === cat} />
                ),
            )}
        </group>
    );
}

function Plataforma({ y }) {
    return (
        <group position={[0, y, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[3.4, 3.55, 48]} />
                <meshBasicMaterial color="#2a6288" />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
                <circleGeometry args={[3.4, 48]} />
                <meshBasicMaterial color="#0b1c2e" />
            </mesh>
            <gridHelper args={[6.4, 16, "#1f4d6b", "#14344d"]} position={[0, 0.01, 0]} />
        </group>
    );
}

function Escena3D({ nave, arrastrando }) {
    const { alto } = medidasDe(nave);
    return (
        <Canvas dpr={[1, 1.5]} camera={{ position: [5.0, 2.7, 6.0], fov: 36 }} gl={{ antialias: true }}>
            <color attach="background" args={["#060f1b"]} />
            <hemisphereLight args={["#bfe9ff", "#1a1030", 0.9]} />
            <directionalLight position={[4, 6, 3]} intensity={2.2} />
            <directionalLight position={[-5, 2, -4]} intensity={0.8} color="#ff9a5a" />
            <Stars radius={40} depth={20} count={700} factor={3} fade />
            <Plataforma y={-alto - 0.9} />
            <Nave nave={nave} arrastrando={arrastrando} />
            <OrbitControls enablePan={false} minDistance={4} maxDistance={13} maxPolarAngle={Math.PI * 0.55} autoRotate autoRotateSpeed={0.7} enableDamping />
        </Canvas>
    );
}

export default Escena3D;
