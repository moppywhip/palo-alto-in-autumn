"""Walk from the football ticket office down to the south field portal.

Keep the diagonal opening of the seating bowl and the ramp going onto
the field. The locker drive is lower than the surrounding grove. At its
upper end a mostly buried passage replaces the sealed end of the ramp.
"""
import numpy as np
import shapely as sh
from PIL import Image

import boundary
import gate
from gridiron import axis, origin, relative, world
from pieces import Pieces, strip, print_word, unit

concrete=(172,158,134)
cast=(202,193,174)
iron=(71,65,55)
sand=(197,173,145)
aluminum=(181,177,170)
black=(49,48,43)

# Coordinates of the locker drive from the ground survey, walking in.
edge=np.array([[26.17,148.21],[27.55,142.28],[34.22,140.99],[34.22,127.35],[36.98,115.48],[36.98,107.8]])
court=sh.Polygon([*edge,[47.13,107.8],[47.13,149.4],[26.17,149.4]])
lane=sh.box(21.4,143.,26.73,194.3)
turn=sh.box(26.62,143.,29.,148.8)
portal=sh.box(38.99,74.2,47.18,109.77)
stair=sh.box(7.8,154.68,21.48,157.92)
excavation=sh.union_all([portal,court,lane,turn,stair])


def exposed(v,indices,name):
    """Remove soil across the drive. Clip only intersecting triangles
    and interpolate the smooth normal and vertex tint on the cut edges.
    The new roof over the tunnel is a separate shell.
    """
    local=relative(v['p'])
    plan=local[:,[0,2]]
    if (plan.max(0)<excavation.bounds[:2]).any() or (plan.min(0)>excavation.bounds[2:]).any():
        return v,indices
    low=plan[indices].min(1)
    high=plan[indices].max(1)
    crossing=(high[:,0]>7.7)&(low[:,0]<47.2)&(high[:,1]>74.)&(low[:,1]<195.)
    if name!='grass':
        crossing &= local[indices,1].min(1)>-5.
    keep=~crossing
    more=[]
    for j in np.nonzero(crossing)[0]:
        ix=indices[j]
        f=plan[ix]
        tri=sh.Polygon(f)
        if not tri.is_valid or tri.area<.00001 or not excavation.intersects(tri):
            keep[j]=True
            continue
        weights=np.linalg.inv(np.column_stack((f,np.ones(3))))
        for part in boundary.pieces(tri.difference(excavation)):
            cols=np.column_stack((part,np.ones(3)))
            mix=np.einsum('ij,jk->ik',cols,weights)
            if np.linalg.det(mix)<0:
                mix=mix[::-1]
            data=v[ix].copy()
            for key in ['p','n','uv','c']:
                a=np.einsum('ij,jk->ik',mix,v[ix][key].astype(float))
                data[key]=np.rint(a) if key in ('n','c') else a
            more.append(data)
    if not more:
        return v,indices[keep]
    ix=len(v)+np.arange(3*len(more)).reshape(-1,3)
    return np.concatenate([v,*more]),np.concatenate([indices[keep],ix])


def opening(mat,vertices,ix):
    if mat not in ('stadium_press_dark','aisle'):
        return None
    p=relative(vertices[ix])
    at=p.mean(1)
    # The two triangular faces closing the existing splayed ramp
    # share a diagonal wall in the southeast corner.
    if mat=='stadium_press_dark':
        match=(at[:,0]>39)&(at[:,0]<54)&(at[:,2]>69)&(at[:,2]<84)&(at[:,1]<-4.15)
    else:
        match=(p[:,0,0]>35.89)&(p[:,0,0]<35.93)&(p[:,0,2]>61.75)&(p[:,0,2]<61.79)&(at[:,1]<-9.78)
    assert match.sum()==2
    return match


# Width of the splayed tunnel mouth as seen from midfield.
a=np.array([39.01084,83.47326])
b=np.array([53.01478,69.76945])
d=unit(a-b)
normal=np.array([-d[1],d[0]])


def portal_v(x):
    return a[1]+(x-a[0])*d[1]/d[0]


def tunnel_y(v):
    return -9.61+max(0.,min(1.,(v-84.)/23.))*.30


