"""The two-sided wooden sign by the El Camino entrance at Sundance."""
from math import cos, sin, pi
from pathlib import Path

import bpy
from mathutils import Vector
from parts import block, part

black = (0x252421, 'PLANK')
board = (0x1e2024, 'MATTE')
cedar = (0x8a5834, 'PLANK')
trim = (0xad7745, 'PLANK')
bronze = (0x85592d, 'METAL')
brass = (0xffdc87, 'METAL')
center = 1.774


def face(group, word, mid, w, h, detail):
    # Typeset just the finished words on this board. Convert to solid
    # outlines before saving, so the game never has to load a typeface.
    path = Path('/System/Library/Fonts/Supplemental/Georgia Bold.ttf')
    text = bpy.data.curves.new(word, 'FONT')
    text.font = bpy.data.fonts.load(str(path), check_existing=True)
    text.body = word
    text.resolution_u = 2
    text.space_character = 1.045
    text.extrude = .062 if detail==2 else .046
    obj = bpy.data.objects.new(word, text)
    group.objects.link(obj)
    bpy.context.view_layer.update()
    mesh = obj.to_mesh()
    mesh.calc_loop_triangles()
    xyz = [v.co for v in mesh.vertices]
    l, b, _ = [min(v[i] for v in xyz) for i in range(3)]
    r, t, _ = [max(v[i] for v in xyz) for i in range(3)]
    for side in (-1,1):
        # Outward normal points toward the sidewalk on one face,
        # toward the entrance on the other. Both faces read left-right.
        vs = [(side*w*((x-l)/(r-l)-.5), -side*(.061+.29*z),
               center+mid+h*((y-b)/(t-b)-.5)) for x,y,z in xyz]
        for cap,finish in [(False,bronze),(True,brass)]:
            triangles=[]
            for tri in mesh.loop_triangles:
                if tri.normal.z < -.5 or (tri.normal.z>.9)!=cap:
                    continue
                # Ignore collinear points at the exported 0.1 mm grid.
                a,b0,c=(Vector([round(p*10000) for p in vs[i]]) for i in tri.vertices)
                if (b0-a).cross(c-a).length_squared>0:
                    triangles.append(tuple(tri.vertices))
            part(group, word+(' face' if cap else ' return'), finish, vs, triangles)
    obj.to_mesh_clear()
    bpy.data.objects.remove(obj, do_unlink=True)
    bpy.data.curves.remove(text)


def sign(group,l):
    for d in (-1,1):
        x = 1.281*d
        block(group,'Fluted post',black,(x,0,1.466),(.177,.212,2.812),.009 if l else 0)
        block(group,'Cap',black,(x,0,2.914),(.238,.262,.098),.012 if l else 0)
        if l:
            block(group,'Crown',black,(x,0,2.993),(.286,.311,.06),.009)
            for s in (-1,1):
                for i in range(-2,3):
                    block(group,'Quirk',black,(x+i*.032,s*.109,1.83),(.011,.013,1.982))
    n=(9,16,32)[l]
    def rim(x,side):
        return center+side*(.937+.124*cos(x*pi/1.211))+.027*x
    # A single board. Sweep separate rails above and below, including
    # the shallow raised lip that catches the sun above the lettering.
    def sweep(label,paint,d,lo,hi):
        pts, polygons = [],[]
        for j in range(n+1):
            x=(2*j/n-1)*1.219
            pts.extend([(x,-d,lo(x)),(x,d,lo(x)),(x,d,hi(x)),(x,-d,hi(x))])
            if j:
                k=4*j
                for i in range(4):
                    a,b=i+k,(i+1)%4+k
                    polygons.append((a-4,b-4,b,a))
        k=4*n
        polygons.extend([(3,2,1,0),(k,k+1,k+2,k+3)])
        part(group,label,paint,pts,polygons)
    sweep('Sign panel',board,.052,lambda x:rim(x,-1),lambda x:rim(x,1))
    for s in (-1,1):
        sweep('Moulding',cedar,.087,lambda x:rim(x,s)-.065,lambda x:rim(x,s)+.065)
        if l:
            sweep('Lip',trim,.096,lambda x:rim(x,s)+s*.046-.012,lambda x:rim(x,s)+s*.046+.012)
    # At street distance the sign uses the same two lines on the
    # atlas. Only the near mesh needs faces and raised brass returns.
    if l==2:
        face(group,'PRIME RIB',.543,1.876,.258,l)
        face(group,'STEAKS',.139,1.421,.275,l)
    if l:
        for d in (-1,1):
            block(group,'Fillet',brass,(0,d*.071,center-.137),(1.248,.026,.016))
            pts=[(x,d*.086,center-.137+y) for x,y in [(-.113,0),(0,.043),(.111,0),(0,-.043)]]
            part(group,'Lozenge',brass,pts,[(0,1,2,3) if d>0 else (3,2,1,0)])
