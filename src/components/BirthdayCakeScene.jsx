import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const cakePearls = Array.from({ length: 10 }, (_, index) => index);
const wholeCakePearls = Array.from({ length: 20 }, (_, index) => index);
const topRosettes = Array.from({ length: 7 }, (_, index) => index);
const wholeCakeRosettes = Array.from({ length: 14 }, (_, index) => index);
const smokePuffs = Array.from({ length: 6 }, (_, index) => index);

function CandleFlame({ lit, extinguishing }) {
  const flameRef = useRef(null);
  const extinguishingAt = useRef(null);

  useFrame(({ clock }) => {
    if (!flameRef.current) return;
    const time = clock.elapsedTime;
    if (lit) {
      extinguishingAt.current = null;
      flameRef.current.visible = true;
      flameRef.current.scale.set(
        1 + Math.sin(time * 21) * 0.1,
        1 + Math.sin(time * 17) * 0.15,
        1 + Math.sin(time * 19) * 0.1,
      );
      flameRef.current.rotation.z = Math.sin(time * 13) * 0.08;
      return;
    }

    if (!extinguishing) {
      flameRef.current.visible = false;
      return;
    }

    if (extinguishingAt.current === null) extinguishingAt.current = time;
    const progress = Math.min((time - extinguishingAt.current) / 0.45, 1);
    flameRef.current.scale.setScalar(1 - progress);
    flameRef.current.rotation.z += 0.015;
    if (progress === 1) flameRef.current.visible = false;
  });

  return (
    <group ref={flameRef} position={[0, 2.07, 0]}>
      <mesh>
        <sphereGeometry args={[0.085, 18, 18]} />
        <meshStandardMaterial color="#ff9b55" emissive="#ff5c24" emissiveIntensity={2.2} />
      </mesh>
      <mesh position={[0, 0.09, 0]}>
        <coneGeometry args={[0.067, 0.22, 18]} />
        <meshStandardMaterial color="#fff0a8" emissive="#ff9c36" emissiveIntensity={1.8} />
      </mesh>
      <mesh position={[0, -0.02, 0.045]}>
        <sphereGeometry args={[0.038, 12, 12]} />
        <meshBasicMaterial color="#fffce1" />
      </mesh>
    </group>
  );
}

function CandleSmoke() {
  const puffs = useRef([]);
  const materials = useRef([]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    smokePuffs.forEach((_, index) => {
      const puff = puffs.current[index];
      const material = materials.current[index];
      if (!puff || !material) return;

      const age = (time * 0.42 + index * 0.18) % 1;
      puff.position.set(Math.sin(time * 2.3 + index) * 0.05, age * 0.72, 0);
      puff.scale.setScalar(0.055 + age * 0.16);
      material.opacity = (1 - age) * 0.42;
    });
  });

  return (
    <group position={[0, 2.05, 0.28]}>
      {smokePuffs.map((puff, index) => (
        <mesh key={puff} ref={(element) => { puffs.current[index] = element; }}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial
            ref={(material) => { materials.current[index] = material; }}
            color="#d9cce6"
            depthWrite={false}
            opacity={0}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

function CakeCutFace() {
  return (
    <>
      <mesh position={[0, 0.41, 0]}>
        <planeGeometry args={[2.38, 0.76]} />
        <meshStandardMaterial color="#d889bb" roughness={0.65} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.82, 0]}>
        <planeGeometry args={[2.56, 0.07]} />
        <meshStandardMaterial color="#ffe0f2" roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.105, 0]}>
        <planeGeometry args={[1.58, 0.46]} />
        <meshStandardMaterial color="#efa6d0" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 1.37, 0]}>
        <planeGeometry args={[1.68, 0.045]} />
        <meshStandardMaterial color="#fff0fa" roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

