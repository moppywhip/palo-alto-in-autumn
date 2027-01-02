"""Retain the curved lecture hall and the upper panels over the gallery."""
import numpy as np
from PIL import Image

import coda
from green_library import trim_wall
import hewlett as h
from pieces import along, strip, typeset, unit
from quad_openings import split

focus = np.array([-62.484,129.105])
radius = 31.379
# The roof rim projects 2.52 m beyond the base of the wall at the Quad.
setback = 2.52
angle = np.deg2rad(41.25)
radial = np.array([-np.sin(angle),-np.cos(angle)])
north = np.array([-1.,0.])
east = np.array([0.,-1.])
main = np.array([-61.758,101.23])
# Entrance centre at the outer face, across, sill, width, head height.
plaza = (focus+(radius-setback)*radial,np.array([-np.cos(angle),np.sin(angle)]),h.base,2.946,3.02)
entrance = (main-(0.,1.112),north,h.base,2.812,2.904)
court = (np.array([-52.39,114.29]),north,h.base,3.308,3.098)
gallery = (np.array([-59.16,105.23]),east,h.upper,2.37,3.972)
rear = (np.array([-87.784,133.175]),east,h.upper,1.78,3.18)
openings = (entrance,plaza,court,gallery,rear)
# One narrow light extends almost to the roof of the court wall.
slot = (np.array([-47.27,114.25]),north,13.49,.827,5.465)


def shell(v,ix):
    """Move the foot of the arc inwards, keeping the surveyed roof rim.

    Split where the upright ground floor meets the sloping upper panels.
    Cut in both directions to preserve the sign, glass, mullions and the
    reveal depths on either side of the joint. The two towers stay put.
    """
    x,_,z = coda.local(v['p']).T
    r = np.hypot(x-focus[0],z-focus[1])
    arc = (x< -58.97)&(z<128.58)&(r>29.74)
    if not arc.any():
        return v,ix
    d = v['p'][ix,1]-h.upper
    cross = arc[ix].any(1)&(d.min(1)<0.)&(d.max(1)>0.)
    if cross.any():
        parts = []
        for side in (d,-d):
            split(v,ix,cross,parts,[side])
        added = np.concatenate(parts)
        more = np.arange(len(v),len(v)+len(added),dtype=ix.dtype).reshape(-1,3)
        v,ix = np.concatenate((v,added)),np.vstack((ix[~cross],more))
    q = coda.local(v['p'])
    x,z = q[:,::2].T
    r = np.hypot(x-focus[0],z-focus[1])
    arc = (x< -58.97)&(z<128.58)&(r>29.74)
    y = v['p'][arc,1]
    rim = 20.70
    pitch = setback/(rim-h.upper)
    inset = np.clip((rim-y)*pitch,0.,setback)/radius
    offset = (focus-q[arc,::2])@h.axis[::2,::2]
    v['p'][arc,::2] += offset*inset[:,None]
    # Projected sandstone uses the horizontal normal to orient the
    # coursing. Share one normal across each tilted facet, including
    # both edges, or the mortar stretches around the window reveals.
    heights = v['p'][ix,1]
    tilt = (arc[ix].all(1)&(heights.min(1)>h.upper-.001)&
            (heights.max(1)>h.upper+.001)&(heights.min(1)<rim))
    if tilt.any():
        upper = v[ix[tilt]].copy()
        a,b,c = upper['p'].transpose(1,0,2).astype(float)
        n = unit(np.cross(b-a,c-a))
        n[(n*upper['n'][:,0,:3]).sum(1)<0.] *= -1.
        upper['n'][:,:,:3] = np.rint(126.*n[:,None,:])
        ix = ix.copy()
        ix[tilt] = np.arange(len(v),len(v)+upper.size,dtype=ix.dtype).reshape(-1,3)
        v = np.concatenate((v,upper.ravel()))
    return v,ix


