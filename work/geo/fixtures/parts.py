"""Common editable pieces for Blender scene sources. Distances in metres."""
import bpy


def part(group, name, paint, vertices, faces, *, smooth=False, bevel=0):
    """Each part stays individually editable in the saved project."""
    color, kind = paint
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    if smooth:
        for poly in mesh.polygons:
            poly.use_smooth = True
    key = f'{kind} {color:06x}'
    mat = bpy.data.materials.get(key)
    if not mat:
        mat = bpy.data.materials.new(key)
        mat.diffuse_color = [((color >> i & 255)/255)**2.2 for i in (16, 8, 0)] + [1]
        mat.metallic = .68 if kind == 'METAL' else 0
        mat.roughness = .37 if mat.metallic else .84
        mat['paint'], mat['finish'] = paint
    mesh.materials.append(mat)
    obj = bpy.data.objects.new(name, mesh)
    group.objects.link(obj)
    if bevel:
        mod = obj.modifiers.new('Cast edges', 'BEVEL')
        mod.width = bevel
        mod.segments = 1
        mod.harden_normals = True
    return obj


def block(group, name, paint, center, size, bevel=0):
    x, y, z = center
    a, b, c = [r/2 for r in size]
    vertices = [(x+i, y+j, z+k) for k in (-c,c) for i,j in ((-a,-b),(a,-b),(a,b),(-a,b))]
    faces = [(0,3,2,1), (4,5,6,7)] + [(i,(i+1)%4,4+(i+1)%4,i+4) for i in range(4)]
    return part(group, name, paint, vertices, faces, bevel=bevel)
