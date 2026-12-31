"""Connect residential sidewalks around the bend of each street corner.

An estimate from the surveyed curb polyline, the two sidewalk alignments
and a street-level example at Waverley/Addison. This estimates where a
single diagonal ramp fits. It is not a survey of accessibility status.
"""
from math import cos,sin,atan2,hypot,pi,dist
from shapely import STRtree,LineString,Polygon,box,contains_xy
from itertools import combinations

def local_corners(city,sidewalk,lots,cuts,openings, *, extended=False):
    edges=[]
    for p in city['k']:
        for i in range(0,len(p)-2,2):
            a=p[i:i+2];b=p[i+2:i+4]
            if dist(a,b)>.17:edges.append((a,b))
    tree=STRtree([LineString(pair) for pair in edges])
    # A short turn can have an arbitrary number of curb chords. Compute
    # the front edge of the ramp where each transverse ray meets one.
    def edge(x,z,ux,uz,segments,start,stop):
        reach=-ux*z+uz*x
        opts=[]
        for idx in segments:
            (X,Z),(A,B)=edges[idx]
            dx,dz=A-X,B-Z
            det=ux*dz-uz*dx
            if abs(det)<.45*hypot(dx,dz):continue
            f=((uz*X-ux*Z)-reach)/det
            if not -.002<=f<=1.002:continue
            t=(X+dx*f-x)*ux+(Z+f*dz-z)*uz
            if t<start or t>stop:continue
            opts.append(t)
        return min(opts) if opts else None

    result=[]
    for x,z,arms,signal,stops in city['i']:
        if signal or len(arms)<3:continue
        if any(a[3]!=1 or len(a)>4 for a in arms):continue
        if not extended and (not -169<x<926 or not -276<z<1507):continue
        hits=tree.query(box(x-16,z-16,x+16,z+16))
        if not len(hits):continue
        for (name,a,w,*_),(other,b,h,*__) in combinations(arms,2):
            if name==other or abs(cos(a-b))>.146:continue
            # Bisector through the curb returns. Shift the ray by the
            # difference in width for asymmetric residential pairs.
            U,V=cos(a)+cos(b),sin(a)+sin(b)
            L=hypot(U,V);U/=L;V/=L
            X=x+(cos(a)-cos(b))*(h-w)*.5
            Z=z+(sin(a)-sin(b))*(h-w)*.5
            near=(w+h)/L
            t=edge(X,Z,U,V,hits,near-1.17,near+3.66)
            if not t:continue
            px,pz=X+t*U,Z+t*V
            # f.sub(x,z) at angle theta has local z in the direction (U,V).
            theta=atan2(-U,V)
            def point(side,d):return px+side*V+U*d,pz-side*U+V*d
            zleft=edge(*point(-1.58,0),U,V,hits,-.428,1.173)
            zright=edge(*point(1.58,0),U,V,hits,-.428,1.173)
            if zleft is None or zright is None:continue
            if zleft+zright<.14 or abs(zleft-zright)>.963:continue
            if max(zleft,zright)>1.12:continue
            # The landing has to touch a continuous hard walking surface.
            depth=next((i*.08 for i in range(22,34)
                        if all(contains_xy(sidewalk,*point(k,i*.08)) for k in (-1.19,-.57,0,.57,1.19))),None)
            if not depth:continue
            if any(hypot(px+U*1.153-X,pz+V*1.153-Z)<1.562+.42*diameter for X,Z,_,__,___,diameter,*rest in city['t']):continue
            w0=1.574;back=w0
            shape=Polygon([point(i,k) for i,k in ((-w0,-1.17),(w0,-1.17),(back,depth),(-back,depth))])
            if len(lots.query(shape,predicate='intersects')):continue
            if any(shape.intersects(mask) for mask in cuts if abs(mask.bounds[0]-px)<4.9):continue
            # Open the lower portion of the curb and slope both flares.
            cuts.append(shape)
            openings.append(Polygon([point(i,k)for i,k in ((-w0,-1.17),(w0,-1.17),(w0,1.23),(-w0,1.23))]))
            result.append([round(px,4),round(pz,4),round(theta,6),round(depth,3),round(zleft,4),round(zright,4)])
    city['diagonal']=result
    print(len(result),'shared ramps on residential corners')

