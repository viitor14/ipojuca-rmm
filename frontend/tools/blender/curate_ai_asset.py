"""
Curador Plug-and-Play de Assets 3D Gerados por IA (Meshy / Tripo AI / Hunyuan3D / Rodin)
para o Digital Twin Realista — Pulso RMM Ipojuca.

Uso via CLI (Blender 4.2 LTS ou 5.3 headless):
  "C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" \
      --background --python frontend/tools/blender/curate_ai_asset.py -- \
      --input frontend/tools/blender/ai_inbox/cadeira_ia.glb \
      --slot ergonomic_chair \
      --target-height 1.02 \
      --max-tris 4500 \
      --source "ai-curated:hunyuan3d"

O script executa automaticamente:
  1. Importa o GLB bruto gerado pela IA.
  2. Remove luzes/cameras stray e executa Merge by Distance nos vertices.
  3. Escala proporcionalmente para a altura fisica exata (--target-height em metros)
     ou largura (--target-width em metros).
  4. Alinha o pivo ao centro da base inferior (X=0, Y=0, Z=0 no Blender -> piso Y=0 no glTF).
  5. Aplica rotacao Y opcional (--rotate-z-deg) para alinhar a frente do movel.
  6. Decima automaticamente a malha se ultrapassar --max-tris (preservando UVs/texturas PBR).
  7. Exporta GLB 2.0 com compressao Draco + JPEG Q=82 para frontend/public/models/archviz/.
  8. Atualiza frontend/public/models/archviz/manifest.json com versao incrementada.
"""

import argparse
import json
import math
import os
import sys
import time
import bmesh
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
OUT_DIR = os.path.join(FRONTEND_DIR, "public", "models", "archviz")
MANIFEST_PATH = os.path.join(OUT_DIR, "manifest.json")


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    parser = argparse.ArgumentParser(description="Curate external AI-generated GLB for Pulso RMM ArchViz")
    parser.add_argument("--input", required=True, help="Path to raw AI-generated .glb/.gltf file")
    parser.add_argument("--slot", required=True, help="Target manifest slot key (e.g. ergonomic_chair, decorative_plant)")
    parser.add_argument("--target-height", type=float, default=0.0, help="Desired height in meters (optional)")
    parser.add_argument("--target-width", type=float, default=0.0, help="Desired width in meters (optional)")
    parser.add_argument("--rotate-z-deg", type=float, default=0.0, help="Rotation around Z axis in degrees")
    parser.add_argument("--max-tris", type=int, default=4500, help="Maximum web triangle budget")
    parser.add_argument("--source", default="ai-curated", help="Origin tag recorded in manifest.json")
    return parser.parse_args(argv)


def scene_bounds(meshes):
    mn = Vector((1e9, 1e9, 1e9))
    mx = Vector((-1e9, -1e9, -1e9))
    for o in meshes:
        for c in o.bound_box:
            wc = o.matrix_world @ Vector(c)
            mn.x = min(mn.x, wc.x)
            mn.y = min(mn.y, wc.y)
            mn.z = min(mn.z, wc.z)
            mx.x = max(mx.x, wc.x)
            mx.y = max(mx.y, wc.y)
            mx.z = max(mx.z, wc.z)
    return mn, mx


def main():
    args = parse_args()
    in_path = os.path.abspath(args.input)
    if not os.path.exists(in_path):
        raise FileNotFoundError(f"Arquivo de entrada nao encontrado: {in_path}")

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system = "METRIC"
    bpy.ops.import_scene.gltf(filepath=in_path)

    # Remove cameras/lights importadas
    for o in list(bpy.context.scene.objects):
        if o.type in ("CAMERA", "LIGHT"):
            bpy.data.objects.remove(o, do_unlink=True)

    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
    if not meshes:
        raise RuntimeError("Nenhuma malha encontrada no GLB de entrada.")

    # Aplica transformacoes hierarquicas e limpa vertices duplicados
    bpy.ops.object.select_all(action="DESELECT")
    for o in meshes:
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    for o in meshes:
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=0.0005)
        bm.to_mesh(o.data)
        bm.free()

    # Rotacao opcional
    if abs(args.rotate_z_deg) > 0.01:
        for o in meshes:
            o.rotation_euler.z += math.radians(args.rotate_z_deg)
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)

    # Normaliza escala metrica
    mn, mx = scene_bounds(meshes)
    size = mx - mn
    scale_factor = 1.0
    if args.target_height > 0 and size.z > 1e-4:
        scale_factor = args.target_height / size.z
    elif args.target_width > 0 and size.x > 1e-4:
        scale_factor = args.target_width / size.x

    if abs(scale_factor - 1.0) > 1e-4:
        for o in meshes:
            o.scale *= scale_factor
        bpy.ops.object.transform_apply(location=True, rotation=False, scale=True)

    # Alinha centro inferior no piso (X=0, Y=0, Z=0)
    mn, mx = scene_bounds(meshes)
    offset = Vector(((mn.x + mx.x) / 2.0, (mn.y + mx.y) / 2.0, mn.z))
    for o in meshes:
        o.location -= offset
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)

    # Decima automaticamente se exceder orcamento de triangulos
    total_tris = 0
    for o in meshes:
        o.data.calc_loop_triangles()
        total_tris += len(o.data.loop_triangles)

    if args.max_tris > 0 and total_tris > args.max_tris:
        ratio = max(0.05, args.max_tris / float(total_tris))
        print(f"[curate-ai] Decimando de {total_tris} para ~{args.max_tris} tris (ratio={ratio:.3f})")
        for o in meshes:
            mod = o.modifiers.new("DecimateWeb", "DECIMATE")
            mod.ratio = ratio
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.modifier_apply(modifier=mod.name)

    # Limita resolucao de texturas embutidas a 1024px para orcamento VRAM web
    for img in bpy.data.images:
        if img.size[0] > 1024 or img.size[1] > 1024:
            img.scale(min(1024, img.size[0]), min(1024, img.size[1]))

    os.makedirs(OUT_DIR, exist_ok=True)
    out_file = f"{args.slot}_ai.glb"
    out_path = os.path.join(OUT_DIR, out_file)

    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
        export_normals=True,
        export_texcoords=True,
        export_image_format="JPEG",
        export_image_quality=82,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
    )

    final_tris = sum(len(o.data.loop_triangles) for o in meshes if (o.data.calc_loop_triangles() or True))
    mn, mx = scene_bounds(meshes)
    size_kb = round(os.path.getsize(out_path) / 1024, 1)

    manifest = {"schemaVersion": 1, "dracoPath": "/draco/", "assets": {}}
    if os.path.exists(MANIFEST_PATH):
        with open(MANIFEST_PATH, "r", encoding="utf-8") as f:
            manifest = json.load(f)

    manifest.setdefault("assets", {})[args.slot] = {
        "path": f"/models/archviz/{out_file}",
        "version": f"ai-{int(time.time())}",
        "source": args.source,
        "license": "AI-Generated Asset Curated for Pulso RMM Ipojuca",
        "draco": True,
        "meshes": len(meshes),
        "triangles": final_tris,
        "sizeKb": size_kb,
        "dimsMeters": [round(mx.x - mn.x, 3), round(mx.z - mn.z, 3), round(mx.y - mn.y, 3)],
    }

    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print(f"[curate-ai] OK: {out_path} ({size_kb} KB, {len(meshes)} meshes, {final_tris} tris)")


if __name__ == "__main__":
    main()
