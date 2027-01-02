"""Palo Alto depot fittings, in metres. See references/depotFixtures.md."""
from math import sin, cos, tau, pi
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


def hopper(g, l):
    # SD-3220, detail 2. Four-way cover photographed against the tiled
    # waiting room. Keep the four open throats at every distance.
    shell = (0xa39180, 'CONCRETE')
    foot = (0x786b5a, 'CONCRETE')
    top = (0x94a695, 'METAL')
    shade = (0x44544a, 'METAL')
    inside = (0x201f1b, 'MATTE')
    block(g, 'Inset foot', foot, (0,0,.019), (.573,.573,.038))
    def walls(name, paint, profile, bevel=0, floor=False):
        pts = [(u*r,v*r,h) for r,h in profile for u,v in ((-1,-1),(1,-1),(1,1),(-1,1))]
        faces = [(k+i,k+(i+1)%4,k+(i+1)%4+4,k+i+4)
                 for k in range(0,len(pts)-4,4) for i in range(4)]
        if floor:
            faces.append(tuple(range(len(pts)-4, len(pts))))
        part(g, name, paint, pts, faces, bevel=bevel)

    walls('Precast casing', shell, [(.3302,.038),(.3302,.9144),(.278,.9144)],
          (.0,.008,.012)[l])
    walls('Liner', inside, [(.285,.915),(.27,.899),(.267,.392)], floor=True)
    if l == 2:
        walls('Folded bag', (0x292c29, 'MATTE'),
              [(.285,.911),(.281,.923),(.268,.921),(.263,.894)])
    # CCW faces around the truncated square lid, each trimmed around
    # a real opening. The shadow inside is a separate liner.
    def point(side, u, t, inset=0):
        a = .313 - .059*t
        x, y = u, -a+inset
        z = .9144 + .2032*t
        return ((x,y,z),(-y,x,z),(-x,-y,z),(y,-x,z))[side]

    verts, faces, inner, trim = [], [], [], []
    for side in range(4):
        outer = [(-.313,0),(.313,0),(.254,1),(-.254,1)]
        cut = [(-.219,.074),(.219,.074),(.198,.728),(-.198,.728)]
        k = len(verts)
        verts.extend(point(side,u,t) for u,t in outer+cut)
        faces.extend((k+i,k+(i+1)%4,k+(i+1)%4+4,k+i+4) for i in range(4))
        if l:
            # Return each exposed lip into the shadowed steel liner.
            v = len(inner)
            inner.extend(point(side,u,t,d) for d in (0,.019) for u,t in cut)
            trim.extend((v+(i+1)%4,v+i,v+i+4,v+(i+1)%4+4) for i in range(4))
            inner.extend(point(side,u,t,.019) for u,t in outer)
            trim.extend((v+8+i,v+i,v+(i+1)%4,v+8+(i+1)%4) for i in range(4))
    part(g, 'Four-way canopy', top, verts, faces)
    if l:
        part(g, 'Folded returns', shade, inner, trim)
    block(g, 'Crown', top, (0,0,1.1136), (.508,.508,.008))
    if l == 2:
        block(g, 'Access reveal', foot, (0,.331,.46), (.549,.004,.763))
        block(g, 'Flush service panel', shell, (0,.334,.46), (.531,.004,.747))
        for h in (.213,.713):
            block(g, 'Hinge', shade, (-.269,.337,h), (.021,.015,.061), .003)
        block(g, 'Latch', shade, (.218,.337,.718), (.048,.012,.05), .004)
        block(g, 'Turn', top, (.218,.346,.718), (.031,.009,.009))


silver = (0xb0b3b1, 'METAL')
collar = (0x89908d, 'METAL')


def lathe(g, name, paint, x, rings, steps, caps=False, smooth=True):
    pts = [(x+r*cos(i*tau/steps), r*sin(i*tau/steps), z)
           for z,r in rings for i in range(steps)]
    faces = [(k+i,k+(i+1)%steps,k+steps+(i+1)%steps,k+steps+i)
             for k in range(0,len(pts)-steps,steps) for i in range(steps)]
    if caps:
        faces.extend([tuple(reversed(range(steps))),tuple(range(len(pts)-steps,len(pts)))])
    obj = part(g, name, paint, pts, faces, smooth=smooth)
    if caps:
        for poly in obj.data.polygons[-2:]:
            poly.use_smooth = False


def lamp(g, l, paired=False):
    # A single galvanized gooseneck on the depot side and matching
    # paired arms along the open platform. The stem rises above the bell.
    n = (6,8,12)[l]
    lathe(g, 'Standard', silver, 0, [(0,.079),(4.671,.057)], n, True)
    if l:
        lathe(g, 'Shoe', collar, 0, [(0,.137),(.069,.137),(.091,.107),(.21,.087)], n)
        lathe(g, 'Sleeve', collar, 0, [(4.048,.071),(4.214,.071),(4.22,.064),
                                         (4.627,.064),(4.658,.048),(4.672,.02)], n)
    for s in ((1,-1) if paired else (1,)):
        dx, radius = .105, .331
        x = s*(dx+2*radius)
        steps, sides = (6,9,14)[l], (4,5,7)[l]
        points = []
        for j in range(-1,steps+2):
            a = max(0,min(steps,j))*pi/steps
            y = 4.782 if j >= 0 and j <= steps else 4.22 if j < 0 else 4.634
            for i in range(sides):
                b = tau*i/sides
                r = radius + .022*cos(b)
                points.append((s*(dx+radius-r*cos(a)),.022*sin(b),y+r*sin(a)))
        faces = [(k+i,k+(i+1)%sides,k+sides+(i+1)%sides,k+sides+i)
                 for k in range(0,len(points)-sides,sides) for i in range(sides)]
        if s > 0:
            faces = [f[::-1] for f in faces]
        part(g, 'Curved arm', silver, points, faces, smooth=True)
        if l:
            for y in [4.307,4.539]:
                block(g, 'Saddle', collar, (.047*s,0,y), (.206,.154,.043), .008 if l==2 else 0)
        lathe(g, 'Reflector', silver, x, [(4.242,.342),(4.259,.342),(4.375,.152),
              (4.405,.112),(4.548,.112),(4.613,.086),(4.645,.044)] if l
              else [(4.242,.342),(4.395,.128),(4.644,.093)], n+2, True)
        lathe(g, 'Recess', (0x22292a,'MATTE'), x, [(4.23,.321),(4.25,.34)], n+2, True)
        lathe(g, 'Lens', (0xc0baa3,'GLASS'), x, [(4.216,.134),(4.237,.18)], n, True)
        if l:
            lathe(g, 'Head', collar, x, [(4.393,.149),(4.484,.149)], n, True)
            count = 3 if l==2 else 1
            for i in range(count):
                y = 4.46-.034*i
                lathe(g, 'Cooling fin', silver, x, [(y,.169),(y+.017,.169)], n, True)


def paired(g, l):
    lamp(g,l,True)
