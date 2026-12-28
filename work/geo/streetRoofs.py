"""Build the house-frame roof mesh and report fit against local returns."""
from types import SimpleNamespace
from streetside import houses,frame,sample,cache
from roofmodel import assembly,top
import numpy as np
import shapely as sh
from shapely.geometry import Polygon
import math

records={r[0]:r for r in houses()}
geometry={}
def include(i,gable,walls,eave=.405):
    b=records[i]
    c,t,w=frame(b)
    outline=np.array(walls).reshape((-1,2))
    assert not Polygon(outline).exterior.is_ccw and Polygon(outline).is_valid,i
    geom=Polygon(outline).buffer(eave-.322,join_style=2)
    a=SimpleNamespace(geom=geom,origin=c,W=outline,record=b)
    model=assembly(a,gable)
    assert model
    angle=math.atan2(t[0,1],t[0,0])
    geometry[i]=[round(angle,7),np.round(outline.reshape(-1),4).tolist(),model]
    if (cache/(str(i)+'.npy')).exists():
        q=sample(b)
        u,v,y,k,ret=q.T
        pts=q[(k==6)&(y>2.4)&sh.contains_xy(geom,u,v)]
        error=top(gable,pts)-pts[:,2]
        print(i,len(model[3]),'facets,',len(pts),'roof returns, residuals',np.round(np.quantile(abs(error),[.5,.8,.95]),3))

# Pitched planes in local coordinates. A depth of 3 is v=-3.
def xridge(cx,high,k):
    return [(k,0,high-cx*k),(-k,0,high+cx*k)]
def sides(l,r):
    return [(60,0,5-60*l),(-60,0,5+60*r)]
def ends(near,far):
    return [(0,-60,5-60*near),(0,60,5+60*far)]
