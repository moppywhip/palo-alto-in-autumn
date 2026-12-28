"""Resolve roof stacks in the 100 and 200 blocks of Bryant.

Use the local house frames from streetside.py. A short, near vertical
transition is a wall above a lower roof, not a shingled slope.
Regeneration needs Shapely and the local USGS sample cache only for
checking the fit. The checked in mesh contains no scan or photography.
"""
from types import SimpleNamespace
from streetside import houses,frame,sample,export,cache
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

# The two-storey bay on the right of the Colonial Revival comes
# forward of the narrower recess over the left end of the porch.
include(57476,[
    xridge(-.162,8.969,.653)+[(0,-.47,5.618),(0,.703,17.093)]+ends(1.459,16.5),
    xridge(1.464,8.413,.725)+[(0,-.437,6.018),(0,.734,17.846)]+ends(1.647,7.33)+sides(-1.341,4.285),
    xridge(.756,9.265,.657)+[(0,-.441,4.914),(0,.733,17.534)]+ends(5.518,17.27)
],[-3.711,-2.731,-1.121,-2.731,-1.121,-2.089,3.677,-2.089,3.677,-5.668,4.811,-5.668,4.811,-14.713,-3.711,-14.713],.404)

# Cross-gabled Craftsman. A 3 m apron of shallow pitch in front
# of a raised dormer which continues right back through the ridge.
include(57674,[
    [(0,-.476,2.746),(0,.466,12.372)],
    xridge(-.132,7.525,.431)+sides(-3.567,3.431)+ends(3.287,18.746)
],[-5.623,-.87,5.631,-.87,5.631,-19.621,-5.623,-19.621],.51)

# A lower front gable and narrow flat tail intersect the main hip.
include(57518,[
    xridge(.062,6.756,.652)+[(0,-.749,1.003),(0,.67,12.482)],
    [(0,0,3.675)],
    xridge(.192,4.929,.352)+[(0,-.415,5.647)]+ends(-1,7.38)
],[-4.591,-.325,4.524,-.325,4.524,-15.133,1.762,-15.133,1.762,-16.849,-4.59,-16.849],.448)

# 221. The steep skirt is almost a storey high. The cross gable
# terminates on the front right and a small hipped dormer sits just
# to its left. The much larger upper gable starts over 4 m farther in.
include(57520,[
    [(0,0,4.066)],
    xridge(.036,8.011,.797)+[(0,-.782,4.033),(0,.718,14.374)],
    xridge(2.151,6.326,.747)+[(0,1.51,11.699)]+sides(-.719,5.316),
    xridge(.073,8.377,.419)+ends(4.274,9.166)+sides(-4.436,4.676),
    xridge(-.531,7.049,.371)+[(0,-.856,5.147),(0,.318,8.643)]+ends(1.545,5.435)+sides(-1.753,.772),
    [(0,0,6.948)]+ends(8.8,14.87)+sides(-1.56,2.659)
],[-5.071,-.305,5.041,-.305,5.045,-16.126,-5.024,-16.122],.379)

# The 203 parapet has a band of little red tiles hiding a flat centre.
include(57508,[
    [(0,0,7.313),(0,-.426,6.826),(0,.421,13.143),(.396,0,8.498),(-.418,0,8.503)],
    [(0,0,5.872)]
],[-4.175,-.122,4.135,-.122,3.441,-14.771,-1.618,-14.844,-2.752,-15.741,-4.35,-15.502,-5.074,-14.602,-7.137,-14.415,-6.907,-9.769,-5.551,-9.277,-5.519,-8.422,-4.371,-7.011],.204)

# 216. The first hipped roof rises to a thin stucco wall, followed by
# another hip with the same pitch. One-storey entrance behind the trees.
include(57512,[
    xridge(-.073,4.538,.348)+[(0,-.357,2.985)],
    xridge(-.277,6.981,.332)+[(0,-.363,4.471),(0,.358,14.212)]+ends(2.938,27.1),
    [(0,-.33,.087),(0,.355,14.196),(.327,0,8.329),(-.332,0,6.887)]+ends(15.743,26)
],[-3.996,-.594,3.836,-.594,3.836,-24.062,-9.241,-24.062,-9.241,-16.298,-5.02,-16.298,-5.02,-6.934,-3.996,-6.934],.537)

# 222. An upper bay projecting over a pair of car doors. Both gables
# appear at the ends of one transverse ridge.
include(57525,[
    xridge(-.065,7.247,.532)+ends(-1.143,5.565),
    [(0,-.56,4.958),(0,.551,9.386)],
    xridge(-6.175,7.296,.554)+ends(-1,13.897),
    [(0,0,5.349)]
],[-2.97,-.205,2.931,-.205,2.93,-13.298,-8.951,-13.289,-8.951,-1.773,-2.97,-1.773],.337)

export('bryantRoofs',geometry,'Bryant Street. Frame angle, wall outline, measured roof facets.')
