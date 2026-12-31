"""West portal and covered gallery of the Bing Wing.

Approach from the fountain or continue under the colonnade between
Crothers Way and the Education side. The oak leaves turn behind the
masonry arches, leaving the entire porch accessible from either end.
"""
from math import sin, cos, pi, hypot

import numpy as np

from green_library_print import book_row, scored
from green_library_site import (
    Library, X, Z, arches, at, door, entry, survey, tinted,
    brass, bronze, cardinal, carving, chalk, cream, ebony, fine, glass,
    iron, landing, lamp, metal, oak, pane, plaster, sand, satin, shadow,
    sienna, silk, stone, trim, walnut, wood)
from pieces import along, strip

# The two flanking cornices have different projection lengths. Keep
# their last shafts centred under the surveyed roof terminals.
wings=((-29.338,-16.365,1.90),(16.345,28.928,2.54))
portal=(-1.593,1.593)
width=1.10
step=6.27
run=.34
rise=.113
crothers=-34.54
knee=-.63
north_end=12.6


def tread(p,x,w,front,depth,high,base):
    p.slab(x,front-.5*depth,w,depth,high,(193,174,147),landing)
    p.face(strip((x-.5*w,front),(x+.5*w,front),base,high-base),
           (174,153,122),landing)
    for sign in (-1,1):
        q=x+sign*w*.5
        p.face(strip((q,front-depth),(q,front),base,high-base),shadow,landing)


def ramp(p,a,b,left,right,w=2.28):
    u=np.subtract(b,a)
    u/=np.linalg.norm(u)
    edge=along(u,0.,w*.5)
    p.face((at(a+edge,left),at(b+edge,right),at(b-edge,right),at(a-edge,left)),
           (199,180,151),landing)
    for side in (-edge,edge):
        p.face((at(a+side,5.43),at(b+side,5.43),at(b+side,right),at(a+side,left)),
               shadow,landing)


def walks():
    p=Library()
    p.palette('loggia',scored(),landing,.69)
    # Use one continuous chart so the scored circles meet at the returns.
    def floor(x0,x1,z0,z1):
        p.mat((x0+x1)*.5,(z0+z1)*.5,x1-x0,z1-z0,entry,'loggia',
              repeat=((x1-x0)/2.72,(z1-z0)/2.72),start=(x0/2.72,-z1/2.72))
    floor(-16.365,16.345,door,4.23)
    for begin,end,z in wings:
        floor(begin,end,door,z+.08)
    for mid in arches:
        for j in range(6):
            high=entry-rise*(5-j)
            tread(p,mid,6.84,step-j*run,run,high,high-rise-(.16 if j==0 else 0.))
    # The Crothers ramp turns before the live oak. Join the main route
    # with a flat turning platform and a long, continuous sloped surface.
    north=survey()(crothers,north_end)+.045
    ramp(p,(-29.338,knee),(crothers+1.14,knee),entry,entry)
    p.block(crothers,knee,2.28,2.28,5.36,entry-5.36,sand,landing)
    ramp(p,(crothers,knee+1.14),(crothers,north_end),entry,north)
    # The south link is inside the existing low pitched roof.
    floor(28.928,36.49,-5.45,1.17)
    ramp(p,(32.71,-5.45),(32.71,-12.65),entry,6.34,6.94)
    yield from p.finish()


def nose(p,x,w,z,y):
    # A rounded front edge above a darker quarry cut. Leave the broad
    # upper surface for the tread itself so no thin lip can catch a foot.
    section=((z-.045,y+.004),(z+.016,y+.004),(z+.028,y-.013),
             (z+.024,y-.033),(z+.003,y-.049))
    for (d,h),(s,t) in zip(section,section[1:]):
        p.face(((x-w*.5,h,d),(x+w*.5,h,d),(x+w*.5,t,s),(x-w*.5,t,s)),
               (218,199,166),carving)
    for a in (-.071,-.083):
        p.slab(x,z+a,w,.005,y+.003,shadow)


