"""Inlaid stone, scrolls and mouldings on the passage into the Inner Quad.

The plates are drawn here, in relief. Dimensions on the carving bench
are centimetres. The three main spans have two distinct repeat patterns.
"""
from functools import lru_cache
from math import cos, sin, pi

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from court_stone import noise, encode
from pieces import typeset


def atlas(rgb,mm,size,scale=.96,name='carved travertine'):
    h,w = mm.shape
    # Like court_stone.relief, with unequal spacing in the two axes.
    u = (np.roll(mm,1,1)-np.roll(mm,-1,1))*w/(2.*size[0])
    v = (np.roll(mm,-1,0)-np.roll(mm,1,0))*h/(2.*size[1])
    n = np.stack((u,v,np.ones_like(u)),axis=2)
    n /= np.linalg.norm(n,axis=2)[:,:,None]
    return dict(name=name,sheet=encode(rgb),relief=encode(127.5+127.5*n),
                normalTexture={'scale':scale},pbrMetallicRoughness={'roughnessFactor':.846})


class Bench:
    def __init__(self,w,h,n=768):
        self.depth = np.zeros((n,n),dtype='f')
        self.w,self.h = w,h
        self.x = ((np.arange(n,dtype='f')+.5)/n-.5)*w
        self.y = (1.-(np.arange(n,dtype='f')+.5)/n)*h
        self.axis = np.eye(2)
        self.at = [0.,0.]

    def frame(self,x=0.,y=0.,angle=0.,side=1.):
        c,s = cos(angle),sin(angle)
        self.axis = np.array([[side*c,side*s],[-s,c]])
        self.at = [x,y]

    def dab(self,u,v,r,top,shoulder):
        # A round graver, with a steep side cut and a much flatter crown.
        n = len(self.x)
        a,b = int((.5+(u-r)/self.w)*n),int((.5+(u+r)/self.w)*n)+1
        t,d = int((1.-(v+r)/self.h)*n),int((1.-(v-r)/self.h)*n)+1
        if b<=0 or d<=0 or a>=n or t>=n:
            return
        a,t = max(a,0),max(t,0)
        q = 1.-((self.x[a:b]-u)**2+(self.y[t:d,None]-v)**2)/max(.01,r*r)
        p = self.depth[t:d,a:b]
        np.maximum(p,np.minimum(np.maximum(0.,q)*top*3.7,
                                top-shoulder+shoulder*q),out=p)

    def draw(self,points,top=5.,shoulder=2.36):
        v = np.array(points,dtype=float)
        v[:,:2] = np.einsum('ij,jk->ik',v[:,:2],self.axis)+self.at
        wraps = [0.]
        if (v[:,0]-v[:,2]).min() < -.5*self.w:
            wraps.append(self.w)
        if (v[:,0]+v[:,2]).max() > .5*self.w:
            wraps.append(-self.w)
        for delta in wraps:
            for x,y,r in v:
                self.dab(x+delta,y,r,top,shoulder)

    def curve(self,*points,top=5.,shoulder=2.36):
        # The third coordinate is the radius, interpolated along the stroke.
        a = np.array(points)
        path = np.linalg.norm(np.diff(a[:,:2],axis=0),axis=1).sum()
        t = np.linspace(0.,1.,max(4,int(path*1.65)))[:,None,None]
        for _ in range(len(a)-1):
            a = a[...,:-1,:]*(1.-t)+a[...,1:,:]*t
        self.draw(a[:,0,:],top,shoulder)

    def arc(self,x,y,a,b,r,end,width,top=5.,shoulder=2.36):
        steps = int(max(6,abs(b-a)*(r+end)*.96))
        angle = np.linspace(a,b,steps)
        radius = np.linspace(r,end,steps)
        self.draw(np.column_stack((x+np.cos(angle)*radius,y+np.sin(angle)*radius,
                                   np.full_like(radius,width))),top,shoulder)

    def finish(self):
        n = len(self.x)
        rng = np.random.default_rng(1891)
        # Suppress sampling marks, then estimate the loss of skylight
        # inside a recess from surrounding stone at three spatial scales.
        def soft(p,r):
            layer = Image.fromarray(np.uint8(p*28.))
            return np.asarray(layer.filter(ImageFilter.GaussianBlur(r)),dtype='f')/28.
        z = soft(self.depth,.94)
        shadow = sum(d*np.maximum(0.,soft(z,r)-z) for d,r in ((.076,3.),(.053,9.),(.038,22.)))
        grain = noise(rng,n,71)
        tool = noise(rng,n,292)
        body = (.771+.046*z)*np.maximum(.38,1.-shadow)+.019*grain+.026*tool
        rgb = body[:,:,None]*[195.,175.,147.]
        return atlas(rgb,z*10.+.35*grain+.19*tool,(self.w*10,self.h*10))


