"""The six separately sited casts in Stanford's Memorial Court.

The adapted scan, raised hands, drapery and low bases in Calais.glb have
their own CC BY-NC-SA 4.0 terms. See CREDITS.md and references/memorialCourt.md.
"""
from math import cos, sin

import numpy as np
from PIL import Image

from court_stone import encode, relief, noise
from pieces import typeset

from memorial_court import pad_axes, centre_pad, city, height, axes


def place(points):
    """Pad coordinates in metres, X right as seen from the plaque, Z toward it."""
    xd = np.einsum('ij,jk->ik',points[:,::2],pad_axes) + centre_pad
    xyz = np.empty_like(points,dtype='f8')
    xyz[:,::2] = city(xd)
    xyz[:,1] = points[:,1] + height(*xd.T)
    return xyz


def casts(asset):
    # The court and pad each reverse handedness. Their composition
    # preserves the winding of all six sculptures.
    frame = np.eye(3)
    frame[::2,::2] = pad_axes
    transform = frame @ axes
    for _,part,material in asset.parts():
        arrays,faces = asset.arrays(part)
        rgb = np.rint(255. * arrays['COLOR_0'][:,:3]**(1./2.2))
        normal = np.einsum('ij,jk->ik',arrays['NORMAL'],transform)
        yield place(arrays['POSITION']),normal,faces.astype('u4'),rgb,dict(material,name='court bronze')


# Two ranks and seven plates. The smaller labels sit alongside each
# individual casting. Positive angle turns the baseline toward the viewer.
markers = (
    (-2.649, 2.212, -.642),
    (-.049,  2.061,  .004),
    (1.833,  2.336,  .377),
    (-2.402,-.657,  -.516),
    (-.462, -1.470,  .107),
    (1.901, -.432,  -.302),
)
tablet = (-.018,2.875,-.009)

# Original interpretive text for this recreation. The plate in the court
# has a title and three blocks of serif lettering on a dark bronze field.
inscription = (
    ('In 1347 the French port of Calais had endured a year of siege.',
     'Six citizens offered to surrender to Edward III of England to',
     'spare their neighbors. They walked out of the city barefoot,',
     'carrying its keys, each man with a rope around his neck.'),
    ('Auguste Rodin caught the men at the moment of departure.',
     'Notice how little they look at one another. Jean d’Aire grips',
     'a heavy key in both hands. Pierre de Wissant raises one hand',
     'beside his face. Andrieu d’Andres covers his head.'),
    ('Stanford brought the six figures together here in 1998.',
     'They share the paving with passersby. Walk among them and',
     'each gesture comes into view in turn.'),
)


def lettering(names):
    size = 1024
    paper = Image.new('L',(size,size))
    typeset(paper,'The Burghers of Calais',(235,40,554,38),255,'Georgia Bold')
    y = 113
    for block in inscription:
        for line in block:
            width = min(874,round(sum(7.65 if c in ' .’ijfilt' else 16.63 for c in line)))
            typeset(paper,line,(78,y,width,31),255)
            y += 46
        y += 19
    charts = [(23,9,978,710)]
    for i,name in enumerate(names):
        x,y = 341*(i%3),727+148*(i//3)
        charts.append((x+9,y+4,319,137))
        for text,w,d,h in ((name,min(288,len(name)*14),28,23),
                           ('Auguste Rodin',148,68,15),('Bronze',75,96,13)):
            typeset(paper,text,(x+168-w//2,y+d,w,h),255)
    # Low relief goes through the same filtered chart as the pigment.
    rng = np.random.default_rng(1889)
    high = np.asarray(paper,dtype='f')/255.
    marks = 4.17*noise(rng,size,53)+rng.standard_normal(high.shape)*2.86
    rgb = marks[:,:,None]+[81.,64.,55.] + high[:,:,None]*[141.,144.,131.]
    mm = high*.819+marks*.014
    mat = dict(name='rodin bronze frame',sheet=encode(rgb),relief=relief(mm,.64),
               normalTexture={'scale':.836},pbrMetallicRoughness={'roughnessFactor':.45})
    return charts,mat


def tablets(asset):
    names = [node['name'] for node in asset.doc['nodes']]
    charts,metal = lettering(names)
    corners = np.array([[-1.,-1.],[1.,-1.],[1.,1.],[-1.,1.]])
    faces = np.array([[0,2,1],[0,3,2]],dtype='u4')
    normals = np.tile([0.,1.,0.],(4,1))
    for i,((x,z,angle),chart) in enumerate(zip((tablet,)+markers,charts)):
        half = np.array([.309,.228]) if i==0 else np.array([.103,.067])
        c,s = cos(angle),sin(angle)
        basis = np.array([[c,s],[-s,c]])
        def ring(extra,y):
            p = (corners*(half+extra)) @ basis + [x,z]
            return place(np.column_stack([p[:,0],[y]*4,p[:,1]]))

        top = ring(0.,.009)
        uv = ((corners*.5+.5)*chart[2:]+chart[:2])/1024.
        yield top,normals,faces,[255,255,255],dict(metal,uv=uv)
        # Small cast lip, stone surround and the return into the mortar.
        border = .026 if i==0 else .012
        for outer,y,color,name in ((.0038,.005,[105,88,63],'cast bronze'),
                                   (border,.005,[171,166,149],'setting stone'),
                                   (border+.005,-.004,[108,102,91],'setting stone')):
            edge = ring(outer,y)
            start = np.arange(4)
            end = (start+1)%4
            pos = np.array([top[start],edge[start],edge[end],top[end]]).transpose(1,0,2)
            n = np.cross(pos[:,2]-pos[:,0],pos[:,1]-pos[:,0])
            n /= np.linalg.norm(n,axis=1,keepdims=True)
            indices = np.concatenate([faces+4*j for j in range(4)])
            yield pos.reshape(-1,3),np.repeat(n,4,axis=0),indices,color,{'name':name}
            top = edge