def banister(p,a,b,ya,yb,n,kind=fine):
    """Raked bronze rail, end returns and foot plates."""
    u=np.subtract(b,a)
    def point(t,h):
        x,z=a+u*t
        return (x,ya+t*(yb-ya)+h,z)
    for t in np.linspace(0.,1.,n):
        x,y,z=point(t,-.14)
        p.pole((x,z),y,1.063,.023,bronze,7,finish=kind)
        p.pole((x,z),y+.992,.06,.036,brass,8,finish=fine)
        p.pole((x,z),y+.114,.056,.051,bronze,8,finish=fine)
    p.wire(point(0.,.912),point(1.,.912),.034,brass,kind,9)
    k=.265/np.linalg.norm(u)
    for s,t in ((-1,0.),(1,1.)):
        edge=point(t,.912)
        a1=(edge[0]+s*k*u[0],edge[1],edge[2]+s*k*u[1])
        p.wire(edge,a1,.034,brass,kind,9)
        p.pole((a1[0],a1[2]),a1[1]-.121,.121,.034,brass,8,finish=fine)


def stairs(p):
    for mid in arches:
        for j in range(6):
            y=entry-rise*(5-j)
            z=step-j*run
            nose(p,mid,6.84,z,y)
            for k in range(-2,3):
                x=mid+(k+.5*(j%2))*1.27
                p.slab(x,z-.17,.009,.331,y+.003,shadow)
        banister(p,(mid,step-.14),(mid,4.36),entry-5*rise,entry,3,metal)
    for i in (-3,-1,1,3):
        x=i*4.7615
        # Cheeks align with the broadest blocks of the existing piers.
        for j in range(2):
            d=5.65-.876*j
            h=6.698+.152*j
            p.block(x,d,2.674,.866,5.55,h-5.55,shadow)
            p.block(x,d,2.734,.88,h-.098,.11,sand)
            p.block(x,d,2.747,.889,h,.042,cream,carving)
            for u in (-.46,.46):
                p.slab(x+u,d,.009,.873,h+.046,shadow)
        mid=x+(-.446 if i==-3 else .446 if i==3 else 0.)
        w=3.224 if abs(i)==3 else 2.18
        p.block(mid,2.317,w,1.456,entry,3.977,sand)
        p.block(mid,1.636,w+.044,.19,entry,.61,(168,145,116))
        p.block(mid,1.609,w+.055,.243,entry+.57,.109,cream,carving)
        # Stone inserts marking the entrances, visible along the arcade.
        if abs(i)==1:
            p.sign((mid,1.577),(-1.,0.),1.12,8.035,'porch plaque','BING WING',
                   ('Green Library',),bronze,satin)
    # Rails and stone kerbs up both sides of the open garden ramp.
    next_level=survey()(crothers,north_end)+.045
    for s in (-1,1):
        x=crothers+s*1.065
        low=knee+1.14
        start=knee-1.105 if s<0 else low
        if s<0:
            banister(p,(x,start),(x,low),entry,entry,2,metal)
            p.block(x,(start+low)*.5,.135,low-start,5.39,entry-5.29,sand)
        banister(p,(x,low),(x,north_end-.44),entry,next_level+.032,8,metal)
        a=(x,entry+.12,low)
        b=(x,next_level+.12,north_end)
        p.wire(a,b,.063,cream,carving,6)
        p.face(((x,5.48,low),(x,5.48,north_end),b,a),sand,stone)
    for s in (-1,1):
        z=knee+s*1.065
        end=crothers+(1.065 if s>0 else -1.065)
        p.block((-29.33+end)*.5,z,-29.33-end,.137,5.37,entry-5.24,cream)
        banister(p,(-29.42,z),(end,z),entry,entry,3,metal)
    for x in (29.34,36.08):
        banister(p,(x,-5.47),(x,-12.4),entry,6.35,5,metal)
        p.block(x,-8.53,.20,5.97,5.35,1.14,sand)