def leaves(b):
    # One mirrored half of the heart at the centre of the large arch.
    b.curve((.2,69,1.8),(31,72,3.8),(65,32,2.2),(36,10,2.83))
    b.curve((0,74,1.55),(38,73,1.81),(66,32,1.66),(43,8,1.51),top=4.05)
    b.arc(24,24,-.87,-2.94*pi,18.,1.1,3.12,top=5.46)
    b.curve((11,10,1.51),(4,15,4.01),(1,25,1.99),top=4.8)
    b.curve((3,26,2.44),(11,29,6.),(10,39,1.02))
    b.curve((5,56,2.4),(14,63,5.5),(26,48,5.2),(42,31,.57))
    b.curve((5,28,1.2),(18,58,6.6),(29,40,.64),top=4.3)
    b.curve((32,49,.64),(44,48,5.73),(46,29,1.06),top=4.27)
    b.curve((29,7,1.),(52,5,4.26),(52,16,1.34),top=4.16)
    b.curve((38,2,.31),(59,4,5.5),(65,26,1.67),top=4.37)
    b.curve((65,27,.92),(62,59,6.45),(49,61,3.56),(50,66,.4))
    b.curve((66,34,.83),(59,45,3.82),(54,38,1.4))
    b.curve((48,62,.28),(45,75,5.53),(35,70,1.8),top=4.23)
    b.curve((63,43,.9),(61,72,5.75),(67,73,.87))
    b.draw([(6.,44.,2.61),(15.,49.,2.73),(14.8,40.9,2.57),
            (13.1,63.7,2.53),(29.1,55.6,2.35),(43.,39.,2.2)],top=5.91,shoulder=4.81)


def heart():
    b = Bench(136.,76.)
    for hand in (-1.,1.):
        b.frame(side=hand)
        leaves(b)
        b.curve((68,21,.52),(68,10,6.48),(64,2,.9),top=4.18)
    b.frame()
    for x,y,w in ((0,24.4,14.8),(68.,30.,18.6)):
        b.curve((x-w,y,2.84),(x+w,y,2.84),top=6.12,shoulder=1.32)
        b.curve((x-w,y,1.26),(x+w,y,1.26),top=6.65,shoulder=1.07)
    return b.finish()


def rosettes():
    # Two knots, one with a quatrefoil, one with a pinwheel. The
    # connecting vine turns around a much smaller four-petalled flower.
    b = Bench(167.,76.)
    for c in (0.,83.5):
        b.frame(c,38.)
        b.arc(0,0,0,2*pi,30.6,30.6,2.71,top=5.25)
        b.arc(0,0,0,2*pi,35.,35.,1.5,top=4.34)
        b.draw([(0.,0.,4.8)],top=6.27,shoulder=5.21)
        for k in range(4):
            b.frame(c,38.,k*pi*.5)
            if c==0.:
                b.curve((1,7,1.38),(-2,27,3.4),(15,27,5.26),(20,11,2.94))
                b.arc(12,11,.17,-1.85*pi,7.6,1.91,2.77,5.41)
                b.draw([(2,23,2.71)],top=5.86,shoulder=4.76)
            else:
                b.curve((2.,4.,.97),(17.,7.,7.),(17.,23.,3.44),(5.,24.,1.6))
                b.curve((9.,2.,.4),(29.,2.,5.89),(20.,16.,1.03))
                b.curve((0.,9.,.5),(10.,17.,5.88),(0.,22.,1.09),top=4.74)
    for c in (-41.75,41.75):
        for angle in (0,pi):
            b.frame(c,38.,angle)
            b.curve((0.,11.,1.29),(-12.,24.,5.18),(-4.,27.,3.),(-7.,35.,1.42))
            b.curve((-1.,19.,2.05),(15.,32.,5.4),(16.,22.,1.41))
            b.curve((0.,22.,.56),(7.,37.,5.57),(20.,35.,.53))
            b.arc(-2.,0.,.5*pi,1.5*pi,12.,12.,2.25,5.84)
            for sign in (-1.,1.):
                b.draw([(sign*4.3,4.21,3.38)],top=5.66,shoulder=5.04)
            b.draw([(-14.,32.,2.48)],top=5.51,shoulder=4.64)
    return b.finish()