def floor(p):
    # Continue the surveyed splay between the seating banks.
    bottom=[(35.90997,-10.30,61.76722),(31.40875,-10.30,66.06840),
            (a[0],-9.61,a[1]),(b[0],-9.61,b[1])]
    p.face(bottom,(171,166,152),'concrete')
    for x0,x1 in [(39.01,44.),(44.,47.18)]:
        p.face(((x0,-9.61,portal_v(x0)),(x0,-9.61,84.),(x1,-9.61,84.),
                (x1,-9.61,portal_v(x1))),(149,145,137),'concrete')
    for v,w in [(84.,94.),(94.,107.),(107.,109.75)]:
        p.face(((39.,tunnel_y(v),v),(39.,tunnel_y(w),w),(47.18,tunnel_y(w),w),
                (47.18,tunnel_y(v),v)),(148,144,132),'concrete')

def road(v):
    return np.interp(v,[143.,148.5,165.,179.,187.,194.3],[-8.74,-8.74,-6.302,-4.63,-3.241,-2.854])


def drive(p):
    # Keep the drive and its gutter tied to the survey heights at the
    # five changing widths between the wing and the locker room.
    profile=[(109.75,36.98,-9.31),(115.48,36.98,-9.31),(127.35,34.22,-9.29),
             (140.99,34.22,-9.01),(142.28,27.55,-8.812),(143.,27.37,-8.74),
             (148.8,26.73,-8.74)]
    def corners(section):
        v,x,y=section
        if v>=143.:
            x=26.73
        return (x,y,v),(47.13,y,v)
    for i,(s,t) in enumerate(zip(profile,profile[1:])):
        l,r=corners(s)
        m,n=corners(t)
        p.face((l,m,n,r),(137,134,123),'asphalt')
        if s[0]<143.:
            # Carry the line of the retaining wall through the turn.
            p.face((l,(l[0],l[1]+2.,l[2]),(m[0],m[1]+2.,m[2]),m),sand,'stone')
    p.face(((26.73,-8.74,148.8),(26.73,-8.74,149.4),(47.13,-8.74,149.4),
            (47.13,-8.74,148.8)),sand,'stone')
    stations=[143.,148.5,165.,179.,187.,194.3]
    for v,w in zip(stations,stations[1:]):
        p.face(((21.4,road(v),v),(21.4,road(w),w),(26.73,road(w),w),(26.73,road(v),v)),
               (148,144,135),'asphalt')
    # A small inspection strip along the exterior, under the wing.
    p.face(((37.,-9.305,107.81),(37.,-9.305,109.75),(39.,-9.31,109.75),(39.,-9.31,107.81)),
           concrete,'concrete')


