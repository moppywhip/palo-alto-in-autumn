"""The covered approach from White Plaza and the arcades flanking Old Union."""
import numpy as np

from old_union_site import terrain, point, circle, iron, stone, bronze, trim
from pieces import along, strip


lit = 'gallery lamp_glass'
black = (43,40,36)
oak = (101,67,42)
ashlar = (202,178,141)
east = np.array([1.,0.])


def letter(p,q,d,row,width,y,height):
    a,b = q-.5*width*d,q+.5*width*d
    p.print_face(strip(a,b,y,height),'letters',0.,row*.125,1.,(row+1)*.125)


def panel(p,a,b,bottom,top,key,depth=.026):
    # Preserve the bars, recesses and handles of the measured door.
    a,b = np.array(a),np.array(b)
    d = (b-a)/np.linalg.norm(b-a)
    off = along(d,0.,depth)
    p.print_face(strip(a+off,b+off,bottom,top-bottom),'panes',
                 .003,key*.25+.003,.997,(key+1)*.25-.003)


def lantern(p,q,y):
    # Cast iron pedestal with two stepped rings and a square tapered lamp.
    p.box(q,.431,.431,y-.131,.208,ashlar,finish=stone)
    for h,r,s,k in ((.051,.183,.183,.073),(.117,.18,.115,.63),
                    (.734,.143,.143,.066),(.794,.126,.081,.091),
                    (.879,.068,.053,2.306),(3.18,.122,.086,.116)):
        p.pole(q,y+h,k,r,iron,10,end_radius=s,finish='iron')
    for h,r in ((.145,.193),(.703,.154),(.892,.112),(1.576,.077),
                (2.53,.069),(3.115,.132),(3.304,.137)):
        p.pole(q,y+h,.046,r,black,10,finish=bronze)
    for a in circle(10):
        p.tube(point(q+.168*a,y+.182),point(q+.119*a,y+.688),
               .01,iron,4,caps=False,finish=bronze)
    p.box(q,.817,.038,y+3.021,.044,iron,finish=bronze)
    for k in (-1.,1.):
        p.pole(q+east*k*.384,y+3.012,.104,.035,iron,6,finish=bronze)
    p.box(q,.362,.362,y+3.31,.075,iron,finish=bronze)
    p.pole(q,y+3.378,.509,.186,(238,207,149),4,end_radius=.281,finish=lit)
    for a in circle(4):
        p.tube(point(q+.192*a,y+3.37),point(q+.287*a,y+3.905),
               .022,black,5,caps=False,finish=bronze)
        p.tube(point(q+.141*a,y+3.37),point(q+.196*a,y+3.905),
               .008,iron,5,caps=False,finish=bronze)
    p.pole(q,y+3.884,.054,.333,black,4,finish=bronze)
    p.pole(q,y+3.935,.146,.315,iron,4,end_radius=.072,finish=bronze)
    p.pole(q,y+4.08,.11,.031,iron,6,end_radius=.059,finish=bronze)


def colonnade(p):
    # The timber posts are set forward of the stucco arcade. Each centre
    # comes from the survey. The line falls away 24 mm across White Plaza.
    d = np.array([.9999998,-.000628])
    q = np.array([-24.608,-30.22])
    pitch = 3.34358
    p.box(q+along(d,7*pitch),14*pitch+.23,.276,14.749,.188,oak,d,'wood')
    for i in range(15):
        a = q+along(d,pitch*i)
        y = terrain()(a)+.098
        p.box(a,.376,.376,y-.117,.324,ashlar,d,stone)
        p.box(a,.328,.328,y+.188,.081,(153,131,105),d,trim)
        p.box(a,.307,.307,14.478,.097,oak,d,'wood')
        p.box(a,.449,.354,14.575,.173,oak,d,'wood')
        for s in (-1.,1.):
            if 0<=i+s<=14:
                p.beam(point(a+along(d,.117*s),14.239),point(a+along(d,.673*s),14.778),
                       along(d,0.,1.),.124,.128,oak,'wood')
        if i==14:
            continue
        for j in range(5):
            b = a+along(d,(j+.5)*pitch/5.,-1.14)
            p.box(b,.071,2.974,14.861,.102,oak,d,'wood')
        if i%2==0 or i==7:
            b = a+along(d,.5*pitch,-1.093)
            p.pole(b,14.548,.378,.012,iron,6,finish=bronze)
            p.pole(b,14.512,.12,.177,iron,8,end_radius=.055,finish=bronze)
            p.pole(b,14.39,.124,.089,(211,176,117),8,end_radius=.119,finish=lit)
            p.pole(b,14.37,.027,.108,iron,8,finish=bronze)


def bulletin(p,q,d,y):
    # Cork panels under cover, with pinheads and differently tilted fliers.
    p.box(q,1.184,.093,y+.89,1.044,(91,64,48),d,'wood')
    p.run(q,d,1.081,y+.949,.927,'notices',.048)
    for s in (-1.,1.):
        p.box(q+along(d,.481*s),.081,.097,y-.091,1.044,oak,d,'wood')
    p.box(q,1.247,.175,y+1.929,.063,(76,58,43),d,'wood')


def clubhouse(p):
    # The Clubhouse door sits south of the centreline in the source scan.
    # Return the two handrails at the actual ends of its five risers.
    for z in (-48.63,-44.724):
        for u,y in ((-24.497,11.18),(-23.51,11.18),(-22.422,10.73)):
            p.pole((u,z),y-.145,1.027,.026,iron,6,finish='iron')
        for v in (0.,-.346):
            for a,b in (((-24.497,12.059,z),(-23.51,12.059,z)),
                        ((-23.51,12.059,z),(-22.422,11.614,z))):
                p.tube(np.add(a,(0,v,0)),np.add(b,(0,v,0)),.029,iron,7,finish=bronze)
    for i in range(4):
        p.box((-23.49+.3*i,-46.672),.046,4.307,11.18-.117*i,.007,
              (142,114,83),finish=trim)
    letter(p,(-24.651,-50.51),np.array([0.,-1.]),1,1.423,12.559,.171)
    letter(p,(22.317,-46.025),np.array([0.,1.]),2,1.133,12.937,.184)
    panel(p,(-24.997,-44.817),(-25.007,-48.582),11.246,13.013,0,.019)


def court(p):
    colonnade(p)
    clubhouse(p)
    letter(p,(-8.816,-76.352),east,0,1.048,13.815,.141)
    panel(p,(-6.274,-77.684),(-3.63,-77.686),11.203,13.21,0,.042)
    panel(p,(-1.382,-77.797),(1.341,-77.799),11.202,13.971,0,.046)
    panel(p,(3.603,-77.688),(6.258,-77.692),11.202,13.222,0,.042)
    for q in (np.array([-5.37,-72.18]),np.array([5.667,-72.175])):
        y = terrain()(q)+.058
        lantern(p,q,y)
        # Short pale aggregate bins either side of the entrance.
        a = q+np.array([np.sign(q[0])*.628,-.717])
        h = terrain()(a)+.058
        p.pole(a,h-.064,1.036,.301,(179,163,137),10,finish=stone)
        p.pole(a,h+.969,.057,.275,iron,10,finish=bronze)
        p.pole(a,h+1.024,.004,.176,(26,24,23),10,finish=trim)
    for x in (-17.921,15.517):
        q = np.array([x,-32.493])
        bulletin(p,q,east,terrain()(q)+.098)
