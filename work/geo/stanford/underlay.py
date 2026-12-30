"""Fit campus soil just beneath roads and the sealed walking paths.

The Stanford terrain and the paving are independently triangulated. A
road can be clear at all of its own vertices while the diagonal of a
much larger terrain cell breaks through the middle of the lane.
"""
import struct
import numpy as np
import shapely as sh


def surface_mesh(triangles):
    # y = ax + bz + c. Ignore walls, slivers and vertical edges.
    triangles=triangles.astype('f8')
    n=np.cross(triangles[:,1]-triangles[:,0],triangles[:,2]-triangles[:,0])
    valid=np.abs(n[:,1])>.00001
    t,n=triangles[valid],n[valid]
    plane=-n/n[:,1,None]
    plane[:,1]=-np.sum(t[:,0]*plane,axis=1)
    return sh.polygons(t[:,:,[0,2]]),plane,valid


def clearance(soil,road):
    """Maximum downward fit in metres, per triangle of the unpaved ground."""
    base,floor,valid=surface_mesh(soil)
    pavement,top,_=surface_mesh(road)
    tree=sh.STRtree(base)
    amount=np.zeros(len(base))
    for i in range(0,len(pavement),5000):
        r,b=tree.query(pavement[i:i+5000],predicate='intersects')
        if not len(b):
            continue
        r+=i
        overlap=sh.intersection(pavement[r],base[b])
        # The difference between the heights is linear on this convex
        # intersection, so the worst point is always one of its corners.
        point,owner=sh.get_coordinates(overlap,return_index=True)
        delta=(floor[b]-top[r])[owner]
        rise=delta[:,0]*point[:,0]+delta[:,1]+delta[:,2]*point[:,1]
        maximum=np.full(len(b),-np.inf)
        np.maximum.at(maximum,owner,rise)
        # Leave deep cuts, underpasses, and distant overlapping decks alone.
        take=(maximum>-.018)&(maximum<.069)
        np.maximum.at(amount,b[take],np.minimum(maximum[take]+.023,.084))
    shifts=np.zeros(len(valid))
    shifts[valid]=amount
    return shifts


def fit(scene):
    layers={}
    for entry,code in scene.library.lines.items():
        _,_,kind,inlay,_,_,_,surface=struct.unpack('<4i4f',entry)
        if surface==1 and kind==4:
            layers[code]='soil'
        if surface==2 and (kind==2 or (kind==3 and inlay==-1)):
            layers[code]='paved'
    base=[]
    roads=[]
    for items in scene.cells.values():
        for v,ii in items:
            code=int(v['c'][0,3])+256*(int(v['n'][0,3])+64)
            if code not in layers:
                continue
            if layers[code]=='soil':
                base.append((v['p'],ii.reshape(-1,3)))
            else:
                roads.append(v['p'][ii].reshape(-1,3,3))
    if not base or not roads:
        return
    points=np.ascontiguousarray(np.concatenate([v for v,_ in base]))
    start=np.cumsum([0]+[len(v) for v,_ in base])
    ix=np.concatenate([t+int(off) for off,(_,t) in zip(start,base)])
    amount=clearance(points[ix],np.concatenate(roads))
    # Cell boundaries and UV seams duplicate vertices. Apply the same
    # fit to all copies, including the neighbor across the cell edge.
    _,ids=np.unique(points.view('V12').ravel(),return_inverse=True)
    ids=ids.ravel()
    adjust=np.zeros(len(points))
    np.maximum.at(adjust,ids[ix].ravel(),np.repeat(amount,3))
    for off,(v,_) in zip(start,base):
        v[:,1]-=adjust[ids[off:off+len(v)]]
    print('Terrain at pavement',np.count_nonzero(amount),'faces',round(1000*amount.max(),2),'mm max')