def covered(p):
    # Board-formed portal, horizontal lift lines and bronze letters.
    label=Image.new('RGB',(1024,128),concrete)
    print_word(label,'S T A N F O R D   F O O T B A L L',(42,26,940,79),iron,4)
    p.palette('letters',label,'concrete')
    p.box((39.67,109.1),8.55,1.28,-5.09,2.407,concrete,finish='concrete')
    p.run((39.67,109.753),(1.,0.),7.97,-4.71,.942,'letters')
    for x,w in [(37.225,3.65),(46.825,1.45)]:
        p.box((x,109.1),w,1.28,-9.625,4.54,concrete,finish='concrete')
    for j in range(4):
        p.box((42.3,108.21),16.57,1.764,-2.691+j*1.821,1.807,
              (173+7*(j%2),159+8*(j%2),134+6*(j%2)),finish='concrete')
        p.box((42.3,108.211),16.55,1.749,-.905+j*1.821,.033,cast)
    p.box((42.3,108.235),16.72,1.834,4.588,.224,cast,finish='concrete')
    p.box((49.32,108.258),3.88,1.67,-8.94,6.264,concrete,finish='concrete')
    p.box((44.999,108.688),2.13,.88,-5.09,2.407,concrete,finish='concrete')
    for x,w in [(38.316,1.436),(46.139,1.494)]:
        p.box((x,96.375),w,26.145,-9.88,6.245,concrete,finish='concrete')
    # Close the oblique portion where the underside of the bowl meets
    # the continuation of the tunnel, leaving one generous central bay.
    for x0,x1 in [(39.01084,39.464),(45.397,53.01478)]:
        p.face(strip((x1,portal_v(x1)),(x0,portal_v(x0)),-9.62,5.59),concrete,'concrete')
    p.face(strip(b,a,-5.26,1.482),cast,'concrete')
    p.box((45.833,81.214),.886,8.18,-9.65,5.67,concrete,finish='concrete')
    p.box((39.237,83.763),.467,1.59,-9.679,5.344,concrete,finish='concrete')
    p.box((42.138,95.36),7.24,26.65,-4.544,.484,concrete,finish='concrete')
    p.face(((39.01,-4.54,portal_v(39.01)),(45.61,-4.54,portal_v(45.61)),
            (45.61,-4.54,82.1),(39.01,-4.54,82.1)),concrete,'concrete')
    for i in range(7):
        v=84.19+i*3.94
        p.box((42.209,v),6.428,.133,-5.10,.101,iron)
        p.box((42.209,v),6.428,.132,-4.646,.093,iron)
        for j in range(10):
            x=39.02+j*.644
            y0,y1=(-5.066,-4.591) if j%2 else (-4.591,-5.066)
            p.tube((x,y0,v),(x+.644,y1,v),.043,iron,6,caps=False)
        for x in [39.22,45.206]:
            p.pole((x,v),tunnel_y(v),4.84,.179,cast,12,finish='concrete')
            p.box((x,v),.429,.481,-5.208,.16,iron)
            if i==6:
                continue
            p.box((x,v+1.92),.25,1.04,-5.19,.188,iron)
            p.box((x,v+1.92),.244,.99,-5.235,.137,(255,235,194),finish='lamp_glass')
            for y in [-8.544,-6.383]:
                p.box((x+(.154 if x>42 else -.154),v+1.92),.108,3.906,y,.011,iron)
        if i<6:
            p.box((42.206,v+1.96),.126,3.948,-4.901,.194,iron)
    for x in [40.255,40.412,44.076]:
        p.tube([x,-4.799,82.99],[x,-4.799,109.084],.055,iron)
    # The exterior approach railing follows the retaining wall.
    for side,sign in [(21.395,-1),(26.74,1)]:
        for v in range(143,195):
            w=min(194.3,v+1.)
            y,z=road(v),road(w)
            if (sign>0 and v<173) or (sign<0 and 154<=v<158):
                continue
            top=max(y+.132,np.interp(v,[143.,156.,166.,178.,194.3],[-3.654,-3.55,-3.743,-3.80,-2.953])) if sign<0 else y+.17
            end=max(z+.132,np.interp(w,[143.,156.,166.,178.,194.3],[-3.654,-3.55,-3.743,-3.80,-2.953])) if sign<0 else z+.17
            p.box((side+sign*.098,(v+w)/2),.238,w-v,min(y,z)-2.96,
                  max(top,end)-min(y,z)+2.96,concrete,finish='concrete')
            if sign<0 and 149<=v<179:
                if v%2:
                    p.pole((side+.09,v),y,1.03,.038,iron)
                for h in [.51,1.02]:
                    p.tube((side+.09,y+h,v),(side+.09,z+h,w),.032,iron,8,caps=False)
    for x,z in [(34.772,139.632),(35.019,129.95),(37.546,118.553)]:
        base=np.interp(z,[117.,127.3,141.],[-9.31,-9.29,-9.01])
        p.pole((x,z),base,.355,.178,iron,10,end_radius=.121)
        p.pole((x,z),base+.28,2.92,.066,iron,end_radius=.042)
        p.pole((x,z),base+3.126,.155,.104,iron,10,end_radius=.165)
        for k in range(6):
            end=np.linspace(-1.,1.,7)[k:k+2]
            r,s=.221*np.sqrt(np.maximum(.034,1.-end**2))
            p.pole((x,z),base+3.433+end[0]*.223,.0744,r,(229,223,197),10,
                   end_radius=s,caps=False,finish='lamp_glass')
    p.box((23.909,142.78),5.98,.49,-10.38,6.859,concrete,finish='concrete')
    p.box((26.762,148.77),.335,1.04,-9.01,4.96,concrete,finish='concrete')

