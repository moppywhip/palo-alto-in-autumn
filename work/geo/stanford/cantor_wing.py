"""West wall overlooking Cantor's Rodin terraces.

The garden wall has two rows of three leaded windows. The secondary
pediment and steps in the source survey face the back of the bronzes.
Retain the standing-seam roof under that pediment and the rest of the hall.
"""
import numpy as np
from PIL import Image

import cantor
from pieces import Pieces


axis=np.stack((cantor.axis[2],cantor.axis[1],-cantor.axis[0]))
position=cantor.origin+np.array([-47.972,0.,-12.985])@cantor.axis
wall='ochre sandstone'
trim=(207,185,147)
iron='window iron'
frame=(74,73,67)


def retain(key,pos,ix):
    if key not in ('maus_granite','pavilion_stone','cantor_ashlar_solar','cantor_zinc'):
        return ix
    t=cantor.local(pos)[ix]
    u,y,v=t.mean(axis=1).T
    side=(u< -44.46)&(v> -22.96)&(v< -3.788)
    if key=='maus_granite':
        return ix[~side]
    if key=='pavilion_stone':
        # The original octagon and its pilasters wrap slightly around
        # the corner at the west end of the room.
        return ix[~(side&((v> -22.069)|(t[:,:,0].min(axis=1)<-48.01)))]
    peak=(np.abs(t[:,:,1]-18.45)<.026).any(axis=1)
    fascia=(t[:,:,0].min(axis=1)<-47.95)&(y>14.199)
    return ix[~(side&(peak|fascia))]


def ashlar(seed):
    rng=np.random.default_rng(seed)
    rock=cantor.cast_panel(rng).resize((640,256),Image.Resampling.LANCZOS)
    data=np.array(rock).astype('f')
    tone=rng.uniform(-7.,7.)
    data+=np.array([0.,-18.,-44.])+tone
    data[:3]*=[1.039,1.027,1.033]
    return Image.fromarray(data.clip(0.,255.).astype('u1'))


def sash(p,x,y,w,h,rows):
    # Recessed glazing with narrow iron Xs in each of the two lights.
    p.box((x,.084),w+.095,.075,y-.036,h+.072,(65,58,47),finish=wall)
    p.box((x,.132),w,.054,y,h,(66,77,86),finish='historic glazing')
    for k in (-1.,1.):
        p.box((x+k*(.5*w+.063),.194),.118,.171,y-.126,h+.244,(192,167,133),finish=wall)
    for low in [y-.107,y+h]:
        p.box((x,.186),w+.193,.217,low,.107,trim,finish=wall)
    for i in range(3):
        p.box((x+(i-1)*.492*w,.177),.041,.027,y,h,frame,finish=iron)
    for i in range(rows+1):
        p.box((x,.178),w,.021,y+i*h/rows-.017,.034,frame,finish=iron)
    for side in (-.5,0.):
        u=x+w*side
        for j in range(rows):
            a,b=y+j*h/rows,y+(j+1)*h/rows
            for r,s in [(a,b),(b,a)]:
                p.tube([u,r,.177],[u+.5*w,s,.177],.0136,(113,119,117),5,
                       caps=False,finish=iron)


def pilaster(p,x,y,high,w):
    p.box((x,.243),w,.291,y,high-y,(201,180,143),finish=wall)
    for level,width,dep,h in [(y,1.368,.46,.155),(y+.155,1.26,.421,.071),
          (y+.226,1.09,.412,.059),(high-.238,1.086,.415,.066),
          (high-.172,1.182,.444,.064),(high-.108,1.361,.489,.108)]:
        p.box((x,.051+dep*.5),w*width,dep,level,h,trim,finish=wall)


def west():
    p=Pieces(position,axis)
    # The back of this wall meets the original hip roof and its returns.
    p.box((0.,-1.76),17.526,3.593,1.63,14.552,(181,155,118),finish=wall)
    rng=np.random.default_rng(938115)
    for k in range(7):
        p.palette(k,ashlar(k+1921),'cut sandstone')
    for row in range(25):
        y=1.795+.563*row
        start=-8.786
        x=start
        while x<8.784:
            w=rng.uniform(1.294,2.627)
            if row%2 and x==start:
                w*=.475
            if x+w>8.224:
                w=8.786-x
            p.run([x+.5*w,.056],(1,0),w,y,.563,int(rng.integers(7)))
            x+=w
    # Horizontal banding, deep fascia, drip and projecting cap.
    for y,h,d in [(3.989,.101,.128),(5.603,.134,.205),(5.738,.09,.274),
                   (9.971,.429,.16),(14.278,.338,.322),(14.618,.154,.368),
                   (14.771,.087,.409),(14.861,.083,.528),(15.666,.092,.528),
                   (15.759,.175,.682),(15.936,.184,.712),(16.12,.099,.497)]:
        p.box((0.,d*.5-.055),17.608+.45*d,d+.135,y,h,trim,finish=wall)
    for dx in (-2.212,0.,2.212):
        sash(p,dx,5.857,1.164,3.282,5)
        sash(p,dx,11.239,1.164,2.694,4)
    for i in (-1.5,-.5,.5,1.5):
        pilaster(p,i*2.212,5.831,14.293,.657)
    for side in (-1.,1.):
        x=side*7.475
        # Rain heads, straps, outlet bend and wall standoffs.
        copper=(95,72,57)
        p.pole((x,.268),2.578,11.925,.061,copper,10,finish='copper')
        p.tube([x,14.501,.268],[x,14.866,.593],.069,copper,10,finish='copper')
        p.pole((x,.593),14.866,.536,.062,copper,10,end_radius=.194,finish='copper')
        for y in [2.784,4.149,7.011,10.556,13.933]:
            p.pole((x,.268),y,.072,.073,(86,64,53),10,finish='copper')
            p.box((x,.138),.047,.209,y,.032,frame,finish=iron)
        p.tube([x,2.611,.268],[x,2.511,.45],.063,copper,10,finish='copper')
    yield from p.finish()


def facets():
    """Three light wells on each chamfer of the octagonal gallery."""
    for a,b in [((-44.95,-40.88),(-50.25,-35.75)),
                ((-50.2,-28.16),(-45.29,-23.42))]:
        x,z=np.mean([a,b],axis=0)
        dx,dz=np.subtract(b,a)
        w=np.hypot(dx,dz)
        forward=np.array([-dz,0.,dx])/w
        along=np.array([dx,0.,dz])/w
        p=Pieces(cantor.origin+[x,0.,z]@cantor.axis,
                 np.stack((along,[0.,1.,0.],forward))@cantor.axis)
        # The surveyed mesh already has the central reveal. Cover its
        # frame and match the new jambs to the lower and upper sills.
        for light in [-1.794,0.,1.794]:
            for y,h,rows in [(6.484,3.252,5),(11.854,2.787,4)]:
                sash(p,light,y,1.069,h,rows)
                p.box((light,.191),1.46,.342,y-.154,.092,trim,finish=wall)
                p.box((light,.11),1.268,.143,y-.523,.369,
                      (182,158,124),finish=wall)
        yield from p.finish()
