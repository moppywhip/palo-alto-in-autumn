"""Isolated foot sweep over survey tiles, new paths and seating at Old Union.

Use the Stanford Python environment with STANFORD_SOURCE set. No packed
campus or graphics device is needed. Test the same geometry in both
directions including heading down to the courtyard from the upper balcony.
"""
import numpy as np

from andersonWalk import Walk, det, dot, ornament
from gltf import Model, turn, origin
from old_union_site import terrain, seats, radial, along, local
from old_union_stair import tier
import old_union
from coho import west, end_door, places, low, coffee_plan


halls = (old_union.building,'buildings/w30775802-clubhouse.glb',
         'buildings/w30775803-the-nitery.glb',old_union.hall)
bundle = 'ground/ground-bundle-png.glb'
# Tile and part ids covering the arcades, approaches, balcony and patios.
area = {1,4,12,24,58,131,133,136,137,138,186,187,188,189,190,191,192,193,194,
        450,459,999,1077,1088,1437,1447,1499,1548,1549,1551,1564}


def survey(front):
    for path,level in [(bundle,2),('ground/terrain.glb',1)]+[(k,0) for k in halls]:
        m = Model(path)
        for i,part,material in m.parts():
            if path==bundle and i not in area:
                continue
            key = material.get('name')
            a,ix = m.arrays(part)
            at = np.einsum('ij,jk->ik',a['POSITION'],turn)+origin+[0.,6.8,0.]
            if path==bundle:
                ix = old_union.retain_pool(key,at,ix)
            if path==old_union.building:
                ix,material = old_union.survey(material,at,ix)
                key = material['name']
                front.append((key,local(at.astype('f'))[ix]))
            if path==old_union.hall:
                v = np.zeros(len(at),[('p','3f4'),('uv','2f4'),('c','4u1'),('n','4i1')])
                v['p'] = at
                v,ix = old_union.retain(key,v,ix,None)
                at = v['p']
                if key=='cx0b_tres_step':
                    key = tier
            p = local(at.astype('f'))
            x,y,z = p.T
            near = (x>-169.)&(x<31.)&(z>-167.)&(z<-13.)&(y<19.475)
            q = p[ix[near[ix].any(1)]]
            if len(q):
                yield key,2 if key==tier else level,q
    for level,mesh in ((2,old_union.walk()),(0,old_union.fittings())):
        for pos,n,ix,c,m in mesh:
            assert np.isfinite(pos).all() and np.isfinite(n).all()
            assert ix.min()>=0 and ix.max()<len(pos)
            assert np.min(np.linalg.norm(n[ix],axis=2))>.98
            name = m['name']
            p = local(pos.astype('f'))
            assert (np.ptp(p,axis=0)<[206.,22.,176.]).all(),name
            assert np.all((p[:,0]>-178.)&(p[:,0]<41.)&(p[:,2]>-169.)&(p[:,2]<-12.)),name
            if level==0:
                near = (abs(p[:,0])<6.53)&(p[:,2]>-77.99)&(p[:,2]<-76.28)&(p[:,1]<15.43)
                if near.any():
                    front.append((name,p[ix[near[ix].any(1)]]))
            if name not in ornament:
                yield name,level,p[ix]


def check_glass(front):
    # Shoot across all six lights at several heights and through the
    # fanlight. A repeated opaque window or an extra layer of glazing
    # anywhere in the recess would obscure the view into the same room.
    names = np.repeat([key for key,_ in front],[len(g) for _,g in front])
    a,b,c = np.vstack([g for _,g in front]).transpose(1,0,2)
    r,s = b-a,c-a
    area = det(r[:,:2],s[:,:2])
    valid = abs(area)>1.e-8
    inv = 1./np.where(valid,area,1.)
    def pane(x,y):
        delta = np.array([x,y])-a[:,:2]
        u = det(delta,s[:,:2])*inv
        v = det(r[:,:2],delta)*inv
        z = a[:,2]+r[:,2]*u+s[:,2]*v
        hit = valid&(u>=0.)&(v>=0.)&(u+v<1.)&(z> -77.95)&(z< -76.30)
        assert names[hit].tolist()==['clear glazing'],(x,y,names[hit],z[hit])
    for x in (-4.954,-.013,4.928):
        for dx in (-.62,-.31,.31,.62):
            for y in (11.824,12.582,13.531):
                pane(x+dx,y)
    pane(.028,14.653)


class Foot(Walk):
    def surface(self,ids,q,last):
        # CampusWalk::grade also admits the surveyed balcony, a solid
        # building surface up to one low riser above the last contact.
        tri = self.triangles[ids]
        level,treads = self.level[ids],self.tier[ids]
        a,b,c = tri[:,:,[0,2]].transpose(1,0,2)
        r,s = b-a,c-a
        area = det(r,s)
        inv = 1./np.where(abs(area)<2.e-6,1.,area)
        u,v = det(q-a,s)*inv,det(r,q-a)*inv
        seam = np.where(treads,.0027,np.where(level==2,.00072,0.))*abs(inv)
        def inside(k,d):
            return k>=-np.maximum(.00001,seam*np.linalg.norm(d,axis=1))
        on = inside(u,s)&inside(v,r)&inside(1.-u-v,s-r)&(abs(area)>2.e-6)
        y = tri[:,:,1]-tri[:,0:1,1]
        slope = (r*y[:,2:3]-s*y[:,1:2])*inv[:,None]
        h = tri[:,0,1]+u*y[:,1]+v*y[:,2]
        bare = h[on&(level==1)].max(initial=-555.)
        valid = ((level==2)&~treads&(h<=bare+.66))|(level==1)
        valid |= treads&(h<=last+.404)
        valid |= (level==0)&(h<=last+.29)&(dot(slope,slope)<1.2)
        h = np.where(treads&(h<=last+.399),np.minimum(h,last+.287),h)
        assert np.any(on&valid),q
        return h[on&valid].max()