def build(paving):
    p=Pieces(origin,axis)
    if paving:
        floor(p)
        drive(p)
        gate.pavers(p)
        flights(p,True)
    else:
        covered(p)
        gate.gate(p)
        gate.plaza(p)
        flights(p,False)
    for pos,n,ix,rgb,mat in p.finish():
        if mat['name']=='stadium stair':
            # Blend into the crossfall of the lane over the final flight.
            u,h,v=relative(pos).T
            h+=np.clip((u-17.75)/3.65,0.,1.)*(road(v)-road(156.3))
            pos=world(np.column_stack((u,h,v)))
        yield pos,n,ix,rgb,mat

def transplant(x,y,z,width):
    """Keep the hillside plantings clear of the exposed locker drive."""
    sel=np.nonzero((x>-815)&(x<-754)&(z>914)&(z<1024))[0]
    pts=relative(np.column_stack((x[sel],y[sel],z[sel])))
    u,_,v=pts.T
    for px,pv,qx,qv,h,scale in [(23.78,151.99,18.63,150.11,-2.75,1.),
                                (30.49,177.2,33.23,179.19,-8.58,.716)]:
        match=(np.abs(u-px)<.15)&(np.abs(v-pv)<.15)
        pts[match]=[qx,h,qv]
        width[sel[match]]*=scale
    # Plant the hawthorn and evergreen screen on the bank above the
    # curb. Near the bend the bank loses about 45 cm per metre.
    band=(u>36.3)&(u<39.7)&(v>132.)&(v<139.)
    u[band]=.91*(u[band]-36.3)+30.147
    pts[band,1]=-6.61-.488*(u[band]-30.147)+.018*(v[band]-136.)
    x[sel],y[sel],z[sel]=world(pts).T

def flights(p,paving):
    # An exploratory shortcut where the west flank of the grade is
    # obscured. Keep the longer continuous route via Nelson Road.
    z0,z1=154.68,157.92
    x0,x1=7.8,21.4
    start=-2.312
    stop=road((z0+z1)*.5)
    step=(start-stop)/30.
    tread=.365
    landing=(x1-x0-30*tread)/2.
    x=x0
    for j in range(3):
        flight=x
        y=start-10*j*step
        for i in range(10):
            if paving:
                p.face([(x,y,z0),(x,y,z1),(x+tread,y,z1),(x+tread,y,z0)],cast,'stadium stair')
                p.face(strip((x+tread,z1),(x+tread,z0),y-step,step),concrete,'stadium stair')
            else:
                for z in [z0,z1]:
                    h=np.interp(x,[7.8,12.5,17.9,21.4],[-2.184,-2.192,-2.766,-3.279])
                    p.box((x+tread*.5,z),tread,.235,y-.26,h-y+.26,concrete,finish='concrete')
                    p.box((x+tread*.5,z),tread,.301,h,.084,cast,finish='concrete')
                # A strip of inset aggregate at the leading edge.
                p.face(((x+.308,y+.006,z0+.193),(x+.308,y+.006,z1-.193),
                        (x+.344,y+.006,z1-.193),(x+.344,y+.006,z0+.193)),iron,'stadium stair')
            x+=tread
            y-=step
        if not paving:
            for z in [z0+.24,z1-.24]:
                first=y+1.016+10*step
                for h in [0.,-.447]:
                    p.tube((flight,first+h,z),(x,y+1.016+h,z),.034,iron)
                    if j<2:
                        p.tube((x,y+1.016+h,z),(x+landing,y+1.016+h,z),.034,iron)
                for a in [.16,1.84,3.52]:
                    p.pole((flight+a,z),first-1.218-a*step/tread,1.223,.033,iron)
        if j<2:
            if paving:
                p.face([(x,y,z0),(x,y,z1),(x+landing,y,z1),(x+landing,y,z0)],cast,'stadium stair')
            else:
                for z in [z0,z1]:
                    h=np.interp(x,[7.8,12.5,17.9,21.4],[-2.184,-2.192,-2.766,-3.279])
                    p.box((x+landing*.5,z),landing,.235,y-.26,h-y+.26,concrete,finish='concrete')
                    p.box((x+landing*.5,z),landing,.301,h,.084,cast,finish='concrete')
            x+=landing
    if not paving:
        p.box((21.31,154.392),.233,.734,-8.08,4.763,concrete,finish='concrete')
        # Flank the lower opening with cast end posts and a return rail.
        for z in [154.692,157.914]:
            p.box((21.4,z),.439,.409,-8.09,4.864,concrete,finish='concrete')
            p.pole((21.24,z),stop,.95,.044,iron)
