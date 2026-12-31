"""Almaden sandstone. Arcades from the nave to the four dome piers."""
from math import cos, sin, pi

from pieces import along, strip
from memorial_room import (Room, point, pairs, line, X, Z, nave, crossing, pier, aisle,
                           inner, wings, chapel, apsis, sand, shade, bead, limestone,
                           gold, stone, carved)

bays=(6.36,11.835,17.31,inner)
gallery=5.56
spring=4.764
great=8.20
width=6.758


def gilt(p,shape,u0,u1,v0=0.,v1=1.,key='vine'):
    """Carry the relief along a stone band in lengths of one repeat."""
    if key not in p.maps:p.maps[key]=dict(name='carved frieze')
    p.art[key].append((shape,[(u0,v0),(u1,v0),(u1,v1),(u0,v1)]))


def course(p,q,u,y,w,h,d):
    a,b=q+along(u,-.5*w,d),q+along(u,.5*w,d)
    repeat=max(1,round(w/(h*1.18)))
    gilt(p,strip(a,b,y,h),0.,repeat)


def rosette(p,q,u,y,r,depth,color=gold,count=8):
    origin=point(q+along(u,0.,depth),y)
    def polar(a,m,z=0.):
        return point(q+along(u,r*m*cos(a),depth+z),y+r*m*sin(a))
    for a,b in pairs(line(0.,2*pi,count)):
        c=.5*(a+b)
        tip=polar(c,.96)
        left,right=polar(a,.44),polar(b,.44)
        hub=polar(c,.21,.045*r)
        p.face((origin,left,tip,hub),color,carved)
        p.face((origin,hub,tip,right),tuple(round(k*.866) for k in color),carved)
    p.arc(q,u,y,.864*r,.141*r,depth+.009,shade,carved,depth-.009,2*pi,n=count*2)


def moulding(p,q,u,y,r,w,d,n=28,back=False):
    """Three recessed orders and a projecting, chip-carved outer edge."""
    p.arc(q,u,y,r,.121*w,d+.064,limestone,carved,d-.02,n=n)
    p.arc(q,u,y,r+.121*w,.107*w,d+.027,shade,carved,d-.023,n=n)
    p.arc(q,u,y,r+.229*w,.026*w,d+.076,bead,carved,d+.009,n=n)
    p.arc(q,u,y,r+.833*w,.167*w,d+.054,limestone,carved,d-.017,n=n)
    p.arc(q,u,y,r+.898*w,.046*w,d+.093,bead,carved,d+.048,n=n)
    a=r+.247*w;b=r+.842*w
    repeat=round(pi*(a+b)*.5/(.71*w))
    def end(i,R):
        t=pi*i/n
        return point(q+along(u,R*cos(t),d+.039),y+R*sin(t))
    for i in range(n):
        gilt(p,[end(i,b),end(i+1,b),end(i+1,a),end(i,a)],
             repeat*i/n,repeat*(i+1)/n)
    if back:moulding(p,q,(-u[0],-u[1]),y,r,w,d,n)


def pillar(p,q,h,r):
    # Cube below, an entasis with shoulder and fillet above the torus.
    def square(w,y,t,c,kind):
        p.block(*q,r*w,r*w,y,t,c,kind)
    square(2.68,0,.17,sand,stone)
    square(2.52,.17,.408,shade,stone)
    square(2.68,.565,.111,limestone,stone)
    p.lathe(q,[(1.319*r,.676),(1.279*r,.725),(1.124*r,.77),
               (1.12*r,.816),(1.18*r,.868),(1.132*r,.92),
               (r,.962),(.985*r,h*.472),(.918*r,h-.837),
               (r,h-.783),(1.068*r,h-.744),(1.048*r,h-.684),
               (.997*r,h-.659),(1.122*r,h-.506),(1.32*r,h-.343)],
            sand,stone,24)
    square(2.58,h-.383,.269,sand,carved)
    square(2.88,h-.119,.119,limestone,stone)
    for d in [X,Z,(-1.,0.),(0.,-1.)]:
        course(p,q,d,h-.408,2.56*r,.268,1.293*r)
        for sign in (-1.,1.):
            tip=q+along(d,r*sign,1.223*r)
            rosette(p,tip,d,h-.275,.136,.084,bead,7)


