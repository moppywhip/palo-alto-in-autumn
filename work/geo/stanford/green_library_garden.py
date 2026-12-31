"""Furnishings at the two lawns, Crothers ramp and bicycle bays."""
from math import cos, sin, tau, pi

import numpy as np

from green_library_court import court_level, ring
from green_library_site import (
    Library, X, Z, fountain, at, tinted, survey, local, world, seats, cream,
    brass, bronze, cardinal, chalk, fine, iron, lamp, metal, oak,
    sand, sienna, stone, trim, walnut, wood)
from pieces import along

dark=(46,49,44)
aluminum=(159,157,143)


def planting(plant,keys,models,bounds):
    """Retain the existing perimeter trees, train roses to the curved beds.

    Two oaks in the model's paved seating area move a few metres into
    the eastern border. Keep the Crothers turn clear of groundcover.
    """
    near=np.flatnonzero((abs(plant[:,0]+1825.)<65.)&(abs(plant[:,2]-856.)<62.))
    x,_,z=local(plant[near,:3]).T
    radius=np.hypot(x-fountain[0],z-fountain[1])
    tags=plant[near,7]
    rose=(tags==keys['rose_carpet_0'])
    hedge=(abs(x)>12.)&(abs(x)<16.)&(z>4.5)&(z<8.8)
    ramp=(x< -29.)&(x> -35.8)&(z> -1.96)&(z<.71)
    # The northern ironbarks overhang the reading tables through three
    # arched windows in both tree meshes. Turn their narrower sides to
    # the glass and reduce crown width, maintaining trunk positions.
    for name,x0,z0,angle,width in (
        ('ironbark_0',-32.773,-34.620,-15,.688),
        ('ironbark_0',-32.082,-60.454,145,.632),
        ('privet_0',-31.921,-22.520,-65,.622),
        ('sweetgum_1',-29.801,-71.536,195,.965),
        ('coast_live_oak_4',-31.496,1.599,185,.437)
    ):
        mark=(tags==keys[name])&(abs(x-x0)<.025)&(abs(z-z0)<.025)
        ids=near[mark]
        a=angle*pi/180.
        c,s=width*cos(a),width*sin(a)
        u,v=plant[ids,4:6].T
        plant[ids,4]=u*c-v*s
        plant[ids,5]=u*s+v*c
    keep=np.ones(len(plant),bool)
    keep[near[hedge|ramp]]=False
    # The seat arcs have a broad back and an opening at each end.
    # Move small plants away from the edge of the axial walk.
    for i in np.flatnonzero(rose&(radius<13.4)&(z>18.)):
        v=plant[near[i]]
        r=radius[i]
        size=.5+sin(51.2*x[i]+z[i])*.09
        v[3]=size/models[int(tags[i])][1]
        if r<10.30 or abs(x[i]-fountain[0])<3.48:
            keep[near[i]]=False
    for x0,z0,x1,z1 in ((5.27,24.50,9.787,26.255),(7.86,30.31,10.944,30.192)):
        match=(abs(x-x0)<.022)&(abs(z-z0)<.022)&(tags==keys['valley_oak_1'])
        if match.any():
            p=world([x1,survey()(x1,z1)-.039,z1])
            xmin,zmin,xmax,zmax=bounds
            if xmin<=p[0]<xmax and zmin<=p[2]<zmax:
                plant[near[match],:3]=p
            else:
                keep[near[match]]=False
    return plant[keep]


def globe(p,x,z,ground):
    # Stepped iron foot and a milk glass globe under the trees.
    q=(x,z)
    p.lathe(q,((.268,-.31),(.268,.054),(.211,.069),(.186,.105),(.134,.41),
               (.136,.607),(.118,.673),(.086,.692),(.056,3.26),(.073,3.292),
               (.087,3.427),(.131,3.45),(.132,3.507)),dark,metal,14,ground)
    for j in range(6):
        angle=tau*j/6.
        p.pole(ring(q,.211,angle),ground+.046,.034,.021,iron,5,finish=fine)
    p.lathe(q,((.099,3.37),(.108,3.403),(.103,3.419)),brass,fine,14,ground)
    p.lathe(q,[(.287*cos(a),3.77+.287*sin(a))for a in np.linspace(-1.29,pi/2,12)],
            (230,222,198),lamp,16,ground)


