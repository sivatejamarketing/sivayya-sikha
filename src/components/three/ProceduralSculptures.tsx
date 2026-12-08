import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import type { ProceduralModelType } from '../../data/models3d';
import type { ProceduralTextureSet } from './proceduralTextures';

interface ProceduralSculptureProps {
  type: ProceduralModelType;
  textures: ProceduralTextureSet;
}

/**
 * Shared Museum Pedestal sitting flush on y = 0.
 * Top mounting surface sits at y = 0.42.
 */
function MuseumPlinth({ plinthMap }: { plinthMap: THREE.CanvasTexture }) {
  return (
    <group position={[0, 0, 0]}>
      {/* Lower stepped basalt plinth */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.16, 1.45]} />
        <meshStandardMaterial
          map={plinthMap}
          color="#23211F"
          roughness={0.82}
          metalness={0.08}
        />
      </mesh>
      {/* Upper honed gallery pedestal block */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.24, 1.18]} />
        <meshStandardMaterial
          map={plinthMap}
          color="#1B1917"
          roughness={0.58}
          metalness={0.12}
        />
      </mesh>
      {/* Antique gold gallery inlay trim */}
      <mesh position={[0, 0.405, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.018, 1.2]} />
        <meshPhysicalMaterial
          color="#B69A70"
          metalness={0.92}
          roughness={0.24}
          clearcoat={0.2}
        />
      </mesh>
      {/* Engraved museum brass nameplate */}
      <mesh position={[0, 0.27, 0.595]} castShadow>
        <boxGeometry args={[0.36, 0.09, 0.014]} />
        <meshPhysicalMaterial
          color="#B69A70"
          metalness={0.94}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}

/**
 * 1. Veil of Quietude — Sculpted Carrara Marble Neoclassical Draped Form (Multi-part Group)
 */
