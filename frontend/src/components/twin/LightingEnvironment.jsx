import React, { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/**
 * IBL Arquitetônico 100% Estático (Ciclo #69):
 * Isolado em seu próprio React.memo com dependência apenas de `qualityMode` para impedir
 * que <Environment frames={1}> re-execute CubeCamera.update (6 faces + PMREM = 2-4s freeze)
 * ao trocar de andar, entrar em 1ª Pessoa ou selecionar máquinas.
 */
const StaticArchVizEnvironment = React.memo(function StaticArchVizEnvironment({
  qualityMode = 'HIGH',
}) {
  const resolution = qualityMode === 'HIGH' ? 128 : 64;
  return (
    <Environment resolution={resolution} frames={1} environmentIntensity={0.62}>
      <Lightformer
        form="rect"
        intensity={1.75}
        color="#F7FAFF"
        position={[0, 12, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[24, 18, 1]}
      />
      <Lightformer
        form="rect"
        intensity={2.4}
        color="#FFF3DF"
        position={[14, 7, 10]}
        rotation={[0, -Math.PI / 3, 0]}
        scale={[14, 8, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1.15}
        color="#E4EEF7"
        position={[-14, 6, -10]}
        rotation={[0, Math.PI / 3, 0]}
        scale={[14, 7, 1]}
      />
      <Lightformer
        form="rect"
        intensity={0.55}
        color="#DFD7C8"
        position={[0, -6, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={[28, 28, 1]}
      />
    </Environment>
  );
});

/**
 * Sombras de Contato Estáticas Isoladas (Ciclo #69):
 * Contorna o bug interno de ContactShadows (`let count = 0` reiniciando a cada re-render),
 * garantindo que o bake (depth + blur) rode estritamente 1 vez por troca real de planta/andar.
 */
const StaticContactShadows = React.memo(function StaticContactShadows({
  bakeKey,
  cx,
  cy,
  cz,
  scale,
  opacity,
  resolution,
  smooth,
}) {
  const position = useMemo(() => [cx, cy, cz], [cx, cy, cz]);
  return (
    <ContactShadows
      key={bakeKey}
      position={position}
      opacity={opacity}
      scale={scale}
      blur={2.1}
      far={2.4}
      resolution={resolution}
      smooth={smooth}
      frames={1}
      color="#2E2D29"
    />
  );
});

/**
 * Controlador de Sombras Estáticas Sob Demanda (Ciclo #69):
 * Desativa gl.shadowMap.autoUpdate e assa o mapa de sombras apenas quando a cena muda
 * (0 shadow passes por frame ao girar câmera ou caminhar em 1ª Pessoa).
 */
function StaticShadowController({ shadowBakeKey, enableShadows = true }) {
  const { gl } = useThree();

  useEffect(() => {
    gl.shadowMap.autoUpdate = false;
    if (!enableShadows) {
      gl.shadowMap.enabled = false;
      gl.shadowMap.needsUpdate = false;
      return undefined;
    }

    gl.shadowMap.enabled = true;
    const triggerBake = () => {
      gl.shadowMap.needsUpdate = true;
    };

    triggerBake();
    const t1 = window.setTimeout(triggerBake, 360);
    const t2 = window.setTimeout(triggerBake, 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [gl, shadowBakeKey, enableShadows]);

  return null;
}

/**
 * Iluminação arquitetônica ArchViz 100% auto-hospedada (zero CDN externo).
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
  const isFast = qualityMode === 'FAST';
  const enableDirShadows = !isFast;
  const shadowSize = isHigh ? 2048 : 1024;
  const shadowExtent = Math.max(13, Math.ceil(Math.max(spanX, spanZ) * 0.72));
  const contactScale = Math.max(spanX, spanZ) + 4;

  return (
    <>
      <StaticShadowController
        shadowBakeKey={`${contactBakeKey}-${qualityMode}-${isInteriorView ? 1 : 0}`}
        enableShadows={enableDirShadows}
      />

      <color attach="background" args={[isInteriorView ? '#DFE4DF' : '#E7EAE6']} />
      <fog
        attach="fog"
        args={[isInteriorView ? '#DFE4DF' : '#E7EAE6', 32 * scale, 78 * scale]}
      />

      {/* 1. IBL Arquitetônico Local 100% Estático (0 re-bakes ao trocar andar/1ª Pessoa) */}
      <StaticArchVizEnvironment qualityMode={qualityMode} />

      {/* 2. Luz ambiente calibrada */}
      <ambientLight
        intensity={isInteriorView ? 0.48 : 0.36}
        color={isInteriorView ? '#FFFBF4' : '#FFFBF5'}
      />

      {/* 3. Hemisfério arquitetônico */}
      <hemisphereLight
        skyColor="#F8FBFF"
        groundColor="#DFD9CE"
        intensity={isInteriorView ? 0.54 : 0.48}
      />

      {/* 4. Luz Solar Principal com Sombras Estáticas Assadas (desativada em modo Fluido) */}
      <directionalLight
        position={[
          cx + 13 * scale,
          21 * Math.min(1.55, scale),
          cz + 11 * scale,
        ]}
        intensity={isInteriorView ? 1.85 : 2.15}
        color="#FFF5E8"
        castShadow={enableDirShadows}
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
        shadow-radius={isHigh ? 2.8 : 1.8}
      />

      {/* 5. Luz de recorte/preenchimento fria sutil */}
      <directionalLight
        position={[cx - 12 * scale, 11 * scale, cz - 10 * scale]}
        intensity={0.42}
        color="#E6EFF6"
      />

      {/* 6. Sombras de Contato Assadas Estáticas (0 ms/frame contínuo) */}
      <StaticContactShadows
        bakeKey={`contact-${contactBakeKey}-${qualityMode}-${contactFloorY}`}
        cx={cx}
        cy={contactFloorY + 0.036}
        cz={cz}
        scale={contactScale}
        opacity={isHigh ? 0.3 : isFast ? 0.28 : 0.24}
        resolution={isHigh ? 512 : 256}
        smooth={isHigh}
      />
    </>
  );
});
