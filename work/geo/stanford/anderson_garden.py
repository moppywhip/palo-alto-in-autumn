"""Lomita forecourt. Longitudinal stations run from the glazed doors
to the existing campus sidewalk. The blade sign, seating and yucca are
independent of the old centreline in the open campus map.
"""
import numpy as np
from PIL import Image, ImageDraw

from anderson_plan import (room, door, front, lobby, pt, iron, drip, zinc, tier, seating)
from anderson_facade import side_door, arcade
from anderson_graphics import nameplate
from cantor import local, c, s, origin, cast_panel
from pieces import along


def ground(node,material,v,ix):
    if node not in (0,3,292,293,294,295,298):
        return ix
    if node in (0,3) and material!='ground_a76e1f4d':
        return ix
    # Remove the old approach without changing the crosswalk or the
    # kerb along Lomita. The apron and its side returns stay underneath
    # the new joints. Only the spur through the bark needs to go.
    at = v['p'][ix].mean(1)
    x,_,z = local(at).T
    if node in (294,295) and material=='ground_23cfc1da':
        # The batch also contains stonework at unrelated sites.
        return ix[~((x>66.)&(x<94.)&(z> -21.35)&(z< -18.03))]
    across = (x-door[0])*front[0]+(z-door[1])*front[1]
    out = (z-door[1])*front[0]-(x-door[0])*front[1]
    if node==298:
        return ix[(out<2.86)|(out>18.1)|(abs(across)>24.42)]
    if node in (292,293):
        return ix[(out<3.02)|(out>17.32)|(abs(across)>16.94)]
    old = (out>3.62)&(out<38.17)&(across> -6.)&(across<5.)
    return ix[~old]


def planting(x,z,keep):
    # The two misplaced trees in front of the glass and the single palm
    # occupying the spreading yucca's rootstock are individual CSV records.
    u = (x-origin[0])*c+(z-origin[2])*s
    v = (z-origin[2])*c-(x-origin[0])*s
    for q,r in ((63.84,-15.97),(67.69,-13.98),(74.04,-1.15)):
        keep &= (u-q)**2+(v-r)**2>.028


outward = along(front,0.,1.)
walkway = 2.065
seat = 6.713
# Sampled in metres from the triangulated Stanford terrain. Follow the
# lower grade under the north oaks as well as the dip beside the street.
crossfall = (-14.,-9.,-5.,0.,5.,8.,12.,16.,20.,24.)
grade = {
    0: (2.81,2.89,2.89,2.88,2.87,2.86,2.85,2.86,2.86,2.73),
    6: (2.80,2.85,2.82,2.85,2.84,2.83,2.83,2.84,2.81,2.67),
    10:(2.73,2.78,2.79,2.82,2.81,2.80,2.75,2.74,2.67,2.58),
    14:(2.65,2.71,2.75,2.78,2.77,2.74,2.66,2.64,2.58,2.53),
    19:(2.59,2.67,2.72,2.73,2.71,2.66,2.59,2.59,2.57,2.53),
    22:(2.56,2.62,2.70,2.69,2.67,2.61,2.57,2.60,2.57,2.52),
    26:(2.52,2.60,2.61,2.59,2.59,2.55,2.57,2.61,2.55,2.49),
    30:(2.46,2.52,2.52,2.50,2.50,2.52,2.54,2.54,2.48,2.45),
    34:(2.41,2.44,2.42,2.41,2.42,2.45,2.47,2.46,2.44,2.43),
    38:(2.36,2.34,2.31,2.32,2.35,2.38,2.40,2.38,2.34,2.30),
    39:(2.34,2.32,2.29,2.29,2.33,2.36,2.38,2.35,2.31,2.25)
}


def ground_at(x,t):
    row = [np.interp(x,crossfall,controls) for controls in grade.values()]
    return np.interp(t,list(grade),row)


def walk_at(x,t):
    if t<seat:
        y = np.interp(t,(0,2.78,seat),(lobby,3.014,2.94))
        return y-max(0.,x-17.)*.026-max(0.,-8.-x)*.012
    add = np.interp(t,(seat,13.,33.,37.33,38.83),(.097,.083,.077,.057,.041))
    return ground_at(x,t)+add