def refit(name,v,ix):
    if name=='ph_label_hewlett':
        # Centre the original cut letters just proud of the new lintel.
        x = coda.local(v['p'])[:,0]
        v['p'][:,::2] = h.city(np.column_stack((main[0]+x-(x.min()+x.max())*.5,
                                               np.full_like(x,100.215))))
        return v,ix
    if name in ('ph_dark_rail','ph_hewlett_precast_stair','ph_hewlett_concrete_reveal'):
        return v,ix[:0]
    if name=='ph_pale_panel':
        x,_,z = coda.local(v['p']).T
        y = v['p'][:,1]
        # Each old flight consists of solid boxes reaching all the way
        # down. Keep the narrow plates belonging to the elevator towers.
        old = (((x> -88.)&(x< -80.)&(z>132.70)&(z<135.10)&(y<11.49))|
               ((x> -55.)&(x< -52.4)&(z>104.41)&(z<113.91)&(y<12.36))|
               ((x> -91.1)&(x< -87.5)&(z>132.66)&(z<135.42)&(y>11.19)&(y<11.47))|
               ((x> -59.30)&(x< -52.5)&(z>102.88)&(z<105.25)&(y>11.98)&(y<12.27)))
        ix = ix[~old[ix].all(1)]
    # Separate the two elevator shafts from the coarser footprint that
    # was covering the pale faces and one of the narrow vertical windows.
    # Pull the masonry and its own joints, coping and roof back together.
    if name in ('ph_sandstone','ph_panel_joint','ph_plinth','ph_pale_panel','ph_roof_gravel'):
        x,_,z = coda.local(v['p']).T
        entry = (x> -59.3)&(x< -56.12)&(z>99.73)&(z<103.67)
        v['p'][entry&(x> -56.48)] -= .808*h.axis[0]
        v['p'][entry&(z<100.04)] += .314*h.axis[2]
        back = (x> -91.7)&(x< -87.56)&(z>135.4)&(z<136.2)
        v['p'][back] -= 1.66*h.axis[2]
    v,ix = shell(v,ix)
    for q,across,y,w,head in (*openings,slot):
        uv = coda.local(v['p'])[:,::2]-q
        side,depth = np.einsum('ij,kj->ki',uv,(across,along(across,0.,1.)))
        space = np.column_stack((side,v['p'][:,1],depth))
        v,ix = trim_wall(v,ix,np.ones(len(ix),bool),space,
                         ((-.5*w,y-.005,-1.29),(.5*w,y+head,.24)))
    return v,ix


glass = (59,77,84)
jamb = (136,132,122)
metal = (162,161,148)
panel = (202,194,175)
ink = (56,58,55)
stone = 'cast concrete'


def portal(p,f,opening):
    q,across,y,width,head = opening
    def at(u,d=0.):
        return q+along(across,u,d)

    a = .5*width
    # The two narrow reveals flank automatic pairs with a short canopy.
    for sign in (-1,1):
        side = sign*a
        p.face(strip(at(side,-1.22),at(side,.02),y,head),jamb,stone)
        p.box(at(side,.015),.13,.19,y,head,panel,across,stone)
    p.box(at(0.,-.536),width+.16,1.36,y+head-.084,.14,panel,across,stone)
    f.face(strip(at(-a,-1.112),at(a,-1.112),y,head),glass,'glass')
    half = min(.926,a-.07)
    for u in (-a,-half,0.,half,a):
        f.box(at(u,-1.07),.069,.107,y,head,metal,across,'metal')
    for high,depth in ((.136,.272),(2.18,.118),(head-.121,.089)):
        f.box(at(0.,-1.07),width,.116,y+high-depth/2,depth,metal,across,'metal')
    for sign in (-1,1):
        for d in (.096,.558):
            f.box(at(sign*.132,-.998),.043,.14,y+.828+d,.033,ink,across,h.fine)
        f.box(at(sign*.132,-.941),.043,.044,y+.894,.534,ink,across,h.fine)
    f.box(at(a-.024,-.34),.063,.171,y+.883,.192,metal,across,h.fine)
    f.box(at(a-.055,-.34),.014,.111,y+.918,.128,(50,83,116),across,h.fine)


def shafts(f):
    """Square joints meet the original vertical strips on the shafts."""
    for x,z,y in ((-56.52,103.67,20.75),(-88.68,134.92,16.8)):
        front = np.array([x,z])
        width = np.array([3.,-.02])
        depth = np.array([.03,3.6])
        for side,across in ((front,width),(front-width,depth),
                            (front-width-depth,-width),(front-depth,-depth)):
            a,b = side-across,side
            normal = along((b-a)/np.linalg.norm(across),0.,.016)
            f.face(strip(a+normal,b+normal,h.base,.494),jamb,h.fine)
            for v in np.arange(h.base+.49,y-.08,.711):
                # East face has a tall inset light, starting in the
                # last storey. Stop the horizontal joint at its reveals.
                window = across[1]<-3. and v>y-4.3
                gaps = ((0.,.409),(.591,1.)) if window else ((0.,1.),)
                for start,stop in gaps:
                    f.face(strip(a+normal+start*across,a+normal+stop*across,v,.019),
                           (146,138,124),h.fine)


