"""Author local fixtures in Blender and bake them for the block mesh builder.

From work/ run Blender in background mode with
    --factory-startup --disable-autoexec --python-exit-code 1 --python geo/fixtures/bake.py
Only the small exported meshes are required to build or play the game.
"""
import json
from pathlib import Path
import sys

import bpy
from mathutils import Vector

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here))
import station
import playground
import signshop
import veranda


def point(v, scale):
    """Blender right, forward, up to game right, up, back."""
    return tuple(round(x * scale) for x in (v.x, v.z, -v.y))


def export(objects, finishes):
    deps = bpy.context.evaluated_depsgraph_get()
    vertices, index = {}, []
    for original in objects:
        obj = original.evaluated_get(deps)
        mesh = obj.to_mesh()
        matrix = obj.matrix_world
        transform = matrix.to_3x3().inverted().transposed()
        mesh.calc_loop_triangles()
        if matrix.determinant() <= 0:
            raise ValueError('Apply negative scale on ' + original.name)
        for tri in mesh.loop_triangles:
            mat = mesh.materials[tri.material_index]
            key = (mat['paint'], mat['finish'])
            slot = finishes.setdefault(key, len(finishes))
            corners = []
            for i, loop in zip(tri.vertices, tri.loops):
                p = point(matrix @ mesh.vertices[i].co, 10000)
                n = point((transform @ mesh.corner_normals[loop].vector).normalized(), 126)
                corners.append(Vector(p))
                index.append(vertices.setdefault(p + n + (slot,), len(vertices)))
            a, b, c = corners
            if (b-a).cross(c-a).length_squared == 0:
                raise ValueError('Sub-resolution face on ' + original.name)
        obj.to_mesh_clear()
    print('  ', len(vertices), 'vertices', len(index)//3, 'triangles')
    return dict(vertices=[v for row in vertices for v in row], faces=index)


def bake(name, draw):
    palette, levels = {}, []
    print(name)
    for l, label in enumerate(('Distant', 'Street', 'Close')):
        scene = bpy.context.scene
        group = bpy.data.collections.new(label)
        scene.collection.children.link(group)
        draw(group, l)
        bpy.context.view_layer.update()
        levels.append(export(group.objects, palette))
        group.hide_render = group.hide_viewport = l < 2
    model = dict(finishes=[dict(color=c, material=m) for c, m in palette], levels=levels)
    (here / (name+'.json')).write_text(json.dumps(model, separators=(',', ':'))+'\n')
    out = here.parents[1] / 'build/fixtures'
    out.mkdir(parents=True, exist_ok=True)
    # Frame the visible close-up model in the editable file.
    corners = [obj.matrix_world @ Vector(v) for obj in group.objects for v in obj.bound_box]
    span = max(p.z for p in corners)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type == 'VIEW_3D':
                view = area.spaces.active
                view.shading.color_type = 'MATERIAL'
                view.overlay.show_floor = False
                view.region_3d.view_location = (0, 0, .5*span)
                view.region_3d.view_distance = span*1.63
                view.region_3d.view_rotation = Vector((.7,-1,.36)).to_track_quat('Z', 'Y')
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(out / (name+'.blend')), compress=True)


if __name__ == '__main__':
    for key, draw in [('depotBin', station.hopper), ('depotLamp', station.lamp),
                      ('depotTwin', station.paired), ('peersChair', playground.lounge),
                      ('peersWave', playground.wave), ('peersCurve', playground.curve),
                      ('peersSlide', playground.flume), ('sundanceBoard', signshop.sign),
                      ('senecaLantern', veranda.light), ('senecaPost', veranda.post)]:
        if '--' in sys.argv and key not in sys.argv[sys.argv.index('--')+1:]:
            continue
        bpy.ops.wm.read_factory_settings(use_empty=True)
        bake(key, draw)
