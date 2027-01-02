"""Check the displays through the four galleries of Tresidder Union.

The native visitor radius is smaller than this check. Project into the
shop's own axes first, as world-space bounds on a diagonal glass wall
would otherwise fill the whole display window.
"""
import numpy as np

from old_union_site import Joinery, local
from tresidder_site import patios, rooms, sections, coffee
from tresidder_shops import stores
from tresidder_dining import food_windows

p = Joinery()
bits = list(stores(p))
food_windows(p)
bits.extend(p.finish())
triangles = []
for v,n,t,c,m in bits:
    assert np.isfinite(v).all() and np.isfinite(n).all(),m['name']
    assert t.min()>=0 and t.max()<len(v)
    assert np.all(np.linalg.norm(n,axis=1)>.98)
    triangles.append(local(v)[t])
faces = np.concatenate(triangles)
centres = []
minimum = np.inf
count = 0
for side,key in zip(patios,('market','west','east','dining')):
    pts = side.project(faces)
    mid = pts.mean(axis=1)
    for left,right,floor,door in sections(side):
        if coffee(side,left):
            continue
        # A cupboard, clothing rack, counter or a bike behind each bay.
        # Exclude soffits and the perimeter of the room.
        contents = ((mid[:,0]>left+.19)&(mid[:,0]<right-.19)&
                    (mid[:,1]>floor+.067)&(mid[:,1]<floor+1.94)&
                    (mid[:,2]>.53)&(mid[:,2]<7.65))
        assert contents.sum()>48,(key,left,contents.sum())
        count+=1
    for x,d,a,style,shirt in rooms[key]['people']:
        floor = next(y for left,right,y,_ in sections(side) if left<=x<right)
        assert .45<d<7.45 and 20<=style<=33 and 0<int(shirt,16)<=0xffffff
        q = side.at(x,d)
        assert all(np.linalg.norm(q-b)>.79 for b in centres)
        centres.append(q)
        # Bound each triangle conservatively over the standing height.
        offset = pts-[x,floor,d]
        upper,lower = offset.max(axis=1),offset.min(axis=1)
        stand = (upper[:,1]>.042)&(lower[:,1]<1.94)
        gap = np.maximum(0.,np.maximum(lower,-upper))[stand][:,[0,2]]
        distance = np.linalg.norm(gap,axis=1).min()
        assert distance>.36,(key,x,d,distance)
        minimum = min(minimum,distance)
print('Tresidder',count,'furnished bays,',len(centres),'visitors,',
      round(minimum,3),'m minimum clearance from visitor centre')