def seat(p,x,z,u,y):
    q=np.array((x,z))
    for t in (-.943,.943):
        for h in (-.26,.26):
            p.box(q+along(u,t,h),.078,.089,y-.17,.821,walnut,u,wood)
        p.box(q+along(u,t),.074,.68,y+.433,.076,oak,u,wood)
        p.box(q+along(u,t),.089,.696,y+.627,.079,oak,u,wood)
    for k in range(7):
        p.box(q+along(u,0.,.243-.078*k),2.047,.067,y+.456,.042,tinted(oak,1+.055*sin(k*19.2)),u,trim)
    for j in range(19):
        a=q+along(u,(j-9)*.094,-.252)
        p.box(a,.064,.054,y+.49,.43,sienna,u,trim)
    p.box(q+along(u,0.,-.273),2.094,.09,y+.896,.116,oak,u,wood)
    p.box(q+along(u,0.,-.272),2.127,.111,y+.989,.056,oak,u,wood)
    p.box(q+along(u,0.,.274),2.109,.081,y+.326,.132,sienna,u,wood)
    p.box(q+along(u,0.,-.275),2.109,.082,y+.328,.182,sienna,u,wood)


def bicycle(p,q,u,y,paint,urban=False):
    """Thin-section tyres with individual spokes, frame, pedals and lock."""
    def pt(x,h,z=0.):
        return at(q+along(u,x,z),y+h)
    def rod(a,b,r,c,kind=fine,n=5):
        p.wire(pt(*a),pt(*b),r,c,kind,n)
    tyre=(39,38,34)
    for axle in (-.521,.521):
        t=q+along(u,axle)
        p.arch(t,u,y+.34,.303,.037,tyre,.021,-.021,trim,stop=tau,n=20)
        p.arch(t,u,y+.34,.287,.015,aluminum,.013,kind=fine,stop=tau,n=20)
        p.arch(t,u,y+.34,.287,.015,aluminum,-.013,kind=fine,stop=tau,n=20)
        rod((axle,.34,-.085),(axle,.34,.085),.028,aluminum,metal)
        for j in range(11):
            a=j*tau/11.
            spokes=[]
            for h in (0.,.29):
                for w in ((-.003,.003) if h==0 else (.003,-.003)):
                    spokes.append(pt(axle+h*cos(a)-w*sin(a),.34+h*sin(a)+w*cos(a)))
            p.face(spokes,aluminum,fine)
    crank=(-.061,.292)
    saddle=(-.19,.815)
    head=(.331,.821)
    fork=(.403,.609)
    for j in (-1,1):
        z=j*.049
        rod((-.521,.34,z),(*saddle,0.),.013,paint)
        rod((-.521,.34,z),(*crank,z),.012,paint)
        rod((.521,.34,z),(*fork,0.),.015,paint)
    rod(crank,saddle,.022,paint,metal)
    rod(crank,fork,.029,paint,metal)
    rod((-.125,.552) if urban else saddle,head,.023,paint,metal)
    rod(fork,head,.025,paint,metal)
    rod(head,(.317,.944),.018,aluminum)
    rod((.317,.944),(.397,.962),.016,dark)
    rod((.397,.962,-.286),(.397,.962,.286),.014,aluminum)
    for j in (-1,1):
        rod((.397,.962,j*.191),(.321,.986,j*.306),.021,dark)
    rod(saddle,(-.222,.93),.015,aluminum)
    p.box(q+along(u,-.243),.245,.124,y+.904,.053,tyre,u,trim)
    rod((-.061,.292,-.074),(-.061,.292,.073),.081,iron)
    for j in (-1,1):
        rod((-.061,.292,j*.067),(-.061,.292+j*.16,j*.067),.014,aluminum)
        rod((-.061,.292+j*.16,j*.059),(-.061,.292+j*.16,j*.142),.023,tyre)
    rod((-.521,.36,.053),(-.061,.371,.065),.008,dark)
    rod((-.521,.32,.053),(-.061,.213,.065),.008,dark)
    if urban:
        p.box(q+along(u,-.529),.445,.175,y+.716,.029,iron,u,fine)
        rod((-.515,.348,.057),(-.704,.715,.071),.011,iron)
        p.box(q+along(u,-.753),.02,.059,y+.719,.039,(180,42,29),u,trim)


