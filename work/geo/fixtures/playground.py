"""Recessed slats, fan backs and moulded slides at Peers Park."""
from math import pi, sin, cos, atan, sqrt
from parts import block, part


def lounge(g, l):
    # Seven splayed fan slats with a shallow scoop and a scalloped top.
    plastic = (0xeeeae0, 'PLA')
    lip = (0xdcd9ce, 'PLA')
    fastener = (0x8a867f, 'METAL')
    def bar(name, x, y, z, a, b, c, angle=0, paint=plastic, bevel=.005):
        obj = block(g, name, paint, (0,0,0), (a,b,c), bevel if l==2 else 0)
        obj.location = (x,y,z)
        obj.rotation_euler[0] = angle
    for s in (-1,1):
        # Continuous runners lean back from the front of the seat.
        x = .256*s
        bar('Runner',x,.019,.208,.049,.847,.068,-.416,lip)
        bar('Front leg',x,-.274,.275,.07,.065,.55)
        bar('Arm support',x,.159,.409,.051,.051,.369,-.322,lip)
        bar('Wide armrest',.288*s,-.087,.577,.132,.68,.041,.046,bevel=.014)
        if l==2:
            for y in (-.274,.164):
                bar('Button',x,y,.601+.046*(y+.087),.012,.012,.006,paint=fastener,bevel=0)
    bar('Apron',0,-.329,.364,.518,.041,.083,paint=lip)
    bar('Tie',0,.211,.573,.573,.05,.053,paint=lip)
    bar('Crest rail',0,.325,.826,.514,.045,.041,paint=lip)
    n = (1,5,8)[l]
    for i in range(n):
        t=(i+.5)/n
        bar('Seat board',0,-.371+.51*t,.421-.105*t+.049*t*t,
            .51,(.51/n)*(.954 if l else 1),.034,atan((-.105+.098*t)/.51))
    n = (3,7,7)[l]
    for i in range(n):
        t = 2*((i+.5)/n-.5)
        top = .993-.138*t*t
        width=.48/n
        ts=(0,.12,.36,.64,.88,1) if l==2 else (0,1)
        profile = [(-.48, .318),(.48,.318)]+[(.48-.96*u,top-.026*(1-sin(pi*u)))
                    for u in ts]
        vs=[]
        for k in (-.014,.014):
            for w,h in profile:
                x=(.218*t+width*w)*(.949+.329*(h-.318))
                y=.092+.426*(h-.318)-.064*t*t+k
                vs.append((x,y,h))
        size=len(profile)
        faces=[tuple(range(size)),tuple(reversed(range(size,2*size)))]
        faces.extend((i,i+size,(i+1)%size+size,(i+1)%size) for i in range(size))
        part(g,'Fan slat',plastic,vs,faces,bevel=.004 if l==2 else 0)


def flume(g, l, double=False, bend=False):
    # Curved lip, shallow run-out and a supporting flange underneath.
    h = 1.236 if double else 1.993
    length = 2.998 if double else 3.86
    over = .217 if double else .247
    tan = (0xd5ae7b, 'PLA')
    side = [(.187, .009),(.218,.024),(.236,.061),(.251,over-.049),
            (.268,over-.015),(.29,over),(.323,over-.003),
            (.347,over-.041),(.36,over-.098),(.319,-.03),(.236,-.062)]
    if l==0:
        side=[side[j] for j in (0,3,5,7,10)]
    elif l==1:
        side=[side[j] for j in (0,2,3,5,6,7,9,10)]
    if double:
        # A continuous divider avoids intersecting shells down the centre.
        half=[(0,.103),(.041,.092),(.095,.022),(.132,.007)]
        half.extend((x+.303,y) for x,y in side)
    else:
        half=[(0,0)]+side
    section=[(-x,y) for x,y in half[:0:-1]]+half
    m=len(section)
    n=(7,15,32)[l]
    def center(t):
        s=max(0,min((t-.021)/.915,1))
        z=h-(h-.264)*s*s*(3-2*s)
        if double:
            z+=.044*sin(t*pi*4)*sin(pi*t)**2
        return (.411*sin(t*2*pi)*sin(pi*t) if bend else 0,-t*length,z)
    vertices=[]
    faces=[]
    for i in range(n+1):
        t=i/n
        u,v,h0=center(t)
        slope=(center(t+.0001)[0]-center(t-.0001)[0])/(.0002*length)
        for x,z in section:
            width=x*(1+.048*t*t)/sqrt(1+slope*slope)
            vertices.append((u+width,v+width*slope,h0+z))
        if i:
            for j in range(m):
                a=(i-1)*m+j
                b=(i-1)*m+(j+1)%m
                faces.append((a,a+m,b+m,b))
    faces.extend((tuple(range(m)),tuple(reversed(range(n*m,n*m+m)))))
    obj=part(g,'Double wave' if double else 'Moulded chute',tan,vertices,faces,smooth=True)
    for face in list(obj.data.polygons)[-2:]:
        face.use_smooth=False
    for t in (.41,.88):
        u,v,z=center(t)
        for sign in [-1,1]:
            x=u+sign*(.353 if double else .201)
            block(g,'Foot', (0x62645a,'METAL'), (x,v,(z-.042)/2), (.043,.043,z-.042))


def wave(g,l):
    flume(g,l,double=True)


def curve(g,l):
    flume(g,l,bend=True)
