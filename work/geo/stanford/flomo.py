"""Florence Moore dining terrace, looking out over the lower garden.

Locate furniture in the chart of the original setts. The fall of this
pavement is substantial, so each leg has its own ground contact.
"""
from math import sin,cos,tau

import numpy as np

from pieces import Pieces,along

angle=-.552
c,s=cos(angle),sin(angle)
axis=np.array([[c,0,s],[0,1,0],[-s,0,c]])
origin=np.array([-2453.,21.30,925.])
hall='buildings/r3126352-florence-moore-hall.glb'


def local(pts):
    return np.einsum('...i,ji->...j',pts-origin,axis)


def height_chart(pts,ix):
    q=local(pts)[ix]
    a,b,d=q.transpose(1,0,2)
    s,t=b-a,d-a
    det=s[:,0]*t[:,2]-s[:,2]*t[:,0]
    assert np.min(np.abs(det))>.00001
    def height(here):
        x,z=here
        u=((x-a[:,0])*t[:,2]-(z-a[:,2])*t[:,0])/det
        v=((z-a[:,2])*s[:,0]-(x-a[:,0])*s[:,2])/det
        inside=(u>=0.)&(v>=0.)&(u+v<=1.)
        if not inside.any():
            # A chair foot can land right on a recessed tree grate.
            i=np.argmax(np.minimum(np.minimum(u,v),1.-u-v))
        else:
            i=np.argmax(inside)
        return float(a[i,1]+u[i]*s[i,1]+v[i]*t[i,1])
    return height


def direction(a):
    return np.array([cos(a),sin(a)])


iron=(55,50,44)
bone=(225,214,195)
teak=(185,143,96)
wood='weathered wood'


