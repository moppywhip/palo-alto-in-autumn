"""Fit pairs of accessible landings to the surveyed intersection curbs.

The base surfaces also drive the 2D map, navigation and parking. Store
the cuts separately so those systems retain continuous footway polygons.
The dimensions of the flares and dot panels are estimated.
"""
from base import *
from math import hypot,sin,cos,atan2
import shapely as sh
from shapely.geometry.polygon import orient

def flatten(curve):
    return [round(v,4)for x,z in curve for v in (x,z)]

def parts(g,kind):
    if g.is_empty:return
    if g.geom_type==kind:yield g
    elif hasattr(g,'geoms'):
        for el in g.geoms:yield from parts(el,kind)

def ring(x,z,u,v,a,w,front,back):
    return Polygon([(x+u*i-v*j,z+v*i+u*j) for i,j in [(-a,front),(a,front),(w,back),(-w,back)]])

def bake(d, *, extended=False, aprons=(), landings=None, verge=0.):
    curb=[]
    blocked=[]
    openings=[]
    cuts=[]
    ramps=[]
    treelocs=np.array([t[:2] for t in d['t']]).reshape(-1,2)
    for c in d['k']:
        a=np.asarray(c).reshape(-1,2)
        for p,q in zip(a,a[1:]):
            if math.dist(p,q)>1.68:curb.append(LineString([p,q]))
    tree=sh.STRtree(curb)
    layers=[]
    for k,*p in d['s']:
        if k in (0,2,3,4,9) or (verge and k==6):
            layers.append(Polygon(np.asarray(p[0]).reshape(-1,2),[np.asarray(h).reshape(-1,2) for h in p[1:]]).buffer(0))
        else:layers.append(None)
    index=sh.STRtree(layers)
    hard=[p for p,t in zip(layers,d['s'])if t[0] in(2,3,4,9)]
    sidewalk=unary_union(hard)
    sh.prepare(sidewalk)
    for t in d['b']:blocked.append(Polygon(np.asarray(t[4]).reshape(-1,2)))
    lots=sh.STRtree(blocked)
    for x,z,arms,*_ in d['i']:
        if not extended and not (-147<x<687 and -159<z<460):continue
        for a in arms:
            if len(a)<5:continue
            name,angle,hw,kind,mark=a
            c,s=cos(angle),sin(angle)
            style,start,end=mark[:3]
            mid=(start+end)*.5
            bits=0
            for side in (-1,1):
                X=x+mid*c-side*s*hw
                Z=z+mid*s+side*c*hw
                toward=(-s*side,c*side)
                opts=[]
                for num in tree.query(box(X-4,Z-4,X+4,Z+4)):
                    p=curb[num]
                    (x0,z0),(x1,z1)=p.coords
                    L=p.length
                    u=(x1-x0)/L;v=(z1-z0)/L
                    k=u*toward[1]-v*toward[0]
                    if abs(k)<.68:continue
                    if k<0:x0,z0,u,v=x1,z1,-u,-v
                    # Centre the landing at the perpendicular projected
                    # path where it reaches the curved corner.
                    reach=min(L*.5-.036,1.132)
                    coord=((X-x0)*c+(Z-z0)*s)/(u*c+v*s)
                    pos=max(reach+.01,min(L-reach-.01,coord))
                    px,pz=x0+u*pos,z0+v*pos
                    delta=abs(c*(px-X)+s*(pz-Z))
                    if delta>.5*(end-start)-.46:continue
                    if hypot(px-X,pz-Z)>3.51:continue
                    # A planting strip may separate the sidewalk from
                    # the curb. Require the full rear joint on concrete.
                    probe = max(.78,verge+.11)
                    if not sh.contains_xy(sidewalk,px-probe*v,pz+probe*u):continue
                    if np.any((treelocs[:,0]-px+v*.748)**2+(treelocs[:,1]-pz-u*.748)**2<1.39**2):continue
                    depth=1.496
                    foot=ring(px,pz,u,v,reach,reach-.017,.093,depth)
                    join=ring(px,pz,u,v,reach,reach-.017,verge+.093,depth) if verge else foot
                    if not sh.contains(sidewalk,join):continue
                    if len(lots.query(foot,predicate='intersects')):continue
                    shape=ring(px,pz,u,v,reach,reach,-.297,depth)
                    if any(shape.intersects(h) for h in cuts if abs(h.bounds[0]-px)<4.8):continue
                    cost=delta+abs(abs(k)-1)+hypot(px-X,pz-Z)*.173-reach*.26
                    opts.append((cost,px,pz,atan2(v,u),reach,shape,u,v))
                if not opts:continue
                _,px,pz,theta,w,poly,u,v=min(opts,key=lambda r:r[0])
                cuts.append(poly)
                openings.append(ring(px,pz,u,v,w-.003,w-.003,-.14,.14))
                stamp=name.split(' ')[0].upper() if style==2 else ''
                ramps.append([round(px,4),round(pz,4),round(theta,6),round(w,4),stamp])
                bits|=1 if side<0 else 2
            if bits:a.append(bits)
    from diagonals import local_corners
    local_corners(d,sidewalk,lots,cuts,openings,extended=extended)
    if landings:
        landings(ramps,d['diagonal'],cuts,openings,ring)
    for x,z,u,v,w,depth,*_ in aprons:
        channel=ring(x,z,u,v,w,w,-.146,depth+.002)
        if any(channel.intersects(cut) for cut in cuts):
            raise ValueError(f'Overlapping driveway at {x}, {z}')
        cuts.append(channel)
        openings.append(ring(x,z,u,v,w-.0008,w-.0008,-.13,.13))
    mask=unary_union(cuts)
    channels=unary_union(openings)
    cutwalk={};cutcurb={}
    for i in index.query(mask,predicate='intersects'):
        geom=layers[i].difference(mask)
        swap=[]
        for p in parts(geom,'Polygon'):
            if p.area<.002:continue
            p=orient(p,-1)
            row=[d['s'][i][0],flatten(list(p.exterior.coords)[:-1])]
            row.extend(flatten(list(h.coords)[:-1])for h in p.interiors)
            swap.append(row)
        cutwalk[str(i)]=swap
    sh.prepare(channels)
    for i,c in enumerate(d['k']):
        q=LineString(np.asarray(c).reshape(-1,2))
        if not sh.intersects(channels,q):continue
        cutcurb[str(i)]=[flatten(g.coords) for g in parts(q.difference(channels),'LineString')if g.length>.018]
    # Terracotta herringbone on the approach to the open porch at 201.
    # The cladding on the front columns stops inside this patch.
    plaza=Polygon([(5.124,-23.7),(9.171,-23.7),(9.171,-11.446),(24.378,-11.446),(24.378,-7.412),(19.133,-6.225),(10.175,-5.98),(5.124,-8.2)])
    d['porch201']=[]
    for p in parts(sidewalk.intersection(plaza).difference(mask),'Polygon'):
        p=orient(p,-1)
        d['porch201'].append([flatten(list(p.exterior.coords)[:-1])]+[flatten(list(h.coords)[:-1]) for h in p.interiors])
    d['ramps']=ramps
    d['cutwalk']=cutwalk
    d['cutcurb']=cutcurb
    print('Lowered',len(ramps),'landings at marked crossings, cut',len(cutwalk),'walk polygons,',len(cutcurb),'curbs')


