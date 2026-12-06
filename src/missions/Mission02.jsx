import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import config from '../config/config.js';
import MissionHeading from '../components/MissionHeading.jsx';

function PhotoCard({ photo, index, onClick }) {
  const ref = useRef(null);
  const texture = useLoader(THREE.TextureLoader, photo.src);
  texture.colorSpace = THREE.SRGBColorSpace;
  const x = (index - (config.photos.length - 1) / 2) * 1.55;

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.elapsedTime + index * 0.8;
    ref.current.position.y = Math.sin(time * 0.7) * 0.2;
    ref.current.rotation.z = Math.sin(time * 0.32) * 0.025;
  });

  return (
    <group ref={ref} position={[x, 0, 0]} rotation={[0, (index - 2.5) * -0.055, 0]}>
      <mesh onClick={onClick}>
        <planeGeometry args={[1.25, 1.7]} />
        <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, -0.025]}>
        <planeGeometry args={[1.34, 1.79]} />
        <meshStandardMaterial color="#dca3ff" emissive="#5831a8" emissiveIntensity={0.26} />
      </mesh>
    </group>
  );
}

function GalleryScene({ onSelect }) {
  return (
    <>
      <color attach="background" args={['#080711']} />
      <ambientLight intensity={1.5} />
      <pointLight position={[0, 2, 5]} color="#e67bc8" intensity={6} />
      {config.photos.map((photo, index) => (
        <PhotoCard key={photo.src} photo={photo} index={index} onClick={() => onSelect(index)} />
      ))}
    </>
  );
}

export default function Mission02({ onBack, onComplete, completed }) {
  const [viewed, setViewed] = useState([]);
  const [selected, setSelected] = useState(null);
  const allViewed = viewed.length === config.photos.length;

  useEffect(() => {
    if (selected === null) return undefined;
    function closeOnEscape(event) {
      if (event.key === 'Escape') setSelected(null);
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selected]);

  function selectPhoto(index) {
    setViewed((current) => current.includes(index) ? current : [...current, index]);
    setSelected(index);
  }

  return (
    <section className="mission-page page-enter">
      <MissionHeading number="02" title="Our Beautiful Memories" onBack={onBack} />
      <div className="mission-intro-row"><p className="mission-lead">A tiny constellation of moments that make my world feel like ours.</p><span className="mission-counter">MEMORIES <b>{viewed.length} / {config.photos.length}</b></span></div>
      <div className="gallery-canvas"><Canvas camera={{ position: [0, 0, 8.8], fov: 48 }} dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'low-power' }}><GalleryScene onSelect={selectPhoto} /></Canvas></div>
      <div className="gallery-captions">{config.photos.map((photo, index) => <button key={photo.src} onClick={() => selectPhoto(index)} className={viewed.includes(index) ? 'caption-dot seen' : 'caption-dot'} aria-label={`View ${photo.caption}`}><span>{String(index + 1).padStart(2, '0')}</span></button>)}</div>
      {allViewed && <div className="mission-bottom-row"><p>Every photo is a little reminder of how lucky I am.</p><button className="button button-primary" onClick={onComplete}>{completed ? 'MISSION CLEARED ✓' : 'KEEP THIS MEMORY'} <span>→</span></button></div>}
      {selected !== null && (
        <div className="photo-modal" role="dialog" aria-modal="true" aria-label={config.photos[selected].caption} onClick={() => setSelected(null)}>
          <button className="modal-close" aria-label="Close photo">×</button>
          <div className="photo-modal-content" onClick={(event) => event.stopPropagation()}>
            <img key={config.photos[selected].src} src={config.photos[selected].src} alt={config.photos[selected].caption} />
            <p className="eyebrow">MEMORY 0{selected + 1}</p><h2>{config.photos[selected].caption}</h2><p>{config.photos[selected].description}</p>
            <div className="modal-controls">
              <button onClick={() => selectPhoto((selected + config.photos.length - 1) % config.photos.length)}>← PREVIOUS</button>
              <button onClick={() => selectPhoto((selected + 1) % config.photos.length)}>NEXT →</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