def arcade(p,s):
    # The two aisles have three short open bays, with the choir loft
    # over the fourth. All six windows sit above the Old Testament band.
    u=(0.,s)
    x=nave*s
    for z in bays:pillar(p,(x,z),spring,.458)
    for a,b in pairs(bays):
        loc=(x,(a+b)*.5)
        r=(b-a)*.5-.51
        p.surround(loc,u,spring,r,8.12,.366,sand,both=True)
        moulding(p,loc,u,spring,r,.528,.373,24,True)
    p.block(x,(bays[0]+inner)*.5,.64,inner-bays[0],8.12,5.14,sand,stone)
    for h,c,d,t in ((7.79,shade,.83,.112),(7.893,bead,.93,.073),
                    (9.464,shade,.8,.053),(9.512,bead,.89,.134),
                    (12.798,shade,.97,.181),(12.975,limestone,1.041,.179)):
        p.block(x,(bays[0]+inner)*.5,d,inner-bays[0],h,t,c,carved)
    # Seat the nave walls against the lower pitched roofs of the aisles.
    p.block(s*(aisle+.112),(inner+5.369)*.5,.224,inner-5.369,
            -.073,7.772,sand,stone)
    p.block(s*(aisle-.05),(inner+5.4)*.5,.125,inner-5.4,0.,.312,shade,stone)
    p.block(s*(aisle+nave)*.5,(inner+5.397)*.5,
            aisle-nave+.035,inner-5.397,7.323,.177,shade,stone)
    for a,b in pairs(bays):
        # Short ribs across the outer face of the passage.
        p.block(s*(aisle+nave)*.5,a,aisle-nave,.227,7.142,.187,limestone,carved)
        p.block(s*(aisle-.064),a,.145,.588,.33,6.887,sand,stone)
    # The stair and large lunette face the ends of the nave, one
    # either side of the opening under the next great arch.
    p.block(s*9.676,5.42,3.897,.326,-.051,7.507,sand,stone)
    p.block(s*10.97,2.71,.412,5.59,-.047,7.48,shade,stone)
    p.block(s*9.72,-.115,3.37,.398,-.018,12.523,sand,stone)
    p.block(x,2.84,.705,6.563,0.,13.456,sand,stone)
    for y,d,h,c in [(.028,1.10,.187,shade),(.218,.94,.111,limestone),
                    (9.53,1.,.116,limestone),(12.798,.98,.226,shade)]:
        p.block(x,2.873,d,6.664,y,h,c,carved)


def main_arch(p,at,u):
    p.surround(at,u,great,width,15.361,.704,limestone,n=48,both=True)
    moulding(p,at,u,great,width,.811,.718,48,True)
    p.arc(at,u,great,width-.131,.133,.495,shade,carved,-.495,n=48)
    for z in (-.524,.524,0.):
        p.arc(at,u,great,width-.161,.063,z+.073,limestone,carved,z-.073,n=48)


def capital(p,q,h):
    """Fan of acanthus leaves and the paired curls at the spring."""
    def at(x,t,front):
        return point(q+along(u,x,front),h+t)
    for u in (X,Z,(-1.,0.),(0.,-1.)):
        for side in (-1.,1.):
            for i in range(6):
                x=side*(.114+.091*i)
                z=.797+.029*sin(i*1.935)
                y=-.321+.062*cos(.947*i)
                a=at(x*.57,-.646,.583)
                b=at(x*.78,y-.071,z-.018)
                c=at(x,y+.097,z+.051)
                d=at(x*1.123,y-.022,z)
                tip=at(x*1.219,y+.106,z-.022)
                p.face((a,b,c,d),bead,carved)
                p.face((b,c,tip,d),sand,carved)
                p.face((a,d,tip,b),shade,carved)
            g=q+along(u,.522*side,.764)
            p.arc(g,u,h-.248,.083,.046,.129,bead,carved,.083,2*pi,n=13)
            p.arc(g,u,h-.248,.003,.089,.079,shade,carved,n=12,end=2*pi)
            b=at(.479*side,-.362,.854)
            t=at(.071*side,-.266,.876)
            a=at(.158*side,-.192,.911)
            c=at(.553*side,-.201,.833)
            p.face((t,b,c,a),sand,carved)
        p.arc(q,u,h-.307,.002,.112,.897,bead,carved,.69,2*pi,n=12)
    # Narrow beaded mouldings on both sides of the capital.
    for dy in (-.766,-.711):
        p.pole(q,h+dy,.029,.648,limestone,24,caps=False,finish=carved)


def crossing_piers(p):
    for x in [-pier,pier]:
        for z in [crossing-pier,crossing+pier]:
            p.block(x,z,1.976,1.976,-.036,great+.036,sand,stone)
            p.block(x,z,2.051,2.051,great,6.848,sand,stone)
            for u in (X,Z,(-1.,0.),(0.,-1.)):
                q=(x,z)+along(u,0.,.925)
                pillar(p,q,great,.602)
                capital(p,q,great)
                loc=q+along(u,0.,.079)
                course(p,loc,u,7.31,1.65,.624,.602)
    for s in (-1,1):
        main_arch(p,(0.,crossing+s*pier),X)
        main_arch(p,(s*pier,crossing),Z)


def apses(p):
    # The chancel and both transepts end in arced walls. Thirty-six
    # faces per half cylinder leave a continuous trim below the pictures.
    for at,r,a in [((0.,apsis),7.785,pi),
                   ((-wings[0][1],crossing),chapel-.12,pi*.5),
                   ((wings[1][1],crossing),chapel-.12,-pi*.5)]:
        for y,h,t,c,material in [(-.076,12.386,0,sand,stone),
                                   (.005,.317,.13,shade,stone),
                                   (2.232,.11,.116,limestone,carved),
                                   (7.625,.135,.119,shade,carved),
                                   (7.738,.136,.188,bead,carved),
                                   (11.782,.117,.219,shade,carved),
                                   (11.89,.171,.171,bead,carved)]:
            if at[0]==0. and .4<y<10.:continue
            p.band(at,r-t,y,h,c,material,a,a+pi,48)
    for s,w in wings:
        for k in (-1,1):
            p.block((w+pier)*.5*s,crossing+k*chapel,w-pier,.328,-.06,12.78,sand,stone)
        p.block(7.928*s,(crossing-pier+apsis)*.5,.36,
                crossing-pier-apsis,0.,12.441,limestone,stone)


def bones():
    p=Room()
    for s,w in wings:arcade(p,s)
    crossing_piers(p)
    apses(p)
    return p.finish()