def district(data, ids, corners, buildings, trees, *, aprons=(), verge=0.):
    """Fit landings to selected tiles without changing citywide cut indices."""
    subset = {k:[data[k][i] for i in indices] for k,indices in ids.items()}
    subset.update(i=corners,b=buildings,t=trees)
    bake(subset, extended=True, aprons=aprons, verge=verge)
    if aprons:
        data.setdefault("surveyedAprons",[]).extend(aprons)
    for key,store in [('s','cutwalk'), ('k','cutcurb')]:
        for i,row in subset[store].items():
            index = str(ids[key][int(i)])
            if index in data[store]:
                raise ValueError(f'Corner already occupied at {store} {index}')
            data[store][index] = row
    data['diagonal'].extend(subset['diagonal'])
    # Crossings identified by arm bits precede hand-fitted landings
    # in the world file. Keep that partition on district extensions.
    if subset['ramps']:
        count = sum((a[5] & 1) + ((a[5] >> 1) & 1)
                    for _, _, group, *_ in data['i']
                    for a in group if len(a)>5)
        offset = count - len(subset['ramps'])
        if not 0 <= offset <= len(data['ramps']):
            raise ValueError('Landing count differs from marked crossings')
        data['ramps'][offset:offset] = subset['ramps']
    return subset['diagonal']


if __name__=='__main__':
    city=get('world')
    for j in city['i']:
        for a in j[2]:del a[5:]
    bake(city)
    save('world',city)