def positions(plan):
    for x,d,a,visitor,side,index in places():
        if visitor or not side:
            continue
        u = west.u*np.cos(a)+west.back*np.sin(a)
        offset = along(u,-.66*.801,side*np.sqrt(1.-.66**2)*.801)
        if list(divmod(index,4)) in coffee_plan['orders']:
            offset = along(u,-.811,side*.287)
        yield west.at(x,d),low,offset
    for x,z,y,a,_ in plan['benches']:
        u = radial(a)
        for side in (-1,1):
            yield np.array([x,z])+along(u,.038,.417*side),y,.781*u
    for x,z,y,a,_,_ in plan['lounge']:
        yield np.array([x,z]),y,.781*radial(a)
    for x,z,y,sun,chairs in plan['tables']:
        for a,h,k in chairs:
            u = radial(a)
            yield np.array([x,z])-.848*u,h,along(u,-.66*.801,np.sqrt(1.-.66**2)*.801)


def approaches(w):
    count = 0
    for q,y,offset in positions(seats()):
        p = q+offset
        ids = w.coarse(p,p)
        h = w.surface(ids,p,y)
        assert abs(y-h)<.183,(q,p,y,h)
        hit = w.collision(ids,p,h)
        assert hit is None,(q,p,w.name[hit],w.triangles[hit])
        count += 1
    return count


routes = {
    'axis': [(.43,-17),(.45,-38.71),(.42,-44.79),(5.6,-47.),(6.35,-52.72),
             (5.824,-56.16),(.5,-60.0),(.14,-74.78),(0.,-77.17)],
    'left door': [(-3.11,-66.9),(-4.11,-72.62),(-4.92,-75.28),(-4.931,-77.162)],
    'right door': [(3.38,-66.98),(4.351,-72.62),(4.93,-75.28),(4.924,-77.162)],
    'left': [(-6.208,-23.44),(-6.217,-35.82),(-6.208,-43.46)],
    'right': [(7.17,-23.44),(7.17,-35.82),(7.17,-43.46)],
    'porch': [(-22.66,-31.69),(18.65,-31.77)],
    'west': [(-5.74,-57.63),(-21.9,-72.88),(-27.29,-73.17),(-36.2,-78.87),
             (-48.,-79.58),(-70.,-88.6)],
    'clubhouse': [(-7.81,-52.716),(-16.,-52.706),(-21.516,-46.703),(-24.069,-46.694)],
    'nitery': [(6.23,-52.693),(15.886,-52.694),(20.187,-48.432),(21.95,-48.445)],
    'cloister': [(-25.712,-63.54),(-25.712,-77.144),(-10.933,-77.142)],
    'east': [(6.487,-58.397),(18.52,-71.558),(18.66,-74.773),(21.42,-74.811),
             (21.461,-79.098),(11.091,-79.054)],
    'shops': [(-42.91,-76.82),(-56.635,-81.924),(-68.314,-87.131),(-70.,-94.545),
              (-92.62,-95.495),(-100.437,-93.641),(-118.43,-87.342),(-128.95,-84.373),(-139.663,-80.086)],
    'coffee house': [west.at(35.206,-1.633),west.at(35.206,1.223),
                     west.at(34.515,2.87),west.at(34.505,8.395),
                     west.at(35.418,9.837),west.at(35.571,12.28),
                     west.at(end_door()[0],14.125),west.at(*end_door()),
                     west.at(end_door()[0],end_door()[1]+1.526)],
    'coffee tables': [west.at(34.562,5.952),west.at(25.726,5.952)],
    'rear': [(-111.4,-157.425),(-111.48,-143.814),(-111.38,-135.112),(-110.441,-128.852),
             (-109.277,-120.46),(-106.467,-118.408),(-105.527,-114.637)],
}


def flights():
    yield 'market',[(-101.452,-147.429),(-101.339,-140.563),(-98.932,-140.579)]
    yield 'front',[(-140.882,-75.157),(-143.297,-82.233)]
    yield 'side',[(-157.551,-96.977),(-150.03,-99.544)]
    curve = [np.array([-115.88492,-116.71469])+1.8583*radial(a)
             for a in np.linspace(-1.73936,-4.96161,28)]
    yield 'spiral',[(-115.482,-118.642),*curve,(-114.543,-115.023),(-113.91,-112.772)]


def test(w,name,route,stairs=False):
    q = route[0]
    y = w.surface(w.coarse(q,q),q,terrain()(q))
    out = w.trace(route,y,.291)
    if stairs:
        assert abs(out[-1]-17.45)<.036,(name,out[-1])
        assert out[-1]-out[0]>2.5,name
    back = w.trace(route[::-1],out[-1],.291)
    assert abs(back[-1]-y)<.04,(name,back[-1],y)


if __name__=='__main__':
    front = []
    w = Foot(list(survey(front)))
    check_glass(front)
    for name,r in routes.items():
        test(w,name,r)
    for name,r in flights():
        test(w,name,r,True)
    print('Old Union and Tresidder',len(routes),'routes, 4 staircases,',
          w.count,'contacts and',approaches(w),'seating approaches')