def lantern(p,x,z,top):
    p.pole((x,z),top-.551,.543,.018,bronze,6,finish=fine)
    p.pole((x,z),top-.068,.061,.127,iron,10,finish=fine)
    p.lathe((x,z),((.031,-1.079),(.173,-.993),(.222,-.642),(.218,-.596),
                   (.042,-.511)),iron,fine,8,top)
    # Glazed panels sit outside the iron core, behind the eight ribs.
    p.pole((x,z),top-.989,.344,.178,silk,8,end_radius=.227,
           caps=False,finish=lamp)
    for j in range(8):
        a=j*pi*.25
        p.wire((x+.179*cos(a),top-.99,z+.179*sin(a)),
               (x+.229*cos(a),top-.637,z+.229*sin(a)),.011,bronze,fine,5)


def shaft(p,x,z):
    base=7.21
    p.block(x,z,.497,.505,base,.106,cream)
    p.lathe((x,z),((.229,7.316),(.237,7.36),(.191,7.401),(.196,7.445),
                    (.162,7.484),(.143,10.019),(.169,10.047),(.162,10.08),
                    (.216,10.283),(.24,10.34)),cream,stone,12)
    p.block(x,z,.529,.537,10.336,.098,cream,carving)
    for offset in (-.148,.148):
        for side in (-1.,1.):
            p.pole((x+offset,z+side*.141),10.153,.165,.031,sand,6,
                   end_radius=.078,caps=False,finish=carving)


def colonnade(p,begin,end,z):
    width=end-begin
    mid=(begin+end)*.5
    p.block(mid,z-.29,width,.683,5.45,1.642,(175,147,113))
    p.block(mid,z-.29,width,.836,7.092,.114,cream)
    p.block(mid,z-.29,width,.796,7.206,.019,sand,carving)
    p.block(mid,z-.29,width,.784,10.432,.17,sand)
    p.block(mid,z-.29,width,.927,10.539,.059,cream,carving)
    spacing=(width-1.28)/7
    for i in range(8):
        x=begin+.64+i*spacing
        for depth in (z,z-.548):
            shaft(p,x,depth)
        p.block(x,z-.275,.63,1.13,10.396,.092,cream,carving)
    # Back wall. The public walkway runs past recessed book stacks.
    p.block(mid,door-.63,width,1.031,entry,3.797,shadow)
    for i in range(7):
        x=begin+.64+(i+.5)*spacing
        color=(76,60,46)
        p.block(x,door-.013,1.43,.14,7.281,2.941,color,wood)
        p.block(x,door+.061,1.274,.03,7.387,2.731,(72,48,34),wood)
        for j in range(6):
            q=np.array((x,door+.087))
            book_row(p,q,X,1.21,7.47+.343*j,.323,j,i)
            p.block(x,door+.083,1.245,.062,7.441+.343*j,.039,oak,trim)
        p.block(x,door+.087,1.223,.019,9.559,.402,(193,163,120),trim)
        p.face(strip((x-.626,door+.149),(x+.626,door+.149),7.386,2.65),
               (109,255,0),glass)
        p.block(x,door+.114,1.611,.324,7.244,.125,cream)
        p.block(x,door+.137,.033,.087,7.36,2.706,bronze,fine)
        for j in range(1,5):
            p.block(x,door+.137,1.256,.079,7.36+.541*j,.037,bronze,fine)
        for sign in (-1,1):
            p.block(x+sign*.664,door+.105,.102,.20,7.36,2.75,bronze,metal)
            p.block(x+sign*.755,door+.053,.083,.28,7.33,2.847,cream,carving)
    # Ashlar courses on the street side of the low breast wall.
    for j in range(11):
        x=begin+(j+.5)*width/11
        p.block(x,z+.064,width/11-.014,.063,6.29,.773,
                tinted((185,157,122),.95+.065*sin(j*7.43)),carving)
    p.block(mid,(door+z)*.5,width,z-door+.09,10.537,.172,cream,plaster)
    for i in range(3):
        lantern(p,mid+(i-1)*spacing*2.28,(door+z-.772)*.5,10.529)


