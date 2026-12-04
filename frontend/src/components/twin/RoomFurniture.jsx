import React, { Suspense, useEffect, useMemo } from 'react';
import { useArchVizModel } from './assetLoader';
import { computeRoomFurniturePlacements } from './layoutEngine';
import { getFloorElevation, getSectorFloorLevel } from './floorPlan';

class AssetErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Evita queda da cena 3D se um GLB customizado/IA estiver corrompido
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

const ArchVizProp = React.memo(function ArchVizProp({
  slot,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  dynamicLed = null,
  isActive = true,
  anisotropy = 8,
  castShadow = true,
}) {
  const model = useArchVizModel(slot, {
    cloneMaterialNames: dynamicLed ? [dynamicLed] : null,
    anisotropy,
    castShadow,
  });

  useEffect(() => {
    if (!dynamicLed || !model) return;
    model.traverse((child) => {
      if (child.name !== dynamicLed || !child.material) return;
      const color = isActive ? '#2D6A4F' : '#DC2626';
      child.material.color.set(color);
      if ('emissive' in child.material) {
        child.material.emissive.set(color);
        child.material.emissiveIntensity = isActive ? 1.8 : 1.0;
      }
      child.material.needsUpdate = true;
    });
  }, [model, dynamicLed, isActive]);

  return <primitive object={model} position={position} rotation={rotation} scale={scale} />;
});

/**
 * Renderiza 100% do mobiliario ArchViz PBR/Draco de um setor (REC, CONS, FARM, ADM, TI),
 * substituindo completamente os antigos blocos procedurais <boxGeometry>.
 */
export const RoomFurniture = React.memo(function RoomFurniture({
  sector,
  doorWallSide = null,
  qualityMode = 'HIGH',
}) {
  const baseX = Number(sector.bounds_x || 0);
  const baseY = getFloorElevation(getSectorFloorLevel(sector));
  const baseZ = Number(sector.bounds_z || 0);
  const anisotropy = qualityMode === 'HIGH' ? 8 : qualityMode === 'BALANCED' ? 4 : 2;
  const propCastShadow = qualityMode === 'HIGH';

  const placements = useMemo(
    () => computeRoomFurniturePlacements(sector, doorWallSide),
    [sector, doorWallSide]
  );

  return (
    <group position={[baseX, baseY, baseZ]}>
      {placements.map((item) => (
        <AssetErrorBoundary key={item.key}>
          <Suspense fallback={null}>
            <ArchVizProp
              slot={item.slot}
              position={item.position}
              rotation={item.rotation}
              scale={item.scale || 1}
              dynamicLed={item.dynamicLed || null}
              isActive={item.isActive !== false}
              anisotropy={anisotropy}
              castShadow={propCastShadow}
            />
          </Suspense>
        </AssetErrorBoundary>
      ))}
    </group>
  );
});
