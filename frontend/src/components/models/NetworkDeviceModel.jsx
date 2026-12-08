import React, { useMemo, useState } from 'react';
import { useArchVizModel } from '../twin/assetLoader';
import { getFloorElevation, getSectorFloorLevel } from '../twin/floorPlan';

const STATUS_COLORS = {
  ONLINE: '#1F7A54',
  WARNING: '#D97706',
  CRITICAL: '#C81E1E',
  OFFLINE: '#C81E1E',
  UNKNOWN: '#64748B',
  MAINTENANCE: '#64748B',
};

function resolveModelSlot(device) {
  if (device.device_type === 'PRINTER') {
    const label = `${device.name || ''} ${device.model || ''} ${device.vendor || ''}`.toLowerCase();
    if (/term|t[eé]rm|bematech|elgin|zebra|etiquet/.test(label)) {
      return { slot: 'thermal_printer', scale: 1.0, yOffset: 0.0, badgeY: 0.72 };
    }
    return { slot: 'multifunction_printer', scale: 0.92, yOffset: 0.0, badgeY: 1.18 };
  }
  return { slot: 'server_rack', scale: 0.84, yOffset: 0.0, badgeY: 1.72 };
}

/**
 * Calcula posição determinística dentro do setor para cada ativo de rede monitorado,
 * alocando-o no canto Leste/Norte livre para não colidir com as mesas de computadores.
 */
export function computeNetworkDeviceSlot(device, sector, indexInSector = 0) {
  const bx = Number(sector.bounds_x || 0);
  const bz = Number(sector.bounds_z || 0);
  const w = Number(sector.width_3d || 9.0);
  const d = Number(sector.depth_3d || 5.0);
  const floorY = getFloorElevation(getSectorFloorLevel(sector));

  const cornerX = bx + Math.max(1.2, w / 2 - 1.15);
  const startZ = bz - Math.max(0.8, d / 2 - 1.15);
  const stepZ = 1.25;
  const col = Math.floor(indexInSector / 3);
  const row = indexInSector % 3;

  return {
    x: Number((cornerX - col * 1.15).toFixed(2)),
    y: floorY,
    z: Number((startZ + row * stepZ).toFixed(2)),
    rotY: -Math.PI / 2,
  };
}

export const NetworkDeviceModel = React.memo(function NetworkDeviceModel({
  device,
  sector,
  indexInSector = 0,
  isSelected = false,
  qualityMode = 'HIGH',
  onSelect,
}) {
  const [hovered, setHovered] = useState(false);
  const cfg = useMemo(() => resolveModelSlot(device), [device]);
  const pos = useMemo(
    () => computeNetworkDeviceSlot(device, sector, indexInSector),
    [device, sector, indexInSector]
  );

  const castShadow = qualityMode === 'HIGH';
  const modelScene = useArchVizModel(cfg.slot, {
    cloneMaterials: false,
    anisotropy: qualityMode === 'HIGH' ? 8 : 2,
    castShadow,
    receiveShadow: true,
  });

  const statusKey = device.maintenance_mode ? 'MAINTENANCE' : device.health_status || 'UNKNOWN';
  const accentColor = STATUS_COLORS[statusKey] || STATUS_COLORS.UNKNOWN;
  const ringOpacity = isSelected ? 0.92 : hovered ? 0.72 : 0.46;

  return (
    <group
      position={[pos.x, pos.y + cfg.yOffset, pos.z]}
      rotation={[0, pos.rotY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (onSelect) onSelect(device);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        if (typeof document !== 'undefined') document.body.style.cursor = 'auto';
      }}
    >
      <primitive object={modelScene} scale={cfg.scale} />

      {/* Anel de status discreto no piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0]}>
        <ringGeometry args={[0.42, isSelected ? 0.56 : 0.51, 24]} />
        <meshBasicMaterial color={accentColor} transparent opacity={ringOpacity} />
      </mesh>

      {/* Indicador LED de saúde no topo do equipamento */}
      <mesh position={[0, cfg.badgeY, 0]}>
        <sphereGeometry args={[isSelected || hovered ? 0.085 : 0.065, 14, 14]} />
        <meshBasicMaterial color={accentColor} />
      </mesh>
    </group>
  );
});