def south_link(p):
    # The north side and the terminal arched window remain in the
    # original mesh. Return the brick wall to meet the occupied hall.
    p.block(28.827,-4.167,.202,4.496,5.37,5.19,sand)
    p.block(32.715,-2.612,7.53,7.604,10.284,.203,cream,plaster)
    for x in (29.18,32.713,36.252):
        p.block(x,-6.267,.46,.558,5.95,4.41,sand)
        p.block(x,-6.267,.562,.667,6.66,.44,shadow)
        p.block(x,-6.267,.57,.658,8.604,.18,cream)
    for x in (30.947,34.483):
        p.vault((x,-6.267),X,8.75,1.538,10.48,.518,sand,stone)
        p.arch((x,-6.267),X,8.75,1.536,.139,cream,.307,-.306)
    for z in (.95,-2.58,-5.935):
        p.block(32.74,z,7.48,.204,10.122,.168,walnut,wood)
    lantern(p,32.58,-2.4,10.12)


def ashlar(p,x,z,y,w,h,rows,seed,lean=0.):
    """Projecting split-face rubble behind the smooth margins of a pier."""
    rng=np.random.default_rng(seed)
    spacing=h/rows
    for j in range(rows):
        count=int(rng.integers(2,5))
        widths=rng.uniform(.21,.67,count)
        widths*=w/widths.sum()
        u=x-w*.5
        for span in widths:
            depth=rng.uniform(.041,.121)
            centre=u+span*.5
            u+=span
            c=tinted(sand,rng.uniform(.887,1.079))
            h0=y+j*spacing+.008
            h1=h0+spacing-.016
            face=[]
            rim=[]
            for a,b in ((-1,h0),(1,h0),(1,h1),(-1,h1)):
                t=z+lean*(b-y)
                rim.append((centre+a*(span*.5-.006),b,t))
                edge=min(.316*span,rng.uniform(.021,.049))
                face.append((centre+a*(span*.5-edge),b+(.025 if b==h0 else -.031),
                             t+depth*rng.uniform(.636,1.23)))
            # Leave tool facets on the split stone. A high, off-centre
            # ridge catches light against the saw-cut dressings.
            peak=(centre+span*rng.uniform(-.117,.117),h0+spacing*rng.uniform(.28,.61),
                  .5*(face[0][2]+face[2][2])+rng.uniform(.024,.076))
            for k in range(4):
                p.face((face[k-1],face[k],peak,peak),c,carving)
            for k in range(4):
                p.face((rim[k-1],rim[k],face[k],face[k-1]),c,carving)


