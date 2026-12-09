"""
Gerador ArchViz PBR + Draco da Biblioteca 3D Realista — Pulso RMM Ipojuca (Revisao Ciclo #21 - Fase C)

Executar:
  "C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" \
      --background --python frontend/tools/blender/build_archviz_assets.py

Saida:
  - frontend/public/models/archviz/*.glb (15 modelos PBR com texturas CC0 reais + Draco)
  - frontend/public/models/archviz/manifest.json (registro declarativo + metricas reais)

Convencao de eixos (Blender Z-up -> glTF Y-up):
  Blender +X -> glTF +X (largura)
  Blender +Y -> glTF -Z (profundidade / lado do operador na mesa/PC)
  Blender +Z -> glTF +Y (altura; Z=0 encosta no piso ou tampo)
"""

import json
import math
import os
import bmesh
import bpy
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
TEX_ROOT = os.path.join(FRONTEND_DIR, "public", "textures", "pbr")
OUT_DIR = os.path.join(FRONTEND_DIR, "public", "models", "archviz")

ASSET_VERSION = "21c"

# ---------------------------------------------------------------------------
# Utilitarios de cena, UV cubico metrico, materiais PBR CC0 e juncao de malha
# ---------------------------------------------------------------------------

def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.unit_settings.system = "METRIC"
    scene.unit_settings.scale_length = 1.0
    return scene


def load_image(rel_path, non_color=False):
    full = os.path.join(TEX_ROOT, rel_path)
    if not os.path.exists(full):
        return None
    img = bpy.data.images.load(full, check_existing=True)
    try:
        img.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
    except Exception:
        pass
    return img


def make_pbr_tex_material(
    name,
    slot=None,
    tint=(1.0, 1.0, 1.0),
    roughness=0.5,
    metallic=0.0,
    normal_strength=0.35,
    transmission=0.0,
    alpha=1.0,
    emission=None,
    emission_strength=1.5,
    uv_scale=1.0,
):
    mat = bpy.data.materials.get(name)
    if mat:
        return mat
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    nodes = nt.nodes
    links = nt.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Transmission Weight" in bsdf.inputs and transmission > 0:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        if hasattr(mat, "blend_method"):
            mat.blend_method = "BLEND"

    if emission is not None:
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength

    if slot:
        diff_img = load_image(os.path.join(slot, "diff.jpg"), non_color=False)
        nor_img = load_image(os.path.join(slot, "nor_gl.jpg"), non_color=True)
        arm_img = load_image(os.path.join(slot, "arm.jpg"), non_color=True)

        tex_coord = nodes.new("ShaderNodeTexCoord")
        mapping = nodes.new("ShaderNodeMapping")
        mapping.inputs["Scale"].default_value = (uv_scale, uv_scale, uv_scale)
        links.new(tex_coord.outputs["UV"], mapping.inputs["Vector"])

        if diff_img:
            tex_diff = nodes.new("ShaderNodeTexImage")
            tex_diff.image = diff_img
            links.new(mapping.outputs["Vector"], tex_diff.inputs["Vector"])
            if tint != (1.0, 1.0, 1.0):
                mix = nodes.new("ShaderNodeMix")
                mix.data_type = "RGBA"
                mix.blend_type = "MULTIPLY"
                mix.inputs["Factor"].default_value = 1.0
                mix.inputs[7].default_value = (*tint, 1.0)
                links.new(tex_diff.outputs["Color"], mix.inputs[6])
                links.new(mix.outputs[2], bsdf.inputs["Base Color"])
            else:
                links.new(tex_diff.outputs["Color"], bsdf.inputs["Base Color"])
        else:
            bsdf.inputs["Base Color"].default_value = (*tint, 1.0)

        if nor_img and normal_strength > 0:
            tex_nor = nodes.new("ShaderNodeTexImage")
            tex_nor.image = nor_img
            links.new(mapping.outputs["Vector"], tex_nor.inputs["Vector"])
            nor_node = nodes.new("ShaderNodeNormalMap")
            nor_node.inputs["Strength"].default_value = normal_strength
            links.new(tex_nor.outputs["Color"], nor_node.inputs["Color"])
            links.new(nor_node.outputs["Normal"], bsdf.inputs["Normal"])

        if arm_img:
            tex_arm = nodes.new("ShaderNodeTexImage")
            tex_arm.image = arm_img
            links.new(mapping.outputs["Vector"], tex_arm.inputs["Vector"])
            sep = nodes.new("ShaderNodeSeparateColor")
            links.new(tex_arm.outputs["Color"], sep.inputs["Color"])
            map_r = nodes.new("ShaderNodeMapRange")
            map_r.inputs["From Min"].default_value = 0.0
            map_r.inputs["From Max"].default_value = 1.0
            map_r.inputs["To Min"].default_value = max(0.08, roughness - 0.16)
            map_r.inputs["To Max"].default_value = min(0.96, roughness + 0.16)
            links.new(sep.outputs["Green"], map_r.inputs["Value"])
            links.new(map_r.outputs["Result"], bsdf.inputs["Roughness"])
    else:
        bsdf.inputs["Base Color"].default_value = (*tint, 1.0)

    return mat


def make_material_library():
    return {
        # Madeiras naturais PBR CC0 (oak_veneer_01)
        "oak_natural": make_pbr_tex_material(
            "Mat_OakNatural", slot="wood_slat_oak", tint=(1.0, 0.96, 0.90), roughness=0.46, normal_strength=0.32, uv_scale=1.1
        ),
        "oak_warm": make_pbr_tex_material(
            "Mat_OakWarm", slot="wood_slat_oak", tint=(0.82, 0.72, 0.60), roughness=0.50, normal_strength=0.38, uv_scale=1.2
        ),
        "walnut_exec": make_pbr_tex_material(
            "Mat_WalnutExec", slot="wood_slat_oak", tint=(0.48, 0.36, 0.26), roughness=0.42, normal_strength=0.36, uv_scale=1.15
        ),
        "stone_dark": make_pbr_tex_material(
            "Mat_StoneDark", slot="tech_floor_slate", tint=(0.28, 0.31, 0.34), roughness=0.32, metallic=0.06, normal_strength=0.22, uv_scale=0.9
        ),
        "leather_charcoal": make_pbr_tex_material(
            "Mat_LeatherCharcoal", slot="medical_leather", tint=(0.24, 0.26, 0.29), roughness=0.46, normal_strength=0.34, uv_scale=2.6
        ),
        # Quartzo / pedra clara PBR CC0 (porcelain_warm)
        "quartz_white": make_pbr_tex_material(
            "Mat_QuartzWhite", slot="porcelain_warm", tint=(0.98, 0.98, 0.97), roughness=0.28, metallic=0.04, normal_strength=0.14, uv_scale=0.8
        ),
        # Laminado arquitetonico fosco quente
        "laminate_ivory": make_pbr_tex_material(
            "Mat_LaminateIvory", slot="plaster_wall", tint=(0.95, 0.95, 0.93), roughness=0.44, normal_strength=0.08, uv_scale=1.5
        ),
        "clinical_white": make_pbr_tex_material(
            "Mat_ClinicalWhite", slot="plaster_wall", tint=(0.97, 0.98, 0.98), roughness=0.38, normal_strength=0.06, uv_scale=1.5
        ),
        # Estofados reais PBR CC0 (upholstery_linen & medical_leather)
        "fabric_charcoal": make_pbr_tex_material(
            "Mat_FabricCharcoal", slot="upholstery_linen", tint=(0.24, 0.27, 0.30), roughness=0.86, normal_strength=0.52, uv_scale=3.2
        ),
        "fabric_sage": make_pbr_tex_material(
            "Mat_FabricSage", slot="upholstery_linen", tint=(0.35, 0.46, 0.43), roughness=0.86, normal_strength=0.48, uv_scale=3.0
        ),
        "fabric_linen": make_pbr_tex_material(
            "Mat_FabricLinen", slot="upholstery_linen", tint=(0.92, 0.93, 0.90), roughness=0.84, normal_strength=0.35, uv_scale=2.5
        ),
        "medical_leather": make_pbr_tex_material(
            "Mat_MedicalLeather", slot="medical_leather", tint=(0.84, 0.90, 0.87), roughness=0.48, normal_strength=0.36, uv_scale=2.4
        ),
        # Metais PBR CC0 (brushed_metal)
        "metal_aluminum": make_pbr_tex_material(
            "Mat_Aluminum", slot="brushed_metal", tint=(0.82, 0.84, 0.86), roughness=0.28, metallic=0.88, normal_strength=0.22, uv_scale=2.0
        ),
        "metal_stainless": make_pbr_tex_material(
            "Mat_Stainless", slot="brushed_metal", tint=(0.88, 0.90, 0.92), roughness=0.22, metallic=0.92, normal_strength=0.18, uv_scale=2.2
        ),
        "metal_anthracite": make_pbr_tex_material(
            "Mat_Anthracite", slot="brushed_metal", tint=(0.22, 0.24, 0.27), roughness=0.42, metallic=0.72, normal_strength=0.20, uv_scale=2.0
        ),
        "chassis_dark": make_pbr_tex_material(
            "Mat_ChassisDark", slot="brushed_metal", tint=(0.14, 0.16, 0.19), roughness=0.44, metallic=0.35, normal_strength=0.16, uv_scale=2.6
        ),
        "matte_graphite": make_pbr_tex_material(
            "Mat_MatteGraphite", slot="plaster_wall", tint=(0.18, 0.20, 0.23), roughness=0.62, metallic=0.08, normal_strength=0.10, uv_scale=3.0
        ),
        # Concreto de vaso e elementos organicos
        "concrete_pot": make_pbr_tex_material(
            "Mat_ConcretePot", slot="concrete_walkway", tint=(0.84, 0.85, 0.83), roughness=0.82, normal_strength=0.36, uv_scale=1.6
        ),
        "soil": make_pbr_tex_material(
            "Mat_Soil", slot="plaster_wall", tint=(0.26, 0.20, 0.15), roughness=0.95, normal_strength=0.45, uv_scale=3.0
        ),
        "leaf_deep": make_pbr_tex_material(
            "Mat_LeafDeep", slot="upholstery_linen", tint=(0.16, 0.36, 0.21), roughness=0.58, normal_strength=0.18, uv_scale=4.0
        ),
        "leaf_mid": make_pbr_tex_material(
            "Mat_LeafMid", slot="upholstery_linen", tint=(0.24, 0.46, 0.27), roughness=0.54, normal_strength=0.16, uv_scale=4.0
        ),
        # Vidro fisico e telas/LEDs
        "glass_clear": make_pbr_tex_material(
            "Mat_GlassClear", tint=(0.82, 0.90, 0.94), roughness=0.07, metallic=0.05, alpha=0.34
        ),
        "screen": make_pbr_tex_material(
            "Mat_ScreenDisplay", tint=(0.05, 0.08, 0.12), roughness=0.18, metallic=0.08, emission=(0.06, 0.12, 0.20), emission_strength=0.28
        ),
        "led_green": make_pbr_tex_material(
            "Mat_StatusLed", tint=(0.18, 0.56, 0.38), roughness=0.22, emission=(0.18, 0.65, 0.42), emission_strength=1.8
        ),
        "led_warm_cove": make_pbr_tex_material(
            "Mat_WarmCove", tint=(1.0, 0.92, 0.78), roughness=0.3, emission=(1.0, 0.91, 0.74), emission_strength=1.15
        ),
        # Caixas farmaceuticas sobrias (tons clinicos reais, sem arco-iris infantil)
        "box_mint": make_pbr_tex_material("Mat_BoxMint", tint=(0.82, 0.90, 0.87), roughness=0.62),
        "box_slate": make_pbr_tex_material("Mat_BoxSlate", tint=(0.80, 0.85, 0.90), roughness=0.62),
        "box_sand": make_pbr_tex_material("Mat_BoxSand", tint=(0.91, 0.88, 0.81), roughness=0.64),
        "box_teal": make_pbr_tex_material("Mat_BoxTeal", tint=(0.22, 0.48, 0.42), roughness=0.58),
    }