function CakeHalf({ thetaStart, thetaLength = Math.PI, candle, flameOn, flameExtinguishing, smokeOn, cutFace = false }) {
  const pearls = thetaLength > Math.PI ? wholeCakePearls : cakePearls;
  const rosettes = thetaLength > Math.PI ? wholeCakeRosettes : topRosettes;

  return (
    <group>
      <mesh castShadow receiveShadow position={[0, 0.41, 0]}>
        <cylinderGeometry args={[1.18, 1.3, 0.78, 56, 1, false, thetaStart, thetaLength]} />
        <meshStandardMaterial color="#963d83" roughness={0.42} />
      </mesh>
      <mesh castShadow position={[0, 0.82, 0]}>
        <cylinderGeometry args={[1.29, 1.29, 0.1, 56, 1, false, thetaStart, thetaLength]} />
        <meshStandardMaterial color="#f4a6d7" roughness={0.3} />
      </mesh>
      {pearls.map((pearl) => {
        const angle = thetaStart + ((pearl + 0.5) / pearls.length) * thetaLength;
        return (
          <mesh key={pearl} castShadow position={[Math.cos(angle) * 1.2, 0.82, -Math.sin(angle) * 1.2]} scale={[1, 0.84, 1]}>
            <sphereGeometry args={[0.09, 14, 14]} />
            <meshStandardMaterial color="#ffd5ed" roughness={0.27} />
          </mesh>
        );
      })}
      <mesh castShadow receiveShadow position={[0, 1.105, 0]}>
        <cylinderGeometry args={[0.78, 0.86, 0.48, 48, 1, false, thetaStart, thetaLength]} />
        <meshStandardMaterial color="#c85a9e" roughness={0.36} />
      </mesh>
      <mesh castShadow position={[0, 1.37, 0]}>
        <cylinderGeometry args={[0.87, 0.87, 0.08, 48, 1, false, thetaStart, thetaLength]} />
        <meshStandardMaterial color="#ffd5ee" roughness={0.26} />
      </mesh>
      {rosettes.map((rosette) => {
        const angle = thetaStart + ((rosette + 0.5) / rosettes.length) * thetaLength;
        return (
          <mesh key={rosette} castShadow position={[Math.cos(angle) * 0.61, 1.425, -Math.sin(angle) * 0.61]}>
            <sphereGeometry args={[0.075, 14, 14]} />
            <meshStandardMaterial color={rosette % 2 ? '#f187c2' : '#fff1fa'} roughness={0.25} />
          </mesh>
        );
      })}
      {cutFace && <CakeCutFace />}
      {candle && (
        <group position={[0, 0, 0.28]}>
          <pointLight color="#ff9a57" intensity={flameOn ? 1.5 : 0} distance={2.2} position={[0, 2.08, 0]} />
          <mesh castShadow position={[0, 1.68, 0]}>
            <cylinderGeometry args={[0.055, 0.062, 0.52, 18]} />
            <meshStandardMaterial color="#fff0f8" roughness={0.28} />
          </mesh>
          {[1.53, 1.68, 1.83].map((height) => (
            <mesh key={height} position={[0, height, 0]}>
              <torusGeometry args={[0.057, 0.009, 8, 24]} />
              <meshStandardMaterial color="#e675b4" emissive="#a43c7f" emissiveIntensity={0.25} />
            </mesh>
          ))}
          <mesh position={[0, 1.97, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.065, 8]} />
            <meshStandardMaterial color="#302132" />
          </mesh>
          <CandleFlame extinguishing={flameExtinguishing} lit={flameOn} />
          {smokeOn && <CandleSmoke />}
        </group>
      )}
    </group>
  );
}

