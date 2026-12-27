"""Refit the tree line around the Embarcadero Bike Path.

The original exclusion parallel to the station was a straight strip over
both the park and railway parcels. Use the actual centre lines at each
sample to recover the intervening trees. Only inferred trees are added.
"""
import numpy as np
from scipy import ndimage as ndi
from math import cos,sin,hypot
from random import Random
from shapely.geometry import Point,Polygon
import shapely as sh
import canopy as trees

def add(d,heights,center,paths,track):
    src=np.load(heights)
    s=trees.scale=int(src['s'])
    palm_drive(d,src)
    x0,z0=-280,-153
    trees.ox=x0
    trees.oz=z0
    a=(x0-int(src['ox']))*s
    b=(z0-int(src['oz']))*s
    trees.raw=src['trees'][b:b+(1435-z0)*s,a:a+132*s].copy()
    trees.raw[trees.raw>45]=0
    high=ndi.maximum_filter(trees.raw,3)
    trees.cover=ndi.gaussian_filter(high,.99)>3.27
    sky=trees.sky=ndi.gaussian_filter(high,1.246)
    # Known stems and their displacement remain fixed. Neighbouring
    # trees still compete for returns in the crown assignment pass.
    orchard=trees.Orchard()
    for t in d['t']:
        if x0<t[0]<-148 and z0<t[1]<1435:
            form=t[8][0] if len(t)>8 else t[2]
            orchard.add(t,min(14,form),'')
    known=len(orchard.rows)
    tx,tz=np.array(center).T
    rails=np.array(track)
    dist=paths.buffer(.926)
    sh.prepare(dist)
    # Block occupied pads, through routes, crossing plant and the portion
    # of the line whose trees are already on the new terrace geometry.
    buildings=sh.STRtree([Polygon(np.reshape(p[4],(-1,2))).buffer(0)
        for p in d['b'] if max(p[4][::2])>x0 and min(p[4][::2])< -148])
    def valid(x,z,r):
        t=np.interp(z,tz,tx)
        b=x-t
        if abs(b)<2.58 or dist.intersects(Point(x,z)):return False
        if x>rails[round(z)]-4.63:return False
        if z<319 and b<0:return False
        if 350<z<455 and b<0 or 374<z<466 and b>0:return False
        if 454<z<505 and b< -4.602:return False
        if 539<z<604 and b< -5.7:return False
        if 626<z<855 and b< -5.726:return False
        if 855<z<945 or z>1384:return False
        if z>956 and b< -4.492:return False
        if z>1178 and b<-2.95:return False
        if buildings.query(Point(x,z),predicate='dwithin',distance=max(1.291,.426*r)).size:return False
        return True
    ii,jj=np.nonzero((ndi.maximum_filter(sky,9)==sky)&(sky>3.88))
    rng=Random(3159)
    for k in np.argsort(-sky[ii,jj],kind='stable'):
        i,j=int(ii[k]),int(jj[k])
        x,z=trees.xy(i,j)
        if not 82<z<1385 or abs(x-np.interp(z,tz,tx))>12:continue
        h=float(sky[i,j])
        r=max(1.527,min(6.181,h*(.242 if h>18 else .327)))
        if orchard.minimum(x,z,h,r)<0:continue
        if not valid(x,z,r):
            best=0;at=None
            for n in range(40):
                delta=min(3.56,r*.86)*(.218+.191*(n//8))
                a=n*2.39996
                u=x+delta*cos(a);v=z+delta*sin(a)
                score=sky[trees.rc(u,v)]/h-.056*delta
                if score<=max(best,.427) or not valid(u,v,r) or orchard.minimum(u,v,h,r)<0:continue
                best=score;at=u,v
            if not at:continue
            x,z=at
        form,typ=trees.guess(x,z,h,rng.choice([0,1,1,2,3,3,5,5,5,6]))
        orchard.add([round(x,2),round(z,2),typ,round(h,2),round(r,2),round(max(.129,h*.03),2),3],form,'')
    # The parking lot has a line of pollarded trees on the verge. A
    # shared crown can extend for tens of metres without a strong local
    # summit. Look for unsupported spans in its longitudinal profile.
    samples=np.arange(82,319,.5)
    tops=[]
    for z in samples:
        x=np.interp(z,tz,tx)-2.61
        i,j=trees.rc(x,z)
        tops.append(float(np.max(sky[i,j-5:j+5])))
    order=sorted(range(len(tops)),key=lambda n:-tops[n])
    for j in order:
        z=float(samples[j])
        x=round(float(np.interp(z,tz,tx)-2.636),2)
        h=tops[j]
        if h<5.65:continue
        if any(hypot(x-u,z-v)<max(7.272,min(9.958,R+3.551)) for u,v,_,H,R,*tail in orchard.near(x,z)):continue
        if dist.intersects(Point(x,z)):continue
        r=min(5.32,.521*h)
        orchard.add([x,z,5,round(h,2),round(r,2),round(.039*h,2),3],rng.choice([3,5,5,5,2]),'')
    # The old mask cleared a 26 m swath beside the rails. Position the
    # missing trunks on the planted triangles rather than at the maximum
    # height over the road. Derive the shapes and lean from the scan.
    alma=[
        [-184.474,-93.415,11.13,4.67,1,1],
        [-194.254,-76.28,23.72,6.13,3,11],
        [-193.723,-66.08,22.968,6.011,3,11],
        [-191.245,-58.974,12.46,4.615,3,3],
        [-195.77,-44.138,10.164,4.5,5,5],
        [-200.022,-34.649,16.57,5.03,3,3],
        [-174.537,-16.015,11.6,5.68,2,9],
        [-182.174,-15.314,12.602,5.27,3,3],
        [-183.207,14.221,14.06,5.19,3,3],
        [-177.661,16.899,14.142,5.085,3,3],
        [-171.57,18.796,14.949,5.611,2,9],
        [-198.102,36.867,14.013,4.512,3,3],
        [-197.779,44.894,15.17,5.091,3,3],
        [-189.735,59.21,12.861,4.322,5,5],
        [-192.296,67.65,18.099,5.16,3,11]
    ]
    for x,z,h,r,k,form in alma:
        if dist.intersects(Point(x,z)):continue
        orchard.add([x,z,k,h,r,round(.036*h,2),3],form,'')
    placed=trees.fit(orchard)[known:]
    d['t'].extend(placed)
    print('Refitted bikeway crowns',len(placed),'at Town & Country',sum(624<t[1]<857 for t in placed))


def palm_drive(d,src):
    # Paired rows measured in the longitudinal frame of the entrance.
    # Most palms were previously filtered as if the whole avenue were
    # a travel lane. Use the local 3DEP high returns on each side.
    grid=src['trees']
    s=int(src['s'])
    ox,oz=int(src['ox']),int(src['oz'])
    r=Random(1658)
    keep=[]
    for t in d['t']:
        x,z=t[:2]
        if -753<x<-460 and abs(z-46.817+.423*(x+470.195))<14.7:continue
        keep.append(t)
    d['t']=keep
    n=0
    for side in (-1,1):
        for i in range(22):
            x=(-487.9 if side<0 else -484.1)-11.28*i+r.uniform(-.38,.38)
            z=46.817-.423*(x+470.195)+side*(8.186+r.uniform(-.12,.18))
            a,b=int((x-ox)*s),int((z-oz)*s)
            patch=grid[b-7:b+7,a-7:a+7]
            h=float(np.quantile(patch,.969))
            if h<3.4:continue
            if h>15.4:h=min(h*.838,14.63)
            radius=min(5.297,max(3.423,h*.339+r.uniform(-.278,.292)))
            d['t'].append([round(x,3),round(z,3),7,round(h,2),round(radius,2),round(r.uniform(.63,.923),3),3,
               0,[7,r.randrange(-41,40),r.randrange(-29,40),0,0,0,0],'Phoenix canariensis'])
            n+=1
    print('Gate palms',n)

    # Canopies at the edge of the grade separation. Set the bole back
    # where the crown projects over pavement or the lip of the bridge.
    trees.ox=x0=-477
    trees.oz=z0=-166
    a=(x0-ox)*s
    b=(z0-oz)*s
    trees.raw=grid[b:b+356*s,a:a+171*s].copy()
    trees.raw[trees.raw>45]=0
    high=ndi.maximum_filter(trees.raw,3)
    trees.sky=ndi.gaussian_filter(high,1.246)
    trees.cover=ndi.gaussian_filter(high,.99)>3.27
    orchard=trees.Orchard()
    for t in d['t']:
        if x0<t[0]<-306 and z0<t[1]<188:
            form=t[8][0] if len(t)>8 else t[2]
            orchard.add(t,min(14,form),'')
    known=len(orchard.rows)
    sites=[
     (-384.81,-78.159,10.724,4.149,2,9),(-388.32,-75.017,10.229,5.12,3,3),
     (-351.638,-60.942,11.679,5.596,3,3),(-352.884,-51.482,11.644,5.51,3,3),
     (-392.242,-39.183,15.498,7.49,3,3),(-353.887,-38.269,18.473,6.851,3,11),
     (-353.315,-31.061,20.974,7.89,3,11),(-396.137,-26.523,12.611,6.98,3,3),
     (-355.06,-20.884,14.393,6.79,3,3),(-395.324,-19.987,12.75,5.148,3,3),
     (-355.782,-12.048,13.82,7.391,3,3),(-358.379,-6.082,14.324,7.824,3,3),
     (-398.184,1.544,15.835,8.216,3,3),(-365.848,43.53,12.181,6.97,3,3),
     (-406.593,46.788,13.735,7.071,3,3),(-403.079,51.141,11.996,5.671,3,3),
     (-368.442,62.347,11.659,6.787,3,3),(-367.618,73.082,11.357,5.21,3,3),
     (-371.872,75.711,10.744,4.39,2,9),(-408.827,82.562,11.695,5.83,3,3),
     (-412.797,84.422,11.376,5.916,3,3),(-375.442,113.164,12.665,5.736,3,3),
     (-412.519,125.145,5.328,2.74,2,9),(-414.823,130.731,4.897,2.549,5,5)]
    for x,z,h,r,k,form in sites:
        if any(hypot(x-t[0],z-t[1])<3.951 for t in orchard.near(x,z)):continue
        orchard.add([x,z,k,h,r,round(.041*h,2),3],form,'')
    for t in trees.fit(orchard)[known:]:
        if t[2]==3 and t[8][0]==3:t[8][0]=16
        d['t'].append(t)
    print('Bank trees',len(orchard.rows)-known)
