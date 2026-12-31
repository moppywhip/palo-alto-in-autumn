"""The stair, two continuous walking surfaces and the roof light.

The intermediate platform interrupts the handrails at exactly the same
stations as the treads. Only the walking faces get the two-level floor
code. Trim stays in the mesh used by the camera and collision tests.
"""
import numpy as np
from PIL import Image
import shapely as sh

from anderson_plan import (room, pt, wall, level, glass_rail, perimeter, arc,
    base, downstairs, parapet, upstairs, atrium, deck, lantern, lobby, soffit,
    gallery, left, nose, head, step, edges, spine, inner, opening, end,
    white, ivory, iron, chalk, plaster, zinc, glass, pane, tier, skirt)
from pieces import strip, unit


def cloud(rng,size,dev,side=512):
    im = Image.fromarray(rng.normal(0.,dev,size).astype('f'))
    return np.asarray(im.resize((side,side),Image.Resampling.BICUBIC))


def oak():
    """Two-metre quarter-sawn white oak boards laid in broken lengths."""
    rng = np.random.default_rng(3147)
    n = 1024
    v,u = np.mgrid[0:n,0:n]
    board = v//32
    grain = v+.61*cloud(rng,(23,8),5,n)+cloud(rng,(79,5),2,n)
    rings = (np.sin(.557*grain)+np.sin(.612*grain+.017*u))*.5
    striae = cloud(rng,(840,22),5.6,n)
    tone = rng.normal(0.,6.,(32,4))
    joint = (u+rng.integers(0,n,32)[board])%n
    cut = (joint//np.array([384,432,516,421])[board%4]).clip(0,3)
    base = tone[board,cut]+rings*4.1+striae+cloud(rng,(75,8),3,n)
    base += rng.normal(0.,2.,base.shape)
    base[(v%32==0)|(joint==0)|(np.roll(cut,1,1)!=cut)] -= 24.
    base[v%32==1] += 6.
    return Image.fromarray(np.uint8(np.clip(base[:,:,None]+[207,183,153],0,255)))


def polish():
    rng = np.random.default_rng(10313)
    stone = sum(cloud(rng,(i,i),a) for i,a in [(7,4),(19,2),(65,2),(211,2),(512,3.5)])
    for arr in (stone,stone.T):
        arr[[0,-1]] -= 48.
        arr[[1,-2]] += 12.
    stone[rng.random(stone.shape)<.018] -= 18.
    return Image.fromarray(np.uint8(np.clip(stone[:,:,None]+[131,124,113],0,255)))


def edge(v):
    return np.array((inner(v),v)),np.array((spine(v)-.124,v))


def floors():
    p = room()
    p.palette('polish',polish(),tier,.216)
    p.palette('oak',oak(),tier,.394)
    level(p,downstairs,lobby,None,'polish',uv=lambda q:(q-[70.2,-24.6])/2.64)
    # The long dimension follows the room. The boards turn a quarter
    # turn at the head of the stair, across the width of the west room.
    west = sh.box(50.,-82.,102.,-58.28)
    level(p,deck.intersection(west),gallery,None,'oak',uv=lambda q:q/4.27)
    level(p,deck.difference(west),gallery,None,'oak',uv=lambda q:q[:,::-1]/4.27)
    for i,(v,w) in enumerate(zip(edges,edges[1:]),1):
        a,b = edge(v)
        c,d = edge(w)
        y = lobby+step*i
        # Keep the end grain on each nosing continuous across the tread.
        p.art['oak'].append(([pt(t,y) for t in (a,b,d,c)],
                             (np.array([a,b,d,c])+[1.783*i,0.])/4.27))
    yield from p.finish()


def stair(p):
    p.palette('riser',oak(),'oiled oak',.5)
    for i,v in enumerate(edges,1):
        a,b = edge(v)
        y = lobby+step*i
        p.print_face(strip(a,b,y-step,step),'riser',.018,.036*i,.842,.036*i+.026)
        wall(p,a,b,y-step,y-step+.012,.009,(156,130,101),'oiled oak')
        if i in (1,30,31,42):
            wall(p,a,b,y-.027,y-.006,.011,(108,93,77),zinc)
        if i==len(edges):
            break
        w = edges[i]
        c,_ = edge(w)
        if i>1:
            p.face((pt(c,lobby),pt(a,lobby),pt(a,y),pt(c,y)),white,plaster)
        p.face((pt(c,y-.076),pt(a,y-.076),pt(a,y),pt(c,y)),iron,zinc)
    # The handrail slopes follow the two runs. Extra legs flank the
    # horizontal return at the intermediate landing and the lower nosing.
    for south_side in (True,False):
        def line(v):
            return inner(v)+.031 if south_side else spine(v)-.215
        stations = [(nose+.43,lobby)]
        for i,v in enumerate(edges):
            if i%4==0 or i in (29,30,41):
                stations.append((v,lobby+step*(i+1)))
        stations += [(head-.37,gallery)]
        first = None
        for j,(v,y) in enumerate(stations):
            x = line(v)
            top = np.array([x,y+.925,v])
            foot = max(lobby,y-.12)
            if j!=1:
                p.pole((x,v),foot,top[1]-foot,.018,iron,8,caps=False,finish=zinc)
                if not south_side and j:
                    p.tube((x,y+.77,v),(spine(v)-.099,y+.77,v),.017,iron,caps=False)
            if first is not None:
                p.tube(first,top,.026,iron,10,finish=zinc)
                if south_side and j>1 and j<len(stations)-1:
                    f = first+[-.032,.141,0.]
                    b = top+[-.032,.141,0.]
                    p.face((b-[0,1.125,0],f-[0,1.125,0],f,b),pane,glass)
                    p.tube(f,b,.011,(128,152,147),6,finish=zinc)
            first = top
    # Full-height gray lime finish sweeping down past the bottom riser.
    a = (spine(opening)+.035,opening)
    b = (spine(head)-.052,head-.89)
    wall(p,a,b,lobby-.012,gallery+1.104,.253,(195,193,189))
    wall(p,a,b,lobby+.011,lobby+.077,.259,(122,119,112),zinc)
    wall(p,a,b,gallery+1.092,gallery+1.122,.262,(124,123,120),zinc)
    # Short return on either side at the head and fascia to the lobby.
    a,b = (left,end),(inner(head),end)
    wall(p,a,b,soffit,gallery,.135)
    glass_rail(p,a,b,gallery)
    wall(p,b,(b[0],head),lobby,gallery,.106)
    glass_rail(p,b,(b[0],head),gallery)
    a,b = (left,opening),(spine(opening),opening)
    wall(p,a,b,soffit,gallery,.183)
    glass_rail(p,a,b,gallery)
    wall(p,(left,end),(left,opening),soffit,gallery,.124)
    wall(p,(left+.07,end),(left+.07,opening),soffit+.08,soffit+.215,.04,ivory)
    wall(p,(left+.056,end),(left+.056,opening),gallery-.079,gallery-.051,.051,skirt,zinc)
    for a,b in ((opening,-26.217),(-31.291,-33.08),(-33.08,-34.743),
                (-39.817,-41.48),(-41.48,-43.143),(-48.217,-49.88),(-49.88,end)):
        glass_rail(p,(left,a),(left,b),gallery)


def slabs(p):
    # The original soffit closes the outdoor portion of the cantilever.
    # Reopen its interior to the clerestory, including the gallery bridge.
    level(p,downstairs.difference(atrium),soffit,ivory,down=True)
    for a,b in perimeter(base):
        p.face(strip(a,b,1.72,lobby-1.72),(151,139,120),'cast stone')
    for a,b in perimeter(parapet):
        p.face(strip(a,b,5.878,gallery-5.878),(121,107,90),'cast stone')
    light = sh.Polygon(lantern)
    level(p,sh.Polygon(parapet).difference(light),12.855,(230,231,218))
    level(p,upstairs.difference(light),12.573,white,down=True)
    # An uninterrupted white inner diffuser sits behind the silver
    # frames of the outer lantern. Bring the sill into the room slightly.
    q = np.array(light.buffer(-.134,join_style='mitre').exterior.coords)[:-1]
    for a,b in perimeter(q):
        p.face(strip(b,a,12.527,2.38),(238,245,252),'opal lamp_glass')
        wall(p,a,b,12.482,12.576,.32,white)
        wall(p,a,b,14.817,14.903,.32,white)
        for station in np.linspace(a,b,1+round(np.linalg.norm(b-a)/1.14))[:-1]:
            p.box(station,.026,.055,12.578,2.245,(216,218,213),unit(b-a),plaster)
    level(p,light.difference(sh.Polygon(q)),12.575,white,down=True)


def ceiling():
    """A continuous bowed shell, with normals shared at all the joints."""
    p = room()
    u,v = np.meshgrid(np.linspace(0.,1.,34),np.linspace(0.,1.,62))
    a,b,c,d = lantern
    u,v = u[:,:,None],v[:,:,None]
    x,z = ((1-v)*(a+(b-a)*u)+v*(d+(c-d)*u)).transpose(2,0,1)
    y = arc(x,z)
    q = np.stack([x,y,z],axis=-1)
    # Along v we move away from the entrance, so dv cross du looks down.
    dv,du = np.gradient(q,axis=(0,1))
    n = unit(np.cross(dv,du))
    i = np.arange(x.size).reshape(x.shape)[:-1,:-1].ravel()
    r = x.shape[1]
    ix = (i[:,None]+np.array([0,r,r+1,r+1,1,0])).reshape(-1,3)
    yield (np.einsum("ij,jk->ik",q.reshape(-1,3),p.axis)+p.origin,
           np.einsum("ij,jk->ik",n.reshape(-1,3),p.axis),
           ix,np.array(chalk),dict(name=plaster))