def apply_box_uv(obj, uv_scale=1.0):
    """Projecao UV cubica em metros reais via bmesh (sem precisar de viewport/UI)."""
    mesh = obj.data
    if not mesh or not isinstance(mesh, bpy.types.Mesh):
        return
    bm = bmesh.new()
    bm.from_mesh(mesh)
    uv_layer = bm.loops.layers.uv.verify()
    mat_world = obj.matrix_world
    for face in bm.faces:
        n = (mat_world.to_3x3() @ face.normal).normalized()
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = mat_world @ loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x, co.y
            elif ax >= ay:
                u, v = co.y, co.z
            else:
                u, v = co.x, co.z
            loop[uv_layer].uv = (u * uv_scale, v * uv_scale)
    bm.to_mesh(mesh)
    bm.free()


def finish_mesh(obj, mat, bevel=0.0, segments=2, smooth=False):
    obj.data.materials.append(mat)
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(36)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    if smooth:
        for p in obj.data.polygons:
            p.use_smooth = True
    apply_box_uv(obj, 1.0)
    return obj


def box(name, size, loc, mat, bevel=0.006, segments=2, rot=(0, 0, 0), smooth=False):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    obj = bpy.context.object
    obj.name = name
    obj.scale = (size[0], size[1], size[2])
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish_mesh(obj, mat, bevel=bevel, segments=segments, smooth=smooth)


def cyl(name, radius, depth, loc, mat, rot=(0, 0, 0), verts=24, bevel=0.002, smooth=True):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot
    )
    obj = bpy.context.object
    obj.name = name
    return finish_mesh(obj, mat, bevel=bevel, segments=2, smooth=smooth)


def sphere(name, radius, loc, mat, scale=(1, 1, 1), rot=(0, 0, 0), segs=20, rings=12):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=segs, ring_count=rings, radius=radius, location=loc
    )
    obj = bpy.context.object
    obj.name = name
    obj.scale = scale
    obj.rotation_euler = rot
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return finish_mesh(obj, mat, bevel=0.0, smooth=True)


def join_static_objects(target_name, keep_separate=()):
    """Mescla todas as malhas estaticas em 1 unico mesh multi-material (reduz draw calls em ate 93%)."""
    keep_set = set(keep_separate)
    to_join = [
        o for o in bpy.context.scene.objects if o.type == "MESH" and o.name not in keep_set
    ]
    if len(to_join) <= 1:
        if to_join:
            to_join[0].name = target_name
        return
    bpy.ops.object.select_all(action="DESELECT")
    for o in to_join:
        o.select_set(True)
    bpy.context.view_layer.objects.active = to_join[0]
    bpy.ops.object.join()
    joined = bpy.context.view_layer.objects.active
    joined.name = target_name


def measure_scene_stats():
    tris = 0
    meshes = 0
    min_v = Vector((1e9, 1e9, 1e9))
    max_v = Vector((-1e9, -1e9, -1e9))
    for o in bpy.context.scene.objects:
        if o.type != "MESH":
            continue
        meshes += 1
        mesh = o.data
        mesh.calc_loop_triangles()
        tris += len(mesh.loop_triangles)
        for corner in o.bound_box:
            wc = o.matrix_world @ Vector(corner)
            min_v.x = min(min_v.x, wc.x)
            min_v.y = min(min_v.y, wc.y)
            min_v.z = min(min_v.z, wc.z)
            max_v.x = max(max_v.x, wc.x)
            max_v.y = max(max_v.y, wc.y)
            max_v.z = max(max_v.z, wc.z)
    # Converte dimensoes para glTF Y-up: width=X, height=Z, depth=Y
    dims = [
        round(max(0.0, max_v.x - min_v.x), 3),
        round(max(0.0, max_v.z - min_v.z), 3),
        round(max(0.0, max_v.y - min_v.y), 3),
    ]
    return {"meshes": meshes, "triangles": tris, "dims_m": dims}


def export_archviz_glb(filename_base, keep_separate=()):
    os.makedirs(OUT_DIR, exist_ok=True)
    join_static_objects(f"{filename_base}_Static", keep_separate=keep_separate)
    stats = measure_scene_stats()
    out_path = os.path.join(OUT_DIR, f"{filename_base}.glb")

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
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
    )
    size_kb = round(os.path.getsize(out_path) / 1024, 1)
    stats["size_kb"] = size_kb
    stats["file"] = f"{filename_base}.glb"
    print(f"[archviz-glb] {filename_base}.glb | {size_kb} KB | {stats['meshes']} meshes | {stats['triangles']} tris")
    return stats


