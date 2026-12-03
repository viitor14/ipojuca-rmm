import React, { Suspense, useLayoutEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';
import { preloadCoreArchVizAssets, useArchVizModel } from './assetLoader';

preloadCoreArchVizAssets();

/**
 * Cena isolada de homologacao da nova estacao ArchViz PBR v2 (Draco local).
 * Acesso: /?showcase=1&angle=iso|front|close
 */
function Piece({ slot, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const model = useArchVizModel(slot, { anisotropy: 8 });
  return <primitive object={model} position={position} rotation={rotation} scale={scale} />;
}

function Workstation() {
  return (
    <group position={[0, 0, 0]} rotation={[0, Math.PI, 0]}>
      <Piece slot="office_desk" />
      <Piece slot="ergonomic_chair" position={[-0.14, 0, -0.54]} rotation={[0, Math.PI, 0]} />
      <Piece slot="workstation_pc" position={[0, 0.816, 0]} />
    </group>
  );
}

const ANGLES = {
  iso: { pos: [3.1, 2.5, 3.4], target: [0, 0.55, 0] },
  front: { pos: [0, 1.9, 4.6], target: [0, 0.6, 0] },
  close: { pos: [1.15, 1.35, 1.75], target: [-0.05, 0.72, -0.1] },
};

function Camera({ angle }) {
  const cfg = ANGLES[angle] || ANGLES.iso;
  const { camera, size } = useThree();

  useLayoutEffect(() => {
    camera.position.set(...cfg.pos);
    camera.lookAt(new THREE.Vector3(...cfg.target));
    camera.fov = 32;
    camera.near = 0.05;
    camera.far = 60;
    camera.aspect = size.width / Math.max(1, size.height);
    camera.updateProjectionMatrix();
  }, [camera, cfg, size.width, size.height]);

  return null;
}

function Ground() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]} receiveShadow>
        <circleGeometry args={[6, 64]} />
        <meshStandardMaterial color="#E7E9E4" roughness={0.95} metalness={0} />
      </mesh>
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.34}
        scale={9}
        blur={2.4}
        far={2.2}
        resolution={1024}
        frames={1}
        color="#3B3A36"
      />
    </>
  );
}

export default function ModelShowcase({ angle = 'iso' }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#EAECE8' }}>
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: 'high-performance',
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.02,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <color attach="background" args={['#EAECE8']} />
        <Camera angle={angle} />

        <hemisphereLight args={['#FFFFFF', '#D9D2C5', 0.55]} />
        <directionalLight
          position={[5.5, 9.5, 6.5]}
          intensity={2.15}
          color="#FFF4E6"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
          shadow-radius={3}
        >
          <orthographicCamera attach="shadow-camera" args={[-5, 5, 5, -5, 0.5, 30]} />
        </directionalLight>
        <directionalLight position={[-6, 5, -4]} intensity={0.6} color="#DFE9F5" />

        <Suspense
          fallback={
            <Html center>
              <span style={{ fontFamily: 'monospace', fontSize: 12, color: '#4A5058' }}>
                carregando modelos ArchViz…
              </span>
            </Html>
          }
        >
          <Environment resolution={256} frames={1} environmentIntensity={0.62}>
            <Lightformer form="rect" intensity={2.0} color="#F7FAFF" position={[0, 8, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[14, 14, 1]} />
            <Lightformer form="rect" intensity={2.2} color="#FFF3DF" position={[8, 4, 6]} rotation={[0, -Math.PI / 3, 0]} scale={[10, 6, 1]} />
            <Lightformer form="rect" intensity={1.1} color="#E4EEF7" position={[-8, 4, -6]} rotation={[0, Math.PI / 3, 0]} scale={[10, 6, 1]} />
          </Environment>
          <Ground />
          <Workstation />
        </Suspense>
      </Canvas>
    </div>
  );
}
