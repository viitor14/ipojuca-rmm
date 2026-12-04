import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Gerenciador centralizado de texturas PBR CC0 auto-hospedadas (/textures/pbr/*).
 *
 * Otimizações do Ciclo #69:
 * - Cache global de texturas base (_baseTextureCache) + cache global de clones tiled
 *   (_tiledTextureCache) quantizado a 0.25m, eliminando ~150+ duplicações de GPU texture.
 * - Cache de THREE.Vector2 para normalScale (zero alocação desnecessária).
 * - Suporte a enabled=false (não carrega/aloca mapas não usados, ex: ceramic_wall fora da Farmácia).
 * - Perfil FAST ('Fluido'): dispensa normalMap/aoMap em superfícies secundárias mantendo albedo real.
 */

const _loader = new THREE.TextureLoader();
const _baseTextureCache = new Map();
const _tiledTextureCache = new Map();
const _normalScaleCache = new Map();

export const PBR_SLOTS = {
  porcelain_warm: {
    basePath: '/textures/pbr/porcelain_warm',
    hasDiff: true,
    tileMeters: 1.85,
    normalScale: 0.32,
    roughness: 0.42,
    metalness: 0.04,
    defaultTint: '#F6F4EF',
  },
  clinical_porcelain: {
    basePath: '/textures/pbr/porcelain_warm',
    hasDiff: true,
    tileMeters: 1.9,
    normalScale: 0.22,
    roughness: 0.36,
    metalness: 0.05,
    defaultTint: '#ECF4F0',
  },
  wood_oak_vinyl: {
    basePath: '/textures/pbr/wood_oak_vinyl',
    hasDiff: true,
    tileMeters: 1.75,
    normalScale: 0.42,
    roughness: 0.56,
    metalness: 0.02,
    defaultTint: '#F5EFE6',
  },
  wood_slat_oak: {
    basePath: '/textures/pbr/wood_slat_oak',
    hasDiff: true,
    tileMeters: 1.2,
    normalScale: 0.36,
    roughness: 0.52,
    metalness: 0.02,
    defaultTint: '#E9D6BE',
  },
  tech_floor_slate: {
    basePath: '/textures/pbr/tech_floor_slate',
    hasDiff: true,
    tileMeters: 1.35,
    normalScale: 0.38,
    roughness: 0.62,
    metalness: 0.08,
    defaultTint: '#D2D8DE',
  },
  plaster_wall: {
    basePath: '/textures/pbr/plaster_wall',
    hasDiff: false,
    useAoMap: false,
    tileMeters: 2.4,
    normalScale: 0.11,
    roughness: 0.9,
    metalness: 0.0,
    defaultTint: '#F6F4EF',
  },
  ceramic_wall: {
    basePath: '/textures/pbr/ceramic_wall',
    hasDiff: true,
    tileMeters: 1.35,
    normalScale: 0.28,
    roughness: 0.34,
    metalness: 0.04,
    defaultTint: '#F8FBFA',
  },
  concrete_walkway: {
    basePath: '/textures/pbr/concrete_walkway',
    hasDiff: true,
    tileMeters: 1.8,
    normalScale: 0.48,
    roughness: 0.82,
    metalness: 0.02,
    defaultTint: '#E7E9E5',
  },
};

function loadBaseTexture(url, isColor) {
  if (typeof window === 'undefined') return null;
  if (_baseTextureCache.has(url)) return _baseTextureCache.get(url);

  const tex = _loader.load(url);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  _baseTextureCache.set(url, tex);
  return tex;
}

/**
 * Pré-carrega o conjunto base de texturas PBR no início da cena para evitar pop-in.
 */
export function preloadArchVizTextures() {
  if (typeof window === 'undefined') return;
  const loaded = new Set();
  for (const cfg of Object.values(PBR_SLOTS)) {
    if (loaded.has(cfg.basePath)) continue;
    loaded.add(cfg.basePath);
    if (cfg.hasDiff) loadBaseTexture(`${cfg.basePath}/diff.jpg`, true);
    loadBaseTexture(`${cfg.basePath}/nor_gl.jpg`, false);
    loadBaseTexture(`${cfg.basePath}/arm.jpg`, false);
  }
}

function getTiledTexture(url, isColor, rx, ry, anisotropy) {
  const baseTex = loadBaseTexture(url, isColor);
  if (!baseTex) return null;
  // Quantiza repeat para 0.25 para maximizar reutilização entre salas/portas de dimensões iguais
  const qx = Math.max(0.5, Math.round(rx * 4) / 4);
  const qy = Math.max(0.5, Math.round(ry * 4) / 4);
  const key = `${url}|${qx}|${qy}|${anisotropy}`;
  if (_tiledTextureCache.has(key)) return _tiledTextureCache.get(key);

  const clone = baseTex.clone();
  clone.wrapS = THREE.RepeatWrapping;
  clone.wrapT = THREE.RepeatWrapping;
  clone.repeat.set(qx, qy);
  clone.anisotropy = anisotropy;
  clone.needsUpdate = true;
  _tiledTextureCache.set(key, clone);
  return clone;
}

function getNormalScaleVec(ns) {
  const key = ns.toFixed(3);
  if (!_normalScaleCache.has(key)) {
    _normalScaleCache.set(key, new THREE.Vector2(ns, ns));
  }
  return _normalScaleCache.get(key);
}

/**
 * Hook que retorna props prontas para <meshStandardMaterial> com mapas PBR CC0
 * em escala métrica real (widthMeters x heightMeters), totalmente cacheados.
 */
export function usePbrSurface(
  slotKey,
  widthMeters = 2,
  heightMeters = 2,
  {
    tint = null,
    qualityMode = 'HIGH',
    roughnessOverride = null,
    normalMult = 1,
    enabled = true,
  } = {}
) {
  const cfg = PBR_SLOTS[slotKey] || PBR_SLOTS.plaster_wall;
  const anisotropy = qualityMode === 'HIGH' ? 8 : qualityMode === 'BALANCED' ? 4 : 1;

  return useMemo(() => {
    if (!enabled) {
      return {
        color: tint || cfg.defaultTint,
        roughness: roughnessOverride ?? cfg.roughness,
        metalness: cfg.metalness,
      };
    }

    const isFast = qualityMode === 'FAST';
    const rx = Math.max(0.5, Number(widthMeters || 1) / cfg.tileMeters);
    const ry = Math.max(0.5, Number(heightMeters || 1) / cfg.tileMeters);

    const map = cfg.hasDiff
      ? getTiledTexture(`${cfg.basePath}/diff.jpg`, true, rx, ry, anisotropy)
      : null;

    if (isFast) {
      // No modo Fluido mantém a textura difusa real (albedo) sem o custo de normalMap + aoMap por pixel
      return {
        color: tint || cfg.defaultTint,
        map: map || undefined,
        roughness: roughnessOverride ?? cfg.roughness,
        metalness: cfg.metalness,
      };
    }

    const normalMap = getTiledTexture(`${cfg.basePath}/nor_gl.jpg`, false, rx, ry, anisotropy);
    const useAo = cfg.useAoMap !== false;
    const armMap = useAo
      ? getTiledTexture(`${cfg.basePath}/arm.jpg`, false, rx, ry, anisotropy)
      : null;

    const ns = cfg.normalScale * normalMult * (qualityMode === 'HIGH' ? 1 : 0.85);

    return {
      color: tint || cfg.defaultTint,
      map: map || undefined,
      normalMap: normalMap || undefined,
      normalScale: getNormalScaleVec(ns),
      roughnessMap: useAo ? armMap || undefined : undefined,
      aoMap: useAo ? armMap || undefined : undefined,
      aoMapIntensity: useAo ? (qualityMode === 'HIGH' ? 0.35 : 0.22) : 0,
      roughness: roughnessOverride ?? cfg.roughness,
      metalness: cfg.metalness,
    };
  }, [cfg, widthMeters, heightMeters, tint, qualityMode, roughnessOverride, normalMult, anisotropy, enabled]);
}