def niche(p,x,i):
    """Three original carvings for the deep niches over the doorways.

    The shallow shell in the map defines the tapered outline. Fit a
    recessed field, an open book on a corbel, and symbols of astronomy,
    the written word and time within that outline.
    """
    def tip(a,b,c,tint=cream):
        p.face((a,b,c,c),tint,carving)
    def shell(t,r,z):
        return (x+r*.712*cos(t)*(1.+.215*sin(t)),12.46+r*.974*sin(t),z)
    for j in range(28):
        a,b=2*pi*j/28,2*pi*(j+1)/28
        tip(shell(a,1.,1.806),shell(b,1.,1.806),(x,12.46,1.828),(135,109,78))
        for (r,z),(r1,z1),c in zip(((1.006,1.801),(.954,1.944)),
                                    ((.954,1.944),(.891,1.832)),(cream,sand)):
            p.face((shell(a,r,z),shell(b,r,z),shell(b,r1,z1),shell(a,r1,z1)),
                   c,carving)
    # Fanned pages with covers set deeper than the rolled fore edge.
    for sign in (-1,1):
        def page(t,high):
            return (x+sign*t*.469,12.142+.065*sin(pi*t)+.253*high,
                    2.012+.078*sin(pi*t)+t*.039)
        for j in range(5):
            a,b=j/5.,(j+1)/5.
            p.face((page(a,0.),page(b,0.),page(b,1.),page(a,1.)),
                   tinted(cream,.893+j*.036),carving)
            for h in (0.,1.):
                v=page(a,h)
                w=page(b,h)
                p.face((v,w,(w[0],w[1],1.831),(v[0],v[1],1.831)),sand,carving)
            p.wire(page(a,0.),page(b,0.),.029,sand,carving,5)
        # Curled acanthus flanking a narrow, rising corbel.
        y=11.797
        a=(x+.028*sign,y,1.866)
        b=(x+.284*sign,12.108,1.89)
        c=(x+.091*sign,11.965,2.112)
        d=(x,12.156,2.016)
        tip(a,b,c,sand)
        tip(a,c,d)
        tip(c,b,d)
        for j in range(3):
            dx=j*.107
            a=(x+sign*dx,11.841+j*.073,1.856)
            b=(x+sign*(dx+.252),12.448+j*.069,1.869)
            c=(x+sign*(dx+.177),12.105+j*.088,2.037)
            tip(a,c,b,cream)
            tip(a,(x+sign*(dx+.192),c[1],1.876),c,sand)
    h=12.758
    if i==0:
        # Celestial sphere, meridian and equator.
        p.arch((x,1.914),X,h,.259,.046,cream,.135,-.071,stop=2*pi,n=19)
        for angle in (-.391,1.184):
            def ring(t):
                a,b=.294*cos(t),.109*sin(t)
                return (x+a*cos(angle)-b*sin(angle),h+a*sin(angle)+b*cos(angle),1.993)
            for j in range(10):
                p.wire(ring(j*.2*pi),ring((j+1)*.2*pi),.022,cream,carving,5)
        p.wire((x-.128,h-.359,1.98),(x+.12,h+.349,1.98),.026,sand,carving,6)
    elif i==1:
        # Feather cut in a sequence of shallow facets on a long quill.
        for side in (-1.,1.):
            for j in range(7):
                a=j/7
                q=(x-.103+a*.302,h-.245+a*.611,2.068)
                r=(x-.069+a*.302,h-.172+a*.611,2.079)
                size=side*(.094+.073*sin(pi*a))
                t=(x-.065+a*.298+size,h-.087+a*.523-.293*size,1.863)
                u=(t[0]+.063,t[1]+.074,1.892)
                p.face((q,r,u,t),cream if side>0 else sand,carving)
                tip(t,u,(x-.102+a*.312,r[1],1.894),shadow)
        p.wire((x-.197,h-.411,2.053),(x+.197,h+.343,2.08),.023,chalk,carving,5)
    else:
        # An hourglass on paired stiles.
        for side in (-1.,1.):
            p.block(x,1.972,.493,.228,h+side*.27,.062,cream,carving)
            p.pole((x+side*.198,2.02),h-.269,.571,.028,cream,6,finish=carving)
        p.lathe((x,1.963),((.157,h-.21),(.138,h-.096),(.034,h+.023),
                            (.149,h+.177),(.161,h+.277)),cream,carving,10)


def rose(p,x,y):
    """An eight-petal relief on each of the trefoil spandrels."""
    for j in range(8):
        t=j*pi/4
        def pt(r,a,z):
            return (x+r*cos(t+a),y+r*sin(t+a),z)
        a=pt(.051,0.,1.981)
        b=pt(.143,-.21,1.954)
        c=pt(.263,.139,1.976)
        d=pt(.163,.38,1.965)
        e=pt(.163,.075,2.037)
        p.face((a,b,c,e),cream,carving)
        p.face((a,e,c,d),sand,carving)
    p.arch((x,1.945),X,y,.27,.03,cream,.053,.0,stop=2*pi,n=16)
    p.wire((x,y,1.935),(x,y,2.045),.059,cream,carving,8)