def umbrella(p,here,y,azimuth,r,tilt,index,high):
    # Raised centre vent, eight fabric gores with a slight catenary
    # between ribs. The tilted canopies pivot just above the runner.
    x,z=here
    co,si=cos(tilt),sin(tilt)
    a=azimuth+index*.41
    u=np.array([cos(a)*co,si,sin(a)*co])
    v=np.array([-sin(a),0,cos(a)])
    n=np.cross(v,u)
    lift=.105 if high else 0.
    joint=np.array([x,y+1.88+lift,z])
    crown=joint+.83*n
    p.pole(here,y-.073,1.959+lift,.022,iron,8)
    p.pole(here,y-.104,.166,.298,(70,64,58),12,.228)
    p.tube(joint,crown+.082*n,.025,iron,8)
    p.tube(crown+.076*n,crown+.13*n,.035,iron,8,.029)
    p.tube(joint+n*.16,joint+n*.29,.048,(79,71,63),8)
    for k in range(8):
        da=tau/8
        d=azimuth+.5*da+da*k
        left=cos(d)*u+sin(d)*v
        right=cos(d+da)*u+sin(d+da)*v
        end=crown+r*left-.52*n
        # The spokes meet a collar below the apex.
        p.tube(crown-.021*n,end-.012*n,.011,iron,4,caps=False)
        p.tube(joint+.18*n,crown+.44*r*left-.281*n,.009,iron,4,caps=False)
        tint=int(10*sin(index+2*k)+8*cos(index*7.14))
        cloth=(187+tint,26+tint//2,52+tint//2)
        def panel(u0,t):
            bow=4*t*(1-t)
            vec=left*(1.-t)+right*t
            return crown+vec*(u0*r-.052*bow*u0*u0)-n*(
                .52*u0+.064*bow*u0+.16*u0*(1.-u0))
        for t in [0.,.5]:
            for a0,a1 in [(.025,.46),(.46,1.)]:
                p.face([panel(a0,t),panel(a0,t+.5),panel(a1,t+.5),panel(a1,t)],cloth,'canvas')
            a0=panel(1.,t)
            b=panel(1.,t+.5)
            p.face([a0,b,b-.017*n,a0-.017*n],(149,23,46),'canvas')
        p.face([crown+.031*n+.034*left,crown+.031*n+.034*right,
                crown+.24*right-.09*n,crown+.24*left-.09*n],(163+tint,24,49),'canvas')

def seat(p,g,center,a,y,high,tint):
    # Back slats bow around the sitter. Side stretchers double as
    # footrests for the taller seats along the windows.
    d=direction(a)
    top=y+(.69 if high else .45)
    colour=(182+tint,141+tint,99+tint)
    def slat(x,z,w,depth,b,h,rgb=colour):
        p.box(center+along(d,x,z),w,depth,top+b,h,rgb,d,wood)
    for side in (-1,1):
        for end in (-1,1):
            base=center+along(d,side*.225,end*.196)
            bottom=g(base)-.012
            p.box(base,.049,.051,bottom,top-bottom+(.45 if end>0 else .186),colour,d,wood)
        slat(side*.226,0,.052,.481,.172,.044,teak)
        if high:slat(side*.226,0,.034,.359,-.414,.041)
    if high:slat(0,-.2,.445,.043,-.422,.052)
    slat(0,-.198,.48,.044,-.082,.069)
    slat(0,.202,.49,.046,.04,.054)
    slat(0,.219,.513,.068,.416,.073,teak)
    for j in range(-3,4):
        slat(j*.059,.206+.016*(1-(j/3)**2),.038,.026,.082,.34)
    for j in range(-2,3):
        slat(0,j*.093,.411,.085,-.026,.033)


def table(p,g,here,a,high,index):
    d=direction(a)
    y=g(here)
    h=y+(.992 if high else .752)
    # Slatted teak, with a broader perimeter rail binding the ends.
    for side in (-1,1):
        for end in (-1,1):
            foot=here+along(d,side*.63,end*.334)
            b=g(foot)-.013
            p.box(foot,.072,.072,b,h-b-.029,teak,d,wood)
        p.box(here+along(d,side*.768),.084,.91,h-.05,.05,teak,d,wood)
        p.box(here+along(d,0,side*.336),1.24,.04,h-.118,.081,(151,108,69),d,wood)
        p.box(here+along(d,0,side*.419),1.46,.072,h-.051,.051,teak,d,wood)
        if high:p.box(here+along(d,0,side*.336),1.24,.044,h-.709,.048,teak,d,wood)
    for j in range(-8,9):
        tint=int(9*cos(j*2.33+index))
        p.box(here+along(d,j*.0855),.080,.778,h-.04,.04,
              (188+tint,147+tint,101+tint),d,wood)
    # Napkin caddy, two shakers and the stack of paper in the slot.
    sign=(-1)**index
    ctr=here+along(d,.13*sign,-.108)
    p.box(ctr,.189,.132,h,.102,(53,50,47),d)
    p.box(ctr,.14,.115,h+.102,.008,(110,112,109),d)
    p.box(ctr,.11,.038,h+.11,.038,bone,d,'paper')
    for j in range(2):
        pt=ctr+along(d,-.054+j*.066,.099)
        p.pole(pt,h,.083,.022,[bone,(109,85,59)][j],6)
        p.pole(pt,h+.083,.023,.023,(172,168,166),6,.014)
    if index in (3,5,9,14):
        # Small clear water cup by the end place.
        pt=here+along(d,.446,-.253)
        p.pole(pt,h,.101,.033,(165,186,183),10,.04,finish='glass')
        p.pole(pt,h+.101,.002,.041,(212,226,216),10)
    for j in range(4):
        side=1 if j%2 else -1
        shift=.714+.082*sin(index*6.731+j*8)
        pt=here+along(d,.407*(1 if j<2 else -1),side*shift)
        seat(p,g,pt,a+(.5-.5*side)*tau/2+.17*cos(5.17*index+4.66*j),g(pt),high,int(7*sin(j*3+index)))
    if index in (3,5,6,8,10,14):
        pt=here+along(d,-1.13,-.15*sin(index))
        seat(p,g,pt,a+tau*.25+.32,g(pt),high,6)
    return y


def terrace(pts,ix):
    g=height_chart(pts,ix)
    p=Pieces(origin,axis)
    # Approximate groupings and sizes from the fall county orthophoto.
    # Keep the two paving cutouts and the route from the garden free.
    positions=[
        (-15.36,-12.13,.10,1.41,.09),(-11.74,-12.34,-.1,1.43,-.36),
        (-8.74,-11.,.14,1.356,.16),(-5.19,-12.16,.013,1.45,-.22),
        (-15.4,-5.34,-.21,1.44,.36),(-9.60,-3.67,.12,1.49,.023),
        (-13.48,-1.74,1.47,1.32,-.273),(-8.54,-.294,-.33,1.25,.07),
        (-12.88,2.28,-.18,1.524,.32),(-16.46,7.41,1.46,1.414,.13),
        (-9.52,10.76,.066,1.483,-.072),(-5.84,10.96,-.077,1.43,.224),
        (-15.10,14.39,-.18,1.364,.38),(-10.64,14.11,.04,1.228,-.299),
        (-5.17,14.73,.32,1.316,-.14)]
    for j,(x,z,a,r,t) in enumerate(positions):
        here=np.array([x,z])
        high=j in (0,1,2,3,4,9,12)
        y=table(p,g,here,a,high,j)
        umbrella(p,here,y,a,r,t,j,high)
    return p.finish()

# Threshold centres, their directions and widths taken from the jambs
# and door pulls in the open map. Doors are modelled propped open. The
# connecting hall, finish and route to the outside path are estimated.
doors=((8.436,16.108,-.5295,.849,-2.33,-.22,1.),
       (16.89,22.93,-.5099,.948,-3.008,-.64,-1.))


def portals(key,pos,ix):
    if key in ('flomo_rib','paving','flomo_plinth'):
        q=local(pos)[ix]
        x,y,z=q.mean(1).T
        # The treads sit above the sloping grass with gaps underneath.
        # Keep the original opening and replace the stair in this arc.
        stair=(x>1.47)&(x<9.2)&(z>4.29)&(z<11.47)&(y<0.)
        if key=='flomo_rib':
            # Carry the full-height pier beside the left door jamb.
            # In the source it stands directly in front of the glass.
            u,v=x-8.436,z-16.108
            post=(abs(.863*u-.505*v+.42)<.165)&(abs(.505*u+.863*v+.33)<.13)
            selected=np.unique(ix[post])
            pos[selected]-=.978*(np.array([.863,0,-.505])@axis)
        return ix[~stair]
    if key=='earth':
        # The lower garden is a full storey below the dining room.
        # Leave a bed below the new ribbon, free of protruding grass.
        x,y,z=local(pos).T
        lower=(x>0.)&(z>1.)
        pos[lower,1]=np.minimum(pos[lower,1],np.interp(x[lower],[0.,2.,4.4,9.,14.],
                                                     [19.14,18.33,18.27,18.103,18.04]))
        return ix
    if key not in ('flomo_glazing','flomo_anodized','flomo_balcony_iron'):
        return ix
    q=local(pos)[ix]
    mid=np.mean(q,axis=1)
    keep=np.ones(len(ix),dtype=bool)
    for x,z,a,w,base,head,side in doors:
        dx,dz=mid[:,0]-x,mid[:,2]-z
        u=cos(a)*dx+sin(a)*dz
        d=cos(a)*dz-sin(a)*dx
        center=(abs(d)<.13)&(abs(u)<w-.102)
        if key=='flomo_glazing':
            # Fixed panes above the transom stay in place.
            center &= mid[:,1]<head-.01
        elif key=='flomo_anodized':
            # Strike stile and kick plate, leaving the full header.
            span=np.ptp(q[:,:,0]*cos(a)+q[:,:,2]*sin(a),axis=1)
            center &= ((abs(u)<.09)&(span<.092))|((abs(mid[:,1]-base-.138)<.13)&(span<2.))|(
                (side>0)&(abs(mid[:,1]+.62)<.051)&(span>2.))
        keep &= ~center
    return ix[keep]


def treads(pos,ix):
    # The short stair outside the upper threshold shares a material
    # with the structural ribs. The top of its landing is 80 cm above
    # the soil. It must be a floor even on a first visit without a
    # previous footstep, including the offline routing and planting scans.
    q=local(pos)[ix]
    x,y,z=q.mean(1).T
    x-=doors[0][0]
    z-=doors[0][1]
    u=.863*x-.505*z
    v=.505*x+.863*z
    flat=np.ptp(q[:,:,1],axis=1)<.016
    return ix[(abs(u)<1.34)&(v> -1.98)&(v<.04)&(y< -2.245)&(y> -2.84)&flat]


def open_doors(p):
    for x,z,a,w,base,head,side in doors:
        frame=direction(a)
        for hand in (-1,1):
            pivot=np.array([x,z])+frame*(w-.032)*hand
            # Doors fold along the inside jamb, past perpendicular.
            leaf=direction(a+side*tau*.25-hand*side*.128)
            mid=pivot+leaf*(w-.054)*.5
            y=base+.088
            h=head-y-.041
            steel=(117,117,105)
            p.box(mid,w-.093,.013,y+.127,h-.149,(183,196,198),leaf,'glass')
            for u in (pivot,mid+leaf*(w-.054)*.5):
                p.box(u,.056,.05,y,h,steel,leaf)
            p.box(mid,w-.05,.048,y,.137,steel,leaf)
            p.box(mid,w-.05,.05,y+h-.055,.055,steel,leaf)
            p.box(mid,w-.05,.051,y+.84,.075,steel,leaf)
            for sign in (-1,1):
                pt=mid+along(leaf,(w-.054)*.5-.103,.078*sign)
                p.pole(pt,y+.731,.336,.014,iron,6)
                for dh in (.74,1.067):
                    p.box(pt+along(leaf,0,-.033*sign),.028,.08,y+dh,.029,iron,leaf)


def frame():
    x,z,a,*_=doors[0]
    co,si=cos(a),sin(a)
    start=origin+np.array([x,0,z])@axis
    basis=np.array([[co,0,si],[0,1,0],[-si,0,co]])@axis
    return Pieces(start,basis)


def deck(p,a,b,h,k,left,right,rgb,depth=.16,finish='garden walkway'):
    # Positive depth with separate top and skirt so a sloping walk
    # meets a stair landing at its actual top, including at both ends.
    top=np.array([[left,h,a],[left,k,b],[right,k,b],[right,h,a]])
    p.face(top,rgb,finish)
    for j in range(4):
        c,d=top[j],top[j-1]
        p.face([d,c,c-[0,depth,0],d-[0,depth,0]],(132,123,113),finish)


def access():
    p=frame()
    # Keep an apron at each door before the change in grade.
    runs=((-.045,-2.271),(1.5,-2.271),(8.45,-2.949),(10.06,-2.949))
    for (a,h),(b,k) in zip(runs,runs[1:]):
        deck(p,a,b,h,k,-3.61,5.14,(190,173,149),.61,'timber landing')
    yield from p.finish()
    p=Pieces(origin,axis)
    # The facade faces approx. 61 degrees in this chart. Follow the
    # planted verge beside it until the existing paved walk.
    direction_x=direction(doors[1][2])
    out=np.array([-direction_x[1],direction_x[0]])
    start=np.array(doors[1][:2])
    # Fall in elevation measured along the centre and across the walk.
    rows=[]
    for t,y,bank in ((-.26,18.327,0.),(.76,18.327,0.),(2.48,18.264,-.046),
                     (5.46,18.117,-.083),(8.37,17.882,-.076),
                     (11.,17.644,-.069),(13.64,17.503,-.06)):
        row=[]
        for offset in (-1.03,1.03):
            x,z=start+out*t+offset*direction_x
            row.append(np.array([x,y-origin[1]+offset*bank,z]))
        rows.append(row)
    for (a,b),(d,e) in zip(rows,rows[1:]):
        p.face((a,d,e,b),(189,179,163),'garden walkway')
        for c,f in ((a,d),(e,b)):
            p.face((c,f,f-[0,.27,0],c-[0,.27,0]),(145,127,104),'garden walkway')
    yield from p.finish()

def vestibule():
    p=Pieces(origin,axis)
    open_doors(p)
    yield from p.finish()
    p=frame()
    # Side lining and ceiling stop at the existing two window walls.
    for u in (-3.55,4.997):
        p.box(np.array([u,5.047]),.193,10.25,-3.48,3.66,(206,196,168),finish='plaster')
        for i in range(8):
            delta=.094 if u<0 else -.094
            p.box(np.array([u+delta,1.15+i*.986]),.086,.934,-2.988,1.236,
                  (139+i%3*5,103+i%3*4,67),finish=wood)
    p.box(np.array([.713,5.04]),8.52,10.21,-.123,.165,(213,204,185),finish='plaster')
    for i in range(14):
        u=-3.25+i*.603
        p.box(np.array([u,5.04]),.048,10.15,-.173,.054,(170,145,113),finish=wood)
    for i in range(4):
        for x in (-1.15,2.47):
            p.box(np.array([x,1.34+i*2.43]),1.25,.204,-.215,.045,(114,106,93))
            p.box(np.array([x,1.34+i*2.43]),1.22,.173,-.226,.015,(255,238,196),finish='lamp_glass')
    # Door surrounds and low sills across the adjacent fixed panes.
    p.box(np.array([.7,10.233]),8.73,.115,-3.546,.52,(179,161,142),finish='stone')
    p.box(np.array([.56,10.193]),8.79,.193,-.639,.523,(189,169,142),finish='plaster')
    p.box(np.array([-2.112,10.055]),3.22,.155,-3.55,3.48,(173,149,115),finish=wood)
    for i in range(12):
        p.box(np.array([-3.352+.209*i,9.962]),.045,.062,-2.99,2.86,(121,88,63),finish=wood)
    p.box(np.array([.73,9.99]),2.581,.195,-3.408,1.06,(167,146,118),finish='brick')
    p.box(np.array([.67,10.07]),8.69,.12,-.256,.234,(178,162,142),finish='stone')
    # Floor-level skirting against the fixed glass and plaster returns.
    for x,w in ((-2.482,2.48),(3.206,3.643)):
        p.box(np.array([x,.031]),w,.163,-2.626,.56,(179,154,127),finish='stone')
    p.box(np.array([-1.94,9.827]),3.279,.309,-3.523,1.233,(155,118,84),finish=wood)
    # A long window seat covers the shoulder of the hillside.
    p.box(np.array([-2.386,7.79]),2.31,4.432,-3.18,.596,(134,95,66),finish=wood)
    p.box(np.array([-2.386,7.79]),2.35,4.457,-2.59,.079,(181,138,97),finish=wood)
    p.box(np.array([-2.357,5.892]),2.374,.528,-2.52,.165,(164,57,49),finish='canvas')
    for j in range(3):
        p.box(np.array([-1.53,6.684+j*1.11]),.502,1.071,-2.52,.165,
              (176-7*j,70-3*j,53),finish='canvas')
    p.box(np.array([-2.685,7.97]),1.596,3.365,-2.526,.19,(201,158,106),finish=wood)
    for j in range(15):
        p.box(np.array([-1.936-.101*j,7.95]),.065,3.319,-2.338,.047,
              (167+8*(j%3),123,80),finish=wood)
    # Slats along the bench on the upper landing.
    for i in range(6):
        p.box(np.array([-1.95,1.14+i*.074]),2.25,.069,-1.886,.051,
              (156+3*i,99+4*i,66+i),finish=wood)
    for d in (-2.75,-1.15):
        p.box(np.array([d,1.327]),.109,.394,-2.289,.425,(71,60,46))
    yield from p.finish()

def stair():
    # Reuse the survey's circular centre, 1.74 m width and lower
    # tangent. Height samples put the foot near 18.6 and the upper
    # terrace at 20.2 in game metres. Return toward the tables on a
    # short landing above the bed rather than ending in midair.
    p=Pieces(origin,axis)
    outer,inner=4.98,3.24
    center=np.array([6.784,9.442])

    def slab(a,b,c,d,y,h,rgb=(189,173,149),span=1.51):
        top=[np.array([pt[0],height-21.3,pt[1]]) for pt,height in
             ((a,y),(b,h),(c,h),(d,y))]
        if np.cross(top[1]-top[0],top[3]-top[0])[1]<0:
            top.reverse()
        p.face(top,rgb,'garden walkway')
        for j in range(4):
            p.face((top[j-1],top[j],top[j]-[0,span,0],top[j-1]-[0,span,0]),
                   (167,148,121),'garden walkway')

    def cross(angle):
        return [center+direction(angle)*r for r in (inner,outer)]

    # Steps are faceted at the same spacing as the cap of the wall.
    start=-1.379
    steps=10
    delta=(-.5*tau-start)/steps
    for j in range(steps):
        y=18.617+(j+1)*.159
        a=start+delta*j
        for k in range(3):
            i,o=cross(a+delta*k/3)
            b,c=cross(a+delta*(k+1)/3)
            slab(i,b,c,o,y,y,(205-j%2*4,191-j%2*4,169-j%2*4),2.)
    # Curved coping and a continuous return railing. The top of the
    # old retaining wall used to cut across the lowest tread.
    for j in range(steps*3):
        a=start+j*delta/3
        b=a+delta/3
        pt=lambda t,r:center+direction(t)*r
        y=18.916+.159*j/3
        slab(pt(a,3.235),pt(b,3.235),pt(b,3.039),pt(a,3.039),y,y+.053,(217,201,176),2.455)
        u,v=pt(a,3.14),pt(b,3.14)
        p.tube([u[0],y-20.612,u[1]],[v[0],y-20.559,v[1]],.029,iron,7,caps=False)
        if j%6==0:p.pole(u,y-21.314,.71,.025,iron,7)
    for a,y in ((start,18.916),(start+steps*delta,20.506)):
        u,v=pt(a,3.039),pt(a,3.235)
        p.face([[u[0],y-21.3,u[1]],[v[0],y-21.3,v[1]],
                [v[0],-3.21,v[1]],[u[0],-3.21,u[1]]],(163,153,133),'stone')
    p.pole(pt(start+steps*delta,3.14),-.81,.709,.025,iron,7)
    # A level landing follows the arc to the paving on the left.
    i,o=cross(-.5*tau)
    a,b=np.array([1.705,10.504]),np.array([3.535,10.49])
    slab(o,a,b,i,20.207,20.207,span=2.4)
    slab(o,[-.72,8.34],[-.72,10.524],a,20.207,20.268,span=2.4)
    slab([-.72,8.34],[-2.185,8.196],[-2.113,10.587],[-.72,10.524],20.268,20.52)
    # Lower path, from the foot of the fan back to the double doors.
    i,o=cross(start)
    a,b=np.array([9.924,4.936]),np.array([9.39,7.084])
    c,d=np.array([10.038,7.128]),np.array([7.384,6.873])
    e,f=np.array([9.41,10.755]),np.array([7.022,10.11])
    slab(o,a,b,i,18.617,18.51,span=.79)
    # This corner meets a pitched panel. Keep their shared edge at
    # the same heights to avoid even a narrow line of light.
    pts=np.array([[v[0],h-21.3,v[1]] for v,h in
                  ((i,18.617),(d,18.486),(c,18.486),(b,18.51))])
    p.face(pts,(189,173,149),'garden walkway')
    for j in (0,2):
        u,v=pts[j],pts[j+1]
        p.face([u,v,v-[0,.69,0],u-[0,.69,0]],(167,148,121),'garden walkway')
    slab(d,f,e,c,18.486,18.46,span=.78)
    slab(f,[5.263,13.828],[7.852,14.85],e,18.46,18.503,span=.66)
    yield from p.finish()