def bed_at(x,t):
    return ground_at(x,t)+.046


def here(x,t):
    return door+along(front,x,t)


def mulch(seed=405):
    """A scattering of split cedar chips, with a dark lip under each."""
    rng = np.random.default_rng(seed)
    size = 768
    im = Image.new('RGB',(size,size),(125,91,63))
    d = ImageDraw.Draw(im)
    for x,y,length,width,t,shade in rng.random((17300,6)):
        x *= size
        y *= size
        a = np.array([np.cos(t*6.283),np.sin(t*6.283)])
        b = along(a,0,.84+width**1.6*3.2)
        a *= 3.24+length**2*10.78
        q = np.array([-.8*a-.77*b,.58*a-.87*b,a,.68*a+b,-a+.36*b])+[x,y]
        rgb = np.array([96,64,39])+shade*np.array([106,99,77])
        d.polygon(list(map(tuple,q+[.61,1.12])),(79,53,37))
        d.polygon(list(map(tuple,q)),tuple(rgb.astype(int)))
        if width>.59:
            d.line(list(map(tuple,q[:2])),tuple(np.int32(rgb+19)),1)
    return im


def sidewalk(x):
    """Near edge of the surveyed walk along Lomita, in door stations."""
    return 38.401-.0797*x


def lip(x):
    return np.interp(x,[-5.49,0.,2.735,10.027,14.855,19.22,20.33],
                     [2.329,2.342,2.349,2.446,2.440,2.422,2.399])+.009