def voussoirs(p):
    for idx,mid in enumerate(arches):
        niche(p,mid,idx)
        for sign in (-1.,1.):
            rose(p,mid+sign*2.493,12.197)
        # Follow the measured, slightly flattened archivolt. Stand the
        # dressed voussoirs proud of the planar stone joints in the scan.
        for i in range(25):
            a=i*pi/25+.0017
            b=(i+1)*pi/25-.0017
            crown=.11 if i==12 else 0.
            c=tinted(cream,.91+.024*sin(i*2.07))
            def end(t):
                return [(mid+rx*cos(t),18.14+ry*sin(t),z) for rx,ry,z in (
                    (3.664,3.456,3.059),(3.679,3.483,3.112+crown),
                    (4.219,4.014,3.112+crown),(4.249,4.047,3.057))]
            v,w=end(a),end(b)
            for j in range(3):
                p.face((v[j],v[j+1],w[j+1],w[j]),c,carving)
            p.face(v,c,carving)
            p.face(w[::-1],c,carving)
        # Two recessed bands strengthen the shadows inside each great arch.
        for i in range(30):
            def face(j):
                t=pi*j/30
                return [(mid+rx*cos(t),18.14+ry*sin(t),z) for rx,ry,z in (
                    (3.338,3.128,1.94),(3.397,3.186,2.015),
                    (3.462,3.264,2.015),(3.517,3.316,2.461))]
            left,right=face(i),face(i+1)
            for j in range(3):
                p.face((left[j],left[j+1],right[j+1],right[j]),sand,carving)
        for x in (mid-3.428,mid+3.428):
            p.block(x,2.007,.064,.095,10.786,7.35,cream,carving)
        # Cast-stone collars around the tops of the portal columns.
        for x in (mid-3.,mid,mid+3.):
            p.lathe((x,1.91),((.185,10.148),(.196,10.185),(.185,10.212),
                                 (.217,10.293),(.295,10.491),(.287,10.523)),
                    cream,carving,14)
    for i in (-3,-1,1,3):
        x=i*4.7615
        ashlar(p,x,3.961,11.33,1.567,6.243,20,114+i)
        ashlar(p,x,3.916,18.29,1.586,3.046,10,918+i,-.029)
        ashlar(p,x,3.049,22.807,1.59,1.494,5,602+i)
        for s in (-1,1):
            for j in range(3):
                w=(.977 if i*s==3 else 1.24)-j*.228
                point=x+s*(1.037+w*.5)
                ashlar(p,point,3.042,22.254-j*.26,w,.264,1,60+5*i+9*j+s)



def entrance_wall(p):
    # The six independent pairs of swinging oak doors are set back from
    # the trefoil heads. Clear space behind each of the three pier pairs.
    last=-16.37
    p.block(-.01,.02,32.724,4.20,10.552,.243,cream,plaster)
    # Tie the lower arcade roof to the taller ceiling on the desk side.
    p.block(-.01,door-.145,32.735,.292,10.559,.632,cream,plaster)
    p.block(-.01,door-.329,32.73,.082,10.848,.146,sand,carving)
    p.block(-.01,door-.355,32.73,.117,10.989,.083,cream,carving)
    for mid in arches:
        for i in portal:
            x=mid+i
            left=x-width-.116
            right=x+width+.116
            w=left-last
            p.block((left+last)*.5,door-.133,w,.281,entry,3.818,cream,stone)
            p.block((left+last)*.5,door-.145,w,.374,entry,.46,shadow,stone)
            last=right
            p.block(x,door-.139,2.434,.274,10.335,.245,cream,stone)
            for s in (-1,1):
                p.block(x+s*(width+.068),door-.067,.134,.284,entry,3.633,walnut,wood)
                p.block(x+s*(width+.109),door+.083,.104,.101,entry,3.633,sienna,wood)
                p.block(x+s*(width+.045),door+.129,.036,.048,entry,3.633,oak,trim)
            p.block(x,door,2.241,.181,9.526,.153,walnut,wood)
            p.block(x,door,2.545,.306,10.29,.125,sienna,wood)
            p.face(strip((x-width,door),(x+width,door),9.641,.694),pane,glass)
            for j in range(-2,3):
                p.block(x+j*width/3.,door,.032,.054,9.63,.708,walnut,trim)
            p.block(x,door,2.214,.082,9.89,.036,walnut,trim)
            p.block(x,door,2.246,.231,entry,.014,bronze,trim)
        # A small raised brass legend on the transom lintel.
        p.sign((mid,door+.162),X,2.943,10.167,'west legend','GREEN LIBRARY',
               tint=walnut,ink=satin,h=.323)
    p.block((last+16.35)*.5,door-.133,16.35-last,.281,entry,3.818,cream)
    p.block((last+16.35)*.5,door-.145,16.35-last,.374,entry,.46,shadow)
    for x in (-14.12,14.12):
        p.sign((x,door+.011),X,1.403,8.15,'green hours','Bing Wing',
               ('Green Library','Visitor entrance'),bronze,satin)
    for i in range(-3,4):
        x=i*4.7615
        p.block(x,.096,.236,3.664,10.387,.19,(184,154,120),plaster)
        lantern(p,x,.021,10.382)


