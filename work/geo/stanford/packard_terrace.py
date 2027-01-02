"""Two broad concentric risers between the tapering granite seat walls."""
import numpy as np

from huang_arcade import pavers
import packard as k
from pieces import strip

pink = (163,139,125)
cap = (183,161,147)
cream = (202,193,176)
joint = (117,97,88)
tread = (168,148,134)
trim = (153,140,123)
stone = 'dressed stone'
walk = 'garden walkway'
step = 'stadium stair'
start,stop,end = -55.,5.,25.
heights = [-90.,-78.,-66.,start,stop,end,38.,55.,90.]
top = [k.base,7.01,6.978,k.lip,k.lip,7.015,7.07,7.05,k.base]
foot = [k.base,6.942,6.766,k.toe,k.toe,6.79,6.948,7.05,k.base]


def radial(a,r):
    t = np.deg2rad(a)
    return k.pivot+np.array([np.cos(t),np.sin(t)])*r


def pt(q,y):
    return q[0],y,q[1]


def paving_face(f,corners):
    # Preserve a single bond through the circular cut and the
    # rectangular grades. Texture coordinates are relative to the door.
    f.art['clay'].append((corners,[((x+131.)/1.92,(z-108.)/1.92) for x,_,z in corners]))


def cheek(p,a,b,r,lo,hi,c):
    u,v = radial(a,r),radial(b,r)
    p.face([pt(u,lo[0]),pt(v,lo[1]),pt(v,hi[1]),pt(u,hi[0])],c,stone)


def landing(f,p):
    # Split a half-square fan at every neighbouring profile station and
    # at every change of slope. The outermost ring meets all three walks.
    rays = []
    for profile,ok,z in ((k.terrace,k.terrace.x>=k.l,k.t),(k.back,k.back.x>=k.l,k.b)):
        rays.extend((x,z) for x in profile.x[ok] if x<=k.r)
    rays.extend((k.r,z) for z in k.lane.z)
    u,v = (np.array(rays)-k.pivot).T
    angles = np.unique(np.round(np.r_[np.rad2deg(np.arctan2(v,u)),heights,
                                       np.arange(-90.,91.,2.5)],7))
    for a,b in zip(angles,angles[1:]):
        theta = np.array([a,b])
        high = np.interp(theta,heights,top)
        low = np.interp(theta,heights,foot)

        def band(inner,outer,lo,hi):
            return [pt(radial(a,inner),lo[0]),pt(radial(b,inner),lo[1]),
                    pt(radial(b,outer),hi[1]),pt(radial(a,outer),hi[0])]

        # Crossfall from the door sill to the top nosing. The shape
        # closes under the south wing beyond the last granite block.
        q = band(0.,k.inner,[k.base,k.base],high)
        f.face([*q[1:],q[0]],cream,walk)
        if start<=a and b<=stop:
            half = (low+high)*.5
            f.face(band(k.inner,13.285,high,high),cream,step)
            f.face(band(13.285,13.332,half,half),trim,step)
            f.face(band(13.332,13.765,half,half),cap,step)
            f.face(band(13.765,k.outer,low,low),trim,step)
            for r,down,up in ((13.285,half,high),(13.765,low,half)):
                cheek(p,a,b,r,down,up,tread)
        elif b<=end:
            y = np.array([7.405,7.405])
            cheek(p,a,b,k.inner,high,y,pink)
            cheek(p,a,b,k.outer,low,y,pink)
            p.face(band(k.inner,k.outer,y,y),cap,stone)
        else:
            f.face(band(k.inner,k.outer,high,low),cream,walk)
        corners = []
        for angle in (b,a):
            d = radial(angle,1.)-k.pivot
            position = k.pivot+d*k.extent/max(abs(d))
            corners.append(pt(position,k.grade(*position).item()))
        paving_face(f,[pt(radial(a,k.outer),low[0]),pt(radial(b,k.outer),low[1]),*corners])
    # Close and score the granite returns at the changes of material.
    for angle in (-90.,start,stop,end):
        p.face(strip(radial(angle,k.inner),radial(angle,k.outer),6.652,.753),pink,stone)
    for first,last in ((-90.,start),(stop,end)):
        for t in np.arange(first+5.,last,5.):
            a,b = t-.022,t+.022
            p.face([pt(radial(v,r),7.407) for v,r in (
                (a,k.inner),(b,k.inner),(b,k.outer),(a,k.outer))],joint,'gallery metal')
    # The lone middle handrail and the two pale dome-topped bollards
    # sit outside the turn sweep at both ends of the steps.
    a = -25.
    lower,upper = radial(a,14.30),radial(a,12.76)
    for q,y in ((lower,k.toe-.04),(upper,k.lip)):
        p.pole(q,y,.864,.025,trim,7,finish='metal')
        p.pole(q,y,.065,.049,trim,8,finish='metal')
    p.tube(pt(lower,k.toe+.824),pt(upper,k.lip+.864),.027,trim,8,finish='metal')
    for a in (-50.,0.):
        q = radial(a,15.82)
        y = k.toe-.066
        p.pole(q,y-.128,1.073,.089,cream,10,finish='metal')
        for h,r in ((.812,.092),(.876,.092)):
            p.pole(q,y+h,.017,r,trim,10,finish='metal')
        p.pole(q,y+.944,.055,.09,cream,10,.066,finish='metal')
        p.pole(q,y+.999,.029,.066,cream,10,.012,finish='metal')


def paving(f,p):
    f.palette('clay',pavers(),walk,.87)
    def soil(a,b):
        return any(a>=lo and b<=hi for lo,hi in k.wells)
    for i in range(len(k.sidewalk)-1):
        a,c = k.sidewalk[i]
        b,d = k.sidewalk[i+1]
        y,z = k.back.levels[-1,i:i+2]
        corners = [(a,y,k.south),(a,k.edge[i],c),(b,k.edge[i+1],d),(b,z,k.south)]
        f.face(corners,(119,96,67) if soil(a,b) else cream,'earth' if soil(a,b) else walk)
    for profile in k.profiles:
        for i,(a,b) in enumerate(zip(profile.x,profile.x[1:])):
            for j,(c,d) in enumerate(zip(profile.z,profile.z[1:])):
                u,v = profile.levels[j:j+2,i:i+2]
                corners = [(a,u[0],c),(a,v[0],d),(b,v[1],d),(b,u[1],c)]
                if profile is k.terrace and d<=88.59 and b<=k.wall['end']:
                    f.face(corners,(127,140,78),'grass')
                elif ((c>=140.27 and soil(a,b)) or
                      (a>=k.r and b<=-102.04 and
                       ((c>=122.24 and d<=125.37) or (c>=131.43 and d<=133.04) or
                        (c>=128.46 and d<=131.43 and a>=-110.32 and b<=-106.34) or
                        ((b<=k.island[0] or a>=k.island[1]) and
                         ((c>=126.43 and d<=128.46) or (c>=133.84 and d<=135.68)))))):
                    f.face(corners,(119,96,67),'earth')
                elif profile is k.porch or profile is k.back and b<=-115.67:
                    f.face(corners,cream,walk)
                else:
                    paving_face(f,corners)
    landing(f,p)