def paving():
    p = room()
    p.palette('concrete',cast_panel(np.random.default_rng(7415)),tier,.809)
    p.palette('chips',mulch(),'chipped cedar',.912)

    def face(q,key='concrete'):
        points = [pt(here(x,t),y) for x,t,y in q]
        if key=='concrete':
            p.print_face(points,key)
        else:
            p.art[key].append((points,[((x+t*.04)/3.47,t/3.47) for x,t,y in q]))

    def panel(x0,x1,t0,t1,key='concrete',height=walk_at):
        q = [(x0,t1),(x1,t1),(x1,t0),(x0,t0)]
        face([(x,t,height(x,t)) for x,t in q],key)

    def edge(a,b,fn):
        q,r = pt(here(*a),fn(*a)),pt(here(*b),fn(*b))
        p.face([(q[0],q[1]-.19,q[2]),(r[0],r[1]-.19,r[2]),r,q],
               (165,148,127),tier)

    def run(xs,ts):
        for t0,t1 in zip(ts,ts[1:]):
            for x0,x1 in zip(xs,xs[1:]):
                panel(x0,x1,t0,t1)
            edge((xs[0],t0),(xs[0],t1),walk_at)
            edge((xs[-1],t1),(xs[-1],t0),walk_at)
        for x0,x1 in zip(xs,xs[1:]):
            if x1<=-walkway or x0>=walkway:
                edge((x0,ts[-1]),(x1,ts[-1]),walk_at)
            if ts[0]==0. and (x0<-5.56 or x1>23.67):
                edge((x1,0.),(x0,0.),walk_at)

    # Full-width panels under the cantilever. Keep the seat line parallel
    # to the glass and the transverse joints perpendicular to the walk.
    run([-8.961,-7.22,-5.56,-3.98,-walkway,0.,walkway,4.12,6.2,8.3,10.4,12.5,
         14.6,16.6,18.7,20.8,22.85,24.55],[0.,1.39,2.78])
    run(np.arange(-4,9)*walkway,[2.78,4.741,seat])
    centre = [-walkway,0.,walkway]
    run(centre,np.linspace(seat,36.,13))

    # Tie the last slab and both shoulders to the actual sidewalk.
    # The two walks meet at a slight angle. At the last metre the chips
    # taper below grade, leaving the existing through route unobstructed.
    def join(x0,x1,concrete):
        fn = walk_at if concrete else bed_at
        end = [(x,sidewalk(x)+.085,lip(x)) for x in (x0,x1)]
        if not concrete:
            end = [(x,t-.18,y-.028) for x,t,y in end]
        start = [(x,36.,fn(x,36.)) for x in (x1,x0)]
        face(end+start,'concrete' if concrete else 'chips')
    for a,b in zip(centre,centre[1:]):
        join(a,b,True)
    for x in (-walkway,walkway):
        edge((x,36.),(x,sidewalk(x)+.085),lambda x,t:walk_at(x,t) if t==36. else lip(x))

    # The bark bed drops into the turf with a soft irregular margin.
    def feather(a,b,delta):
        def taper(k):
            x,t = k
            width = .245+.117*np.sin(x*8.1+t*5.11)+.067*np.cos(x*3.36-t*3.74)
            end = np.asarray(k)+width*np.asarray(delta)
            return ((x,t,bed_at(x,t)),(*end,ground_at(*end)-.102))
        m,n = taper(a)
        r,s = taper(b)
        face([m,r,s,n],'chips')

    # The hard-packed side path meets the walk before the blade sign.
    for sign in (-1,1):
        xlim = 13.14 if sign<0 else 20.93
        xs = np.linspace(walkway,xlim,8 if sign<0 else 13)
        ts = [2.78,4.741,seat,8.1,10.,12.,14.,16.,17.5,19.,20.5,22.,24.,
              26.,28.,30.,31.762,33.496,35.,36.]
        for i,(a,b) in enumerate(zip(xs,xs[1:])):
            x0,x1 = sorted((sign*a,sign*b))
            for t0,t1 in zip(ts,ts[1:]):
                if t0<seat and x0>=-8.26 and x1<=16.52:
                    continue
                if sign==-1 and t0>=31.762 and i>=2:
                    continue
                if sign==1 and t0==31.762:
                    panel(x0,x1,t0,t1,'concrete',lambda x,t:bed_at(x,t)+.011)
                else:
                    panel(x0,x1,t0,t1,'chips',bed_at)
                if sign<0 and t1==31.762 and i>=2:
                    feather((x0,t1),(x1,t1),(0.,1.))
                if i==len(xs)-2 or sign<0 and i==1 and t0>=31.762:
                    x = sign*b
                    feather((x,t1),(x,t0),(sign,0.))
                if t1==36.:
                    join(x0,x1,False)
    # Continue the existing concrete path from Cantor across the bark
    # to the near end of the apron. Both grades rise towards the lobby.
    spans = [(-13.62,2.871,2.862),(-12.11,2.925,2.893),
             (-10.15,2.947,2.922),(-8.26,2.984,2.951)]
    rows = [[(x,t-.077*x,y) for t,y in ((3.559,h0),(5.387,h1))] for x,h0,h1 in spans]
    for a,b in zip(rows,rows[1:]):
        face([a[1],b[1],b[0],a[0]])
        for i in (0,1):
            q,r = [pt(here(x,t),y) for x,t,y in (a[i],b[i])]
            p.face([q,r,np.add(r,[0.,-.16,0.]),np.add(q,[0.,-.16,0.])],
                   (177,163,147),tier)
    # Join the south double door to the existing outer arcade.
    for u0,u1 in ((-1.162,0.),(0.,1.162)):
        q = [(u0,1.344),(u1,1.344),(u1,0.),(u0,0.)]
        p.print_face([pt(side_door+along(arcade,i,j),lobby-.048*j) for i,j in q],'concrete')
    yield from p.finish()


def granite(p):
    # Dark seats float a little above a recessed continuous plinth.
    for x,z,angle,length,n,_ in seating['stone']:
        d = np.array((np.cos(angle),np.sin(angle)))
        centre = np.array((x,z))
        p.box(centre,length-.044,.616,2.801,.269,(64,56,51),d,'cast stone')
        for i in range(n):
            at = centre+(i-(n-1)/2)*length/n*d
            w = length/n-.026
            p.box(at,w,.737,3.054,.314,(80,78,78),d,'dressed travertine')
            p.box(at,w-.014,.722,3.367,.009,(101,99,98),d,'dressed travertine')