function MarbleTorsoSculpture({ textures }: { textures: ProceduralTextureSet }) {
  const { torsoGeo, drapeRibbonGeo, crestGeo } = useMemo(() => {
    // Organic sculpted neoclassical silhouette with flowing drapery ridges
    const points: THREE.Vector2[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = t * 1.95;
      let r = 0.28;
      if (t < 0.12) {
        r = 0.36 - t * 0.7;
      } else if (t < 0.48) {
        r = 0.27 + Math.sin((t - 0.12) * Math.PI * 1.8) * 0.08;
      } else if (t < 0.74) {
        r = 0.24 + Math.sin((t - 0.48) * Math.PI) * 0.16;
      } else if (t < 0.86) {
        r = 0.31 - (t - 0.74) * 1.45;
      } else {
        r = 0.14 + Math.sin(((t - 0.86) / 0.14) * Math.PI) * 0.085;
      }
      points.push(new THREE.Vector2(Math.max(0.02, r), y));
    }
    const torso = new THREE.LatheGeometry(points, 64);

    // Sculpt soft asymmetric drapery fluting along the torso vertices
    const pos = torso.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const angle = Math.atan2(z, x);
      const twist = y * 1.35;
      const fold =
        Math.sin(angle * 5 + twist) * 0.022 * Math.sin((y / 1.95) * Math.PI) +
        Math.cos(angle * 3 - twist * 0.6) * 0.015;
      const swayX = Math.sin(y * 1.55) * 0.055;
      pos.setXYZ(i, x + Math.cos(angle) * fold + swayX, y, z + Math.sin(angle) * fold);
    }
    torso.computeVertexNormals();

    // Sweeping sculpted marble drapery scarf curve
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.24, 0.18, 0.2),
      new THREE.Vector3(0.28, 0.68, 0.25),
      new THREE.Vector3(0.34, 1.28, -0.05),
      new THREE.Vector3(-0.08, 1.56, -0.22),
      new THREE.Vector3(-0.26, 1.24, 0.14),
    ]);
    const ribbon = new THREE.TubeGeometry(curve, 64, 0.055, 16, false);

    // Minimalist neoclassical brow crest ring
    const crest = new THREE.TorusGeometry(0.15, 0.018, 16, 48);

    return { torsoGeo: torso, drapeRibbonGeo: ribbon, crestGeo: crest };
  }, []);

  useEffect(() => {
    return () => {
      torsoGeo.dispose();
      drapeRibbonGeo.dispose();
      crestGeo.dispose();
    };
  }, [torsoGeo, drapeRibbonGeo, crestGeo]);

  return (
    <group position={[0, 0.42, 0]}>
      {/* Carved marble plinth cushion */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.46, 0.1, 48]} />
        <meshPhysicalMaterial
          map={textures.marbleMap}
          bumpMap={textures.marbleBump}
          bumpScale={0.008}
          color="#EFECE4"
          roughness={0.34}
          metalness={0.02}
          clearcoat={0.25}
          clearcoatRoughness={0.35}
        />
      </mesh>
      {/* Brass mounting ring */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.39, 0.4, 0.025, 48]} />
        <meshPhysicalMaterial color="#B69A70" metalness={0.92} roughness={0.22} />
      </mesh>
      {/* Primary sculpted marble figurative form */}
      <mesh geometry={torsoGeo} position={[0, 0.11, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={textures.marbleMap}
          bumpMap={textures.marbleBump}
          bumpScale={0.012}
          color="#F5F2EB"
          roughness={0.28}
          metalness={0.01}
          clearcoat={0.35}
          clearcoatRoughness={0.28}
        />
      </mesh>
      {/* Flowing marble drapery sash */}
      <mesh geometry={drapeRibbonGeo} position={[0, 0.11, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={textures.marbleMap}
          color="#EDE8DF"
          roughness={0.38}
          metalness={0.02}
          clearcoat={0.18}
        />
      </mesh>
      {/* Subtle antique gold sculptural crown halo */}
      <mesh
        geometry={crestGeo}
        position={[0.04, 1.88, 0.02]}
        rotation={[Math.PI * 0.42, 0.25, 0.1]}
        castShadow
      >
        <meshPhysicalMaterial color="#B69A70" metalness={0.95} roughness={0.18} />
      </mesh>
    </group>
  );
}

/**
 * 2. Ascending Flame — Multi-Ribbon Lost-Wax Cast Bronze & Gold Sculpture
 */
function BronzeFlameSculpture({ textures }: { textures: ProceduralTextureSet }) {
  const { ribbonA, ribbonB, ribbonC, coreSpire } = useMemo(() => {
    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, 0.08, 0.12),
      new THREE.Vector3(-0.28, 0.55, 0.22),
      new THREE.Vector3(0.16, 1.05, 0.18),
      new THREE.Vector3(0.24, 1.52, -0.06),
      new THREE.Vector3(-0.04, 1.98, 0.04),
      new THREE.Vector3(0.14, 2.24, 0.08),
    ]);
    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.2, 0.08, -0.1),
      new THREE.Vector3(0.3, 0.58, -0.18),
      new THREE.Vector3(-0.14, 1.12, -0.16),
      new THREE.Vector3(-0.26, 1.56, 0.1),
      new THREE.Vector3(0.06, 2.02, -0.02),
    ]);
    const curveC = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.1, 0.0),
      new THREE.Vector3(0.12, 0.72, -0.12),
      new THREE.Vector3(-0.12, 1.32, 0.1),
      new THREE.Vector3(0.04, 1.88, 0.0),
    ]);

    const spirePoints = [
      new THREE.Vector2(0.28, 0.0),
      new THREE.Vector2(0.18, 0.14),
      new THREE.Vector2(0.11, 0.55),
      new THREE.Vector2(0.08, 1.1),
      new THREE.Vector2(0.045, 1.65),
      new THREE.Vector2(0.015, 2.05),
    ];

    return {
      ribbonA: new THREE.TubeGeometry(curveA, 72, 0.075, 20, false),
      ribbonB: new THREE.TubeGeometry(curveB, 72, 0.062, 20, false),
      ribbonC: new THREE.TubeGeometry(curveC, 56, 0.032, 16, false),
      coreSpire: new THREE.LatheGeometry(spirePoints, 32),
    };
  }, []);

  useEffect(() => {
    return () => {
      ribbonA.dispose();
      ribbonB.dispose();
      ribbonC.dispose();
      coreSpire.dispose();
    };
  }, [ribbonA, ribbonB, ribbonC, coreSpire]);

  return (
    <group position={[0, 0.42, 0]}>
      {/* Natural rough slate sub-base */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.08, 0.92]} />
        <meshStandardMaterial
          map={textures.plinthMap}
          color="#262422"
          roughness={0.86}
          metalness={0.06}
        />
      </mesh>
      {/* Cast bronze mounting collar */}
      <mesh position={[0, 0.11, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.34, 0.07, 36]} />
        <meshPhysicalMaterial
          map={textures.bronzeMap}
          bumpMap={textures.bronzeBump}
          bumpScale={0.018}
          color="#5C4432"
          metalness={0.88}
          roughness={0.34}
        />
      </mesh>
      {/* Primary cast bronze ascending ribbon */}
      <mesh geometry={ribbonA} position={[0, 0.08, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={textures.bronzeMap}
          bumpMap={textures.bronzeBump}
          bumpScale={0.022}
          color="#6B503B"
          metalness={0.9}
          roughness={0.28}
          clearcoat={0.25}
        />
      </mesh>
      {/* Secondary bronze counter-ribbon */}
      <mesh geometry={ribbonB} position={[0, 0.08, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={textures.bronzeMap}
          bumpMap={textures.bronzeBump}
          bumpScale={0.02}
          color="#533D2E"
          metalness={0.86}
          roughness={0.38}
        />
      </mesh>
      {/* Inner burnished antique gold filament */}
      <mesh geometry={ribbonC} position={[0, 0.08, 0]} castShadow>
        <meshPhysicalMaterial
          color="#C9AF82"
          metalness={0.96}
          roughness={0.16}
          clearcoat={0.4}
        />
      </mesh>
      {/* Sculpted bronze core spire */}
      <mesh geometry={coreSpire} position={[0, 0.08, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={textures.bronzeMap}
          color="#4A3628"
          metalness={0.85}
          roughness={0.42}
        />
      </mesh>
      {/* Golden apex orb */}
      <mesh position={[0.14, 2.33, 0.08]} castShadow>
        <octahedronGeometry args={[0.075, 2]} />
        <meshPhysicalMaterial color="#D4BA8E" metalness={0.96} roughness={0.14} />
      </mesh>
    </group>
  );
}

/**
 * 3. Monolith of the Void — Carved Architectural Stone Slab with Elliptical Aperture & Flutes
 */
function StoneMonolithSculpture({ textures }: { textures: ProceduralTextureSet }) {
  const { monolithGeo, innerRingGeo } = useMemo(() => {
    // Tapered monolithic stone shape with central oval void
    const shape = new THREE.Shape();
    shape.moveTo(-0.46, 0);
    shape.lineTo(0.46, 0);
    shape.quadraticCurveTo(0.56, 0.95, 0.44, 1.92);
    shape.lineTo(-0.44, 1.92);
    shape.quadraticCurveTo(-0.56, 0.95, -0.46, 0);

    const hole = new THREE.Path();
    hole.absellipse(0, 1.0, 0.24, 0.38, 0, Math.PI * 2, false, 0);
    shape.holes.push(hole);

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 5,
      curveSegments: 40,
    });
    extrude.translate(0, 0, -0.17);
    extrude.computeVertexNormals();

    // Subtle antique gold elliptical inset line inside the carved void
    const ringCurvePoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      ringCurvePoints.push(new THREE.Vector3(Math.cos(a) * 0.245, 1.0 + Math.sin(a) * 0.385, 0));
    }
    const ringCurve = new THREE.CatmullRomCurve3(ringCurvePoints, true);
    const ring = new THREE.TubeGeometry(ringCurve, 64, 0.012, 12, true);

    return { monolithGeo: extrude, innerRingGeo: ring };
  }, []);

  useEffect(() => {
    return () => {
      monolithGeo.dispose();
      innerRingGeo.dispose();
    };
  }, [monolithGeo, innerRingGeo]);

  const fluteOffsets = [-0.36, -0.27, 0.27, 0.36];

  return (
    <group position={[0, 0.42, 0]}>
      {/* Primary carved sandstone & basalt monolith */}
      <mesh geometry={monolithGeo} position={[0, 0.04, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          map={textures.stoneMap}
          bumpMap={textures.stoneBump}
          bumpScale={0.032}
          color="#C2AA89"
          roughness={0.86}
          metalness={0.04}
        />
      </mesh>
      {/* Rhythmic carved architectural basalt side flutes */}
      {fluteOffsets.map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 1.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.045, 1.82, 0.46]} />
          <meshStandardMaterial
            map={textures.plinthMap}
            bumpMap={textures.stoneBump}
            bumpScale={0.02}
            color="#35302B"
            roughness={0.78}
            metalness={0.08}
          />
        </mesh>
      ))}
      {/* Burnished gold aperture reveal ring */}
      <mesh geometry={innerRingGeo} position={[0, 0.04, 0]} castShadow>
        <meshPhysicalMaterial color="#B69A70" metalness={0.94} roughness={0.22} />
      </mesh>
    </group>
  );
}

