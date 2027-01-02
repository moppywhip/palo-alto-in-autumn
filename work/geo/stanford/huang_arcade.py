"""Huang's sunken court, doors and covered passage between the arcades."""
from math import cos, pi, sin

import numpy as np
from PIL import Image

from huang import (
    across, apron, arcade, base, bridge, concrete, deck, far, grade, layout,
    lip, metal, panel, portal, stone, toe, walk, wall)
from huang_garden import face, guard, trim
from pieces import along

copper = (108,66,47)
glass = (53,64,66)
shade = (114,101,82)
steel = (154,154,143)
canvas = (231,225,208)


def pavers():
    """Running bond in cream, buff and rose, with a narrow sanded joint."""
    rng = np.random.default_rng(475)
    i,j = np.mgrid[:512,:512]
    j = (j+32*(i//32%2))%512
    stones = rng.choice([183.,193.,195.,198.,207.,212.,216.],(16,8))
    tone = stones[i//32,j//64]+rng.normal(0.,4.1,i.shape)
    tone[(i%32==0)|(j%64==0)] *= .78
    tone[(i%32==1)|(j%64==1)] += 7.
    return Image.fromarray(np.uint8(np.stack((tone,tone-14.,tone-37.),axis=2)))


def paving(f,p):
    f.palette('pavers',pavers(),walk,.82)
    # Keep the last run level with the slab below the southern windows.
    for c,d,y,h in ((wall,261.43,base,base),(261.43,far,base,apron),(far,bridge,apron,apron)):
        f.print_face([(portal,y,c),(portal,h,d),(toe,h,d),(toe,y,c)],
                     'pavers',(c-wall)/4.48,0.,(d-wall)/4.48,(toe-portal)/4.48)
    # Slot drains parallel to the door sills.
    for a,b in ((241.14,250.6),(251.92,255.61)):
        x = -138.26
        panel(p,x,x+.126,a,b,base+.003,metal,trim)
        for offset in (.024,.063,.102):
            panel(p,x+offset,x+offset+.01,a,b,base+.005,(37,36,32),trim)
    panel(p,-147.4,-133.57,231.38,231.47,base+.004,metal,trim)


def windows(p,x,z,y,width,depth,sign=1):
    """Glazed double doors, sidelights and a recessed band of transoms."""
    p.box((x,z),width,depth,y,3.103,shade,finish='limestone')
    offset = z+sign*(depth*.5+.042)
    p.box((x,offset),width-.064,.059,y+.044,2.991,glass,finish='glass')
    for i in (-2,-1,0,1,2):
        p.box((x+i*(width-.1)*.25,offset+sign*.042),.086,.134,y,
              3.032,copper,finish='bronze')
    for h,t in ((.048,.166),(2.347,.13),(3.006,.124)):
        p.box((x,offset+sign*.056),width,.132,y+h,t,copper,finish='bronze')
    for s in (-1,1):
        xx = x+s*.138
        p.pole((xx,offset+sign*.226),y+.875,.521,.018,steel,8,finish=trim)
        for h in (.91,1.34):
            p.tube((xx,y+h,offset),(xx,y+h,offset+sign*.225),
                   .013,steel,6,caps=False,finish=trim)
    p.box((x,offset+sign*.136),width+.038,.375,y+3.143,.058,concrete,
          finish='concrete')


def north_wall(p):
    """Glazing under the north walk, then a louver behind the first tree."""
    ends = [portal,-136.,-126.,-116.,lip]
    for a,b in zip(ends,ends[1:]):
        p.face([(a,base,wall),(b,base,wall),(b,grade(b,wall),wall),
                (a,grade(a,wall),wall)],stone,'concrete')
    for j in range(3):
        windows(p,portal+2.46+4.73*j,wall+.074,base,3.717,.153)
    x = -131.395
    p.box((x,wall+.039),3.579,.096,base,3.054,(50,51,46),finish='metal')
    for i in range(25):
        y = base+.066+i*.119
        p.box((x,wall+.11),3.506,.071,y,.038,(77,74,64),finish=trim)
    for x in np.arange(portal+.09,-127.,2.372):
        face(p,x,wall+.005,x+.012,wall+.005,base+3.22,grade(x,wall)-.047,
             shade,trim)
    face(p,portal,wall+.012,-127.,wall+.012,base+3.761,base+3.779,shade,trim)


def link(p):
    """Upper gallery soffit, south rotunda entrance and opposing doors."""
    for x in (-193.704,-161.26,-147.935,-120.94):
        p.box((x,268.02),.481,5.697,13.529,.199,stone,finish='limestone')
        p.box((x,270.464),.489,.668,deck-.032,3.28,stone,finish='limestone')
        for z in (265.529,270.476):
            p.box((x,z),.509,.708,13.336,.201,concrete,finish='limestone')
    p.box((-154.45,267.91),13.65,5.851,13.61,.189,concrete,finish='concrete')
    p.box((-154.58,264.733),12.846,.445,deck-.045,3.41,copper,finish='bronze')
    for x in (-160.521,-148.702):
        p.box((x,261.956),.071,5.872,deck-.012,3.401,glass,finish='glass')
    for x in (-158.71,-154.62,-150.53):
        windows(p,x,264.963,deck,3.931,.12)
        p.pole((x,267.96),13.544,.068,.158,metal,8,finish=trim)
        p.pole((x,267.96),13.529,.029,.13,canvas,8,finish='gallery lamp_glass')
    windows(p,-154.75,270.639,deck,4.63,.13,-1)
    # Retaining plinth beside the low gallery and the narrow return stair.
    face(p,portal+.044,bridge,portal+.044,258.63,base-.048,deck,stone,'limestone')
    p.box((portal+.071,261.75),.054,4.976,apron+.129,3.18,glass,finish='glass')
    for i in range(5):
        p.box((portal+.116,259.27+i*1.24),.191,.071,apron+.08,3.28,copper,finish='bronze')
    for y in (apron+.092,apron+2.48,apron+3.30):
        p.box((portal+.107,261.75),.134,5.01,y,.085,copper,finish='bronze')
    p.face([(lip,base,bridge),(arcade,base,bridge),(arcade,deck,bridge),
            (lip,across(lip),bridge)],stone,'limestone')
    guard(p,(arcade,bridge+.084),(lip,bridge+.084),deck,across(lip))
    for i in range(6):
        a = portal+.59+i*(arcade-portal)/6
        guard(p,(a,265.264),(a+3.512,265.264),deck,deck)
    # Slab joints continue through the covered passage.
    for x in np.arange(-193.63,-121.,1.527):
        panel(p,x,x+.012,265.051,270.66,deck+.003,shade,trim)
    for z in (266.014,267.74,269.466):
        panel(p,-193.63,arcade,z,z+.012,deck+.002,shade,trim)


def court(f,p):
    paving(f,p)
    north_wall(p)
    link(p)


def chair(p,q,u):
    """Metal sling, kicked back legs and a rounded arm on each side."""
    r = np.array([u[1],-u[0]])
    def at(a,b,h):
        x,z = q+along(r,a,b)
        return x,base+h,z
    p.box(q,.448,.442,base+layout['height']-.036,.036,metal,r,'perforated table')
    for s in (-1,1):
        for t in (-1,1):
            p.tube(at(s*.233,t*.259,.004),at(s*.208,t*.148,.439),
                   .018,steel,6,caps=False)
        line = [at(s*.219,.135,.426),at(s*.234,.193,.628),
                at(s*.234,-.204,.633),at(s*.207,-.291,.861)]
        for a,b in zip(line,line[1:]):
            p.tube(a,b,.015,metal,6,caps=False,finish=trim)
    for a,b in ((-.209,0.),(0.,.209)):
        p.face([at(a,-.204,.49),at(b,-.204,.49),at(b,-.302+b*b,.88),
                at(a,-.302+a*a,.88)],metal,'perforated table')


def canopy(p,q,theta):
    x,z = q
    h = base+2.805
    p.pole(q,base+layout['tabletop'],2.132,.028,steel,8)
    def at(i,r,y):
        t = theta+i*pi/4.
        return x+r*cos(t),h+y,z+r*sin(t)
    for i in range(8):
        a,b = at(i,1.416,-.472),at(i+1,1.416,-.472)
        inner = at(i,.245,-.119),at(i+1,.245,-.119)
        p.face([inner[0],a,b,inner[1]],canvas,'canvas')
        p.face([at(i,.016,0),at(i,.321,-.093),at(i+1,.321,-.093),
                at(i+1,.016,0)],canvas,'canvas')
        p.face([a,b,at(i+1,1.412,-.513),at(i,1.412,-.513)],concrete,'canvas')
        p.tube((x,h-.059,z),a,.013,steel,6,caps=False,finish=trim)
        p.tube((x,h-.54,z),at(i,.712,-.279),.011,steel,5,caps=False,finish=trim)


def furnish(p):
    """Positions and headings are also consumed by the seated visitors."""
    for x,z,chairs in layout['tables']:
        q = np.array([x,z])
        y = base+layout['tabletop']
        p.pole(q,base,.06,.276,metal,12)
        p.pole(q,base+.057,layout['tabletop']-.069,.049,metal,8,caps=False)
        p.pole(q,y-.044,.044,.502,metal,20,finish='perforated table')
        for angle,_,_ in chairs:
            direction = np.array([cos(angle),sin(angle)])
            chair(p,q+layout['offset']*direction,-direction)
        canopy(p,q,chairs[0][0])
