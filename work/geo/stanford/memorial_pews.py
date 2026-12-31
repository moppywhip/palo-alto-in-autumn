"""Oak benches. Arch the front ranks around the foot of the chancel."""
from math import sin, cos, asin

import numpy as np
import shapely as sh

from streetscape import faces

from pieces import along
from memorial_room import (Room, point, pairs, line, plan, timber, detail,
                           oak, walnut, pitch, brass, mahogany)

seat=plan['pew']['height']

profile=[(-.264,.008),(.299,.008),(.298,.116),(.251,.139),
         (.256,.291),(.355,.83),(.393,.859),(.379,.934),
         (.314,.971),(.211,.959),(.173,.896),(.211,.814),
         (.192,.691),(.11,.578),(-.039,.519),(-.213,.527),
         (-.272,.466),(-.237,.385),(-.137,.347),(-.123,.137),
         (-.26,.093),(-.264,.008)]
ends=list(faces(sh.Polygon(profile)))


def bench(p,row,count,book):
    """Each station is a point on the seat and a vector toward its back."""
    def at(i,y,z):
        q,u=row[i]
        return point(q+np.array(u)*z,y)
    def mold(profile,c,material=timber):
        for (y,z),(h,d) in pairs(profile):
            for i in range(1,len(row)):
                p.face([at(i-1,y,z),at(i,y,z),at(i,h,d),at(i-1,h,d)],c,material)

    mold([(.353,-.216),(seat-.025,-.241),(seat,-.209),(seat,.208),
          (.353,.208),(.353,-.216)],(125,61,30))
    mold([(.366,.25),(.89,.344),(.892,.26),(.43,.173)],mahogany)
    mold([(.826,.326),(.857,.379),(.904,.362),(.915,.262),(.89,.241),(.844,.252)],oak)
    mold([(.178,.175),(.314,.175),(.34,.096),(.23,.112)],walnut)

    for i in (0,len(row)-1):
        q,u=row[i]
        # The radial end board is scalloped below the seat and flares
        # into a curled stop where the upper rail meets the aisle.
        def xy(z,y,w):
            return point(q+along(u,z,w),y)
        for a,b in pairs(profile):
            l,r=xy(*a,-.041),xy(*a,.041)
            m,n=xy(*b,-.041),xy(*b,.041)
            p.face((l,r,n,m),oak,timber)
        # Triangulate the two shaped cheeks in the plane of the cut.
        for k in (-.041,.041):
            for part in ends:
                v=[xy(z,y,k) for z,y in part]
                if k<0:v=v[::-1]
                p.face([*v,v[-1]],walnut,timber)
        # Raised stile and turned brass fastener at the arm.
        top=q+along(u,.291)
        p.block(*top,.131,.104,.856,.053,oak,detail,u)
        p.tube(xy(.279,.884,-.054),xy(.279,.884,.054),.023,brass,8,finish=detail)

    for j in range(1,count):
        q,u=row[round(j*(len(row)-1)/count)]
        p.block(*q,.387,.077,.028,.36,walnut,timber,u)
        p.block(*q,.504,.112,.009,.067,pitch,timber,u)
        at=q+along(u,.344)
        p.block(*at,.125,.318,.633,.039,oak,detail,u)
        p.block(*at,.029,.344,.634,.13,walnut,detail,u)
        if (j+book)%3:
            p.block(*(q+along(u,.352)),.049,.162,.663,.142,
                    (72,33,26) if j%2 else (39,37,32),detail,u)
            p.block(*(q+along(u,.352)),.041,.148,.799,.011,
                    (205,165,109),detail,u)


def straight(p,a,b,back,books):
    stations=[(np.add(a,np.subtract(b,a)*k),back) for k in line(0.,1.,books)]
    bench(p,stations,books,int(a[1]))


def arc(p,s,r,start,end,n,depth):
    # Camber in plan only. Contacts and the player share the end tangent.
    stations=[]
    for a in line(start,end,n):
        u=(s*sin(a),cos(a))
        stations.append((np.array([u[0]*r,u[1]*r+depth]),u))
    bench(p,stations,n//2,int(r))


def pews():
    p=Room()
    for s in (-1,1):
        g=plan['nave']
        for j in range(g['rows']):
            z=g['front']+j*g['pitch']
            straight(p,(s*g['inner'],z),(s*g['outer'],z),(0.,1.),4)
        g=plan['crossing']
        for j in range(g['rows']):
            r=g['radius']+j*g['pitch']
            end=g["ends"][j]
            arc(p,s,r,asin(g['inner']/r),asin(end/r),6,g['centre'])
        # A pair of radial aisles fans out toward the crossing piers.
        for j in range(10):
            # Keep a walking lane inside the first pair of gallery
            # columns. The back ranks tighten toward the return wall.
            r=14.52+1.059*j-.073*max(0,j-6)
            a,b=.502+.006*j,min(.762-.009*j,.692+.011*abs(j-2))
            if j in (5,6):
                # Two short returns, clear of the forward gallery columns.
                arc(p,s,r,a,.599,3,g['centre'])
                arc(p,s,r,.661,b,3,g['centre'])
            else:arc(p,s,r,a,b,6,g['centre'])
        for j in range(4):
            x=s*(12.936+1.032*j)
            straight(p,(x,-14.187),(x,-11.18+1.192*j),(s,0.),3)
    for j in range(4):
        x=-17.955-.989*j
        straight(p,(x,-13.03+1.041*j),(x,-3.18-.934*j),(-1.,0.),5-j)
    return p.finish()