def frond():
    b = Bench(37.,65.,512)
    for hand in (-1.,1.):
        b.frame(side=hand)
        b.curve((1.,5.,1.),(.5,43.,3.),(7.,56.,1.),top=5.65)
        b.curve((1.,12.,.5),(5.,27.,2.),(11.,21.,.5),top=4.45)
        b.curve((2.,31.,1.1),(9.,43.,3.),(13.,36.,.5),top=5.03)
        b.curve((.4,52.,.4),(9.,60.,2.),(10.,48.,1.4))
        b.curve((2.,18.,.5),(8.,35.,2.5),(17.,24.,1.))
        b.curve((1.,32.,.5),(1.,50.,4.),(3.,51.,1.),top=4.65)
        b.curve((.6,64.,1.3),(-.1,53.,1.2),(10.,55.,2.1),(15.,63.,1.6),top=5.8)
        b.arc(13.,54.,pi*.3,-pi*1.7,5.8,1.1,1.69,top=4.96)
        b.arc(4.,12.,.5*pi,2.6*pi,4.,.9,1.52)
        b.draw([(7.,44.,1.68),(9.,40.,1.35),(13.,33.5,1.63)],top=5.75,shoulder=3.8)
    return b.finish()


def corbel():
    b = Bench(59.,40.,512)
    for hand in (1.,-1.):
        b.frame(side=hand)
        b.curve((9.,4.,2.),(3.,23.,5.),(21.,39.,3.),(26.,34.,2.16))
        b.arc(21.,28.,.86,-1.84*pi,8.8,1.26,2.57,top=6.6)
        b.curve((4.,7.,2.),(19.,16.,3.3),(14.,21.,1.21),top=4.24)
        b.curve((0.,11.,1.74),(16.,27.,7.2),(3.,33.,4.43),(-1.,26.,.6),top=5.9)
        b.curve((4.,5.,1.),(17.,8.,3.),(17.,16.,.56))
        b.draw([(5.1,8.6,3.25),(2.7,21.4,3.86)],top=5.7,shoulder=4.6)
    return b.finish()


def eggs():
    b = Bench(21.,10.5,256)
    for side in (-1.,1.):
        b.frame(side=side)
        b.curve((2.,1.,.52),(11.,1.,2.2),(11.,10.,1.6),(2.,10.,.42))
        b.draw([(side*1.45,5.36,4.7)],top=6.1,shoulder=4.3)
    return b.finish()


def jewel():
    # Eight inlaid leaves. Each pair of tips meets the points of a
    # little three-lobed red insert. Separate stones around the rim.
    n = 768
    y,x = (np.indices((n,n),dtype='f')+.5)*(2./n)-1.
    rng = np.random.default_rng(1893)
    pit = noise(rng,n,281)
    pores = noise(rng,n,33)
    x += .0021*pit
    y += .0019*noise(rng,n,132)
    a = np.arctan2(y,x)
    r = np.hypot(x,y)
    pigment = np.full((n,n,3),[201.,172.,134.],dtype='f')
    mm = np.zeros_like(x)
    red = [159.,101.,82.]
    green = [119.,130.,117.]

    def stone(edge,color,depth=8.):
        q = np.clip(edge/.012,0.,1.)[:,:,None]
        pigment[:] += (color-pigment)*q
        np.maximum(mm,depth*np.clip(edge/.019,0.,1.),out=mm)

    def leaf(u,v,length,width):
        # Vesica piscis between two endpoints.
        a = (length*length+width*width)/(2.*width)
        return a-np.hypot(u,np.abs(v)+a-width)

    for k in range(8):
        theta = k*pi/4.
        u,v = x*cos(theta)+y*sin(theta),-x*sin(theta)+y*cos(theta)
        top = np.array([.846,0.])
        for hand in (-1,1):
            dx,dy = -.277,hand*.242
            size = np.hypot(dx,dy)
            t = (u-top[0])*dx/size+v*dy/size
            l = v*dx/size-(u-top[0])*dy/size
            stone(leaf(t-size*.5,l,.185,.051),green)
        d = np.minimum(u-.623,.78-u-1.526*np.abs(v))
        stone(d,red)
        stone(leaf(u-.358,v,.253,.123),np.array(green)+rng.uniform(-17.,9.),9.)
    stone(.123-r,red,12.)
    ring = np.minimum(.947-r,r-.856)
    stone(np.minimum(ring,np.abs(np.sin(a*5.+.786))*.217-.001),red)
    matte = np.clip(1.-mm*.15,0.,1.)
    pigment *= (1.-.14*matte+.068*pores+.078*pit+.062*noise(rng,n,81))[:,:,None]
    return atlas(pigment,mm+pit*.46+pores*.87,(1400,1400))


