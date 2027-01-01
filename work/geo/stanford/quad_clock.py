"""The open dial and ironwork on the Lasuen Mall face of the Quad."""
from math import pi, cos, sin

import numpy as np

from court_carving import moulding
from memorial import anchor, axes
from pieces import Pieces


iron=(68,50,36)
aged=(105,81,49)
bright=(245,211,139)
metal='gallery metal'


def rim(p,r,width,front,back,tone):
    n=104
    a=np.linspace(0.,2.*pi,n+1)
    loops=[]
    for radius,h in [(r-width,back),(r,back),(r,front),(r-width,front)]:
        loops.append(np.column_stack((radius*np.cos(a),radius*np.sin(a),np.full(n+1,h))))
    for i in range(len(loops)):
        lo,hi=loops[i-1],loops[i]
        for j in range(n):
            p.face((lo[j],lo[j+1],hi[j+1],hi[j]),tone,metal)


def dial():
    # The axis of this portal is a little north of the paving centre.
    origin=anchor+np.array([95.389,19.273,66.83])@axes
    p=Pieces(origin,axes[[2,1,0]])
    for radius in (1.076,1.398):
        rim(p,radius,.049,.063,-.056,iron)
        rim(p,radius-.009,.024,.084,.061,aged)

    def radial(a,r,t,z):
        return np.array([sin(a)*r+cos(a)*t,cos(a)*r-sin(a)*t,z])

    for i,label in enumerate(('XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI')):
        a=i*pi/6
        def mark(t,r,tt,rr):
            p.tube(radial(a,r,t,.018),radial(a,rr,tt,.018),.022,iron,8,finish=metal)
        for j,letter in enumerate(label):
            x=(j-.5*(len(label)-1))*.167
            if letter=='I':
                mark(x,1.06,x,1.371)
            else:
                mark(x-.067,1.371,x+.06 if letter=='X' else x,1.065)
                mark(x+.067,1.371,x-.06 if letter=='X' else x,1.065)
        if i%3==0:
            p.tube(radial(a,1.32,0.,.01),radial(a,1.32,0.,-.414),.035,iron,10,finish=metal)
        for j in range(1,5):
            t=a+j*pi/30.
            p.tube(radial(t,1.295,0.,.039),radial(t,1.369,0.,.039),.011,aged,6,finish=metal)

    # The game has lighting presets. Match the photographed afternoon
    # position, with a separate hub, blade and counterweight per hand.
    p.tube([0,0,-.48],[0,0,.221],.091,iron,24,finish=metal)
    for a,r,z,w in [((2.+19./60.)*pi/6.,.788,.121,.061),(19.*pi/30.,1.041,.175,.042)]:
        p.tube(radial(a,-.296,0.,z),radial(a,r*.67,0.,z),w,bright,10,w*.672,finish=metal)
        p.tube(radial(a,r*.627,0.,z),radial(a,r,0.,z),w*1.78,bright,12,.008,finish=metal)
        p.tube(radial(a,-.163,0.,z),radial(a,-.339,0.,z),w*.83,bright,8,w*1.43,finish=metal)
    p.tube([0.,0.,.214],[0.,0.,.265],.082,bright,24,.061,finish=metal)
    yield from p.finish()


def frieze():
    # The small carved courses pass behind the lower edge of the dial.
    p=Pieces(anchor+np.array([95.341,17.334,66.83])@axes,axes[[2,1,0]])
    p.maps['lower']=moulding('eggs')
    p.maps['upper']=moulding('acanthus')
    for y,h,z,rgb in [(-.094,.081,.044,(194,157,111)),(-.016,.192,.004,(177,141,94)),
                      (.166,.063,.087,(200,169,109))]:
        p.box([0.,z-.11],11.984,.22,y,h,rgb,finish='gallery carving')
    for key,y,h,z,repeat in [('lower',-.012,.083,.0134,143.),('upper',.071,.105,.014,49.)]:
        p.print_face([(-5.98,y,z),(5.98,y,z),(5.98,y+h,z),(-5.98,y+h,z)],key,right=repeat)
    yield from p.finish()


def gateway():
    yield from frieze()
    yield from dial()
    p=Pieces(anchor,axes*np.array([[1.],[1.],[-1.]]))
    for i in (-3,-1,1,3):
        here=[95.678,-66.83-i*.99]
        ground=7.003+i*.005
        y=ground-.047
        for end,r,c in [(.022,.098,(99,96,89)),(.681,.048,(47,48,41)),
                        (.733,.048,(232,225,204)),(.786,.048,(49,51,43)),
                        (.814,.046,(171,155,121))]:
            p.pole(here,y,ground+end-y,r,c,14,caps=False)
            y=ground+end
        p.pole(here,y,.019,.046,(143,135,112),14,.01)
    yield from p.finish()