/**
 * 4. Sanctum Lotus Pillar — Classical Heritage Temple Bronze Sculpture with Instanced Lotus Petals
 */
function HeritageChaliceSculpture({ textures }: { textures: ProceduralTextureSet }) {
  const petalMeshRef = useRef<THREE.InstancedMesh>(null);

  const { columnGeo, petalGeo } = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.4, 0.14),
      new THREE.Vector2(0.32, 0.22),
      new THREE.Vector2(0.24, 0.34),
      new THREE.Vector2(0.28, 0.56),
      new THREE.Vector2(0.18, 0.82),
      new THREE.Vector2(0.22, 1.1),
      new THREE.Vector2(0.34, 1.38),
      new THREE.Vector2(0.26, 1.56),
      new THREE.Vector2(0.12, 1.74),
      new THREE.Vector2(0.18, 1.9),
      new THREE.Vector2(0.06, 2.08),
      new THREE.Vector2(0.01, 2.22),
    ];
    const col = new THREE.LatheGeometry(pts, 48);

    // Sculpted single lotus petal profile
    const petalShape = new THREE.Shape();
    petalShape.moveTo(0, 0);
    petalShape.quadraticCurveTo(0.11, 0.14, 0.06, 0.34);
    petalShape.quadraticCurveTo(0, 0.44, 0, 0.46);
    petalShape.quadraticCurveTo(0, 0.44, -0.06, 0.34);
    petalShape.quadraticCurveTo(-0.11, 0.14, 0, 0);

    const petal = new THREE.ExtrudeGeometry(petalShape, {
      depth: 0.024,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    });
    petal.computeVertexNormals();

    return { columnGeo: col, petalGeo: petal };
  }, []);

  useEffect(() => {
    return () => {
      columnGeo.dispose();
      petalGeo.dispose();
    };
  }, [columnGeo, petalGeo]);

  // Populate 12 lower + 12 upper radial lotus petals via InstancedMesh
  useEffect(() => {
    const mesh = petalMeshRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    let idx = 0;
    // Lower lotus crown
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 0.34;
      dummy.position.set(Math.cos(angle) * radius, 0.24, Math.sin(angle) * radius);
      dummy.rotation.set(0.38, -angle + Math.PI / 2, 0);
      dummy.scale.setScalar(0.95);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      color.set(i % 2 === 0 ? '#9E8258' : '#7C6242');
      mesh.setColorAt(idx, color);
      idx++;
    }
    // Upper kalasha lotus crown
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2 + Math.PI / 12;
      const radius = 0.27;
      dummy.position.set(Math.cos(angle) * radius, 1.32, Math.sin(angle) * radius);
      dummy.rotation.set(0.52, -angle + Math.PI / 2, 0);
      dummy.scale.setScalar(0.76);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      color.set(i % 2 === 0 ? '#B69A70' : '#8A6F4B');
      mesh.setColorAt(idx, color);
      idx++;
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, []);

  return (
    <group position={[0, 0.42, 0]}>
      {/* Main carved temple bronze column */}
      <mesh geometry={columnGeo} position={[0, 0.02, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={textures.bronzeMap}
          bumpMap={textures.bronzeBump}
          bumpScale={0.02}
          color="#5E4B38"
          metalness={0.86}
          roughness={0.34}
        />
      </mesh>
      {/* Instanced radial lotus petals */}
      <instancedMesh
        ref={petalMeshRef}
        args={[petalGeo, undefined, 24]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          metalness={0.9}
          roughness={0.28}
          clearcoat={0.2}
        />
      </instancedMesh>
      {/* Three chased antique-gold rings */}
      {[0.24, 0.82, 1.56].map((yPos, i) => (
        <mesh key={i} position={[0, yPos, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[i === 0 ? 0.33 : i === 1 ? 0.2 : 0.27, 0.022, 16, 48]} />
          <meshPhysicalMaterial color="#C8AE82" metalness={0.95} roughness={0.18} />
        </mesh>
      ))}
    </group>
  );
}

export default function ProceduralSculpture({ type, textures }: ProceduralSculptureProps) {
  return (
    <group>
      <MuseumPlinth plinthMap={textures.plinthMap} />
      {type === 'marble-torso' && <MarbleTorsoSculpture textures={textures} />}
      {type === 'bronze-flame' && <BronzeFlameSculpture textures={textures} />}
      {type === 'stone-monolith' && <StoneMonolithSculpture textures={textures} />}
      {type === 'heritage-chalice' && <HeritageChaliceSculpture textures={textures} />}
    </group>
  );
}
