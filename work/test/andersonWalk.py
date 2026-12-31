"""Check the playable Anderson layout without rebuilding the campus.

Run with the Stanford Python environment. This is an isolated geometry
test. The ground hooks for the existing survey and the full controller
can also be exercised with the packaged game.
"""
from pathlib import Path
import sys
import numpy as np

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'geo/stanford'))
import anderson
import anderson_exhibit as art
from anderson_garden import here
from anderson_facade import entries, side_door, arcade
from anderson_plan import gallery, lobby, tier, step
from cantor import local, axis, origin
from pieces import along


radius = .286   # src/grounding.js
ornament = {'gallery carving','gallery lamp_glass','gallery print','gallery metal','yucca leaf'}


def survey():
    # Use single-precision city coordinates before changing back to the
    # frame of the museum. That preserves submillimetre joints in the test.
    moving = set()
    for level,mesh in ((2,anderson.walk()),(0,anderson.fittings())):
        for p,n,t,c,m in mesh:
            assert np.isfinite(p).all() and np.isfinite(n).all()
            assert t.min()>=0 and t.max()<len(p)
            assert np.min(np.linalg.norm(n,axis=1))>.98
            name = m['name']
            if name in ornament:
                continue
            p = p.astype('f')
            if 'uv' in m:
                a,b = np.float32(m['uv'][0])
                # At walking distance the two leaves are at full swing.
                if b>2048 and abs(a)>2048:
                    moving.add((a,b))
                    pivot = np.array([abs(a)-4096,b-4096])
                    theta = np.sign(a)*1.559
                    cs,sn = np.cos(theta),np.sin(theta)
                    p[:,[0,2]] = pivot+(p[:,[0,2]]-pivot)@[[cs,-sn],[sn,cs]]
            yield name,level,local(p.astype(float))[t]
    assert len(moving)==2*len(entries)


def det(a,b):
    return a[...,0]*b[...,1]-a[...,1]*b[...,0]


def dot(a,b):
    return np.einsum('...i,...i->...',a,b)


def distance(p,a,b):
    d = b-a
    s = np.clip(dot(p-a,d)/np.maximum(1.e-10,dot(d,d)),0,1)
    q = p-a-s[...,None]*d
    return dot(q,q)


