import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const balloonColors = ['#ff75c3', '#b28aff', '#72c7ff', '#ffd2e7'];
const balloonProfile = [
  new THREE.Vector2(0, -0.56),
  new THREE.Vector2(0.13, -0.43),
  new THREE.Vector2(0.29, -0.2),
  new THREE.Vector2(0.42, 0.06),
  new THREE.Vector2(0.43, 0.28),
  new THREE.Vector2(0.35, 0.48),
  new THREE.Vector2(0.18, 0.62),
  new THREE.Vector2(0, 0.67),
];
const burstColors = ['#ffd4ea', '#ff83c9', '#bda2ff', '#82d6ff', '#fff1b8'];
const burstPieces = Array.from({ length: 10 }, (_, index) => index);
const heartShape = new THREE.Shape();
heartShape.moveTo(0, 0.11);
heartShape.bezierCurveTo(-0.49, 0.56, -0.78, 0.1, 0, -0.48);
heartShape.bezierCurveTo(0.78, 0.1, 0.49, 0.56, 0, 0.11);
const heartGeometry = new THREE.ShapeGeometry(heartShape);

function StarField() {
  const starsRef = useRef(null);
  const positions = useMemo(() => {
    const values = new Float32Array(180 * 3);
    for (let index = 0; index < 180; index += 1) {
      values[index * 3] = (Math.random() - 0.5) * 11;
      values[index * 3 + 1] = (Math.random() - 0.5) * 6;
      values[index * 3 + 2] = -2 - Math.random() * 4;
    }
    return values;
  }, []);

  useFrame((_, delta) => {
    if (starsRef.current) starsRef.current.rotation.z += delta * 0.006;
  });

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#d9cbff" size={0.035} transparent opacity={0.72} sizeAttenuation />
    </points>
  );
}

function FloatingHeart({ position, color, size, phase }) {
  const heartRef = useRef(null);

  useFrame(({ clock }) => {
    if (!heartRef.current) return;
    const time = clock.elapsedTime + phase;
    heartRef.current.position.y = position[1] + Math.sin(time * 0.65) * 0.12;
    heartRef.current.rotation.z = Math.sin(time * 0.35) * 0.12;
  });

  return (
    <mesh ref={heartRef} geometry={heartGeometry} position={position} scale={size}>
      <meshBasicMaterial color={color} transparent opacity={0.44} side={THREE.DoubleSide} />
    </mesh>
  );
}

