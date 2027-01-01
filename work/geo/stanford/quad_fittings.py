"""Lighting, stone gateposts and street furniture on the side approaches."""
import numpy as np
from PIL import Image,ImageDraw

from court_carving import moulding
from memorial import anchor, axes
from pieces import Pieces, panels
from quad_aisles import aisles
from quad_finishes import coping
from quad_lamps import standard, opal, turned, at, glass, trim, iron


# Single globes next to the paths. The west lamps sit out in the gravel,
# the east lamps stand further back, in the bark.
lamps=[(110.39,72.42),(118.55,72.46),(110.76,61.92),(118.62,61.91),
       (-121.48,71.13),(-111.49,71.10),(-121.51,63.26),(-111.51,63.30)]


def level(x,d):
    return float(aisles[999 if x>0 else 1007].height(abs(x),d))


def pier(lane,side):
    """Square sandstone base, overhung cap, cast iron stem and opal glass."""
    if lane.east:
        x,d=140.22,67.016+side*1.814
        stop=74.36 if side>0 else 60.195
        h=6.372
    else:
        x,d=-142.543,66.987+side*2.774
        stop=75.34 if side>0 else 60.242
        h=6.97 if side>0 else 7.023
    base=at([x,d],h)
    p=Pieces(base,np.eye(3))
    # X across the street, Z down its length. Keep courses aligned
    # through the stepped section of the flanking walls.
    p.axis=axes[[2,1,0]]
    ash=moulding('ashlar')
    def block(a,b,y1,y2,depth,tint,surface):
        q=Pieces(base,p.axis)
        q.box([(a+b)*.5,0.],b-a,depth,y1,y2-y1,[255]*3)
        data=np.array([shape for shape,_ in next(iter(q.plain.values()))])
        width=np.ptp(data,axis=1)
        # Each return has the same physical stone scale.
        uv=data[:,:,[0,1]].copy()
        uv[width[:,0]<.001,:,0]=data[width[:,0]<.001,:,2]
        uv[width[:,1]<.001,:,1]=data[width[:,1]<.001,:,2]
        uv[:,:,1]*=-1.
        yield panels(p.axis,base,data,tint,surface,uv/(3.65 if surface is ash else 1.24))
    edge=abs(stop-d)
    start,end=sorted((side*.538,side*edge))
    yield from block(start,end,-.322,1.318,.624,[244,244,236],ash)
    yield from block(start,end,1.318,1.396,.704,[255,223,180],coping())
    yield from block(start,end,1.396,1.473,.759,[221,195,165],coping())
    # Dark hairline joints, broken-face blocks, two string courses.
    yield from block(-.527,.527,-.316,2.506,1.054,[134,130,125],ash)
    for n in range(8):
        y=n*.317-.045
        half=.561+.009*np.sin(n*8.16+x)
        yield from block(-half,half,y,y+.308,2.*half,[250,246,228],ash)
    for y,width,rise,tone in [(2.49,1.205,.077,[198,166,121]),(2.567,1.318,.086,[176,143,99]),
                             (2.653,1.167,.206,[162,124,89]),(2.859,1.296,.089,[196,166,121]),
                             (2.948,1.412,.097,[183,154,114]),(3.045,1.259,.046,[205,187,149])]:
        p.box([0.,0.],width,width,y,rise,tone,finish='sandstone')
    # Hinge straps and the pintles on the inner arris of the post.
    for y in (.31,1.82):
        p.box([-side*.56,0.],.045,.307,y,.089,[70,59,51],finish=trim)
        p.pole([-side*.595,0.],y-.012,.128,.029,iron,10,finish=trim)
    yield from p.finish()
    foot=at([x,d],h+3.073)
    yield turned(foot,[(.19,0.),(.19,.062),(.147,.069),(.126,.134),
                       (.083,.161),(.063,.351),(.051,1.168),(.076,1.24),
                       (.118,1.279),(.123,1.31),(.10,1.35)],16,iron,trim)
    a=np.linspace(-1.182,np.pi/2-.002,16)
    yield turned(foot,np.column_stack((.244*np.cos(a),1.565+.244*np.sin(a))),
                 24,opal,glass,.31)


def basket(x,d,tone):
    """Recessed top and vertical slats on the paired metal litter bins."""
    root=at([x,d],level(x,d))
    p=Pieces(root,np.eye(3))
    dark=[30,30,27]
    p.pole([0.,0.],-.055,.94,.276,dark,26,finish='metal')
    for a in np.arange(28)*np.pi/14:
        axis=np.array([np.cos(a),np.sin(a)])
        p.box(axis*.292,.025,.047,.082,.763,tone,axis,finish=trim)
    for y,h,r in [(.019,.067,.303),(.794,.053,.307),(.85,.084,.319)]:
        p.pole([0.,0.],y,h,r,tone,32,caps=False,finish=trim)
    p.pole([0.,0.],.911,.04,.319,tone,32,.248,False,trim)
    p.pole([0.,0.],.947,.004,.251,tone,32,.191,False,trim)
    p.pole([0.,0.],.95,.006,.191,dark,32,finish=trim)
    yield from p.finish()


def wayfinding(hand):
    # Small round crossed-out bicycle and blue access markers visible
    # on either side of the north crossing.
    im=Image.new('RGB',(192,192),(141,36,28) if hand<0 else (39,76,119))
    pen=ImageDraw.Draw(im)
    ink=(245,237,206)
    pen.ellipse((6,6,186,186),outline=ink,width=5)
    if hand<0:
        for x in (52,140):
            pen.ellipse((x-26,83,x+26,135),outline=ink,width=6)
        pen.line([(52,110),(74,72),(97,110),(119,74),(73,74),(97,110),(52,110)],
                 fill=ink,width=6)
        pen.line([(66,62),(80,62)],fill=ink,width=5)
        pen.line([(140,110),(113,57),(129,57)],fill=ink,width=6)
        pen.line([(38,36),(156,156)],fill=ink,width=11)
    else:
        pen.arc((43,71,125,153),25,286,fill=ink,width=12)
        pen.ellipse((61,30,87,56),fill=ink)
        pen.line([(74,59),(80,95),(124,95),(139,130),(156,124)],fill=ink,width=13)
        pen.line([(79,76),(116,76)],fill=ink,width=9)
    return im


def markers():
    for i in (-1,1):
        x,d=114.02+i*2.485,71.74
        origin=at([x,d],level(x,d))
        p=Pieces(origin,axes*np.array([[1.],[1.],[-1.]]))
        p.pole([0.,0.],-.063,.772,.043,[49,46,36],12,finish='painted iron')
        p.tube([0.,.777,-.014],[0.,.777,.015],.139,[68,62,55],32,finish=trim)
        p.palette('enamel',wayfinding(i),'gallery print')
        q=32
        for j in range(0,q,2):
            angles=np.arange(j,j+3)*(2.*np.pi/q)
            polar=np.vstack(([0.,0.],np.column_stack((np.cos(angles),np.sin(angles)))))
            face=np.c_[polar*.136,np.full(4,.017)]+[0.,.777,0.]
            p.art['enamel'].append((face,.5+polar*[.5,-.5]))
        yield from p.finish()


def street():
    for x,d in lamps:
        yield from standard((x,d),level(x,d))
    for lane in aisles.values():
        for side in (-1,1):
            yield from pier(lane,side)
    for x,d in [(-122.11,63.52),(109.63,63.033),(131.58,71.78)]:
        yield from basket(x,d,[31,55,43])
        yield from basket(x-.704,d+.022,[35,63,64])
    yield from markers()
