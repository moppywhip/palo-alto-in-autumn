"""Exterior fittings, benches and planting on the Spilker side of SEQ."""
from math import cos, sin

import numpy as np
from PIL import Image

import coda
from pieces import along, typeset
from spilker import axis, city, deck, east, end, fine, front, grade, layout, origin, skew, turn

base = layout['base']
wood = (148,91,58)
cedar = (168,109,69)
earth = (131,104,78)
stone = (220,208,183)
soil = [(-180.17,199.24),(-175.54,199.24)]
bed = (-178.02,192.98)
direction = (1.,-skew)
bronze = (103,51,40)
dark = (79,45,38)
glass = (73,95,102)
metal = (133,130,117)
base_stone = (175,163,145)
trim = (232,218,194)


def station(x,line):
    return np.array([x,line-skew*(x+195.)])


def doors(p,x):
    """Red-bronze doors, paired sidelights and transom behind the arches."""
    def panel(a,w,b,h,d,color=bronze,finish='bronze'):
        p.box(station(x+a,182.55+d),w,.061,deck+b,h,color,direction,finish)

    panel(0.,3.60,0.,3.53,.0,glass,'glass')
    for offset in (-1.76,-1.073,0.,1.073,1.76):
        panel(offset,.104,0.,3.55,.077)
    for y,h in ((0.,.088),(2.593,.182),(3.48,.103)):
        panel(0.,3.62,y,h,.086)
    for sign in (-1,1):
        panel(sign*.534,1.05,.017,.19,.112)
        panel(sign*.067,.057,0.,2.638,.138,dark)
        panel(sign*.149,.034,.83,.537,.243,metal,fine)
        for y in (.843,1.35):
            p.box(station(x+.148*sign,182.72),.032,.164,deck+y,.029,
                  metal,direction,fine)
    panel(1.971,.13,.973,.173,.082,dark,fine)
    panel(1.971,.09,1.003,.107,.109,(181,175,159),fine)


def inscriptions(p):
    image = Image.new('RGB',(1024,136),stone)
    typeset(image,'JAMES & ANNA MARIE SPILKER',(95,11,834,52),dark,spacing=7)
    typeset(image,'ENGINEERING & APPLIED SCIENCES BUILDING',
            (13,78,998,39),dark,spacing=6)
    p.palette('spilker title',image,'gallery print')
    p.run(station(-152.756,190.235),direction,3.94,14.868,.523,'spilker title')
    number = Image.new('RGB',(128,64),stone)
    typeset(number,'348',(12,7,104,49),dark)
    p.palette('spilker address',number,'gallery print')
    p.run(station(-152.756,190.239),direction,.361,13.857,.18,'spilker address')


def end_arch(p,x,sign):
    """The two outer transverse arches, one on each end of the extension."""
    inner = x+sign*.674
    a,b = 185.508-skew*(x+195.),189.534-skew*(x+195.)
    plinth = grade(x,a)-.034
    center = ((x+inner)*.5,a-.31)
    p.box(center,.674,.62,plinth,15.39-plinth,stone,finish='limestone')
    p.box(center,.69,.647,plinth,.938,base_stone,finish='limestone')
    u = np.linspace(-1.,1.,17)
    z = np.linspace(a,b,17)
    y = 13.62+.947*(1.-u*u)
    for c,d,h,k in zip(z,z[1:],y,y[1:]):
        for edge in (x,inner):
            p.face([(edge,h,c),(edge,k,d),(edge,15.4,d),(edge,15.4,c)],stone,'limestone')
        p.face([(x,h,c),(inner,h,c),(inner,k,d),(x,k,d)],base_stone,'limestone')
        edge = x-sign*.024
        p.face([(edge,h,c),(edge,k,d),(edge,k+.214,d),(edge,h+.214,c)],
               trim,'limestone')


def arcade(p):
    p.box(station(-155.96,187.863),78.986,4.764,15.39,.34,stone,direction,'limestone')
    end_arch(p,-195.445,1)
    end_arch(p,-116.462,-1)
    p.box((-116.822,182.333),.705,.497,8.967,1.23,base_stone,finish='limestone')
    # The red door pairs share one entrance. Beyond them the sloped
    # path reveals progressively taller bases below the window sills.
    for i in range(15):
        x = -193.078+4.7449*i
        if i in (8,9):
            doors(p,x)
        else:
            wall = grade(x,182.36)-.145
            p.box(station(x,182.471),4.7449,.162,wall,10.984-wall,stone,
                  direction,'limestone')
            p.box(station(x,182.493),3.618,.277,10.964,.092,base_stone,
                  direction,'limestone')
        # Shallow reveals across the underside of the projecting slab.
        p.box(station(x-2.37,187.499),.017,3.943,15.384,.01,base_stone,direction,fine)
        q = station(x,187.447)
        p.pole(q,15.353,.046,.145,dark,10,finish=fine)
        p.pole(q,15.341,.013,.115,(255,231,183),10,finish='gallery lamp_glass')
    inscriptions(p)


def bikes():
    """Pair parked along the sill east of the main doors."""
    from green_library_garden import bicycle
    from green_library_site import Library
    p = Library()
    p.origin,p.axis = origin,axis
    for i,(x,heading,color) in enumerate((
            (-146.437,.049,(71,85,85)),(-144.469,3.083,(112,48,45)))):
        q = station(x,182.971)
        bicycle(p,q,(cos(heading),sin(heading)),grade(*q),color,i==0)
    yield from p.finish()