def rubble():
    # Quarry-faced ashlar. Broken edges and the darker core of the joint
    # use the same displacements. The outer boundary wraps on both axes.
    n = 1024
    side = 3650.
    y,x = (np.indices((n,n),dtype='f')+.5)*(side/n)
    rng = np.random.default_rng(1888)
    wash = noise(rng,n,17)
    rip = noise(rng,n,57)
    chip = noise(rng,n,134)
    grit = noise(rng,n,387)
    dx = x+6.31*rip+2.38*grit+3.89*chip
    dy = (y+3.24*noise(rng,n,51)+1.46*grit+2.1*chip)%side
    rgb = np.zeros((n,n,3),dtype='f')
    mm = np.zeros_like(x)
    rows = np.r_[0.,np.cumsum(rng.uniform(193.,362.,13))]
    rows *= side/rows[-1]
    for start,end in zip(rows,rows[1:]):
        line = np.flatnonzero((dy>=start)&(dy<end))
        cuts = np.r_[0.,np.cumsum(rng.uniform(274.,706.,rng.integers(6,9)))]
        cuts *= side/cuts[-1]
        u = (dx.flat[line]+rng.uniform(0.,side))%side
        v = dy.flat[line]
        cell = np.searchsorted(cuts,u,side='right')-1
        edge = np.minimum(np.minimum(u-cuts[cell],cuts[cell+1]-u),np.minimum(v-start,end-v))
        seam = np.clip((edge-1.72)/5.3,0.,1.)
        relief = np.clip(edge/(33.+9.*np.abs(rip.flat[line])),0.,1.)
        shade = rng.uniform(-11.,9.,(len(cuts),1))
        tone = [190.,166.,131.]+shade+rng.uniform(-4.,4.,(len(cuts),3))
        factor = .799+.151*seam+.05*relief
        rgb.reshape(-1,3)[line] = tone[cell]*factor[:,None]
        mm.flat[line] = 10.*seam+relief*(14.+rng.uniform(-8.,9.,len(cuts))[cell])
    rgb += (4.83*wash+4.73*rip+5.96*chip+7.55*grit)[:,:,None]
    mm += 5.69*wash+2.98*rip+1.3*chip+.53*grit
    return atlas(rgb,mm,(side,side),.594,'dressed travertine')


@lru_cache(None)
def moulding(name):
    return {'pinwheel':rosettes,'vine':heart,'acanthus':frond,
            'capital':corbel,'eggs':eggs,'mosaic':jewel,'ashlar':rubble}[name]()