def bevel(p,x,z,w,h,y,sign):
    """Raised quarter-sawn panel and four chamfered returns."""
    rim=[]
    field=[]
    for a,b in ((-1,-1),(1,-1),(1,1),(-1,1)):
        rim.append((x+a*w*.5,y+b*h*.5,z+sign*.046))
        field.append((x+a*(w*.5-.046),y+b*(h*.5-.039),z+sign*.069))
    p.face(field,sienna,wood)
    for i in range(4):
        p.face((rim[i-1],rim[i],field[i],field[i-1]),(131,71,39),trim)


def doors():
    for mid in arches:
        for dx in portal:
            x=mid+dx
            for s in (-1,1):
                p=Library()
                hinge=x+width*s
                center=x+width*.5*s
                w=width-.015
                # Stiles and rails frame true glazing on both faces.
                for a in (-1.,1.):
                    p.block(center+a*(w*.5-.078),door,.156,.095,
                            entry+.026,2.714,walnut,wood)
                p.block(center,door,w-.311,.091,entry+.026,.904,walnut,wood)
                p.block(center,door,w-.311,.094,entry+2.595,.145,walnut,wood)
                p.block(center,door,w-.311,.092,entry+.936,.085,sienna,wood)
                p.face(strip((center-w*.5+.153,door),(center+w*.5-.153,door),
                             entry+1.02,1.578),pane,glass)
                for side in (-1.,1.):
                    bevel(p,center,door,w-.37,.646,entry+.496,side)
                    for a in (-1.,1.):
                        p.block(center+a*(w*.5-.17),door+side*.049,.046,.034,
                                entry+.989,1.634,sienna,trim)
                    for h in (entry+1.012,entry+2.596):
                        p.block(center,door+side*.049,w-.31,.031,
                                h-.025,.05,sienna,trim)
                p.block(center,door,w,.126,entry+.026,.086,bronze,metal)
                handle=x+s*.105
                for h in (.827,1.62):
                    p.wire((handle,entry+h,door+.046),(handle,entry+h,door+.159),
                           .018,brass)
                    p.pole((handle,door+.159),entry+h-.05,.099,.032,satin,7,finish=fine)
                p.pole((handle,door+.159),entry+.756,.947,.019,brass,8,finish=fine)
                p.block(center,door-.129,w-.134,.043,entry+.992,.066,brass,fine)
                for a in (-1,1):
                    p.block(center+a*(w*.5-.093),door-.086,.052,.111,
                            entry+.979,.092,bronze,fine)
                for h in (.235,1.228,2.34):
                    p.pole((hinge,door+.04),entry+h,.146,.023,brass,7,finish=fine)
                yield from p.hinged((hinge,door),s)


def loggia():
    p=Library()
    stairs(p)
    entrance_wall(p)
    for begin,end,z in wings:
        colonnade(p,begin,end,z)
    south_link(p)
    voussoirs(p)
    yield from p.finish()