def service(p,f):
    """The rear landing spans a pair of doors set back from the stair."""
    x,z,y = -86.37,133.96,h.base
    top = h.upper-y-.24
    # Keep the door and its jambs at the outer face under the stair.
    # Recessing the whole porch would leave two candidate floor levels
    # for the same point on the upper gallery.
    for side in (-1,1):
        p.box((x+side*1.334,z+.019),.24,.188,y,top,panel,finish=stone)
        f.box((x+side*.586,z+.079),1.148,.028,y+.08,2.19,(73,79,74),finish=stone)
        f.box((x+side*.48,z+.117),.735,.062,y+.927,.062,metal,finish=h.fine)
    p.box((x,z-.12),2.94,.24,y,top,ink,finish=stone)
    for hx in (-1.169,0.,1.169):
        f.box((x+hx,z+.097),.054,.075,y,2.51,jamb,finish=h.fine)
    f.box((x,z+.097),2.4,.075,y+2.294,.069,jamb,finish=h.fine)
    f.box((x,z+.05),2.62,.128,y+2.54,top-2.54,jamb,finish=stone)


def parking(f):
    from green_library_garden import bicycle, hoop

    for x,t,paint in ((-47.39,-1.,(55,72,78)),(-46.07,1.,(128,62,49))):
        q = np.array([x,112.76])
        hoop(f,q,(0.,1.),h.base)
        bicycle(f,q+(.162,.052),(.051,.9987*t),h.base,paint,t>0.)
    for x,tint in ((-50.14,(60,67,59)),(-49.55,(54,60,60)),(-48.96,(46,66,78))):
        f.box((x,113.74),.518,.586,h.base,.883,tint,finish='metal')
        f.box((x,113.74),.56,.62,h.base+.881,.091,ink,finish='metal')
        f.box((x,113.44),.337,.033,h.base+.744,.103,(25,32,34),finish=h.fine)
        f.box((x,113.44),.173,.033,h.base+.462,.163,panel,finish=h.fine)


def fittings(p,f):
    for opening in openings:
        portal(p,f,opening)
    shafts(f)
    service(p,f)
    parking(f)
    q,u,y,w,height = slot
    f.box(q+(0.,.282),w,.066,y,height,(72,88,101),finish='glass')
    for i in (-1,1):
        f.box(q+(i*w*.5,.126),.058,.328,y,height,metal,finish='metal')
        f.box(q+(0.,.126),w,.328,y+(.5+i*.5)*height-.032,.064,metal,finish='metal')
    art = Image.new('RGB',(1008,90),panel)
    typeset(art,'HEWLETT TEACHING CENTER',(66,26,881,37),ink,spacing=77)
    f.palette('hewlett',art,stone)
    # Leave both ends of the inscription clear of the stair cheek.
    f.box(court[0],3.524,.267,h.base+3.15,.408,panel,north,stone)
    f.run(court[0],north,3.518,h.base+3.151,.405,'hewlett',.142)
    # The cast gallery edge is lit by small round wall washers.
    for z in (106.48,109.41,112.35):
        for y in (h.upper+.252,h.upper+1.542):
            f.tube((-59.22,y,z),(-58.96,y,z),.112,ink,9,finish=h.fine)
            f.tube((-58.97,y,z),(-58.93,y,z),.09,(237,222,184),9,finish='gallery lamp_glass')
    # Two hooded lamps face the lower rear flight across its landing.
    for x,z in ((-84.24,132.51),(-81.08,132.38)):
        y = h.upper+1.32
        f.box((x,z+.062),.101,.184,y,.33,ink,finish=h.fine)
        f.tube((x,y+.147,z+.17),(x,y+.385,z+.17),.051,(219,207,178),9,
               end_radius=.083,finish='gallery lamp_glass')
        f.tube((x,y+.381,z+.17),(x,y+.445,z+.17),.105,ink,9,end_radius=.057,finish=h.fine)
