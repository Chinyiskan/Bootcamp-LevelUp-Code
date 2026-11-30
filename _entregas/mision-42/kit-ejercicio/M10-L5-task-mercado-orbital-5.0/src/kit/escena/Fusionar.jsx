// CÓDIGO DEL KIT: no es parte de los tickets, no hace falta tocarlo.
// Optimización: junta en una sola malla todas las partes estáticas de una pieza que comparten material.
// Una pieza pasa de ~60 llamadas de dibujo a unas 8, así que corre bien en PCs modestas.
// Las partes con otro tipo de material (llamas, brillos) se dejan como están porque se animan.
import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

function claveDe(m) {
    return [m.color.getHex(), m.emissive.getHex(), m.emissiveIntensity, m.metalness, m.roughness, m.clearcoat, m.roughnessMap ? 1 : 0, m.side].join("|");
}

function Fusionar({ children }) {
    const ref = useRef();

    useLayoutEffect(() => {
        const grupo = ref.current;
        if (!grupo) return;
        grupo.updateWorldMatrix(true, true);
        const inversa = new THREE.Matrix4().copy(grupo.matrixWorld).invert();

        const porClave = new Map();
        const originales = [];
        grupo.traverse((o) => {
            if (!o.isMesh || !o.visible || !o.material?.isMeshPhysicalMaterial || o.userData.fusionado) return;
            const rel = new THREE.Matrix4().multiplyMatrices(inversa, o.matrixWorld);
            const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(rel);
            ["uv1", "uv2", "color"].forEach((a) => g.deleteAttribute(a));
            const k = claveDe(o.material);
            if (!porClave.has(k)) porClave.set(k, { material: o.material, geos: [] });
            porClave.get(k).geos.push(g);
            originales.push(o);
        });

        const nuevas = [];
        porClave.forEach(({ material, geos }) => {
            const fusion = mergeGeometries(geos, false);
            geos.forEach((g) => g.dispose());
            if (!fusion) return;
            const malla = new THREE.Mesh(fusion, material);
            malla.userData.fusionado = true;
            grupo.add(malla);
            nuevas.push(malla);
        });
        originales.forEach((o) => (o.visible = false));

        return () => {
            nuevas.forEach((m) => {
                grupo.remove(m);
                m.geometry.dispose();
            });
            originales.forEach((o) => (o.visible = true));
        };
    }, []);

    return <group ref={ref}>{children}</group>;
}

export default Fusionar;