function PopConfetti({ position }) {
  const piecesRef = useRef([]);
  const materialsRef = useRef([]);
  const startedAt = useRef(null);

  useFrame(({ clock }) => {
    if (startedAt.current === null) startedAt.current = clock.elapsedTime;
    const progress = Math.min((clock.elapsedTime - startedAt.current) / 0.62, 1);
    burstPieces.forEach((piece, index) => {
      const mesh = piecesRef.current[index];
      const material = materialsRef.current[index];
      if (!mesh || !material) return;

      const angle = (index / burstPieces.length) * Math.PI * 2;
      mesh.position.set(
        Math.cos(angle) * progress * 0.52,
        Math.sin(angle) * progress * 0.44 - progress * progress * 0.12,
        0.2,
      );
      mesh.rotation.z = progress * (index % 2 ? 5 : -5);
      mesh.scale.setScalar(0.075 * (1 - progress));
      material.opacity = 1 - progress;
    });
  });

  return (
    <group position={position}>
      {burstPieces.map((piece) => (
        <mesh key={piece} ref={(element) => { piecesRef.current[piece] = element; }}>
          <boxGeometry args={[1, 1, 0.2]} />
          <meshBasicMaterial
            ref={(material) => { materialsRef.current[piece] = material; }}
            color={burstColors[piece % burstColors.length]}
            depthWrite={false}
            opacity={0}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

function Balloon({ index, color, position, scale, popped, onPop }) {
  const balloonRef = useRef(null);
  const bodyMaterialRef = useRef(null);
  const poppedAt = useRef(null);
  const { gl } = useThree();
  const stringCurve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, -0.63, 0),
    new THREE.Vector3(-0.04, -0.82, 0),
    new THREE.Vector3(0.04, -1.08, 0),
    new THREE.Vector3(0, -1.31, 0),
  ]), []);

  useFrame(({ clock, delta }) => {
    const balloon = balloonRef.current;
    if (!balloon) return;

    if (popped) {
      if (poppedAt.current === null) poppedAt.current = clock.elapsedTime;
      const progress = Math.min((clock.elapsedTime - poppedAt.current) / 0.34, 1);
      balloon.scale.setScalar(scale * (1 - progress));
      balloon.position.y = position[1] - progress * 0.1;
      balloon.rotation.z += delta * 4;
      if (bodyMaterialRef.current) bodyMaterialRef.current.opacity = 1 - progress;
      if (progress === 1) balloon.visible = false;
      return;
    }

    const phase = clock.elapsedTime * 0.8 + index * 1.55;
    balloon.position.x = position[0] + Math.sin(phase * 0.7) * 0.08;
    balloon.position.y = position[1] + Math.sin(phase) * 0.14;
    balloon.rotation.z = Math.sin(phase * 0.45) * 0.075;
  });

  function pop(event) {
    event.stopPropagation();
    if (popped) return;
    gl.domElement.style.cursor = 'auto';
    onPop(index);
  }

  return (
    <>
      <group
        ref={balloonRef}
        position={position}
        scale={scale}
        onClick={pop}
        onPointerOut={() => { gl.domElement.style.cursor = 'auto'; }}
        onPointerOver={() => { if (!popped) gl.domElement.style.cursor = 'pointer'; }}
      >
        <mesh castShadow>
          <latheGeometry args={[balloonProfile, 36]} />
          <meshPhysicalMaterial
            ref={bodyMaterialRef}
            color={color}
            roughness={0.2}
            metalness={0.04}
            clearcoat={0.85}
            clearcoatRoughness={0.14}
            transparent
          />
        </mesh>
        <mesh position={[0.15, 0.24, 0.29]} rotation={[0, 0, -0.28]} scale={[0.07, 0.19, 0.025]}>
          <sphereGeometry args={[1, 14, 14]} />
          <meshBasicMaterial color="#fff6fd" transparent opacity={0.68} />
        </mesh>
        <mesh position={[0, -0.61, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.075, 0.14, 4]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
        <mesh>
          <tubeGeometry args={[stringCurve, 18, 0.008, 5, false]} />
          <meshStandardMaterial color="#e5d7f0" roughness={0.55} />
        </mesh>
      </group>
      {popped && <PopConfetti position={position} />}
    </>
  );
}

function BalloonField({ popped, onPop }) {
  const { camera, size } = useThree();
  const aspect = size.width / size.height || 1;
  const wide = aspect > 1.25;
  const positions = wide
    ? [
      [-3.05, 0.12, 0, 1],
      [-1.02, -0.12, 0.2, 1.02],
      [1.02, 0.08, 0, 0.96],
      [3.05, -0.13, 0.15, 1.03],
    ]
    : [
      [-1.2, 0.93, 0, 0.92],
      [1.2, 0.93, 0.15, 0.92],
      [-1.2, -0.92, 0, 0.92],
      [1.2, -0.92, 0.15, 0.92],
    ];

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const horizontalSpan = wide ? 11.8 : 4.8;
    const verticalSpan = horizontalSpan / aspect;
    camera.fov = (2 * Math.atan(verticalSpan / (2 * camera.position.z)) * 180) / Math.PI;
    camera.updateProjectionMatrix();
  }, [aspect, camera, wide]);

  return (
    <>
      <color attach="background" args={['#0b0a1a']} />
      <fog attach="fog" args={['#0b0a1a', 8, 17]} />
      <ambientLight intensity={0.72} />
      <pointLight position={[0, 1.5, 5]} color="#bd77ff" intensity={3.5} distance={13} />
      <pointLight position={[-4, 2, 2]} color="#ff72c6" intensity={2.2} distance={9} />
      <pointLight position={[4, -1, 2]} color="#62bfff" intensity={2.1} distance={9} />
      <StarField />
      <FloatingHeart position={[-4.2, 1.45, -1]} color="#fa91d1" size={0.22} phase={0} />
      <FloatingHeart position={[4.1, -1.35, -1.3]} color="#a68cff" size={0.18} phase={1.4} />
      <FloatingHeart position={[-2.2, -1.9, -1.1]} color="#83cfff" size={0.16} phase={2.3} />
      {positions.map(([x, y, z, scale], index) => (
        <Balloon
          key={index}
          color={balloonColors[index]}
          index={index}
          onPop={onPop}
          popped={popped.includes(index)}
          position={[x, y, z]}
          scale={scale}
        />
      ))}
    </>
  );
}

export default function BalloonScene({ popped, onPop }) {
  return (
    <div className="balloon-canvas" role="group" aria-label="Four floating 3D balloons. Tap or click each balloon to pop it.">
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 42 }}
        dpr={[1, 1.5]}
        fallback={<p className="canvas-fallback">This balloon universe needs a browser with WebGL enabled.</p>}
        gl={{ antialias: false, powerPreference: 'low-power' }}
      >
        <BalloonField onPop={onPop} popped={popped} />
      </Canvas>
    </div>
  );
}