def hoop(p,q,u,y):
    v=(134,137,128)
    for t in (-.321,.321):
        a=q+along(u,t)
        p.pole(a,y-.12,.831,.031,v,7,caps=False,finish=metal)
        p.pole(a,y-.03,.062,.069,iron,8,finish=fine)
    for t,sign in ((-.254,-1),(.254,1)):
        def arc(a):
            return at(q+along(u,t+.067*sign*cos(a)),y+.711+.067*sin(a))
        for j in range(3):
            p.wire(arc(j*pi/6),arc((j+1)*pi/6),.031,v,metal,6)
    p.wire(at(q+along(u,-.254),y+.778),at(q+along(u,.254),y+.778),.031,v,metal,7)


def racks(p):
    colors=((47,69,96),(62,116,108),(146,52,49),(198,180,147),(48,52,49),
            (181,105,67),(160,188,192))
    for s in (-1,1):
        for j in range(8):
            q=np.array([s*(17.02+1.215*j),5.616+.31*s])
            level=court_level(q)[0]
            hoop(p,q,Z,level)
            if (j+s)%4!=2:
                theta=pi*.5+sin(j*7.31)*.103+(pi if j%3==0 else 0.)
                u=np.array((cos(theta),sin(theta)))
                b=q+(.181*s,.134*cos(j))
                bicycle(p,b,u,court_level(b)[0],colors[(j+s)%7],j%2==0)
    # The long parking pads keep the handlebar ends off the through lanes.
    for s in (-1,1):
        for i in range(3):
            q=np.array([s*(16.52+4.386*i),5.6])
            x,z=q
            p.block(x,z,.044,4.38,court_level(q)[0]+.008,.004,
                    (175,161,130),trim)


def florets(p):
    """Clumps of late flowering roses and bronze leaves along the near edge."""
    rng=np.random.default_rng(1934)
    greens=((97,109,57),(102,88,42),(74,100,46),(65,81,40))
    blossom=((190,86,81),(223,134,118),(236,194,168),(167,63,64))
    for side in (-1,1):
        for i in range(21):
            a=side*.5*pi+pi*.5-1.102+i*.111
            q=ring(fountain,rng.uniform(10.364,10.825),a)
            y=survey()(*q)-.041
            for j in range(4):
                h=y+rng.uniform(.392,.727)
                t=rng.uniform(0,tau)
                tip=ring(q,rng.uniform(.087,.268),t)
                p.wire(at(q,y),at(tip,h),.006,greens[0],trim,4)
                for k in range(2):
                    s=t+pi*k
                    mid=tip*.71+q*.29
                    p.face((at(mid,h-.136),at(ring(mid,.075,s+.466),h-.114),
                            at(ring(mid,.148,s),h-.123),at(ring(mid,.075,s-.59),h-.103)),
                           greens[(k+i)%4],trim)
                shade=blossom[(i+j)%4]
                for k in range(5):
                    angle=t+tau*k/5
                    p.face((at(tip,h-.026),at(ring(tip,.039,angle),h+.003),
                            at(ring(tip,.046,angle+.599),h+.019),
                            at(ring(tip,.039,angle+1.272),h+.003)),
                           tinted(shade,.89+.1*sin(k*7.3)),trim)
                p.face([at(ring(tip,.017,t+k*pi*.5),h+.003)for k in range(4)],
                       (228,166,69),trim)


def garden():
    p=Library()
    racks(p)
    florets(p)
    for x,z in ((-11.51,10.184),(11.57,10.184),(-4.18,18.973),(4.02,19.12)):
        y=court_level((x,z))[0] if z<12 else survey()(x,z)
        globe(p,x,z,y)
    for x,z,u,v,y in seats['garden']:
        seat(p,x,z,(u,v),y)
    # Small drainage grilles at the two openings in the seat wall.
    for z in (21.73,42.537):
        x=fountain[0]
        y=court_level((x,z))[0]
        p.block(x,z,.434,.25,y+.006,.009,iron,trim)
        for i in range(11):
            p.block(x+(i-5)*.038,z,.012,.251,y+.015,.008,bronze,fine)
    yield from p.finish()
