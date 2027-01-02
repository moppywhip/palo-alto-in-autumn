"""Meet both crossings at the south side of SEQ Plaza."""
import numpy as np

import coda
from quad_openings import split

# Via Pueblo runs at a slight angle to the sidewalk. Keep the sampled
# inner curb line (x, z, top). Flare the ends into the pedestrian paths
# without lowering the street or its drains.
curb = np.array([(-96.957,141.971,7.066),(-94.959,142.017,7.181),
                 (-86.970,142.202,7.134),(-78.981,142.388,7.129),
                 (-70.991,142.573,7.191),(-63.002,142.758,7.139),
                 (-55.013,142.943,7.020),(-47.023,143.128,6.843),
                 (-45.460,143.164,6.827),(-39.034,143.313,6.609)])
packard_edge = np.array([(-140.028,142.650,7.431),(-132.055,142.511,7.283),
                         (-124.083,142.373,7.168),(-116.110,142.234,7.174),
                         (-108.138,142.096,7.261),(-100.165,141.958,7.105)])


def flare(v,ix):
    x,_,z = coda.local(v['p']).T
    y = v['p'][:,1]
    # The two sides of the Packard crossing belong to different
    # layers. Pin the upper pair of vertices at each return. Both
    # edges of the crossing must work even on a diagonal approach.
    for a,b,h,end in ((-96.96,142.06,7.214,curb[0,2]),
                      (-96.99,148.24,7.364,7.216),
                      (-100.16,142.05,7.257,packard_edge[-1,2]),
                      (-100.19,148.23,7.354,7.207),
                      (-101.69,148.25,7.358,7.247)):
        hit = (abs(x-a)<.02)&(abs(z-b)<.11)&(abs(y-h)<.002)
        y[hit] = end

    # There is no joint near the east corner at Sequoia. Split the
    # top and both cheeks before lowering the two corner vertices.
    lip = (x> -47.10)&(x< -39.02)&(z>143.11)&(z<143.5)&(y>6.55)&(y<6.855)
    around = lip[ix].all(1)
    if not around.any():
        return v,ix
    d = x[ix]-curb[-2,0]
    parts = []
    for side in (d,-d):
        split(v,ix,around,parts,[side])
    added = np.concatenate(parts)
    x = coda.local(added['p'])[:,0]
    added['p'][(x> -39.05)&(added['p'][:,1]>6.735),1] = curb[-1,2]
    fresh = np.arange(len(v),len(v)+len(added),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,added)),np.vstack((ix[~around],fresh))