def bench(p,x,z,angle):
    """Timber garden bench with open arms and a separate slatted back."""
    center = np.array([x,z])
    right = (sin(angle),-cos(angle))
    y = base+layout['height']

    def timber(a,b,w,d,low,h,color=wood):
        p.box(center+along(right,a,b),w,d,low,h,color,right,'wood')

    for i in range(7):
        timber(0.,(i-3)*.074,1.818,.067,y-.041,.041,cedar if i%3 else wood)
    for a in (-.937,.937):
        timber(a,.217,.072,.068,base-.014,.658)
        timber(a,-.236,.072,.068,base-.014,.948)
        timber(a,.015,.089,.636,base+.626,.054,cedar)
        timber(a,0.,.069,.419,base+.197,.064)
    for z0 in (-.218,.183):
        timber(0.,z0,1.82,.07,y-.132,.091)
    for x0 in np.linspace(-.845,.845,21):
        timber(x0,-.237,.053,.049,y,.414,cedar)
    timber(0.,-.242,1.83,.078,y+.391,.087)


def furnish(p):
    for x,z,angle,_,_ in layout['benches']:
        bench(p,x,z,angle)
    for x,z in soil:
        p.box((x,z),1.49,1.66,base-.022,.035,earth,finish='earth')
        for sign in (-1,1):
            p.box((x+sign*.746,z),.034,1.70,base,.024,metal,finish=fine)
            p.box((x,z+sign*.842),1.49,.034,base,.024,metal,finish=fine)
        p.pole((x+.986,z-.747),base,.017,.134,base_stone,12,finish=fine)
        p.pole((x+.986,z-.747),base+.017,.004,.109,(104,95,79),12,finish=fine)
    # The narrow planting bed and plaza luminaire behind the two wells.
    p.box(bed,10.16,2.092,base-.024,.045,earth,finish='earth')
    post = (-177.81,195.93)
    iron = (64,66,62)
    for h,w,r,c in ((-.017,.086,.136,iron),(.069,.375,.071,iron),
                    (.444,2.897,.048,iron),(3.341,.071,.162,iron),
                    (3.412,.259,.163,(233,220,175)),(3.671,.041,.421,iron),
                    (3.712,.043,.315,iron),(3.755,.042,.168,iron)):
        p.pole(post,base+h,w,r,c,16,finish=fine)


def planting(plant,keys,models,bounds):
    """Replant the two small wells and match the sloping lawn."""
    a,b,c,d = bounds
    focus = city([-151.,202.])
    if a>focus[0]+42. or b>focus[1]+47. or c<focus[0]-42. or d<focus[1]-47.:
        return plant
    near = np.flatnonzero((abs(plant[:,0]-focus[0])<42.)&(abs(plant[:,2]-focus[1])<47.))
    x,_,z = coda.local(plant[near,:3]).T
    lawn = (x>turn)&(x<east)&(z>front)&(z<end)
    plant[near[lawn],1] = grade(x[lawn],z[lawn])-.021
    # The vine row belongs in the upper planters. Correct the inventory
    # roots at street level which obstruct the doors beneath the terraces.
    vine = (x> -156.)&(x< -126.)&(z>185.32)&(z<185.52)&(plant[near,7]==keys['vine_0'])
    # The inventory marks a mature oak through the eastern bench.
    # The two much smaller trees stand in the paving in front of it.
    old = (abs(x+172.27)<.29)&(abs(z-199.16)<.29)
    keep = np.ones(len(plant),bool)
    verge = (x> -121.)&(x< -114.)&(z>184.25)&(z<185.27)
    keep[near[old|verge|vine]] = False
    extra = []
    # Two trellis runs flanking the central glazing. Anchor the vines to
    # the 2 m trays in the original building, clear of the door heads.
    boxes = [-194.15+4.90*i for i in range(8)]+[-144.15+4.90*i for i in range(4)]
    for i,x in enumerate(boxes):
        X,Z = city(station(x,189.31))
        if not (a<=X<c and b<=Z<d):
            continue
        key = keys['vine_0']
        _,h,w,_ = models[key]
        r = (.86+.09*(i%3))/w
        extra.append((X,16.104,Z,3.31/h,axis[0,0]*r,axis[0,2]*r,.94,key))
    for j,sign in enumerate((-1,1)):
        for i in range(14):
            X,Z = city([bed[0]+(i-6.5)*.696+sign*.115,bed[1]+sign*.434])
            if a<=X<c and b<=Z<d:
                key = keys['india_hawthorn_'+str((i+j)%3)]
                _,h,w,_ = models[key]
                t = i*2.15+j*.913
                r = .678/w
                extra.append((X,base-.033,Z,(.61+.104*sin(t))/h,cos(t)*r,sin(t)*r,.93,key))
    for i,pt in enumerate(soil):
        X,Z = city(pt)
        if not (a<=X<c and b<=Z<d):
            continue
        key = keys['young_tree_'+str(i)]
        _,h,w,_ = models[key]
        t = .42+2.15*i
        r = (1.92-.24*i)/w
        extra.append((X,base-.043,Z,(4.82-.43*i)/h,cos(t)*r,sin(t)*r,.96,key))
    if not extra:
        return plant[keep]
    return np.concatenate((plant[keep],np.array(extra,dtype=plant.dtype)))