def marker(p):
    at = np.array((72.21,13.52))
    y = 2.429
    p.palette('314',nameplate(True),'printed metal')
    p.box(at,3.163,.252,2.274,.282,iron,outward,zinc)
    p.box(at,3.278,.315,y+.097,.986,(218,203,178),outward,'dressed travertine')
    for sign in (-1,1):
        d = outward*sign
        p.run(at,d,3.252,y+.105,.968,'314',.161)
    for edge in (-1.582,1.582):
        p.box(at+outward*edge,.007,.318,y+.099,.979,
              (173,155,132),outward,'cast stone')


def lamp(p,x,t,banner=False):
    at = here(x,t)
    y = bed_at(x,t)
    cap = y+4.087
    p.pole(at,y-.026,.106,.203,(173,161,146),20,finish='cast stone')
    p.pole(at,y+.072,.058,.139,iron,16,finish=zinc)
    p.pole(at,y+.119,3.923,.068,drip,14,end_radius=.041,finish=zinc)
    p.pole(at,cap-.284,.176,.064,iron,14,end_radius=.104)
    p.pole(at,cap-.148,.073,.101,(255,232,191),16,end_radius=.18,finish='gallery lamp_glass')
    p.pole(at,cap-.089,.079,.185,(155,139,107),28,end_radius=.404,finish=zinc)
    p.pole(at,cap-.012,.029,.405,(51,53,52),28,end_radius=.355,finish=zinc)
    if banner:
        for h in (1.862,3.387):
            a = pt(at-.763*front,y+h)
            b = pt(at+.763*front,y+h)
            p.tube(a,b,.018,iron,8)
        from anderson_graphics import cover
        p.palette('banner',cover(),'gallery print')
        for s in (-1,1):
            centre = at+.414*s*front
            p.box(centre,.637,.015,y+1.875,1.502,(66,92,101),front,zinc)
            for sign in (-1,1):
                p.run(centre,sign*front,.633,y+1.88,1.487,'banner',.011)


def leaves(p):
    """Small pockets of curled oak leaves along the two paving joints."""
    rng = np.random.default_rng(444)
    colours = [(193,114,42),(172,77,32),(208,144,48),(133,83,42),(152,111,45)]
    # Match each of the two triangles of the sloping walk. A horizontal
    # decal would clip in and out as the crossfall changes.
    lines = np.linspace(seat,36.,13)
    def surface(x,t):
        j = np.searchsorted(lines,t)
        a,b = lines[j-1:j+1]
        l,r = (-walkway,0.) if x<0 else (0.,walkway)
        u,v = (x-l)/(r-l),(t-a)/(b-a)
        y = min(u,1-v)*walk_at(r,a)+min(1-u,v)*walk_at(l,b)
        return y+max(0.,v+u-1)*walk_at(r,b)+max(0.,1-u-v)*walk_at(l,a)

    for side,t0,n in [(-1,8.2,11),(1,11.77,15),(-1,15.47,9),(1,21.16,16),
                       (-1,24.91,12),(1,27.881,22),(-1,30.746,12),(1,34.15,13)]:
        for i in range(n):
            x = side*(walkway-.089-1.841*rng.random()**4)
            t = t0+rng.uniform(-1.034,1.13)
            y = surface(x,t)+.003
            colour = np.array(colours[rng.integers(len(colours))])
            a = rng.uniform(0.,2*np.pi)
            d = np.array((np.cos(a),np.sin(a)))
            q = here(x,t)
            length = rng.uniform(.076,.139)
            bend = rng.uniform(-.087,.099)
            last = None
            for k,w in ((0.,.018),(.14,.064),(.351,.226),(.448,.146),
                        (.601,.255),(.768,.168),(.849,.18),(1.,.017)):
                m = q+length*along(d,k-.5,k*(1-k)*4*bend)
                ridge = y+length*(.057+.231*(k-.412)**2)
                span = length*w*along(d,0.,1.)
                row = [pt(m-span,ridge-.021*length),pt(m,ridge-.043*length),
                       pt(m+span,ridge+.021*length)]
                if last is not None:
                    for j in range(2):
                        p.face([last[j],row[j],row[j+1],last[j+1]],
                               colour*(.819+.145*j+.103*k),'gallery carving')
                last = row


def details(p):
    marker(p)
    leaves(p)
    granite(p)
    lamp(p,2.566,30.751)
    lamp(p,2.63,10.55,True)