class Walk:
    def __init__(self,parts):
        names,levels,faces = zip(*parts)
        lengths = [len(t) for t in faces]
        self.triangles = np.concatenate(faces)
        self.name = np.repeat(names,lengths)
        self.level = np.repeat(levels,lengths)
        self.low = self.triangles.min(axis=1)
        self.high = self.triangles.max(axis=1)
        self.tier = self.name==tier
        self.count = 0

    def coarse(self,start,end,margin=radius+.04):
        lower = np.minimum(start,end)-margin
        upper = np.maximum(start,end)+margin
        return np.flatnonzero((self.high[:,0]>lower[0])&(self.high[:,2]>lower[1])&
                              (self.low[:,0]<upper[0])&(self.low[:,2]<upper[1]))

    def surface(self,ids,q,last):
        ids = ids[self.level[ids]>0]
        tri = self.triangles[ids]
        a,b,c = tri[:,:,[0,2]].transpose(1,0,2)
        r,s = b-a,c-a
        area = det(r,s)
        inv = 1./np.where(abs(area)<2.e-6,1.,area)
        u = det(q-a,s)*inv
        v = det(r,q-a)*inv
        seam = np.where(self.tier[ids],.0027,.00072)*abs(inv)
        on = ((u>=-seam*np.linalg.norm(s,axis=1))&
              (v>=-seam*np.linalg.norm(r,axis=1))&
              (u+v<=1+seam*np.linalg.norm(s-r,axis=1))&(abs(area)>2.e-6))
        y = tri[:,0,1]+u*(tri[:,1,1]-tri[:,0,1])+v*(tri[:,2,1]-tri[:,0,1])
        on &= ~self.tier[ids]|(y<=last+.404)
        assert on.any(),f'Unsupported step at {q} from {last:.3f}'
        return np.max(y[on])

    def collision(self,ids,q,y):
        # The swept standing height is the same as CampusWalk::solid.
        # Clip every triangle edge at both body heights. Interior samples
        # catch a grazing contact with the middle of a large wall.
        lo,hi = self.low[ids],self.high[ids]
        bottom = np.where(self.tier[ids],y+.399,y+.29)
        hit = ((self.level[ids]!=1)&(hi[:,1]>=bottom)&(lo[:,1]<=y+1.79)&
               (hi[:,0]>=q[0]-radius)&(hi[:,2]>=q[1]-radius)&
               (lo[:,0]<=q[0]+radius)&(lo[:,2]<=q[1]+radius))
        if not hit.any():
            return None
        bottom = bottom[hit,None]
        ids = ids[hit]
        a = self.triangles[ids]
        b = np.roll(a,-1,axis=1)
        swap = (a[:,:,1]>b[:,:,1])[:,:,None]
        a,b = np.where(swap,b,a),np.where(swap,a,b)
        h,g = a[:,:,1],b[:,:,1]
        start = a[:,:,[0,2]]
        delta = b[:,:,[0,2]]-start
        scale = 1./np.maximum(1.e-5,g-h)
        x0 = start+delta*np.clip((bottom-h)*scale,0,1)[:,:,None]
        x1 = start+delta*(1-np.clip((g-y-1.79)*scale,0,1))[:,:,None]
        contact = np.any((g>=bottom)&(h<=y+1.79)&(distance(q,x0,x1)<radius**2),axis=1)
        for height in (y+.33,y+.99,y+1.58):
            active = (h<=height)&(g>height)
            t = start+delta*((height-h)*scale)[:,:,None]
            pt = np.roll(t,1,axis=1)
            contact |= np.any(active&np.roll(active,1,axis=1)&(distance(q,t,pt)<radius**2),axis=1)
        return ids[contact][0] if contact.any() else None

    def trace(self,points,y,step_limit=.133):
        heights = [y]
        for a,b in zip(points,points[1:]):
            ids = self.coarse(a,b)
            n = int(1+np.linalg.norm(np.subtract(a,b))/.064)
            for q in np.linspace(a,b,n+1)[1:]:
                h = self.surface(ids,q,y)
                assert abs(h-y)<step_limit,f'Change at {q} from {y:.3f} to {h:.3f}'
                hit = self.collision(ids,q,h)
                assert hit is None, f'Blocked {q}, y {h:.3f}, {self.name[hit]} {self.triangles[hit]}'
                heights.append(h)
                y = h
                self.count += 1
        return np.array(heights)

    def fixed(self,points,y):
        heights = self.trace(points,y)
        assert np.max(abs(heights-y))<.006

    def barrier(self,q,y):
        assert self.collision(self.coarse(q,q),np.array(q),y) is not None,q


def mounting(w):
    """Project the actual plaster triangles onto each picture plane."""
    plaster = w.triangles[w.name=='museum plaster']
    assert len(plaster)
    for work in art.installation():
        title,artist,i,at,d,width,height,y = work
        mount = artist in (art.ink,art.press,art.flats,art.orbit,art.parcels,art.field)
        margin = min(.067,.051*width) if mount else .012
        side = .5*width+margin
        half = .5*height+margin
        caption = ((0.,-half-.189) if artist==art.press and i<3 else (side+.267,-.38))
        tests = [(a,b) for a in (-side,0.,side) for b in (-half,0.,half)]
        tests.extend((caption[0]+a,caption[1]) for a in (-.089,.089))
        flat = plaster[:,:,[0,2]]-at
        depth = flat@along(d,0,1)
        a,b,c = np.stack((flat@d,plaster[:,:,1]-y),-1).transpose(1,0,2)
        r,s = b-a,c-a
        area = det(r,s)
        inv = 1./np.where(abs(area)>1.e-9,area,1.)
        for q in tests:
            u,v = det(q-a,s)*inv,det(r,q-a)*inv
            h = depth[:,0]+u*(depth[:,1]-depth[:,0])+v*(depth[:,2]-depth[:,0])
            on = ((u>=-.00001)&(v>=-.00001)&(u+v<=1.00001)&(abs(area)>1.e-9)&
                  (h<.145)&(h>-.21))
            assert on.any() and abs(h[on].max())<.003,(title,q,h[on])


