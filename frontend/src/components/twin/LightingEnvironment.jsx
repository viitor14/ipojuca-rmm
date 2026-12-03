import React from 'react';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/**
 * Iluminacao arquitetonica ArchViz 100% auto-hospedada (zero CDN externo).
 *
 * - IBL via <Environment frames={1}> + <Lightformer> (claraboia difusa + janelas solares + rebatimento de piso)
 *   para reflexos fisicos reais em vidros, aluminio escovado, inox e porcelanato acetinado.
 * - Luz solar direcional natural com PCFSoftShadowMap adaptado ao boardBounds.
 * - <ContactShadows frames={1}> assadas 1 vez por mudanca de planta/maquinas (custo 0 ms/frame).
 */
export const LightingEnvironment = React.memo(function LightingEnvironment({
  boardBounds,
  qualityMode = 'HIGH',
  isInteriorView = false,
  contactBakeKey = 'default',
  contactFloorY = 0,
}) {
  const cx = boardBounds?.centerX || 0;
  const cz = boardBounds?.centerZ || 0;
  const scale = Math.max(1, boardBounds?.scale || 1);
  const spanX = boardBounds?.spanX || 18;
  const spanZ = boardBounds?.spanZ || 12;

  const isHigh = qualityMode === 'HIGH';
  const shadowSize = isHigh ? 2048 : 1024;
  const shadowExtent = Math.max(13, Math.ceil(Math.max(spanX, spanZ) * 0.72));
  const contactScale = Math.max(spanX, spanZ) + 4;

  return (
    <>
      <color attach="background" args={[isInteriorView ? '#DFE4DF' : '#E7EAE6']} />
      <fog
        attach="fog"
        args={[isInteriorView ? '#DFE4DF' : '#E7EAE6', 32 * scale, 78 * scale]}
      />

      {/* 1. IBL Arquitetonico Local (zero requisicao de rede externa / 100% compativel com CSP) */}
      <Environment
        resolution={isHigh ? 256 : 128}
        frames={1}
        environmentIntensity={isInteriorView ? 0.56 : 0.66}
      >
        {/* Claraboia superior diurna difusa */}
        <Lightformer
          form="rect"
          intensity={1.75}
          color="#F7FAFF"
          position={[0, 12, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[24, 18, 1]}
        />
        {/* Janela solar principal (luz morna da manha - Sudeste) */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFF3DF"
          position={[14, 7, 10]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[14, 8, 1]}
        />
        {/* Preenchimento celeste suave (Noroeste) */}
        <Lightformer
          form="rect"
          intensity={1.15}
          color="#E4EEF7"
          position={[-14, 6, -10]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[14, 7, 1]}
        />
        {/* Rebatimento quente do piso e fachadas */}
        <Lightformer
          form="rect"
          intensity={0.55}
          color="#DFD7C8"
          position={[0, -6, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[28, 28, 1]}
        />
      </Environment>

      {/* 2. Luz ambiente calibrada (equilibrio luminoso de render arquitetonico) */}
      <ambientLight
        intensity={isInteriorView ? 0.48 : 0.34}
        color={isInteriorView ? '#FFFBF4' : '#FFFBF5'}
      />

      {/* 3. Hemisferio arquitetonico (ceu limpo + rebatimento mineral quente) */}
      <hemisphereLight
        skyColor="#F8FBFF"
        groundColor="#DFD9CE"
        intensity={isInteriorView ? 0.54 : 0.48}
      />

      {/* 4. Luz Solar Principal com Sombras Naturais */}
      <directionalLight
        position={[
          cx + 13 * scale,
          21 * Math.min(1.55, scale),
          cz + 11 * scale,
        ]}
        intensity={isInteriorView ? 1.85 : 2.15}
        color="#FFF5E8"
        castShadow
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={Math.max(58, Math.round(58 * scale))}
        shadow-camera-left={-shadowExtent}
        shadow-camera-right={shadowExtent}
        shadow-camera-top={shadowExtent}
        shadow-camera-bottom={-shadowExtent}
        shadow-bias={-0.00045}
        shadow-normalBias={0.04}
        shadow-radius={isHigh ? 3.2 : 2.0}
      />

      {/* 5. Luz de recorte/preenchimento fria sutil para evitar faces totalmente pretas */}
      <directionalLight
        position={[cx - 12 * scale, 11 * scale, cz - 10 * scale]}
        intensity={0.42}
        color="#E6EFF6"
      />

      {/* 6. Sombras de Contato Assadas (+4mm acima do piso do pavimento ativo para zero Z-fighting) */}
      <ContactShadows
        key={`contact-${contactBakeKey}-${qualityMode}-${contactFloorY}`}
        position={[cx, contactFloorY + 0.036, cz]}
        opacity={isHigh ? 0.3 : 0.22}
        scale={contactScale}
        blur={2.2}
        far={2.4}
        resolution={isHigh ? 512 : 256}
        frames={1}
        color="#2E2D29"
      />
    </>
  );
});
