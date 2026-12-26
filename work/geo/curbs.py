"""Register University Avenue's planter wells, intersection necks and street trees.

Coordinates are metres on the local University / Emerson basis. RoadEdge lines
include both open and closed chains, and some interrupt in the middle of a
radius. Resolve small chain fragments before classifying the tree islands.
"""
from shapely.ops import linemerge
from base import *

def avenue(asphalt):
    roi=box(-83,-12,682,12)
    parts=linemerge([a for a,_,_ in get("RoadEdge") if LineString(a).intersects(roi)])
    islands=[]
    beds=[]
    changes=[]
    for q in parts.geoms:
        l,t,r,b=q.bounds
        if not(1.55<r-l<1.85 and 1.06<b-t<1.35 and 5.35<abs(q.centroid.y)<7.25):
            continue
        x=round((l+r)*.5,2)
        d=1 if t>0 else -1
        z=round(t if d==1 else b,2)
        islands.append([x,z])
        # Preserve each surveyed end arc, extending the throat back to
        # the pavement. The linework stops just shy of the gutter.
        changes.append(MultiPoint(list(q.coords)+[(l,d*8.18),(r,d*8.18)]).convex_hull)
    # Shared profile through the curve at Emerson. Fit to each side street
    # where only part of the return survives in the RoadEdge layer.
    for cx,w in [(0,4.49),(170.89,4.88),(341.7,4.53),(512.19,3.69)]:
        for s in [-1,1]:
            for d in [-1,1]:
                r=12.32-w
                v=5.56 if d>0 else 5.65
                pts=[(w+3.27,21.8),(w+1.91,21.61),(w+1.13,21.25),(w+.39,20.51),(w+.08,19.83)]
                # A slightly elliptical return lets pedestrians wait on
                # the extension without a point in the middle of the crossing.
                for a in np.linspace(0,math.pi/2,12):
                    pts.append((w+r*(1-math.cos(a)),v+9.35*(1-math.sin(a))))
                pts.extend([(17.72,v),(18.43,v+.094),(18.97,v+.304),(19.39,v+.633),
                            (20.63,7.419),(21.26,7.812),(21.94,7.91),(22.4,8.6),(22.4,21.8)])
                changes.append(Polygon([(cx+s*x,d*z)for x,z in pts]))
                beds.append([round(cx+s*15.91,2),round(d*(v+.998),2)])
    return asphalt.difference(unary_union(changes)),[sorted(islands),sorted(beds)]

def pavers(guides,walk):
    """Running-bond aprons and the narrow clay-brick gutter bands."""
    wells,beds=guides
    areas=[box(-79.4,7.64,677.31,8.27),box(-79.4,-8.27,677.31,-7.64)]
    for x,z in beds:
        areas.append(box(x-5.02,5.28,x+5.02,9.47) if z>0 else
                     box(x-5.02,-9.47,x+5.02,-5.28))
    for x,z in wells:
        areas.append(box(x-1.367,6.9,x+1.367,8.907) if z>0 else
                     box(x-1.367,-8.907,x+1.367,-6.9))
    return unary_union(areas).intersection(walk)

def plant(data):
    # The inventory snaps transverse ordinates to a single nominal
    # distance along a block. For matching longitudinal stations use
    # the surveyed soil opening. Leave unmatched stations in place.
    wells,beds=data['edgeGuides']
    trees=[t for t in data['t'] if t[6]==2 and -85<t[0]<681 and abs(t[1])<11.33]
    for t in trees:
        a,b=t[:2]
        x,z=min(beds,key=lambda q:math.hypot(a-q[0],b-q[1]))
        if abs(x-a)<4.26 and z*b>0:
            t[0]=round(x+max(-3.12,min(3.12,a-x)),2)
            t[1]=z
            t[7:]=[2]
    # Along the block some groups of trunks were inventoried at one point
    # (compare 228.04 and 228.65, south). Match globally by residual, one
    # trunk per well, before looking for omissions in the cloud. A small
    # number of palms and plane trees in loose grilles are outside this run.
    free=[t for t in trees if len(t)==7]
    targets=list(wells)
    for _,i,j in sorted((abs(t[0]-x),i,j) for i,t in enumerate(free)
                         for j,(x,z) in enumerate(wells)
                         if t[1]*z>0 and abs(t[0]-x)<6.88):
        if free[i] is None or targets[j] is None: continue
        t=free[i]
        x,z=targets[j]
        t[0]=x
        t[1]=round(z+math.copysign(.93,z),2)
        t.append(1)
        free[i]=targets[j]=None
    g=np.load('geo/heights.npz')
    s,ox,oz=[int(g[k]) for k in ['s','ox','oz']]
    crowns=g['trees']
    def top(x,z):
        vx,vz=round((x-ox)*s),round((z-oz)*s)
        r=round(2.44*s)
        crown=crowns[vz-r:vz+r+1,vx-r:vx+r+1]
        high=crown[crown>3.6]
        return float(np.percentile(high,97)) if len(high)>6 else 0
    for t in free:
        if t is None:continue
        # Offset and duplicate inventory points between the pockets.
        x,z=t[:2]
        if top(x,z)<5.1 or any(t!=b and b[1]*z>0 and abs(x-b[0])<7.55 for b in trees if len(b)>7):
            data['t'].remove(t)
    for v in targets:
        if v is None:continue
        x,z=v
        z=round(z+math.copysign(.93,z),2)
        h=top(x,z)
        if h<5.1: continue
        r=round(min(6.7,h*.394),2)
        data['t'].append([x,z,0,round(h,2),r,round(h*.029,2),2,1])
    print(len(wells),'curb wells,',len(beds),'long extensions. Tree matches:',Counter(t[7] if len(t)>7 else 0 for t in data['t'] if t[6]==2 and -85<t[0]<681 and abs(t[1])<11.33))
