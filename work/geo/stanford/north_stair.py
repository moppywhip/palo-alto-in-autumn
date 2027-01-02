"""The switchback under the western edge of North-South Axis.

The Bass ADA plan shows the opening. The 3DEP cloud has two distinct
flights at the same plan position on the east side, 3.45 m apart.
The intermediate return at 1.83 m runs below the entrance landing.
"""
import numpy as np

left,right = -111.61,-109.08
middle = (left+right)*.5
entry,turn = -44.24,-38.94
start,end = -43.055,-40.13
levels = (5.27,3.55,1.83,.11)
steps = 10
paths = [(middle,right,start,end),(left,middle,end,start),(middle,right,start,end)]
tier = 'garden walkway'
concrete = (185,173,156)
metal = 'gallery metal'
bronze = (76,76,66)


def flights(p,walk):
    """Give every landing its own height. Keep the open well free of grade."""
    def landing(a,b,y):
        p.face([(left,y,a),(left,y,b),(right,y,b),(right,y,a)],concrete,tier)

    p.face([(left,walk(left,entry),entry),(left,levels[0],start),
            (right,levels[0],start),(right,walk(right,entry),entry)],concrete,tier)
    landing(end,turn,levels[1])
    landing(entry,start,levels[2])
    landing(end,turn,levels[3])

    for j,(a,b,near,far) in enumerate(paths):
        ys = np.linspace(levels[j],levels[j+1],steps+1)
        zs = np.linspace(near,far,steps+1)
        for i in range(steps):
            lo,hi = sorted((zs[i],zs[i+1]))
            y,z = ys[i+1],zs[i]
            p.face([(a,y,lo),(a,y,hi),(b,y,hi),(b,y,lo)],concrete,tier)
            first,last = (a,b) if near<far else (b,a)
            p.face([(first,y,z),(last,y,z),(last,ys[i],z),(first,ys[i],z)],
                   (156,147,132),tier)


def guard(p,a,b,low,h,n):
    """Slim metal guards on the low concrete rim."""
    x,z = a
    u,t = b
    for y,r in ((low+.11,.016),(h,.028)):
        p.tube((x,y,z),(u,y,t),r,bronze,8)
    for i in range(n+1):
        f = i/n
        p.pole((x+(u-x)*f,z+(t-z)*f),low,h-low,.022,bronze,7)
    for i in range(n*4):
        f = (i+.5)/(n*4)
        p.pole((x+(u-x)*f,z+(t-z)*f),low+.105,h-low-.11,.009,bronze,5,finish=metal)


def well(p):
    width = right-left
    depth = turn-entry
    high = 5.54
    for x in (left-.078,right+.078):
        p.box((x,(turn+entry)/2),.156,depth,-.04,high+.04,concrete,finish='concrete')
        guard(p,(x,entry),(x,turn+.076),high,6.31,5)
    p.box((middle,entry-.06),width,.12,-.04,5.195,concrete,finish='concrete')
    p.box((middle,turn+.078),width+.31,.156,-.04,high+.04,concrete,finish='concrete')
    guard(p,(left,turn+.076),(right,turn+.076),high,6.31,3)
    guard(p,(left,start),(middle,start),levels[0],6.31,2)

    # Landings and the concrete soffit above the lowest flight.
    for a,b,y in ((entry,start,levels[0]),(end,turn,levels[1])):
        p.box((middle,(a+b)/2),width,b-a,y-.204,.121,(153,142,124),finish='concrete')
    a,b = levels[0]-.324,levels[1]-.324
    p.face([(middle,a,start),(right,a,start),(right,b,end),(middle,b,end)],
           (149,138,119),'concrete')
    # Keep the return clear at both ends of the dividing wall.
    for side in (-1.,1.):
        x = middle+.057*side
        face = [(x,.06,start),(x,levels[0]+.08,start),
                (x,levels[1]+.08,end),(x,.06,end)]
        p.face(face if side>0 else face[::-1],concrete,'concrete')
    p.face([(middle-.057,levels[0]+.08,start),(middle-.057,levels[1]+.08,end),
            (middle+.057,levels[1]+.08,end),(middle+.057,levels[0]+.08,start)],
           concrete,'concrete')
    for z,y in ((start,levels[0]),(end,levels[1])):
        p.box((middle,z),.114,.035,.06,y+.02,concrete,finish='concrete')

    # Rails follow each flight at a constant height above the nosings.
    for j,(a,b,near,far) in enumerate(paths):
        high,low = levels[j]+.91,levels[j+1]+.91
        # The inset at each nosing keeps the edge visible from above.
        for i in range(steps):
            z = near+(far-near)*i/steps
            y = levels[j]+(levels[j+1]-levels[j])*i/steps
            t = z-.034*np.sign(far-near)
            p.box(((a+b)/2,t),b-a-.12,.049,y-.002,.009,bronze,finish=metal)
        for x in (a+.114,b-.114):
            p.tube((x,high,near),(x,low,far),.025,bronze,8)
            for f in (.05,.5,.95):
                y = high+(low-high)*f
                p.pole((x,near+(far-near)*f),y-1.10,1.10,.017,bronze,6)
    # The service threshold is closed. Only the external well is modeled.
    z = (turn+end)/2
    p.box((left+.026,z),.052,1.102,.107,2.18,(83,80,67),finish='metal')
    p.box((left+.06,z),.036,.972,.121,2.103,(113,124,119),finish=metal)
    p.box((left+.084,z),.018,.965,.132,.252,(146,148,134),finish=metal)
    p.box((left+.118,z-.32),.083,.209,1.052,.044,bronze,finish=metal)
    p.box((left+.06,z),.118,.558,2.37,.095,(249,238,209),finish='gallery lamp_glass')