# ===========================================================================
# 1. WORKSTATION PC v2 (<= 4 meshes, Draco, contrato ScreenDisplay/StatusLed/ActivityLed)
# ===========================================================================
def build_workstation_pc_v2(M):
    # Base pesada em aluminio escovado + haste inclinada ergonomica + suporte VESA
    box("MonitorBase", (0.24, 0.17, 0.011), (-0.06, -0.085, 0.0055), M["metal_aluminum"], bevel=0.004, segments=3)
    box("MonitorNeck", (0.044, 0.022, 0.235), (-0.06, -0.115, 0.125), M["metal_aluminum"], bevel=0.004, rot=(math.radians(-6), 0, 0))
    box("MonitorVesa", (0.082, 0.024, 0.082), (-0.06, -0.078, 0.255), M["chassis_dark"], bevel=0.004)

    # Moldura ultrafina 24" borderless + queixo inferior discreto em aluminio/grafite
    box("MonitorBackHousing", (0.548, 0.018, 0.326), (-0.06, -0.056, 0.282), M["chassis_dark"], bevel=0.005, segments=3)
    box("MonitorChin", (0.548, 0.020, 0.018), (-0.06, -0.054, 0.122), M["metal_anthracite"], bevel=0.003)

    # TELA INDEPENDENTE (ScreenDisplay — contrato RMM com UV 0..1 limpo voltado para +Y)
    bpy.ops.mesh.primitive_plane_add(
        size=1.0,
        location=(-0.06, -0.044, 0.287),
        rotation=(math.pi / 2, 0, math.pi),
    )
    screen = bpy.context.object
    screen.name = "ScreenDisplay"
    screen.scale = (0.530, 0.302, 1.0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    screen.data.materials.append(M["screen"])

    # Micro-LEDs fisicos de telemetria (contrato RMM)
    cyl("StatusLed", 0.0045, 0.006, (0.175, -0.043, 0.122), M["led_green"], rot=(math.pi / 2, 0, 0), verts=14, bevel=0)
    box("ActivityLed", (0.012, 0.005, 0.0045), (0.365, 0.186, 0.285), M["led_green"], bevel=0.001)

    # Gabinete Corporativo SFF (estilo Dell OptiPlex / Lenovo ThinkCentre)
    box("TowerShell", (0.165, 0.365, 0.355), (0.355, 0.0, 0.1775), M["chassis_dark"], bevel=0.009, segments=3)
    box("TowerFrontBezel", (0.156, 0.016, 0.344), (0.355, 0.182, 0.1775), M["matte_graphite"], bevel=0.005)
    # Grade de ventilacao frontal horizontal (estilo corporativo limpo)
    for i in range(6):
        box(f"VentBar_{i}", (0.126, 0.006, 0.007), (0.355, 0.191, 0.08 + i * 0.022), M["metal_anthracite"], bevel=0.001)
    # Friso vertical + portas USB + botao power
    box("TowerAccentStrip", (0.010, 0.008, 0.31), (0.415, 0.190, 0.178), M["metal_aluminum"], bevel=0.002)
    for i in range(2):
        box(f"UsbPort_{i}", (0.014, 0.005, 0.006), (0.33 + i * 0.024, 0.191, 0.285), M["metal_aluminum"], bevel=0.001)
    cyl("PowerBtn", 0.009, 0.006, (0.305, 0.191, 0.285), M["metal_aluminum"], rot=(math.pi / 2, 0, 0), verts=16, bevel=0.001)

    # Deskmat costurado em tecido grafite sob teclado e mouse (detalhe ArchViz realista!)
    box("DeskMat", (0.72, 0.29, 0.004), (0.01, 0.17, 0.002), M["fabric_charcoal"], bevel=0.0015, segments=2)

    # Teclado corporativo slim ABNT2 inclinado com fileiras esculpidas (baixo tri count, visual nitido)
    box("KeyboardDeck", (0.41, 0.135, 0.012), (-0.06, 0.185, 0.010), M["chassis_dark"], bevel=0.004, rot=(math.radians(-4), 0, 0))
    for r in range(5):
        box(
            f"KeyRow_{r}",
            (0.382 if r < 4 else 0.22, 0.018, 0.0065),
            (-0.06, 0.135 + r * 0.024, 0.0175 - r * 0.0016),
            M["matte_graphite"],
            bevel=0.0015,
            segments=1,
            rot=(math.radians(-4), 0, 0),
        )
    # Mouse ergonomico esculpido + scroll
    sphere("MouseBody", 0.048, (0.23, 0.19, 0.014), M["chassis_dark"], scale=(0.66, 1.12, 0.42), segs=18, rings=10)
    cyl("MouseWheel", 0.006, 0.006, (0.23, 0.16, 0.029), M["metal_aluminum"], rot=(0, math.pi / 2, 0), verts=12, bevel=0)

    return export_archviz_glb("workstation_pc_v2", keep_separate=("ScreenDisplay", "StatusLed", "ActivityLed"))


# ===========================================================================
# 1B. WORKSTATION LAPTOP v2 (Notebook Corporativo PBR + Draco, contrato ScreenDisplay/StatusLed/ActivityLed)
# ===========================================================================
def build_workstation_laptop_v2(M):
    # Deskmat discreto sob o notebook e mouse sem fio
    box("DeskMat", (0.64, 0.31, 0.004), (0.0, 0.105, 0.002), M["fabric_charcoal"], bevel=0.0015, segments=2)

    # Pes de borracha discretos sob a base unibody
    for rx in (-0.21, 0.11):
        for ry in (-0.01, 0.20):
            box(f"Foot_{rx}_{ry}", (0.028, 0.014, 0.003), (rx, ry, 0.0055), M["chassis_dark"], bevel=0.001, segments=1)

    # Base unibody fina em aluminio escovado (estilo corporativo Dell Latitude / ThinkPad)
    cx = -0.05
    box("LaptopBase", (0.40, 0.268, 0.015), (cx, 0.098, 0.0145), M["metal_aluminum"], bevel=0.0045, segments=3)
    # Rebaixo do teclado + 5 fileiras chiclet escuras
    box("KeyboardWell", (0.348, 0.116, 0.003), (cx, 0.068, 0.0222), M["chassis_dark"], bevel=0.001, segments=1)
    for r in range(5):
        row_w = 0.332 if r < 4 else 0.21
        box(
            f"LaptopKeyRow_{r}",
            (row_w, 0.017, 0.0035),
            (cx, 0.026 + r * 0.021, 0.0242),
            M["matte_graphite"],
            bevel=0.001,
            segments=1,
        )
    # Trackpad central em vidro grafite + vinco frontal de abertura
    box("LaptopTrackpad", (0.120, 0.072, 0.0022), (cx, 0.178, 0.0222), M["metal_anthracite"], bevel=0.001, segments=1)
    box("ThumbNotch", (0.064, 0.008, 0.004), (cx, 0.231, 0.019), M["matte_graphite"], bevel=0.001, segments=1)

    # Dobradica cilindrica traseira
    hy = -0.032
    hz = 0.021
    cyl("LaptopHinge", 0.0085, 0.28, (cx, hy, hz), M["chassis_dark"], rot=(0, math.pi / 2, 0), verts=16, bevel=0.001)

    # Tampa aberta a 108 graus (18 graus para tras a partir da vertical)
    tilt_rad = math.radians(18)
    sin_t = math.sin(tilt_rad)
    cos_t = math.cos(tilt_rad)
    lid_h = 0.258
    half_h = lid_h * 0.5
    lid_y = hy - half_h * sin_t
    lid_z = hz + half_h * cos_t

    # Tampa externa em aluminio + emblema sutil traseiro
    box("LaptopLidBack", (0.40, 0.007, lid_h), (cx, lid_y, lid_z), M["metal_aluminum"], bevel=0.0035, segments=3, rot=(tilt_rad, 0, 0))
    box(
        "LaptopBackEmblem",
        (0.056, 0.002, 0.014),
        (cx, lid_y - 0.004 * cos_t, lid_z - 0.004 * sin_t),
        M["metal_anthracite"],
        bevel=0.0005,
        segments=1,
        rot=(tilt_rad, 0, 0),
    )

    # Moldura frontal escura ultrafina da tela
    box(
        "LaptopScreenBezel",
        (0.390, 0.004, 0.248),
        (cx, lid_y + 0.0035 * cos_t, lid_z + 0.0035 * sin_t),
        M["chassis_dark"],
        bevel=0.0015,
        segments=2,
        rot=(tilt_rad, 0, 0),
    )

    # TELA INDEPENDENTE (ScreenDisplay — contrato RMM com UV 0..1 voltado para o operador)
    scr_off_n = 0.0064
    scr_off_u = 0.005
    bpy.ops.mesh.primitive_plane_add(
        size=1.0,
        location=(
            cx,
            lid_y + scr_off_n * cos_t - scr_off_u * sin_t,
            lid_z + scr_off_n * sin_t + scr_off_u * cos_t,
        ),
        rotation=(math.pi / 2 - tilt_rad, 0, math.pi),
    )
    screen = bpy.context.object
    screen.name = "ScreenDisplay"
    screen.scale = (0.368, 0.214, 1.0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    screen.data.materials.append(M["screen"])

    # Micro-LEDs fisicos de telemetria (contrato RMM)
    box("StatusLed", (0.042, 0.006, 0.0045), (cx, 0.233, 0.013), M["led_green"], bevel=0.001, segments=1)
    box("ActivityLed", (0.005, 0.014, 0.0045), (cx + 0.201, 0.048, 0.0145), M["led_green"], bevel=0.001, segments=1)

    # Mouse sem fio compacto ao lado do notebook
    sphere("WirelessMouse", 0.045, (0.225, 0.135, 0.013), M["chassis_dark"], scale=(0.64, 1.08, 0.40), segs=18, rings=10)
    cyl("WirelessMouseWheel", 0.0055, 0.0055, (0.225, 0.108, 0.027), M["metal_aluminum"], rot=(0, math.pi / 2, 0), verts=12, bevel=0)

    return export_archviz_glb("workstation_laptop_v2", keep_separate=("ScreenDisplay", "StatusLed", "ActivityLed"))


# ===========================================================================
# 2. OFFICE DESK v2 (Carvalho PBR + estrutura aco antracite + gaveteiro moderno)
# ===========================================================================
def build_office_desk_v2(M):
    W, H, D = 1.536, 0.815, 0.78
    # Tampo principal em carvalho natural PBR + sub-tampo recuado (efeito flutuante moderno)
    box("DeskTop", (W, D, 0.036), (0, 0, H - 0.018), M["oak_natural"], bevel=0.008, segments=3)
    box("DeskShadowReveal", (W - 0.06, D - 0.06, 0.014), (0, 0, H - 0.043), M["metal_anthracite"], bevel=0.002)
    # Pernas em quadro U em aco antracite escovado
    for sx in (-1, 1):
        px = sx * (W / 2 - 0.042)
        box(f"LegFront_{sx}", (0.042, 0.042, H - 0.05), (px, D / 2 - 0.055, (H - 0.05) / 2), M["metal_anthracite"], bevel=0.004)
        box(f"LegBack_{sx}", (0.042, 0.042, H - 0.05), (px, -D / 2 + 0.055, (H - 0.05) / 2), M["metal_anthracite"], bevel=0.004)
        box(f"LegFootBar_{sx}", (0.044, D - 0.07, 0.026), (px, 0, 0.013), M["metal_anthracite"], bevel=0.004)
        box(f"LegTopBar_{sx}", (0.042, D - 0.07, 0.028), (px, 0, H - 0.052), M["metal_anthracite"], bevel=0.003)
    # Travessa estrutural + painel de modestia elegante
    box("ModestyPanel", (W - 0.14, 0.020, 0.36), (0, -D / 2 + 0.095, H - 0.28), M["laminate_ivory"], bevel=0.004)
    # Gaveteiro corporativo integrado com puxadores lineares em aluminio
    gx = W / 2 - 0.255
    box("PedestalBody", (0.41, D - 0.14, 0.64), (gx, 0.02, 0.34), M["laminate_ivory"], bevel=0.006)
    box("PedestalPlinth", (0.37, D - 0.18, 0.025), (gx, 0.02, 0.0125), M["metal_anthracite"], bevel=0.002)
    for i, (zh, hh) in enumerate([(0.15, 0.21), (0.37, 0.19), (0.57, 0.17)]):
        box(f"Drawer_{i}", (0.39, 0.02, hh), (gx, D / 2 - 0.055, zh), M["clinical_white"], bevel=0.004)
        box(f"Pull_{i}", (0.16, 0.016, 0.014), (gx, D / 2 - 0.042, zh + hh * 0.34), M["metal_aluminum"], bevel=0.003)
    # Passa-cabo em aluminio embutido no tampo
    cyl("CableGrommet", 0.032, 0.012, (-W / 2 + 0.24, -0.22, H - 0.004), M["metal_aluminum"], verts=20, bevel=0.002)
    return export_archviz_glb("office_desk_v2")


# ===========================================================================
# 3. ERGONOMIC CHAIR v2 (Tecido grafite PBR + base aluminio 5 pontas — fim da cadeira azul brinquedo!)
# ===========================================================================
def build_ergonomic_chair_v2(M):
    seat_z = 0.47
    # Assento anatomico estofado em tecido grafite PBR
    box("SeatCushion", (0.48, 0.47, 0.072), (0, 0.01, seat_z), M["fabric_charcoal"], bevel=0.028, segments=4, smooth=True)
    box("SeatPan", (0.44, 0.43, 0.024), (0, 0.0, seat_z - 0.044), M["chassis_dark"], bevel=0.008)
    # Encosto ergonomico com curvatura lombar + moldura estrutural
    box("BackFrame", (0.45, 0.038, 0.56), (0, -0.225, seat_z + 0.33), M["chassis_dark"], bevel=0.014, segments=3, rot=(math.radians(-7), 0, 0), smooth=True)
    box("BackMesh", (0.40, 0.042, 0.51), (0, -0.218, seat_z + 0.33), M["fabric_charcoal"], bevel=0.018, segments=3, rot=(math.radians(-7), 0, 0), smooth=True)
    box("LumbarSupport", (0.36, 0.046, 0.10), (0, -0.208, seat_z + 0.19), M["metal_anthracite"], bevel=0.014, smooth=True)
    box("BackSpine", (0.075, 0.04, 0.32), (0, -0.245, seat_z + 0.09), M["metal_aluminum"], bevel=0.008, rot=(math.radians(14), 0, 0))
    # Pistao pneumatico cromado + estrela 5 pontas em aluminio escovado + rodizios
    cyl("PistonChrome", 0.022, 0.25, (0, 0.0, seat_z - 0.18), M["metal_stainless"], verts=20, bevel=0.002)
    cyl("PistonSleeve", 0.036, 0.14, (0, 0.0, 0.14), M["chassis_dark"], verts=20, bevel=0.002)
    cyl("BaseHub", 0.055, 0.06, (0, 0.0, 0.08), M["metal_aluminum"], verts=20, bevel=0.004)
    for i in range(5):
        a = math.radians(i * 72 + 18)
        cx, cy = math.cos(a) * 0.155, math.sin(a) * 0.155
        box(f"StarLeg_{i}", (0.28, 0.038, 0.024), (cx, cy, 0.068), M["metal_aluminum"], bevel=0.006, rot=(0, math.radians(5), a))
        cyl(f"Caster_{i}", 0.026, 0.028, (math.cos(a) * 0.285, math.sin(a) * 0.285, 0.026), M["chassis_dark"], rot=(math.pi / 2, 0, a), verts=16, bevel=0.002)
    # Bracos em T com apoio emborrachado
    for sx in (-1, 1):
        box(f"ArmSupport_{sx}", (0.028, 0.036, 0.21), (sx * 0.255, -0.01, seat_z + 0.095), M["metal_anthracite"], bevel=0.005)
        box(f"ArmBracket_{sx}", (0.09, 0.034, 0.022), (sx * 0.215, -0.01, seat_z - 0.01), M["metal_anthracite"], bevel=0.004)
        box(f"ArmPad_{sx}", (0.068, 0.25, 0.026), (sx * 0.255, 0.01, seat_z + 0.205), M["matte_graphite"], bevel=0.010, smooth=True)
    return export_archviz_glb("ergonomic_chair_v2")


# ===========================================================================
# 4. RECEPTION COUNTER v2 (Balcao arquitetonico em L: ripado carvalho PBR + quartzo branco + sanca quente)
# ===========================================================================
def build_reception_counter_v2(M):
    H = 1.02
    # Corpo principal (tampo interno em 1.02m para o workstation_pc_v2!)
    box("CounterBaseMain", (2.10, 0.62, H - 0.05), (0, 0.30, (H - 0.05) / 2), M["laminate_ivory"], bevel=0.008)
    box("CounterTopMain", (2.16, 0.68, 0.045), (0, 0.30, H - 0.0225), M["quartz_white"], bevel=0.009, segments=3)
    box("CounterBaseWing", (0.62, 1.32, H - 0.05), (-0.74, -0.35, (H - 0.05) / 2), M["laminate_ivory"], bevel=0.008)
    box("CounterTopWing", (0.68, 1.38, 0.045), (-0.74, -0.35, H - 0.0225), M["quartz_white"], bevel=0.009, segments=3)
    # Rodape recuado escuro + filete de iluminacao arquitetonica morna (3000K sutil)
    box("KickMain", (2.06, 0.56, 0.085), (0, 0.31, 0.0425), M["metal_anthracite"], bevel=0.003)
    box("KickWing", (0.56, 1.28, 0.085), (-0.74, -0.35, 0.0425), M["metal_anthracite"], bevel=0.003)
    box("WarmCoveMain", (1.96, 0.012, 0.018), (0, 0.006, 0.088), M["led_warm_cove"], bevel=0.002)
    # Painel frontal ripado em carvalho natural PBR (15 ripas com fundo escuro)
    box("FasciaBackdrop", (1.98, 0.018, H - 0.16), (0.04, -0.008, (H - 0.16) / 2 + 0.095), M["chassis_dark"], bevel=0.002)
    for i in range(15):
        box(
            f"FrontSlat_{i}",
            (0.078, 0.026, H - 0.18),
            (-0.88 + i * 0.132, -0.022, (H - 0.18) / 2 + 0.10),
            M["oak_warm"],
            bevel=0.004,
        )
    # Ripado lateral na asa do balcao voltado ao paciente
    for i in range(9):
        box(
            f"WingSlat_{i}",
            (0.026, 0.085, H - 0.18),
            (-1.062, -0.92 + i * 0.142, (H - 0.18) / 2 + 0.10),
            M["oak_warm"],
            bevel=0.004,
        )
    # Balcao alto discreto de atendimento em quartzo (lado direito, livre da area do monitor)
    box("ReceptionRiser", (0.96, 0.24, 0.14), (0.56, 0.08, H + 0.07), M["quartz_white"], bevel=0.007)
    box("ReceptionLedge", (1.02, 0.30, 0.032), (0.56, 0.08, H + 0.148), M["oak_natural"], bevel=0.006)
    return export_archviz_glb("reception_counter_v2")


# ===========================================================================
# 5. WAITING BENCH v2 (Longarina 3 lugares estofada PBR + estrutura inox/antracite)
# ===========================================================================
def build_waiting_bench_v2(M):
    # Barra estrutural + 2 pes arqueados em aluminio escovado
    box("BenchBeam", (1.66, 0.055, 0.055), (0, -0.02, 0.36), M["metal_anthracite"], bevel=0.006)
    for sx in (-1, 1):
        box(f"BenchLeg_{sx}", (0.045, 0.44, 0.36), (sx * 0.74, -0.02, 0.18), M["metal_aluminum"], bevel=0.008)
        box(f"BenchFoot_{sx}", (0.07, 0.50, 0.018), (sx * 0.74, -0.02, 0.009), M["metal_anthracite"], bevel=0.004)
        # Bracos laterais elegantes
        box(f"BenchArm_{sx}", (0.036, 0.36, 0.19), (sx * 0.85, -0.04, 0.48), M["metal_aluminum"], bevel=0.008)
    # 3 assentos individuais ergonomicos estofados em linho verde-salvia sobrio PBR
    for i in range(3):
        cx = (i - 1) * 0.54
        box(f"SeatShell_{i}", (0.50, 0.44, 0.042), (cx, 0.01, 0.415), M["oak_natural"], bevel=0.010, smooth=True)
        box(f"SeatPad_{i}", (0.47, 0.41, 0.048), (cx, 0.015, 0.452), M["fabric_sage"], bevel=0.016, segments=3, smooth=True)
        box(f"BackShell_{i}", (0.49, 0.036, 0.36), (cx, -0.215, 0.62), M["oak_natural"], bevel=0.010, rot=(math.radians(-10), 0, 0), smooth=True)
        box(f"BackPad_{i}", (0.46, 0.044, 0.32), (cx, -0.198, 0.625), M["fabric_sage"], bevel=0.015, segments=3, rot=(math.radians(-10), 0, 0), smooth=True)
    return export_archviz_glb("waiting_bench_v2")


# ===========================================================================
# 6. STORAGE CABINET v2 (Armario alto arquitetonico marfim + carvalho + puxadores aluminio)
# ===========================================================================
def build_storage_cabinet_v2(M):
    H = 1.82
    box("CabPlinth", (0.86, 0.41, 0.07), (0, 0, 0.035), M["metal_anthracite"], bevel=0.003)
    box("CabBody", (0.90, 0.44, H - 0.09), (0, 0, 0.07 + (H - 0.09) / 2), M["laminate_ivory"], bevel=0.007)
    box("CabTop", (0.92, 0.46, 0.026), (0, 0, H - 0.013), M["oak_natural"], bevel=0.006)
    # Portas duplas inferiores em carvalho natural + portas superiores em branco clinico fosco
    for sx in (-1, 1):
        box(f"LowDoor_{sx}", (0.43, 0.020, 0.78), (sx * 0.222, 0.226, 0.48), M["oak_natural"], bevel=0.005)
        box(f"LowHandle_{sx}", (0.014, 0.022, 0.16), (sx * 0.042, 0.244, 0.72), M["metal_aluminum"], bevel=0.003)
        box(f"UpDoor_{sx}", (0.43, 0.020, 0.86), (sx * 0.222, 0.226, 1.34), M["clinical_white"], bevel=0.005)
        box(f"UpHandle_{sx}", (0.014, 0.022, 0.18), (sx * 0.042, 0.244, 1.08), M["metal_aluminum"], bevel=0.003)
    return export_archviz_glb("storage_cabinet_v2")


# ===========================================================================
# 7. THERMAL PRINTER v2 (Compacta moderna + StatusLed_Printer preservado)
# ===========================================================================
def build_thermal_printer_v2(M):
    box("PrinterBase", (0.22, 0.26, 0.032), (0, 0, 0.016), M["chassis_dark"], bevel=0.006)
    box("PrinterBody", (0.205, 0.245, 0.135), (0, 0, 0.098), M["matte_graphite"], bevel=0.012, segments=3)
    box("PrinterTopLid", (0.20, 0.21, 0.028), (0, 0.012, 0.174), M["chassis_dark"], bevel=0.010, segments=3)
    box("PaperExitSlot", (0.11, 0.012, 0.006), (0, -0.092, 0.185), M["metal_anthracite"], bevel=0.001)
    box("ReceiptPaper", (0.095, 0.042, 0.002), (0, -0.112, 0.194), M["clinical_white"], bevel=0.0005, rot=(math.radians(24), 0, 0))
    box("FeedButton", (0.024, 0.008, 0.016), (0.068, -0.123, 0.138), M["metal_aluminum"], bevel=0.002)
    cyl("StatusLed_Printer", 0.005, 0.006, (-0.068, -0.124, 0.138), M["led_green"], rot=(math.pi / 2, 0, 0), verts=14, bevel=0)
    return export_archviz_glb("thermal_printer_v2", keep_separate=("StatusLed_Printer",))


# ===========================================================================
# 8. WATER DISPENSER v2 (Purificador de coluna moderno inox/branco — sem galao azul plastico!)
# ===========================================================================
def build_water_dispenser_v2(M):
    box("TowerBase", (0.35, 0.36, 0.04), (0, 0, 0.02), M["metal_anthracite"], bevel=0.006)
    box("TowerBody", (0.33, 0.34, 1.06), (0, 0, 0.57), M["clinical_white"], bevel=0.016, segments=3)
    box("TowerTopCap", (0.335, 0.345, 0.032), (0, 0, 1.112), M["metal_stainless"], bevel=0.008)
    # Nicho frontal em aco inox escovado com bicas e bandeja pingadeira
    box("RecessBack", (0.24, 0.02, 0.28), (0, -0.155, 0.84), M["chassis_dark"], bevel=0.003)
    box("StainlessFascia", (0.28, 0.016, 0.12), (0, -0.168, 1.02), M["metal_stainless"], bevel=0.004)
    box("DripTray", (0.26, 0.09, 0.034), (0, -0.195, 0.69), M["metal_anthracite"], bevel=0.005)
    box("DripGrill", (0.23, 0.07, 0.006), (0, -0.195, 0.71), M["metal_stainless"], bevel=0.001)
    for sx in (-0.05, 0.05):
        cyl(f"Tap_{sx}", 0.012, 0.045, (sx, -0.175, 0.94), M["metal_stainless"], verts=14, bevel=0.002)
    cyl("StatusLed_Dispenser", 0.006, 0.006, (0.095, -0.178, 1.02), M["led_green"], rot=(math.pi / 2, 0, 0), verts=14, bevel=0)
    return export_archviz_glb("water_dispenser_v2", keep_separate=("StatusLed_Dispenser",))


# ===========================================================================
# 9. DECORATIVE PLANT v2 (Vaso cimento queimado + planta botanica Ficus/Monstera realista <= 3.5k tris)
# ===========================================================================
def build_decorative_plant_v2(M):
    # Vaso cilindrico conico em concreto arquitetonico com borda chanfrada + substrato
    cyl("ConcretePot", 0.19, 0.36, (0, 0, 0.18), M["concrete_pot"], verts=24, bevel=0.010)
    cyl("PotRim", 0.20, 0.03, (0, 0, 0.35), M["concrete_pot"], verts=24, bevel=0.006)
    cyl("PotSoil", 0.172, 0.03, (0, 0, 0.338), M["soil"], verts=20, bevel=0)
    # 3 caules organicos + 14 folhas arqueadas em 2 tons de verde botanico
    stems = [
        (0.0, 0.0, 0.72, 0.05, 0.04),
        (-0.04, 0.03, 0.56, -0.16, 0.12),
        (0.05, -0.03, 0.62, 0.14, -0.12),
    ]
    for si, (sx, sy, sh, rx, ry) in enumerate(stems):
        cyl(f"Stem_{si}", 0.011, sh, (sx, sy, 0.34 + sh / 2), M["oak_warm"], rot=(rx, ry, 0), verts=8, bevel=0)
    for i in range(14):
        angle = i * 2.39996  # angulo aureo (distribuicao botanica natural!)
        tier = i / 13.0
        radius = 0.06 + (1.0 - abs(tier - 0.5)) * 0.16
        z = 0.46 + tier * 0.60
        lx = math.cos(angle) * radius
        ly = math.sin(angle) * radius
        tilt = math.radians(38 + (1.0 - tier) * 28)
        mat_leaf = M["leaf_mid"] if i % 2 == 0 else M["leaf_deep"]
        sphere(
            f"Leaf_{i}",
            0.13,
            (lx, ly, z),
            mat_leaf,
            scale=(0.56, 1.12, 0.075),
            rot=(tilt * math.sin(angle), -tilt * math.cos(angle), angle),
            segs=10,
            rings=6,
        )
    return export_archviz_glb("decorative_plant_v2")


# ===========================================================================
# 10. EXAM BED v2 (Maca clinica articulada estofada PBR + escadinha inox — Consultorio!)
# ===========================================================================
def build_exam_bed_v2(M):
    # Estrutura em aco tubular branco clinico + prateleira inferior
    box("BedFrameTop", (1.82, 0.68, 0.055), (0, 0, 0.68), M["clinical_white"], bevel=0.008)
    for sx in (-0.82, 0.82):
        for sy in (-0.28, 0.28):
            cyl(f"BedLeg_{sx}_{sy}", 0.024, 0.68, (sx, sy, 0.34), M["clinical_white"], verts=16, bevel=0.002)
            cyl(f"BedFoot_{sx}_{sy}", 0.028, 0.018, (sx, sy, 0.009), M["metal_anthracite"], verts=14, bevel=0.001)
    box("BedLowerShelf", (1.58, 0.54, 0.024), (0, 0, 0.24), M["laminate_ivory"], bevel=0.005)
    # Colchonete principal em courino medico PBR + cabeceira levemente elevada + rolo de lencol
    box("MattressMain", (1.30, 0.72, 0.10), (0.28, 0, 0.755), M["medical_leather"], bevel=0.032, segments=4, smooth=True)
    box(
        "MattressHead",
        (0.56, 0.72, 0.095),
        (-0.62, 0, 0.82),
        M["medical_leather"],
        bevel=0.030,
        segments=4,
        rot=(0, math.radians(-16), 0),
        smooth=True,
    )
    box("PaperSheet", (1.18, 0.66, 0.006), (0.26, 0, 0.808), M["clinical_white"], bevel=0.002)
    cyl("PaperRoll", 0.042, 0.62, (-0.88, 0, 0.72), M["clinical_white"], rot=(math.pi / 2, 0, 0), verts=18, bevel=0.002)
    # Escadinha hospitalar de 2 degraus em inox + piso antiderrapante grafite
    box("StepFrame", (0.42, 0.42, 0.02), (0.05, 0.56, 0.01), M["metal_stainless"], bevel=0.003)
    for sx in (-0.18, 0.18):
        cyl(f"StepLegF_{sx}", 0.012, 0.18, (0.05 + sx, 0.68, 0.09), M["metal_stainless"], verts=12, bevel=0)
        cyl(f"StepLegB_{sx}", 0.012, 0.34, (0.05 + sx, 0.46, 0.17), M["metal_stainless"], verts=12, bevel=0)
    box("Step1", (0.40, 0.20, 0.022), (0.05, 0.66, 0.185), M["metal_anthracite"], bevel=0.004)
    box("Step2", (0.40, 0.20, 0.022), (0.05, 0.48, 0.345), M["metal_anthracite"], bevel=0.004)
    return export_archviz_glb("exam_bed_v2")


# ===========================================================================
# 11. CLINICAL SINK CABINET v2 (Bancada clinica com cuba inox + torneira + alcool gel)
# ===========================================================================
def build_clinical_sink_cabinet_v2(M):
    box("SinkPlinth", (1.26, 0.50, 0.08), (0, 0, 0.04), M["metal_anthracite"], bevel=0.003)
    box("SinkCabinet", (1.30, 0.54, 0.78), (0, 0, 0.47), M["clinical_white"], bevel=0.007)
    box("SinkCounterTop", (1.34, 0.58, 0.036), (0, 0, 0.878), M["quartz_white"], bevel=0.007, segments=3)
    box("SinkBacksplash", (1.34, 0.024, 0.14), (0, -0.278, 0.96), M["quartz_white"], bevel=0.004)
    for i in range(3):
        box(f"SinkDoor_{i}", (0.41, 0.018, 0.72), (-0.42 + i * 0.42, 0.275, 0.47), M["laminate_ivory"], bevel=0.004)
        box(f"SinkPull_{i}", (0.014, 0.020, 0.14), (-0.42 + i * 0.42 + 0.15, 0.290, 0.68), M["metal_aluminum"], bevel=0.003)
    # Cuba inox embutida + torneira bica alta clinica + dispensador de alcool gel
    box("BasinRim", (0.48, 0.38, 0.014), (-0.22, 0.02, 0.898), M["metal_stainless"], bevel=0.004)
    box("BasinInner", (0.42, 0.32, 0.008), (-0.22, 0.02, 0.892), M["metal_anthracite"], bevel=0.002)
    cyl("FaucetStem", 0.014, 0.24, (-0.22, -0.21, 1.01), M["metal_stainless"], verts=16, bevel=0.002)
    box("FaucetSpout", (0.020, 0.16, 0.020), (-0.22, -0.135, 1.12), M["metal_stainless"], bevel=0.006)
    cyl("FaucetTip", 0.012, 0.04, (-0.22, -0.065, 1.095), M["metal_stainless"], verts=14, bevel=0.002)
    box("SoapDispenser", (0.09, 0.08, 0.19), (0.34, -0.23, 1.18), M["clinical_white"], bevel=0.008)
    box("SoapWindow", (0.022, 0.006, 0.09), (0.34, -0.188, 1.18), M["box_mint"], bevel=0.001)
    return export_archviz_glb("clinical_sink_cabinet_v2")


# ===========================================================================
# 12. PRIVACY SCREEN v2 (Biombo hospitalar articulado 3 folhas com tecido linho PBR)
# ===========================================================================
def build_privacy_screen_v2(M):
    panels = [
        (-0.56, 0.06, math.radians(16)),
        (0.0, 0.0, math.radians(-8)),
        (0.56, 0.06, math.radians(14)),
    ]
    for i, (px, py, rz) in enumerate(panels):
        # Moldura metalica fina + tela em tecido linho claro PBR
        box(f"ScrTop_{i}", (0.56, 0.022, 0.022), (px, py, 1.66), M["metal_aluminum"], bevel=0.004, rot=(0, 0, rz))
        box(f"ScrBot_{i}", (0.56, 0.022, 0.022), (px, py, 0.22), M["metal_aluminum"], bevel=0.004, rot=(0, 0, rz))
        for sx in (-0.27, 0.27):
            ox = px + sx * math.cos(rz)
            oy = py + sx * math.sin(rz)
            cyl(f"ScrPost_{i}_{sx}", 0.011, 1.64, (ox, oy, 0.86), M["metal_aluminum"], verts=12, bevel=0)
            cyl(f"ScrWheel_{i}_{sx}", 0.020, 0.018, (ox, oy, 0.02), M["chassis_dark"], rot=(math.pi / 2, 0, 0), verts=12, bevel=0)
        box(f"ScrFabric_{i}", (0.51, 0.012, 1.40), (px, py, 0.94), M["fabric_linen"], bevel=0.002, rot=(0, 0, rz))
    return export_archviz_glb("privacy_screen_v2")


# ===========================================================================
# 13. PHARMACY SHELF v2 (Estante clinica + caixas organizadoras sobrias — Farmacia!)
# ===========================================================================
def build_pharmacy_shelf_v2(M):
    W, D, H = 2.20, 0.44, 1.96
    box("ShelfBack", (W - 0.04, 0.02, H - 0.08), (0, -D / 2 + 0.01, H / 2), M["laminate_ivory"], bevel=0.003)
    for sx in (-W / 2 + 0.025, 0.0, W / 2 - 0.025):
        box(f"Post_{sx}", (0.036, D, H), (sx, 0, H / 2), M["metal_aluminum"], bevel=0.004)
    box("ShelfTopCap", (W, D + 0.02, 0.032), (0, 0, H - 0.016), M["oak_natural"], bevel=0.005)
    box("ShelfKick", (W - 0.04, D - 0.04, 0.08), (0, 0, 0.04), M["metal_anthracite"], bevel=0.003)
    box_mats = [M["box_mint"], M["clinical_white"], M["box_slate"], M["box_sand"], M["box_teal"]]
    for si, z in enumerate([0.36, 0.74, 1.12, 1.50]):
        box(f"Board_{si}", (W - 0.06, D - 0.02, 0.026), (0, 0.01, z), M["clinical_white"], bevel=0.004)
        for bi in range(8):
            bx = -W / 2 + 0.17 + bi * 0.265
            if abs(bx) < 0.09:
                continue
            bm = box_mats[(si * 3 + bi) % len(box_mats)]
            bh = 0.17 if (si + bi) % 3 != 0 else 0.13
            box(f"MedBin_{si}_{bi}", (0.21, 0.30, bh), (bx, 0.03, z + 0.014 + bh / 2), bm, bevel=0.005)
            # Etiqueta frontal discreta na caixa
            box(f"MedLbl_{si}_{bi}", (0.09, 0.005, 0.035), (bx, 0.184, z + 0.014 + bh * 0.62), M["clinical_white"], bevel=0.001)
    return export_archviz_glb("pharmacy_shelf_v2")


# ===========================================================================
# 14. VACCINE FRIDGE v2 (Camara fria de vacinas com porta de vidro + visor digital)
# ===========================================================================
def build_vaccine_fridge_v2(M):
    W, D, H = 0.72, 0.64, 1.88
    box("FridgeBody", (W, D, H - 0.06), (0, 0, 0.06 + (H - 0.06) / 2), M["clinical_white"], bevel=0.014, segments=3)
    box("FridgePlinth", (W - 0.06, D - 0.06, 0.06), (0, 0, 0.03), M["metal_anthracite"], bevel=0.004)
    # Cabecote tecnico superior com visor digital discreto (2°C - 8°C)
    box("FridgeHeader", (W - 0.04, 0.03, 0.22), (0, D / 2 + 0.006, H - 0.14), M["laminate_ivory"], bevel=0.006)
    box("TempDisplay", (0.14, 0.010, 0.055), (0, D / 2 + 0.022, H - 0.14), M["chassis_dark"], bevel=0.002)
    box("TempDigits", (0.08, 0.004, 0.022), (0, D / 2 + 0.028, H - 0.14), M["led_green"], bevel=0.001)
    # Porta de vidro com moldura em aluminio escovado + puxador vertical longo
    box("DoorFrameT", (W - 0.06, 0.042, 0.055), (0, D / 2 + 0.016, H - 0.30), M["metal_aluminum"], bevel=0.005)
    box("DoorFrameB", (W - 0.06, 0.042, 0.055), (0, D / 2 + 0.016, 0.14), M["metal_aluminum"], bevel=0.005)
    box("DoorFrameL", (0.055, 0.042, 1.44), (-W / 2 + 0.058, D / 2 + 0.016, 0.86), M["metal_aluminum"], bevel=0.005)
    box("DoorFrameR", (0.055, 0.042, 1.44), (W / 2 - 0.058, D / 2 + 0.016, 0.86), M["metal_aluminum"], bevel=0.005)
    box("DoorGlass", (W - 0.16, 0.014, 1.35), (0, D / 2 + 0.018, 0.86), M["glass_clear"], bevel=0.001)
    box("DoorHandle", (0.022, 0.045, 0.62), (W / 2 - 0.06, D / 2 + 0.056, 1.02), M["metal_stainless"], bevel=0.006)
    # Prateleiras internas + caixas termicas de vacinas visiveis atraves do vidro
    for i, z in enumerate([0.42, 0.74, 1.06, 1.36]):
        box(f"FridgeShelf_{i}", (W - 0.14, D - 0.16, 0.016), (0, 0.02, z), M["metal_stainless"], bevel=0.002)
        box(f"VacTrayL_{i}", (0.22, 0.26, 0.11), (-0.14, 0.06, z + 0.065), M["box_mint"], bevel=0.004)
        box(f"VacTrayR_{i}", (0.22, 0.26, 0.11), (0.14, 0.06, z + 0.065), M["box_slate"], bevel=0.004)
    return export_archviz_glb("vaccine_fridge_v2")


# ===========================================================================
# 15. SERVER RACK v2 (Rack 19" 42U corporativo com switches, patch panels e nobreak — TI!)
# ===========================================================================
def build_server_rack_v2(M):
    W, D, H = 0.80, 0.88, 2.02
    box("RackBody", (W, D, H - 0.06), (0, 0, 0.06 + (H - 0.06) / 2), M["chassis_dark"], bevel=0.010, segments=3)
    box("RackBase", (W + 0.02, D + 0.02, 0.06), (0, 0, 0.03), M["metal_anthracite"], bevel=0.004)
    # Porta frontal perfurada/vidro fume + moldura aluminio
    box("RackDoorL", (0.055, 0.028, H - 0.14), (-W / 2 + 0.04, D / 2 + 0.01, H / 2 + 0.02), M["metal_anthracite"], bevel=0.004)
    box("RackDoorR", (0.055, 0.028, H - 0.14), (W / 2 - 0.04, D / 2 + 0.01, H / 2 + 0.02), M["metal_anthracite"], bevel=0.004)
    box("RackGlass", (W - 0.14, 0.010, H - 0.20), (0, D / 2 + 0.012, H / 2 + 0.02), M["glass_clear"], bevel=0.001)
    box("RackHandle", (0.020, 0.036, 0.22), (W / 2 - 0.045, D / 2 + 0.036, 1.05), M["metal_aluminum"], bevel=0.004)
    # Switches, patch panels e servidores 2U internos visiveis
    for i, (z, uh, mat) in enumerate([
        (1.74, 0.06, M["metal_anthracite"]),
        (1.62, 0.08, M["matte_graphite"]),
        (1.48, 0.08, M["metal_anthracite"]),
        (1.30, 0.14, M["matte_graphite"]),
        (1.08, 0.14, M["metal_anthracite"]),
        (0.55, 0.22, M["matte_graphite"]),
    ]):
        box(f"RackUnit_{i}", (W - 0.18, 0.06, uh), (0, D / 2 - 0.05, z), mat, bevel=0.003)
        box(f"RackLed_{i}", (0.04, 0.006, 0.012), (-0.22, D / 2 - 0.018, z), M["led_green"], bevel=0.001)
    # Nobreak torre lateral corporativo
    box("UpsBody", (0.24, 0.52, 0.44), (0.62, -0.06, 0.22), M["chassis_dark"], bevel=0.008)
    box("UpsFace", (0.22, 0.016, 0.42), (0.62, 0.205, 0.22), M["matte_graphite"], bevel=0.004)
    box("UpsScreen", (0.08, 0.006, 0.045), (0.62, 0.215, 0.34), M["led_green"], bevel=0.001)
    return export_archviz_glb("server_rack_v2")


# ===========================================================================
# 16. EXEC DESK v2 (Mesa executiva em L nogueira/grafite para Gabinete / Diretoria)
# ===========================================================================
def build_exec_desk_v2(M):
    # Tampo principal em nogueira (altura exata 0.76m para receber workstation_pc)
    W, D, H = 2.02, 0.86, 0.76
    box("ExecTop", (W, D, 0.048), (0, 0, H - 0.024), M["walnut_exec"], bevel=0.008, segments=3)
    # Desk pad executivo em couro chumbo embutido
    box("ExecBlotter", (0.82, 0.42, 0.006), (-0.08, -0.08, H + 0.003), M["leather_charcoal"], bevel=0.002)
    # Caixa de tomadas em aluminio escovado
    box("ExecGrommet", (0.26, 0.11, 0.008), (0.52, 0.22, H + 0.003), M["metal_aluminum"], bevel=0.002)
    # Painel frontal arquitetonico ripado com filete de aco
    box("ExecFrontPanel", (W - 0.16, 0.036, 0.58), (0, D / 2 - 0.08, 0.39), M["walnut_exec"], bevel=0.005)
    for i in range(-7, 8):
        box(f"ExecSlat_{i}", (0.045, 0.018, 0.54), (i * 0.11, D / 2 - 0.055, 0.39), M["oak_warm"], bevel=0.003)
    box("ExecTrimMetal", (W - 0.14, 0.02, 0.024), (0, D / 2 - 0.048, 0.66), M["metal_stainless"], bevel=0.003)
    # Pedestal esquerdo em grafite + pe direito arquitetonico em L
    box("ExecPedestalL", (0.46, D - 0.10, H - 0.05), (-W / 2 + 0.25, -0.02, (H - 0.05) / 2), M["matte_graphite"], bevel=0.008)
    for di, dz in enumerate([0.16, 0.38, 0.56]):
        box(f"ExecDrawer_{di}", (0.42, 0.022, 0.16), (-W / 2 + 0.25, -D / 2 + 0.03, dz), M["walnut_exec"], bevel=0.004)
        box(f"ExecHandle_{di}", (0.14, 0.018, 0.014), (-W / 2 + 0.25, -D / 2 + 0.014, dz + 0.04), M["metal_stainless"], bevel=0.003)
    box("ExecLegR", (0.06, D - 0.10, H - 0.05), (W / 2 - 0.08, -0.02, (H - 0.05) / 2), M["metal_anthracite"], bevel=0.006)
    # Retorno lateral executivo (L a direita) com armario baixo
    box("ExecReturnTop", (0.54, 1.08, 0.040), (W / 2 - 0.27, -D / 2 - 0.50, H - 0.042), M["walnut_exec"], bevel=0.006)
    box("ExecReturnCab", (0.50, 0.96, H - 0.08), (W / 2 - 0.27, -D / 2 - 0.48, (H - 0.08) / 2), M["matte_graphite"], bevel=0.008)
    box("ExecReturnTrim", (0.52, 0.98, 0.04), (W / 2 - 0.27, -D / 2 - 0.48, 0.02), M["metal_anthracite"], bevel=0.004)
    return export_archviz_glb("exec_desk_v2")


# ===========================================================================
# 17. MEETING TABLE v2 (Mesa de conferencia 6 lugares + cadeiras corporativas)
# ===========================================================================
def build_meeting_table_v2(M):
    W, D, H = 3.00, 1.28, 0.75
    # Tampo corporativo em nogueira com borda chanfrada + faixa central de conectividade
    box("ConfTop", (W, D, 0.046), (0, 0, H - 0.023), M["walnut_exec"], bevel=0.014, segments=3)
    box("ConfCenterInlay", (1.65, 0.22, 0.006), (0, 0, H + 0.002), M["stone_dark"], bevel=0.002)
    for px in [-0.52, 0.0, 0.52]:
        box(f"ConfPowerBox_{px}", (0.24, 0.12, 0.010), (px, 0, H + 0.005), M["metal_aluminum"], bevel=0.002)
    # Bases arquitetonicas duplas em aco antracite + travessa estrutural
    for side in [-1, 1]:
        bx = side * 0.96
        box(f"ConfBasePlate_{side}", (0.18, 0.84, 0.026), (bx, 0, 0.013), M["metal_anthracite"], bevel=0.004)
        box(f"ConfPillar_{side}", (0.12, 0.62, H - 0.08), (bx, 0, (H - 0.08) / 2 + 0.02), M["metal_anthracite"], bevel=0.008)
        box(f"ConfFlange_{side}", (0.28, 0.76, 0.028), (bx, 0, H - 0.058), M["metal_anthracite"], bevel=0.004)
    box("ConfBeam", (1.92, 0.08, 0.07), (0, 0, H - 0.11), M["metal_anthracite"], bevel=0.004)

    # 6 cadeiras corporativas alinhadas ao redor da mesa (3 norte + 3 sul)
    for row_idx, sy in enumerate([-1, 1]):
        cy = sy * (D / 2 + 0.26)
        for ci, cx in enumerate([-0.92, 0.0, 0.92]):
            tag = f"C_{row_idx}_{ci}"
            # Base cromada + coluna
            cyl(f"{tag}_Stem", 0.026, 0.34, (cx, cy, 0.21), M["metal_aluminum"])
            for ang_i in range(4):
                ang = ang_i * math.pi / 2 + math.pi / 4
                lx = cx + math.cos(ang) * 0.17
                ly = cy + math.sin(ang) * 0.17
                box(f"{tag}_Leg_{ang_i}", (0.24, 0.03, 0.025), (lx, ly, 0.04), M["metal_aluminum"], rot=(0, 0, ang), bevel=0.004)
            # Assento e encosto executivo em couro chumbo
            box(f"{tag}_Seat", (0.46, 0.44, 0.065), (cx, cy, 0.44), M["leather_charcoal"], bevel=0.018, segments=3)
            box(f"{tag}_Back", (0.44, 0.065, 0.46), (cx, cy + sy * 0.21, 0.68), M["leather_charcoal"], bevel=0.018, segments=3)
            # Bracos em aluminio
            for arm_s in [-1, 1]:
                box(f"{tag}_Arm_{arm_s}", (0.032, 0.28, 0.024), (cx + arm_s * 0.24, cy, 0.62), M["metal_anthracite"], bevel=0.005)
                box(f"{tag}_ArmP_{arm_s}", (0.028, 0.032, 0.18), (cx + arm_s * 0.24, cy + sy * 0.06, 0.53), M["metal_aluminum"], bevel=0.004)
    return export_archviz_glb("meeting_table_v2")


# ===========================================================================
# 18. WALL DISPLAY TV v2 (Tela corporativa 75" + barra de videoconferencia)
# ===========================================================================
def build_wall_display_tv_v2(M):
    W, H = 1.72, 0.98
    # Suporte parede + chassi ultrafino grafite
    box("TvMount", (0.84, 0.045, 0.44), (0, -0.022, 0.54), M["metal_anthracite"], bevel=0.004)
    box("TvChassis", (W, 0.042, H), (0, 0.015, 0.54), M["chassis_dark"], bevel=0.008, segments=3)
    # Moldura frontal minimalista + painel de exibicao
    box("TvPanel", (W - 0.045, 0.010, H - 0.045), (0, 0.036, 0.54), M["screen"], bevel=0.002)
    # Graficos institucionais sutis na tela (barras e cabeçalho editorial)
    box("TvHeaderBar", (W - 0.14, 0.004, 0.065), (0, 0.042, 0.93), M["led_green"], bevel=0.001)
    for bi, (bx, bh) in enumerate([(-0.48, 0.28), (-0.28, 0.42), (-0.08, 0.34), (0.12, 0.48), (0.32, 0.38)]):
        box(f"TvChartBar_{bi}", (0.11, 0.004, bh), (bx, 0.042, 0.24 + bh / 2), M["box_teal"], bevel=0.001)
    # Barra de videoconferencia (soundbar + camera) abaixo da TV
    box("VcBar", (0.76, 0.075, 0.082), (0, 0.036, -0.02), M["matte_graphite"], bevel=0.016, segments=3)
    cyl("VcLens", 0.022, 0.024, (0, 0.075, -0.02), M["metal_aluminum"], rot=(math.pi / 2, 0, 0))
    box("VcLed", (0.032, 0.006, 0.008), (0.12, 0.075, -0.02), M["led_green"], bevel=0.001)
    return export_archviz_glb("wall_display_tv_v2")


# ===========================================================================
# 19. CORPORATE SOFA v2 (Sofa lounge executivo 3 lugares + mesa de centro)
# ===========================================================================
def build_corporate_sofa_v2(M):
    # Sofa lounge 3 lugares em linho grafite + base nogueira + pes inox
    SW, SD = 2.08, 0.84
    box("SofaWoodBase", (SW, SD - 0.04, 0.075), (0, -0.36, 0.17), M["walnut_exec"], bevel=0.008)
    for lx in [-SW / 2 + 0.12, SW / 2 - 0.12]:
        for ly in [-0.70, -0.04]:
            cyl(f"SofaLeg_{lx:.1f}_{ly:.1f}", 0.022, 0.14, (lx, ly, 0.07), M["metal_stainless"])
    # 3 almofadas de assento + 3 encostos + 2 bracos estruturados
    for i, cx in enumerate([-0.62, 0.0, 0.62]):
        box(f"SofaSeat_{i}", (0.60, 0.64, 0.16), (cx, -0.32, 0.29), M["fabric_charcoal"], bevel=0.032, segments=3)
        box(f"SofaBack_{i}", (0.59, 0.16, 0.42), (cx, -0.66, 0.56), M["fabric_charcoal"], bevel=0.032, segments=3)
    for side in [-1, 1]:
        box(f"SofaArm_{side}", (0.14, SD - 0.06, 0.44), (side * (SW / 2 - 0.07), -0.36, 0.41), M["fabric_charcoal"], bevel=0.024, segments=3)
    # Almofada decorativa sage
    box("SofaAccentPillow", (0.34, 0.11, 0.30), (-0.72, -0.52, 0.50), M["fabric_sage"], rot=(0.15, 0, 0.25), bevel=0.035, segments=3)

    # Mesa de centro corporativa a frente do sofa (pedra escura + pes metal grafite)
    TW, TD, TH = 1.12, 0.56, 0.38
    box("CoffeeTop", (TW, TD, 0.032), (0, 0.48, TH - 0.016), M["stone_dark"], bevel=0.008, segments=3)
    box("CoffeeShelf", (TW - 0.12, TD - 0.12, 0.022), (0, 0.48, 0.13), M["walnut_exec"], bevel=0.004)
    for lx in [-TW / 2 + 0.08, TW / 2 - 0.08]:
        for ly in [0.48 - TD / 2 + 0.07, 0.48 + TD / 2 - 0.07]:
            box(f"CoffeeLeg_{lx:.1f}_{ly:.1f}", (0.028, 0.028, TH - 0.03), (lx, ly, (TH - 0.03) / 2), M["metal_anthracite"], bevel=0.004)
    # Revistas / pastas institucionais sobre a mesa de centro
    box("MagazineA", (0.26, 0.20, 0.016), (-0.18, 0.48, TH + 0.008), M["laminate_ivory"], rot=(0, 0, 0.12), bevel=0.002)
    box("MagazineB", (0.24, 0.18, 0.014), (-0.16, 0.49, TH + 0.023), M["box_teal"], rot=(0, 0, -0.08), bevel=0.002)
    return export_archviz_glb("corporate_sofa_v2")


# ===========================================================================
# 20. COFFEE CREDENZA v2 (Aparador executivo em nogueira/quartzo + cafeteira)
# ===========================================================================
def build_coffee_credenza_v2(M):
    W, D, H = 1.62, 0.48, 0.82
    box("CredBody", (W, D - 0.02, H - 0.16), (0, 0, 0.14 + (H - 0.16) / 2), M["walnut_exec"], bevel=0.008, segments=3)
    box("CredTop", (W + 0.02, D + 0.02, 0.032), (0, 0, H - 0.016), M["quartz_white"], bevel=0.006, segments=3)
    # 4 portas com frisos e puxadores metalicos
    for i in range(4):
        dx = -W / 2 + 0.21 + i * 0.40
        box(f"CredDoor_{i}", (0.37, 0.020, H - 0.22), (dx, D / 2 - 0.004, 0.14 + (H - 0.18) / 2), M["oak_warm"], bevel=0.005)
        box(f"CredKnob_{i}", (0.016, 0.022, 0.14), (dx + (0.14 if i % 2 == 0 else -0.14), D / 2 + 0.014, 0.58), M["metal_anthracite"], bevel=0.003)
    # Pes metalicos elevados
    for lx in [-W / 2 + 0.12, W / 2 - 0.12]:
        for ly in [-D / 2 + 0.08, D / 2 - 0.08]:
            box(f"CredLeg_{lx:.1f}_{ly:.1f}", (0.028, 0.028, 0.14), (lx, ly, 0.07), M["metal_anthracite"], bevel=0.004)
    # Cafeteira espresso corporativa + bandeja de xicaras
    box("CoffeeMachBody", (0.30, 0.34, 0.36), (-0.42, -0.02, H + 0.18), M["chassis_dark"], bevel=0.010)
    box("CoffeeMachFront", (0.26, 0.024, 0.22), (-0.42, 0.155, H + 0.24), M["metal_stainless"], bevel=0.005)
    box("CoffeeMachLed", (0.04, 0.006, 0.012), (-0.42, 0.170, H + 0.31), M["led_green"], bevel=0.001)
    box("CupTray", (0.38, 0.24, 0.016), (0.08, 0.02, H + 0.008), M["stone_dark"], bevel=0.003)
    for ci, cx in enumerate([-0.04, 0.08, 0.20]):
        cyl(f"Cup_{ci}", 0.032, 0.068, (cx, 0.02, H + 0.05), M["clinical_white"])
    # Pasta / livros verticais no canto direito
    for bi, bx in enumerate([0.52, 0.56, 0.61]):
        box(f"Binder_{bi}", (0.036, 0.24, 0.28), (bx, -0.04, H + 0.14), M["box_slate" if bi % 2 == 0 else "box_teal"], bevel=0.003)
    return export_archviz_glb("coffee_credenza_v2")


# ===========================================================================
# 21. MULTIFUNCTION PRINTER v2 (Multifuncional corporativa A3/A4 de piso)
# ===========================================================================
def build_multifunction_printer_v2(M):
    W, D, H = 0.64, 0.62, 1.12
    # Gabinete inferior com 3 gavetas de papel A4/A3
    box("MfpBase", (W, D, 0.68), (0, 0, 0.34), M["laminate_ivory"], bevel=0.010, segments=3)
    box("MfpPlinth", (W - 0.04, D - 0.04, 0.05), (0, 0, 0.025), M["chassis_dark"], bevel=0.004)
    for ti, tz in enumerate([0.16, 0.34, 0.52]):
        box(f"MfpTray_{ti}", (W - 0.08, 0.022, 0.14), (0, D / 2 + 0.004, tz), M["clinical_white"], bevel=0.005)
        box(f"MfpTrayGrip_{ti}", (0.18, 0.016, 0.024), (0, D / 2 + 0.016, tz + 0.03), M["matte_graphite"], bevel=0.003)
    # Baia central de saida de folhas (recuo escuro)
    box("MfpOutputBay", (W - 0.10, D - 0.08, 0.18), (-0.02, 0.02, 0.77), M["matte_graphite"], bevel=0.006)
    box("MfpPaperOut", (0.28, 0.22, 0.012), (-0.06, 0.12, 0.70), M["clinical_white"], bevel=0.001)
    # Modulo scanner + alimentador automatico ADF superior
    box("MfpScanner", (W, D - 0.02, 0.16), (0, 0, 0.94), M["clinical_white"], bevel=0.010, segments=3)
    box("MfpAdf", (W - 0.08, D - 0.14, 0.09), (-0.02, -0.04, 1.06), M["matte_graphite"], bevel=0.012, segments=3)
    # Painel touchscreen inclinado + LED dinamico
    box("MfpConsole", (0.24, 0.14, 0.032), (0.16, D / 2 + 0.04, 0.93), M["chassis_dark"], rot=(0.45, 0, 0), bevel=0.006)
    box("MfpScreen", (0.18, 0.09, 0.006), (0.16, D / 2 + 0.048, 0.946), M["screen"], rot=(0.45, 0, 0), bevel=0.001)
    box("StatusLed_Mfp", (0.045, 0.012, 0.010), (0.26, D / 2 + 0.012, 0.96), M["led_green"], bevel=0.002)
    return export_archviz_glb("multifunction_printer_v2", keep_separate={"StatusLed_Mfp"})


BUILDERS = [
    ("workstation_pc", "workstation_pc_v2", build_workstation_pc_v2),
    ("workstation_laptop", "workstation_laptop_v2", build_workstation_laptop_v2),
    ("office_desk", "office_desk_v2", build_office_desk_v2),
    ("ergonomic_chair", "ergonomic_chair_v2", build_ergonomic_chair_v2),
    ("reception_counter", "reception_counter_v2", build_reception_counter_v2),
    ("waiting_bench", "waiting_bench_v2", build_waiting_bench_v2),
    ("storage_cabinet", "storage_cabinet_v2", build_storage_cabinet_v2),
    ("thermal_printer", "thermal_printer_v2", build_thermal_printer_v2),
    ("water_dispenser", "water_dispenser_v2", build_water_dispenser_v2),
    ("decorative_plant", "decorative_plant_v2", build_decorative_plant_v2),
    ("exam_bed", "exam_bed_v2", build_exam_bed_v2),
    ("clinical_sink_cabinet", "clinical_sink_cabinet_v2", build_clinical_sink_cabinet_v2),
    ("privacy_screen", "privacy_screen_v2", build_privacy_screen_v2),
    ("pharmacy_shelf", "pharmacy_shelf_v2", build_pharmacy_shelf_v2),
    ("vaccine_fridge", "vaccine_fridge_v2", build_vaccine_fridge_v2),
    ("server_rack", "server_rack_v2", build_server_rack_v2),
    ("exec_desk", "exec_desk_v2", build_exec_desk_v2),
    ("meeting_table", "meeting_table_v2", build_meeting_table_v2),
    ("wall_display_tv", "wall_display_tv_v2", build_wall_display_tv_v2),
    ("corporate_sofa", "corporate_sofa_v2", build_corporate_sofa_v2),
    ("coffee_credenza", "coffee_credenza_v2", build_coffee_credenza_v2),
    ("multifunction_printer", "multifunction_printer_v2", build_multifunction_printer_v2),
]


def main():
    import sys
    only_slots = None
    if "--only" in sys.argv:
        idx = sys.argv.index("--only")
        if idx + 1 < len(sys.argv):
            only_slots = set(x.strip() for x in sys.argv[idx + 1].split(",") if x.strip())

    os.makedirs(OUT_DIR, exist_ok=True)
    manifest_path = os.path.join(OUT_DIR, "manifest.json")
    manifest = {
        "schemaVersion": 1,
        "generatedBy": "frontend/tools/blender/build_archviz_assets.py (Blender 5.3 + Draco + CC0 PBR)",
        "dracoPath": "/draco/",
        "assets": {},
    }
    if only_slots and os.path.exists(manifest_path):
        try:
            with open(manifest_path, "r", encoding="utf-8") as f:
                manifest = json.load(f)
        except Exception:
            pass

    total_kb = 0.0
    built_count = 0
    for slot_key, file_base, fn in BUILDERS:
        if only_slots and slot_key not in only_slots:
            continue
        reset_scene()
        M = make_material_library()
        stats = fn(M)
        total_kb += stats["size_kb"]
        built_count += 1
        manifest["assets"][slot_key] = {
            "path": f"/models/archviz/{stats['file']}",
            "version": ASSET_VERSION,
            "source": "blender-pbr",
            "license": "Project Original + CC0 1.0 PBR Textures (Poly Haven)",
            "draco": True,
            "meshes": stats["meshes"],
            "triangles": stats["triangles"],
            "sizeKb": stats["size_kb"],
            "dimsMeters": stats["dims_m"],
        }

    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print(f"ARCHVIZ_BUILD_DONE: {built_count} GLBs | total {round(total_kb, 1)} KB | manifest -> {manifest_path}")


if __name__ == "__main__":
    main()