def boundary():
    # The old ground batches contain other paths beyond this museum.
    # Replace just the dark forecourt seat bases, even on a shared tile.
    centres = np.array([[78.,2.95,-19.],[13.,3.,-31.],[85.,3.,-39.]])
    p = centres[:,None,:]+[[0.,0.,.02],[-.02,0.,-.01],[.02,0.,-.01]]
    v = {'p':p.reshape(-1,3)@axis+origin}
    t = np.arange(9).reshape(-1,3)
    for node in (294,295):
        cut = anderson.ground(node,'ground_23cfc1da',v,t)
        np.testing.assert_array_equal(cut,t[1:])
    np.testing.assert_array_equal(anderson.ground(299,'ground_23cfc1da',v,t),t)
    trees = np.array([(63.84,0.,-15.97),(67.69,0.,-13.98),(74.04,0.,-1.15),
                      (74.24,0.,-1.15),(63.94,0.,-17.44)])@axis+origin
    keep = np.array([True,True,True,True,False])
    anderson.planting(trees[:,0],trees[:,2],keep)
    np.testing.assert_array_equal(keep,[False,False,False,True,False])


def check(extras=()):
    w = Walk([*survey(),*extras])
    # Follow the path through the gap between the granite seats and the
    # double doors, turn past reception and take all 42 risers both ways.
    approach = [here(0.,38.362),here(0.,2.),here(0.,-.94),(71.457,-26.648),
                (75.641,-27.626),(80.921,-30.739)]
    h = w.trace(approach,2.369)
    assert abs(h[-1]-lobby)<.004
    stair = [approach[-1],(81.303,-32.114),(80.419,-44.533),
             (80.374,-46.06),(80.193,-51.031),(80.4,-53.19)]
    for offset in (0.,-.75,.72):
        line = np.add(stair,[offset,0.])
        for path,y in ((line,lobby),(line[::-1],gallery)):
            h = w.trace(path,y)
            assert set(np.rint((h-lobby)/step))==set(range(43))
            assert abs(h[-1]+y-lobby-gallery)<.003
    # Walk the west room, turn by the Cantor window, cross the east end
    # and return via the aisle behind the north wings.
    w.fixed([stair[-1],(80.286,-60.682),(87.137,-60.886),(87.484,-68.491),
             (85.182,-74.291),(83.514,-75.732),(69.318,-75.324),
             (70.696,-65.828),(70.708,-59.841),(68.293,-59.927),
             (68.008,-44.785),(67.006,-31.903),(67.208,-25.018),
             (75.521,-23.04),(83.519,-22.886),(85.496,-27.822),
             (85.229,-31.155),(87.144,-31.712),(87.19,-29.124),
             (94.311,-27.259),(94.151,-33.916),(93.16,-38.938),
             (92.399,-46.635),(91.917,-56.17),(91.651,-60.294),
             (81.209,-60.633),(80.4,-53.19)],gallery)
    # The smaller rooms flank a route from the east to the south exit.
    w.fixed([approach[-1],(81.551,-24.953),(84.708,-24.294),
             (85.193,-31.859),(86.013,-39.78),(89.213,-41.264)],lobby)
    w.fixed([approach[-1],(77.598,-31.944),(75.529,-31.944),
             (72.847,-35.739),(75.627,-38.948),(77.821,-38.965),
             (77.643,-40.673),(74.439,-40.785),(74.213,-53.697),
             (77.651,-54.133),(77.788,-58.621),(70.218,-58.645)],lobby)
    q = side_door
    side = [(70.218,-58.645),q,q+along(arcade,0,1.26)]
    h = w.trace(side,lobby)
    w.trace(side[::-1],h[-1])
    w.trace(approach[::-1],lobby)
    link = [here(x,4.54-.077*x) for x in (-13.55,-10.15,-8.25,-3.7,0)]
    h = w.trace(link,2.865)
    w.trace(link[::-1],h[-1])
    for pt in [(75.99,-30.925),(77.11,-25.733),(79.188,-51.462),
               (76.205,-44.71),(81.682,-50.177),(72.41,-53.69)]:
        w.barrier(pt,gallery)
    for pt in [(70.634,-29.028),(78.916,-24.167),(71.93,-45.936),(76.2,-36.78),
               (71.37,-30.92),(83.4,-29.027)]:
        w.barrier(pt,lobby)
    return w


if __name__=='__main__':
    boundary()
    w = check()
    mounting(w)
    print(f'Anderson: {w.count:,} foot contacts, both entries and all stair lines, '
          f'{len(art.installation())} pictures')
