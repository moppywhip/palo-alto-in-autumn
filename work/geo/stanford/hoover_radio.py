"""Listening station, Herbert Hoover Room.

The shelf runs across +x, with the visitor in front at +z. Two
independent chains of coils run from the transceiver to the headset
and the microphone. Radius 2.4 mm at the headphones.
"""
from math import pi, sin, cos
import numpy as np
from pieces import Pieces, strip

black = (34,32,30)
dark = (62,59,54)
silver = (181,175,160)
paper = (238,231,210)
sa = (152,149,139)
steel = 'gallery metal'


def station(room, table):
    frame = np.array([[0.,0.,-1.],[0.,1.,0.],[1.,0.,0.]])
    p = Pieces(room.origin+np.array(table)@room.axis,frame@room.axis)
    p.maps = room.maps
    def box(x,y,z,w,h,d,rgb):
        p.box((x,z),w,d,y,h,rgb,finish=steel)

    def wire(points,r=.0024,color=black,steps=6):
        for a,b in zip(points,points[1:]):
            p.tube(a,b,r,color,steps,caps=False,finish=steel)

    # Tilted meter panel with a visible case, screws, tuning knobs,
    # two windows and a second row of latching switches.
    def at(u,h,t):
        return (u,h*.843+t*.538+.049,-h*.538+t*.843)
    def key(u,h,w,d,t,c):
        p.face([at(u+i*w*.5,h+j*d*.5,t) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],c,steel)
    box(0,0,-.142,.347,.184,.111,dark)
    box(0,.049,-.039,.327,.062,.048,dark)
    for s in (-1,1):
        p.face([at(.173*s,.0,0),at(.173*s,.24,0),(.173*s,.247,-.203),
                (.173*s,.031,-.203)],dark,steel)
    key(0,.12,.347,.24,0,silver)
    key(0,.12,.325,.222,.002,paper)
    for s in (-1,1):
        for t in (.017,.221):
            p.tube(at(.151*s,t,.002),at(.151*s,t,.004),.0033,dark,7,finish=steel)
        u = .078*s
        key(u,.168,.116,.047,.004,black)
        key(u,.169,.109,.037,.005,(79,65,66))
        key(u,.169,.095,.024,.006,(57,46,49))
        for i in range(12):
            key(u+(i-5.5)*.008,.157,.0012,.004+.004*(i%4==0),.007,silver)
        x = .126*s
        p.tube(at(x,.098,.003),at(x,.098,.022),.01,dark,14,finish=steel)
        p.tube(at(x,.098,.022),at(x,.098,.024),.008,sa,14,finish=steel)
        p.tube(at(x,.099,.024),at(x+s*.005,.104,.024),.0012,black,6,finish=steel)
    for r in range(3):
        for i in range(5 if r else 3):
            u,h = (i-(2 if r else 1))*.034,.114-r*.032
            key(u,h,.023,.02,.006,black)
            key(u,h,.015,.013,.008,silver if i or r else (175,59,45))
    # Two upright books beside the controls.
    for u,key,c in [(-.49,'dissent',dark),(-.309,'news',(188,69,44))]:
        box(u,0,-.068,.151,.223,.023,c)
        p.print_face(strip((u-.074,-.054),(u+.074,-.054),.009,.105),key)
    # Desk microphone, a rounded open grille above the yoke.
    p.pole((.368,-.012),0,.014,.081,black,24,finish=steel)
    p.pole((.368,-.012),.012,.314,.009,dark,13,finish=steel)
    p.pole((.368,-.012),.283,.042,.019,black,14,finish=steel)
    box(.368,.321,-.012,.071,.151,.05,black)
    box(.368,.364,.015,.063,.103,.011,dark)
    for i in range(17):
        y=.366+i*.006
        wire([(.339,y,.021),(.351,y,.024),(.385,y,.024),(.397,y,.021)],.00098,sa)
    box(.368,.46,-.009,.112,.078,.049,black)
    p.print_face(strip((.314,.017),(.422,.017),.462,.072),'relay')
    wire([(.368,.321,-.024),(.391,.246,-.033),(.423,.141,-.034),
          (.436,.055,-.047),(.412,.013,-.121),(.204,.005,-.164),(.174,.053,-.047)])
    # Cords taper in screen space without alpha cut-outs. The spiral
    # follows the curve of the much larger loop resting on the desk.
    coil = []
    for t in np.linspace(0,1,202):
        u,v = .116-.358*t,.111+.05*sin(3*pi*t)-.043*cos(4*pi*t)
        a=t*(2*pi)*25
        coil.append((u,.014+.011*cos(a),v+.011*sin(a)))
    wire([at(.119,.051,.002),(.13,.063,.046)]+coil,steps=5)
    wire([(-.335+.099*cos(t),.023,.071+.099*sin(t)) for t in np.linspace(.045,pi*1.67,19)],
         .011,dark,7)
    for x,z in [(-.249,.085),(-.291,.011)]:
        for h,r,c in [(0,.034,black),(.018,.031,dark),(.031,.023,sa)]:
            p.pole((x,z),h,.018,r,c,14,finish=steel)
    yield from p.finish()
