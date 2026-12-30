"""The folded beech chairs in the standard, in-the-round configuration.

A single template in seat coordinates, with the listener facing +x.
Only the beech shell and the raised seat need to block feet. Keep the
curved lips, upholstery and small fittings out of the camera collision
mesh. All the parts are in the colour, reflection and shadow passes.
"""
from collections import Counter
import numpy as np
from pieces import Pieces, unit
from bing import axis, centre

wood = 'bent beech'
iron = 'chair metal'
pad = 'plush'
oak = (208,144,92)
velvet = (152,32,46)


def chair():
    p = Pieces(np.zeros(3),np.eye(3))
    # A sprung back, rolled over the top and pinched slightly below
    # the armrest. The sides rise around the sitter's shoulders.
    def band(w,y,inset,arc=.037):
        t = np.array([-1.,-.8,0.,.8,1.])
        u = t*w
        return np.column_stack((-.078-.235*(y-.34)+.032*t*t+inset,
                                y-arc*t**4,u))
    def connect(rows,c,m,forward):
        for a,b in zip(rows,rows[1:]):
            for j in range(len(a)-1):
                f = [a[j],b[j],b[j+1],a[j+1]]
                p.face(f if forward else f[::-1],c,m)
    a = [band(.213,.313,0.,0.),band(.259,.945,0.,.016)]
    b = [band(.213,.313,.022,0.),band(.259,.945,.022,.016)]
    connect(a,(201,139,87),'chair frame',False)
    connect(b,oak,wood,True)
    connect([a[1],b[1]],(224,169,110),wood,False)
    for j in (0,-1):
        p.face([a[0][j],b[0][j],b[1][j],a[1][j]][::1 if j<0 else -1],(167,105,65),wood)
    # The shoulders turn in toward the top edge of the cushion.
    shapes = [band(.201,.38,.056,0.),band(.218,.784,.089,.012),
              band(.196,.876,.078,.044),band(.177,.898,.028,.031)]
    connect(shapes,velvet,pad,True)
    for j in (0,-1):
        side = [v[j] for v in shapes]
        for lo,hi in zip(side,side[1:]):
            r = np.array([.067,0.,0.])
            f = [lo,hi,hi-r,lo-r]
            p.face(f if j<0 else f[::-1],(118,23,33),pad)

    # The pivoting pan is vertical when empty. The lower cross-piece
    # belongs to the support, so the clearance between feet is visible.
    u = np.array([-1.,-.78,0.,.78,1.])
    def pan(x,h,a):
        return np.column_stack((x+.017*u*u,h-.021*u*u,u*a))
    bottom = pan(.147,.204,.206)
    edge = pan(.199,.632,.212)
    piping = pan(.159,.655,.217)
    front = pan(.104,.61,.209)
    connect([bottom,edge],oak,'chair pan',True)
    connect([edge,piping,front],(131,22,32),pad,True)
    connect([front,bottom],(90,23,36),pad,True)
    for j in (0,-1):
        p.face([bottom[j],edge[j],piping[j],front[j]][::1 if j<0 else -1],
               (102,24,31),pad)
    p.box((.006,0.),.105,.495,.298,.061,(65,44,36),finish=iron)
    for s in (-1.,1.):
        p.box((.022,.232*s),.059,.023,.035,.602,(58,42,36),finish=iron)
        p.box((.027,.232*s),.235,.043,.002,.041,(53,44,40),finish=iron)
        p.box((.075,.246*s),.439,.049,.631,.042,(153,87,50),finish=wood)
    # Small ivory oval over the left shoulder.
    point = np.array([-.16,.893,-.218])
    p.face([point+d for d in ((0.,-.011,-.013),(-.003,.011,-.013),
                               (-.003,.011,.013),(0.,-.011,.013))],
           (237,209,156),iron)
    yield from p.finish()


class House:
    def __init__(self):
        self.rows = []
        self.sections = Counter()

    def place(self,section,point,level,forward):
        self.rows.append((point[0],level,point[1],*unit(forward)))
        self.sections[section] += 1

    def finish(self):
        if len(self.rows)!=842:
            raise ValueError(f'Bing seating total {len(self.rows)}: {self.sections}')
        x,y,z,c,s = np.asarray(self.rows).T
        coords = np.column_stack((x,y,z))
        xyz = centre+np.einsum('ni,ij->nj',coords,axis)
        forward = c[:,None]*axis[0]+s[:,None]*axis[2]
        side = c[:,None]*axis[2]-s[:,None]*axis[0]
        basis = np.stack((forward,np.broadcast_to(axis[1],forward.shape),side),axis=1)
        dye = 1.+.042*np.sin(31.*x+19.*z)
        for pos,n,ix,rgb,mat in chair():
            indices = ix[None,:,:]+len(pos)*np.arange(len(x))[:,None,None]
            def rotated(v):
                return np.einsum('vi,nij->nvj',v,basis)
            points = xyz[:,None,:]+rotated(pos)
            normals = rotated(n)
            colour = np.rint(rgb[None,:,:]*dye[:,None,None])
            yield (points.reshape(-1,3),normals.reshape(-1,3),indices.reshape(-1,3),
                   np.uint8(colour).reshape(-1,3),mat)
