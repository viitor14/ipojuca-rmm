import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';

/**
 * Carregador unificado de modelos ArchViz GLB + Draco (100% auto-hospedado).
 * - Decodificador WASM servido localmente em /draco/ (zero CDN externo / CSP-safe).
 * - Otimização Ciclo #69:
 *   - cloneMaterialNames permite clonar apenas os sub-materiais dinâmicos (ex.: ScreenDisplay,
 *     StatusLed, ActivityLed), compartilhando o material PBR principal entre todas as instâncias.
 *   - castShadow configurável por perfil de qualidade (HIGH / BALANCED / FAST).
 */

export const DRACO_DECODER_PATH = '/draco/';
export const ARCHVIZ_ASSET_VERSION = '74a';

export const ARCHVIZ_ASSETS = {
  workstation_pc: `/models/archviz/workstation_pc_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  workstation_laptop: `/models/archviz/workstation_laptop_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  office_desk: `/models/archviz/office_desk_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  ergonomic_chair: `/models/archviz/ergonomic_chair_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  reception_counter: `/models/archviz/reception_counter_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  waiting_bench: `/models/archviz/waiting_bench_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  storage_cabinet: `/models/archviz/storage_cabinet_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  thermal_printer: `/models/archviz/thermal_printer_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  water_dispenser: `/models/archviz/water_dispenser_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  decorative_plant: `/models/archviz/decorative_plant_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  exam_bed: `/models/archviz/exam_bed_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  clinical_sink_cabinet: `/models/archviz/clinical_sink_cabinet_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  privacy_screen: `/models/archviz/privacy_screen_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  pharmacy_shelf: `/models/archviz/pharmacy_shelf_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  vaccine_fridge: `/models/archviz/vaccine_fridge_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  server_rack: `/models/archviz/server_rack_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  exec_desk: `/models/archviz/exec_desk_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  meeting_table: `/models/archviz/meeting_table_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  wall_display_tv: `/models/archviz/wall_display_tv_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  corporate_sofa: `/models/archviz/corporate_sofa_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  coffee_credenza: `/models/archviz/coffee_credenza_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
  multifunction_printer: `/models/archviz/multifunction_printer_v2.glb?v=${ARCHVIZ_ASSET_VERSION}`,
};

export function resolveArchVizUrl(slotKey) {
  return ARCHVIZ_ASSETS[slotKey] || ARCHVIZ_ASSETS.office_desk;
}

/**
 * Carrega e instancia um GLB ArchViz com Draco local.
 * Use cloneMaterialNames para clonar apenas sub-malhas com LED/tela dinâmica,
 * ou cloneMaterials=true apenas quando o modelo inteiro precisa de material isolado.
 */
export function useArchVizModel(
  slotKey,
  {
    cloneMaterials = false,
    cloneMaterialNames = null,
    anisotropy = 8,
    castShadow = true,
    receiveShadow = true,
  } = {}
) {
  const url = resolveArchVizUrl(slotKey);
  const { scene } = useGLTF(url, DRACO_DECODER_PATH);
  const namesKey = Array.isArray(cloneMaterialNames) ? cloneMaterialNames.join('|') : '';

  return useMemo(() => {
    const cloneSet = namesKey ? new Set(namesKey.split('|')) : null;
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if (!child.isMesh) return;
      child.castShadow = castShadow;
      child.receiveShadow = receiveShadow;
      if (child.material) {
        const shouldCloneMat = cloneSet
          ? cloneSet.has(child.name)
          : Boolean(cloneMaterials);
        if (shouldCloneMat) {
          child.material = Array.isArray(child.material)
            ? child.material.map((m) => m.clone())
            : child.material.clone();
        }
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        for (const mat of mats) {
          if (mat.map && mat.map.anisotropy !== anisotropy) mat.map.anisotropy = anisotropy;
          if (mat.normalMap && mat.normalMap.anisotropy !== anisotropy) {
            mat.normalMap.anisotropy = anisotropy;
          }
        }
      }
    });
    return clone;
  }, [scene, cloneMaterials, namesKey, anisotropy, castShadow, receiveShadow]);
}

let _preloaded = false;
export function preloadCoreArchVizAssets() {
  if (_preloaded || typeof window === 'undefined') return;
  _preloaded = true;
  const coreKeys = [
    'workstation_pc',
    'workstation_laptop',
    'office_desk',
    'ergonomic_chair',
    'reception_counter',
    'waiting_bench',
    'storage_cabinet',
    'thermal_printer',
    'water_dispenser',
    'decorative_plant',
    'exam_bed',
    'clinical_sink_cabinet',
    'privacy_screen',
    'pharmacy_shelf',
    'vaccine_fridge',
    'server_rack',
    'exec_desk',
    'meeting_table',
    'wall_display_tv',
    'corporate_sofa',
    'coffee_credenza',
    'multifunction_printer',
  ];
  for (const key of coreKeys) {
    useGLTF.preload(resolveArchVizUrl(key), DRACO_DECODER_PATH);
  }
}
