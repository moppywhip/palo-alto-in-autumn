"""The aluminum chairs in front of the arch and the Packard lawn seat wall."""
from math import cos,sin,pi
import numpy as np

from pieces import along
import packard as k
from varian_court import laptop
from coda_cafe import cup

frame = (190,186,171)
mesh = (210,204,186)
alloy = (153,151,142)
shadow = (87,85,80)
stone = (174,153,132)
edge = (190,172,149)
fine = 'gallery metal'
grille = 'perforated table'


def chair(p,centre,face):
    """A raked mesh back enclosed by a round tubular frame."""
    u = [face[1],-face[0]]
    y = k.layout['height']
    def at(a,b,h):
        x,z = centre+along(u,a,b)
        return x,k.cafe+h,z

    def tube(a,b,r=.014):
        p.tube(a,b,r,frame,6,caps=False,finish=fine)

    p.box(centre,.433,.441,k.cafe+y-.032,.032,mesh,u,grille)
    for s in (-1,1):
        a,b = s*.217,s*.232
        tube(at(b,-.249,.013),at(a,-.182,y),.019)
        tube(at(b,.241,.013),at(a,.152,y),.019)
        side = [at(a,.131,y),at(b,.138,.636),at(b,.112,.676),
                at(b,-.207,.676),at(a,-.266,.731)]
        for left,right in zip(side,side[1:]):
            tube(left,right)
    for i in range(8):
        def span(t):
            a,h = .215*cos(t),.738+.183*sin(t)
            return at(a,-.202,y+.018),at(a,-.313+1.08*a*a,h)
        a,b = span(i*pi/8)
        c,d = span((i+1)*pi/8)
        tube(b,d,.017)
        p.face((a,b,d,c),mesh,grille)


def retaining_wall(p):
    wall = k.wall
    y = wall['base']+wall['height']
    a,b = wall['start'],wall['end']
    z = wall['center']
    d = wall['depth']
    # At the tables the paving rises to meet the wall. Finish the
    # last few centimetres with a flared coping so the back aisle
    # can turn into the chair bays without a sudden drop.
    rear,front = z-d*.5,z+d*.5
    joints = np.unique(np.r_[np.linspace(a,b,13),-123.47,-121.06])
    for x,r in zip(joints,joints[1:]):
        lo,hi = np.interp([x,r],[-123.47,-121.06],[k.cafe,y])
        top = [(x,y,rear),(x,lo,front),(r,hi,front),(r,y,rear)]
        p.face(top,edge,'dressed stone')
        for i in (1,3):
            u,v = top[i],top[(i+1)%4]
            p.face([u,v,(v[0],6.16,v[2]),(u[0],6.16,u[2])],stone,'dressed stone')
        p.box((x,z),.007,d+.003,6.26,lo-6.26,shadow,finish=fine)
    for x,h in ((a,k.cafe),(b,y)):
        p.face([(x,6.16,rear),(x,y,rear),(x,h,front),(x,6.16,front)],stone,'dressed stone')


def furnish(p):
    retaining_wall(p)
    for i,(x,z,chairs) in enumerate(k.layout['tables']):
        q = np.array([x,z])
        h = k.cafe+k.layout['tabletop']
        p.pole(q,k.cafe,.051,.288,alloy,12,finish='metal')
        p.pole(q,k.cafe+.043,h-k.cafe-.084,.058,alloy,8,finish='metal')
        p.pole(q,h-.068,.044,.475,frame,18,finish='metal')
        p.pole(q,h-.024,.024,.462,mesh,18,finish=grille)
        for angle,_,style in chairs:
            u = np.array([cos(angle),sin(angle)])
            chair(p,q+k.layout['offset']*u,-u)
            if style and i not in k.layout['laptops']:
                cup(p,q+along(u,.278,-.137),h+.001,(181,117,82))
        if i in k.layout['laptops']:
            u = np.array([cos(chairs[0][0]),sin(chairs[0][0])])
            laptop(p,q+.273*u,u,h+.001)


def parking(p):
    """Two rows of bicycle stands between the five survey olives."""
    from green_library_garden import bicycle, hoop
    coats = [(68,77,86),(128,55,39),(103,123,105),(51,56,61),(174,141,82)]
    for j,z in enumerate((127.08,134.88)):
        for i,x in enumerate((-110.28,-109.12,-107.88,-106.68,-105.48)):
            q = np.array([x,z])
            hoop(p,q,(0.,1.),k.grade(x,z).item())
            if (i,j) in ((2,0),(4,1),(1,1)):
                continue
            angle = pi*(.5+(i+j)%2)+.088*sin(i*3.77+j)
            u = np.array([cos(angle),sin(angle)])
            b = q+(.152*(-1)**i,.074*cos(i))
            bicycle(p,b,u,k.grade(*b).item(),coats[(i+j*2)%len(coats)],i%3==0)