@lru_cache(None)
def pavement():
    """Two colours of worn paving laid on the diagonal under the arcade."""
    n = 1024
    size = 3657.6  # four nominal three-foot squares per repeat
    y,x = (np.indices((n,n),dtype='f')+.5)*(size/n)
    rng = np.random.default_rng(1891)
    grain = rng.standard_normal((n,n)).astype('f')
    coarse = noise(rng,n,7)
    stain = noise(rng,n,28)
    sand = noise(rng,n,349)
    pit = noise(rng,n,117)
    step = size*.25
    row = (y/step).astype(int)
    col = (x/step).astype(int)
    def joint(a):
        return np.abs((a+.5*step)%step-.5*step)
    edge = np.minimum(joint(x),joint(y))+sand*.84+pit*.55
    seam = np.clip((5.7-edge)*.32,0.,1.)
    rim = np.clip((12.-edge)*.118,0.,1.)
    slab = row*4+col
    shade = np.where((row+col)%2==1,1,0)
    tones = np.array([[174.,156.,140.],[151.,109.,92.]])
    rub = (6.*coarse+5.*stain+3.*pit+3.*sand+3.25*grain
           +rng.uniform(-6.,5.,16)[slab]+5.*rim-57.*seam)
    rub -= np.clip((-2.-pit)*12.,0.,10.)
    mm = .4*coarse+.23*pit+.13*sand+.09*grain-1.4*rim-3.5*seam
    tiles = atlas(tones[shade]+rub[:,:,None],mm,(size,size),.88,'gallery paving')
    tiles['pbrMetallicRoughness']['roughnessFactor'] = .54
    return tiles


@lru_cache(None)
def motion_study():
    """Recast the border and mounting, with a shorter account of the experiments."""
    n = 1024
    metal = Image.new('L',(n,n))
    w = ImageDraw.Draw(metal)
    for a in (4,15,48,58):
        w.rectangle((a,a,n-a,n-a),159,width=3)
    for i in range(10):
        x = 33+round(i*958/9)
        for z in (33,991):
            w.rectangle((x-10,z-9,x+10,z+9),198,width=3)
            w.rectangle((z-10,x-9,z+10,x+9),198,width=3)
            if i<9:
                w.rectangle((x+17,z-3,x+90,z+3),138)
                w.rectangle((z-3,x+17,z+3,x+90),138)
    for x in (82,942):
        for y in (83,941):
            for r in range(16,1,-1):
                w.ellipse((x-r,y-r,x+r,y+r),int(252.*np.sqrt(1.-(r/16)**2)))
    # Vertical tracking and type sizes are in an unstretched square chart.
    def line(y,words,width,h):
        typeset(metal,words,((n-width)//2,y,width,h),255,'Georgia',6)
    line(78,'IN COMMEMORATION OF',658,31)
    line(137,'THE MOTION PICTURE EXPERIMENTS',752,25)
    line(170,'ON THE PALO ALTO FARM',562,25)
    line(210,'1878  ·  1879',237,28)
    line(278,'LELAND STANFORD',578,38)
    line(339,'SPONSORED THE STUDY OF MOTION',717,22)
    line(373,'BY SEQUENTIAL PHOTOGRAPHY',638,22)
    for y,who,lines in (
        (459,'EADWEARD J. MUYBRIDGE',('PHOTOGRAPHED THE SUBJECTS AND','PROJECTED THE IMAGES IN SEQUENCE')),
        (619,'JOHN D. ISAACS',('DESIGNED THE ELECTRICAL EQUIPMENT',)),
        (748,'J. D. B. STILLMAN, M.D.',('STUDIED THE GAIT OF THE HORSE','FROM THE PHOTOGRAPHS'))):
        w.polygon([(503,y-35),(512,y-43),(521,y-35),(512,y-27)],204)
        line(y,who,len(who)*25,26)
        for i,words in enumerate(lines):
            line(y+37+i*29,words,len(words)*19,20)
    line(912,'STANFORD UNIVERSITY  ·  1929',619,21)
    rng = np.random.default_rng(1929)
    aged = .72*noise(rng,n,31)+.57*noise(rng,n,88)+.4*noise(rng,n,12)
    fleck = noise(rng,n,411)
    relief = np.asarray(metal,dtype='f')/255.
    patina = (np.clip(.666+.145*aged+.051*fleck,0.,1.)*(1.-relief))[:,:,None]
    y,x = np.indices(relief.shape)
    rim = np.minimum(np.minimum(x,n-x),np.minimum(y,n-y))<53
    patina[rim] *= .19
    surface = [46.,45.,38.]+patina*[26.,82.,89.]+relief[:,:,None]*[142.,123.,94.]
    chart = atlas(surface+(fleck*6.+aged*2.)[:,:,None],.95*relief+.032*fleck,
                  (548.,746.),.78,'verdigris bronze')
    chart['pbrMetallicRoughness']['roughnessFactor'] = .48
    return chart
