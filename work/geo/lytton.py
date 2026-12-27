"""Locate the interior of the plaza apart from its six street trees.

Origins follow the City survey. Use ground clusters and returned crown
heights from the 2020 3DEP point cloud and the grouping on the landscape
architect's plan. The pistache sizes include an allowance for growth.
"""
def planting(d):
    t=d['t']
    inside=lambda x,z: 8.1<x<33.33 and 11.41<z<40.83
    positions=[
      (24.42,13.07,0,10.21,3.42,.246),(30.552,13.078,0,9.44,3.12,.241),
      (10.753,26.391,0,11.19,3.799,.28),(10.708,32.502,0,9.234,3.286,.291),
      (18.37,30.113,2,6.194,2.163,.182),(21.38,27.105,1,7.206,2.201,.199),
      (24.411,24.068,1,6.81,2.221,.169),(23.479,35.146,1,7.159,2.663,.193),
      (26.531,32.134,6,6.624,2.36,.166),(29.552,29.163,2,6.112,2.314,.189),
      (18.42,39.685,5,6.181,2.114,.149),(23.826,39.659,5,6.577,1.996,.164),
      (29.221,39.705,5,6.337,2.207,.159)
    ]
    t[:]=[p for p in t if not inside(*p[:2])]
    t.extend([*p,1,3] for p in positions)

if __name__=='__main__':
    from base import get,save
    d=get('world')
    planting(d)
    save('world', d)