function BirthdayCakeModel({ flameOn, flameExtinguishing, smokeOn, cutting, onCutComplete }) {
  const cakeRef = useRef(null);
  const farHalfRef = useRef(null);
  const nearHalfRef = useRef(null);
  const cutStartedAt = useRef(null);
  const notified = useRef(false);

  useFrame(({ clock, pointer }) => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.045 + pointer.x * 0.12;
    }

    if (!cutting) return;
    if (cutStartedAt.current === null) cutStartedAt.current = clock.elapsedTime;

    const progress = Math.min((clock.elapsedTime - cutStartedAt.current) / 1.45, 1);
    const eased = 1 - (1 - progress) ** 3;
    if (farHalfRef.current) {
      farHalfRef.current.position.z = -0.012 - eased * 0.64;
      farHalfRef.current.rotation.y = -eased * 0.055;
      farHalfRef.current.rotation.x = eased * 0.025;
    }
    if (nearHalfRef.current) {
      nearHalfRef.current.position.z = 0.012 + eased * 0.64;
      nearHalfRef.current.rotation.y = eased * 0.055;
      nearHalfRef.current.rotation.x = -eased * 0.025;
    }
    if (progress === 1 && !notified.current) {
      notified.current = true;
      onCutComplete();
    }
  });

  return (
    <>
      <group ref={cakeRef} position={[0, -0.02, 0]}>
        {!cutting ? (
          <CakeHalf thetaStart={0} thetaLength={Math.PI * 2} candle flameOn={flameOn} flameExtinguishing={flameExtinguishing} smokeOn={smokeOn} />
        ) : (
          <>
            <group ref={farHalfRef}>
              <CakeHalf thetaStart={0} candle={false} flameOn={flameOn} flameExtinguishing={flameExtinguishing} smokeOn={smokeOn} cutFace />
            </group>
            <group ref={nearHalfRef}>
              <CakeHalf thetaStart={Math.PI} candle flameOn={flameOn} flameExtinguishing={flameExtinguishing} smokeOn={smokeOn} cutFace />
            </group>
          </>
        )}
      </group>
      <mesh castShadow receiveShadow position={[0, -0.005, 0]}>
        <cylinderGeometry args={[1.48, 1.48, 0.055, 64]} />
        <meshStandardMaterial color="#392758" metalness={0.42} roughness={0.25} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <torusGeometry args={[1.42, 0.025, 12, 72]} />
        <meshStandardMaterial color="#ed92ce" emissive="#a33998" emissiveIntensity={0.35} />
      </mesh>
    </>
  );
}

function CakeScene({ flameOn, flameExtinguishing, smokeOn, cutting, onCutComplete }) {
  useFrame(({ camera }) => camera.lookAt(0, 1.02, 0));

  return (
    <>
      <color attach="background" args={['#100c20']} />
      <fog attach="fog" args={['#100c20', 8, 15]} />
      <ambientLight intensity={0.8} />
      <pointLight position={[-3, 3.8, 2]} color="#7770ff" intensity={4.5} distance={10} />
      <pointLight position={[3, 3.2, 4]} color="#ff71bd" intensity={3.5} distance={9} />
      <directionalLight position={[2, 5, 3]} color="#fff0fa" intensity={2.3} castShadow />
      <BirthdayCakeModel
        cutting={cutting}
        flameExtinguishing={flameExtinguishing}
        flameOn={flameOn}
        onCutComplete={onCutComplete}
        smokeOn={smokeOn}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.055, 0]} receiveShadow>
        <circleGeometry args={[3, 64]} />
        <meshStandardMaterial color="#17112a" roughness={0.65} />
      </mesh>
    </>
  );
}

export default function BirthdayCakeScene({ flameOn, flameExtinguishing, smokeOn, cutting, onCutComplete }) {
  return (
    <div className="birthday-cake-canvas" role="img" aria-label="Interactive 3D birthday cake with one candle">
      <Canvas
        camera={{ position: [4.3, 3.45, 6], fov: 39 }}
        dpr={[1, 1.5]}
        fallback={<p className="canvas-fallback">This birthday cake needs a browser with WebGL enabled.</p>}
        gl={{ antialias: false, powerPreference: 'low-power' }}
        shadows
      >
        <CakeScene
          cutting={cutting}
          flameExtinguishing={flameExtinguishing}
          flameOn={flameOn}
          onCutComplete={onCutComplete}
          smokeOn={smokeOn}
        />
      </Canvas>
    </div>
  );
}
