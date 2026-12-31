"""Paintings made for The Long Afternoon, a fictional Anderson exhibition.

Coordinates on the stretcher run from 0 to 1000. Each composition is drawn
at the aspect of its physical frame. Keep the quiet areas of pigment too.
Subtle paper, weave and brush textures read at closer viewing distances.
"""
from math import sin, cos
import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def colour(s):
    if isinstance(s,str):
        return tuple(bytes.fromhex(s))
    return tuple(np.uint8(np.clip(s,0,255)))


def mix(a,b,t):
    return tuple(np.rint((1-t)*np.array(colour(a))+t*np.array(colour(b))).astype(int))


def spline(points,n=60):
    # Interpolating Catmull-Rom spline, constant parameter per interval.
    pts = np.array([points[0],*points,points[-1]])
    t = np.linspace(0.,1.,n,endpoint=False)[:,None,None]
    a,b,c,d = pts[:-3],pts[1:-2],pts[2:-1],pts[3:]
    q = .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t)
    return np.vstack((q.transpose(1,0,2).reshape(-1,2),points[-1]))


class Studio:
    def __init__(self,aspect,seed):
        self.rng = np.random.default_rng(seed)
        self.aspect = aspect
        self.scale = np.array([min(1.,aspect),min(1.,1/aspect)])*1.42
        self.image = Image.new('RGB',tuple(np.rint(1000*self.scale).astype(int)))
        self.pen = ImageDraw.Draw(self.image,'RGBA')

    def path(self,q):
        return [tuple(pt) for pt in np.rint(np.array(q)*self.scale).astype(int).tolist()]

    def area(self,c,q,a=255):
        self.pen.polygon(self.path(q),colour(c)+(a,))

    def rect(self,c,x,y,u,v,a=255):
        self.pen.rectangle(self.path([(x,y),(u,v)]),colour(c)+(a,))

    def disc(self,c,x,y,r,a=255,w=None):
        w = w if w is not None else r/self.aspect
        self.pen.ellipse(self.path([(x-w,y-r),(x+w,y+r)]),colour(c)+(a,))

    def line(self,c,q,w,a=255):
        self.pen.line(self.path(q),colour(c)+(a,),max(1,round(w*self.scale[1])),joint='curve')

    def brush(self,c,marks,width,a=240,fray=.14):
        # Drag an uneven brush along a curved path, then pull a few dry
        # bristles over the edge. Leave the ragged ends untrimmed.
        rng = self.rng
        pts = spline(marks,26)
        d = np.gradient(pts,axis=0)*[self.aspect,1.]
        d /= np.maximum(.000001,np.linalg.norm(d,axis=1)[:,None])
        normal = np.column_stack((d[:,1]/self.aspect,-d[:,0]))
        x = np.arange(len(pts))
        v = np.interp(x,np.linspace(0,len(pts),11),rng.uniform(.64,1.21,11))
        v += rng.normal(0,fray*.23,len(pts))
        v[0] *= .42
        v[-1] *= .26
        normal *= (v*width*.5)[:,None]
        self.area(c,np.vstack([pts+normal,(pts-normal)[::-1]]),a)
        for j in range(19):
            k = rng.uniform(-1.-fray,1.+fray)
            lo = int(rng.uniform(0,.61)*len(pts))
            hi = min(len(pts),lo+int(rng.uniform(.31,.87)*len(pts)))
            ink = mix(c,'040f17' if j%2 else 'f5e4c9',rng.uniform(.046,.32))
            self.line(ink,(pts+normal*k)[lo:hi:2],width*rng.uniform(.012,.048),
                      int(a*rng.uniform(.12,.63)))

    def horizon(self,c,y,amplitude,n=18,a=255):
        x = np.linspace(-12,1012,152)
        y += np.interp(x,np.linspace(0,1000,n),self.rng.uniform(-amplitude,amplitude,n))
        y += self.rng.normal(0.,amplitude*.082,len(x))
        self.area(c,[(-12,1010),*zip(x,y),(1012,1010)],a)

    def finish(self,side,stock):
        shape = tuple(np.maximum(48,np.int32(self.scale/self.scale.max()*side)))
        a = self.image.resize(shape,Image.Resampling.LANCZOS)
        if stock=='wash':
            a = a.filter(ImageFilter.GaussianBlur(.66))
        grain = np.zeros(shape[::-1],'f')
        for count,amount in ((8,2.66),(38,1.88),(108,1.55)):
            im = Image.fromarray(self.rng.normal(0,amount,(count,count)).astype('f'))
            grain += np.asarray(im.resize(shape,Image.Resampling.BICUBIC))
        if stock in ('linen','oil'):
            grain[::3] += 2.1
            grain[:,::3] -= 1.4
        grain += self.rng.normal(0.,2.8 if stock=='oil' else 1.66,grain.shape)
        return Image.fromarray(np.uint8(np.clip(np.asarray(a)+grain[:,:,None],0,255)))


def switchback(s,_):
    """A trail through the foothills at sunset."""
    s.rect('294455',0,0,1000,1000)
    s.disc('ce6744',762,172,340)
    s.disc('f6be63',762,172,181)
    s.line('ffe8ac',[(0,113),(874,113)],3,143)
    s.area('64928b',[(0,88),(254,213),(455,143),(761,356),(1000,202),(1000,1000),(0,1000)])
    s.area('375f62',[(0,291),(292,344),(551,231),(881,397),(1000,362),(1000,1000),(0,1000)])
    s.area('e6964c',[(0,452),(226,382),(536,538),(849,316),(1000,468),(1000,997),(0,1000)])
    s.area('ae3c32',[(0,476),(206,554),(486,366),(668,508),(481,671),(0,876)])
    s.area('763142',[(142,504),(227,546),(426,421),(331,574),(197,693)],196)
    s.area('3a3342',[(0,920),(238,656),(520,685),(918,461),(1000,536),(1000,1000),(0,1000)])
    s.brush('25454b',[(0,978),(253,841),(581,883),(775,633),(1020,608)],158)
    s.brush('171d31',[(-43,970),(184,910),(516,972),(940,686),(1110,826)],104)
    s.brush('f6d586',[(181,1012),(358,860),(685,668),(418,593),(592,448)],29)
    s.line('fff3c6',spline([(175,1009),(358,851),(686,659),(419,591),(592,445)]),4)
    for x,y,h in ((96,525,312),(117,562,229),(135,502,327),(834,719,173),(873,715,381)):
        s.brush('162f3d',[(x,y),(x-9,y-h*.53),(x+6,y-h)],34)
    for j in range(165):
        x,y = s.rng.uniform([4,691],[320,975])
        s.line('ffbe52',[(x,y),(x+11,y-9)],s.rng.uniform(1.,5.),143)


def coast(s,index):
    palettes = [
        'efd29c b96754 a25c59 493b55 233751 335e68 d6cbb0',
        '94bdbe f3d994 6893a4 226d85 37505a 2f4345 f7e8bd',
        '202c49 95c0c2 303f68 1a2444 161d31 343b50 d9c383',
        'ffdb9a f58c53 b25341 724147 7f3642 382c41 dbe4cd',
        'f5ebd7 b7cda4 98aba2 587a79 41727e 23505d f5e4c2']
    sky,orb,h1,h2,h3,sea,glow = palettes[index].split()
    s.rect(sky,0,0,1000,1000)
    for i in range(9):
        y = 75+i*61
        s.brush(mix(sky,orb,.12+i*.052),[(-65,y),(375,y+38),(1032,y-12)],112,124)
    centre = [373,604,245,748,408][index]
    s.disc(orb,centre,318,114+index*9)
    s.horizon(h1,345,98,9)
    s.horizon(h2,421,119,7)
    s.horizon(h3,477,54,8)
    s.horizon(sea,508,2.2)
    for i in range(124):
        row = s.rng.uniform(508,971)
        x = centre+s.rng.normal(0,46+.166*(row-508))
        w = s.rng.uniform(3,18)+.041*(row-508)
        s.line(glow,[(x-w,row),(x+w,row)],s.rng.uniform(1.,6.),int(s.rng.uniform(72,197)))
    for i in range(24):
        x,y = s.rng.uniform([0,520],[910,996])
        s.line(sky,[(x,y),(x+s.rng.uniform(33,180),y)],1.9,113)
    # A strip of sand, or piers and their low reflections.
    if index in (0,3,4):
        for j,(y,c) in enumerate(((832,glow),(873,orb),(917,h3))):
            s.brush(c,[(-100,y+114),(195,y-18),(630,y+43),(1031,y-183)],36+55*j,209)
        for i in range(19):
            a = s.rng.uniform(724,1047)
            y = 949-.74*(a-763)
            s.line(h3,[(a,y+186),(a-27,y)],s.rng.uniform(4,12))
    else:
        for i in range(8):
            x = 427+79*i
            y = 605+18*i
            s.rect('182330',x,y-72,x+14,y)
            s.line(h2,[(x+6,y+14),(x+21,y+129)],12,147)
        s.line(h3,[(400,539),(1028,679)],32)
        s.line(orb,[(400,523),(1028,663)],6)


def grove(s,index):
    colours = [
        'f9cd7e f6972f e55e26 b13720 553230 834022 22373a',
        'a7ccd6 e2d2a5 cd7049 9a3537 432c35 3d6162 1e3e45',
        'eadbb5 95b37e 567957 266259 173536 765033 333232',
        'e8e0e0 d0886f e1562b c33f27 572928 303738 2c2835'][index].split()
    s.rect(colours[0],0,0,1000,1000)
    s.horizon(colours[3],600,96)
    s.horizon(colours[1],746,53)
    for j in range(27):
        x = s.rng.uniform(-44,1033)
        k = s.rng.uniform(.051,.29)
        y = 533+k*1161
        dx = s.rng.uniform(-89,94)
        s.area(colours[4],[(x,y),(x+87*k,y),(x+93+1208*k,1010),(x+1201*k,1010)],133)
        s.line(colours[5],[(x,y),(x+dx,-46)],112*k)
        for i in range(46):
            c = mix(colours[int(s.rng.integers(1,5))],colours[0],s.rng.uniform(.0,.25))
            px = x+dx+s.rng.normal(0.,64)
            py = y-s.rng.uniform(235,970)
            r = s.rng.uniform(17,61)
            s.area(c,[(px,py),(px+r,py-14),(px+r*.336,py+r),(px-r,py+r*.57)],214)
    for x,y,k in ((146,887,1.13),(721,777,.843),(933,1028,1.262),(72,948,.57)):
        s.brush(colours[-1],[(x,y),(x-46,y*.5),(x+13,-13)],57*k)
        for i in range(5):
            h = y*s.rng.uniform(.34,.77)
            d = (-1)**i*s.rng.uniform(145,297)
            s.brush(colours[-1],[(x-39,h),(x+d*.5,h-105),(x+d,h-342)],15*k)
    for i in range(298):
        x,y = s.rng.uniform(0,1000,2)
        if y<612 and x<432 and index==2:
            continue
        d = s.rng.uniform(6,17)
        s.line(colours[s.rng.integers(1,4)],[(x,y),(x+d,y-5)],s.rng.uniform(4,12),209)


def room(s,k):
    wall,shade,cloth,cut,lamp,ink = [
        'edcca2 69858e e3af52 ad4537 f6e6b2 2e3440',
        '294558 5b7695 a64a34 e59544 f4c766 172c3a',
        'cab580 62806c 456952 d56238 f6db93 333c35',
        'edbdab 5f8086 9d3834 d18c47 fdd379 423037'][k].split()
    s.rect(wall,0,0,1000,1000)
    s.area(shade,[(0,0),(197,0),(197,601),(0,803)])
    s.area(ink,[(0,803),(197,601),(1000,601),(1000,1000),(0,1000)])
    s.rect(ink,269,51,863,541)
    s.rect(lamp,285,72,847,520)
    s.area(shade,[(285,434),(487,262),(628,308),(847,177),(847,524),(285,524)])
    s.area(cut,[(285,451),(588,404),(847,289),(847,524),(285,524)])
    s.rect(ink,490,60,503,539)
    s.rect(ink,272,375,863,386)
    s.area(lamp,[(327,598),(821,597),(638,1000),(45,1000)],121)
    s.area(cloth,[(12,838),(602,616),(956,669),(850,1024),(112,1024)])
    s.line(cut,[(58,860),(638,653),(982,721)],14)
    s.disc(wall,529,771,81,255,172)
    s.disc(ink,529,771,65,255,149)
    for x,y,r in ((452,754,49),(522,717,55),(579,761,47),(544,794,42)):
        s.disc(cut,x,y,r)
        s.disc(lamp,x-5,y-r*.5,r*.183,145)
        s.line(ink,[(x,y-r+.7),(x-12,y-r-22)],6)
    s.area(shade,[(701,699),(701,494),(725,443),(725,354),(787,354),
                  (787,454),(818,501),(818,699)])
    s.line(lamp,[(792,667),(791,501),(773,447)],12,201)
    if k%2:
        for j in range(7):
            x,y = s.rng.uniform([582,89],[922,331])
            s.line(ink,[(743,364),(x,y)],7)
            for i in range(12):
                xx,yy = s.rng.normal([x,y],[26,43])
                s.disc(lamp if i%4==1 else cut,xx,yy,s.rng.uniform(8,37),218)
    else:
        s.line(ink,[(153,0),(153,144)],8)
        s.disc(lamp,153,154,83)
        s.area(ink,[(68,161),(103,77),(205,77),(235,161)])


def current(s,k):
    grounds = ['f2e3c5','0f394d','b52e2a','e9e8df','c9b784','234b4e','382337','deaf60']
    pigments = ['152d3d 7a3531 d65926 506e64 e1ac57','08314a 257179 4d988b ecb749 eddfae',
        '702230 f68d42 1b3343 2a5a60 f0d8b1','26363f 923d26 1f2e2e ccc1ab 516775',
        '244242 34606c 142533 a44d32 e5ce9d','cbdbac 37857f 234259 171c3f d0894a',
        '316072 132f42 bb2454 b44637 f1a064','db6535 98273d 12404e 9b573d f3cc6c'][k].split()
    s.rect(grounds[k],0,0,1000,1000)
    for j in range(14):
        q = s.rng.normal(490,346,(5,2))
        if k in (0,2,4):
            q[:,0] = np.linspace(-63,1044,5)
            q[:,1] = (k+1)*35+q[:,1]*.75+183*np.sin(.79*j)
        elif k in (3,5,6):
            q[:,1] = np.linspace(-152,1058,5)
            q[:,0] = j*64+q[:,0]*.18
        else:
            q = s.rng.normal(500,304,(6,2))
        s.brush(pigments[j%5],list(q),s.rng.uniform(118,369)/(1.+.121*j),
                int(s.rng.uniform(142,248)),.38)
    for j in range(46):
        pts = s.rng.normal(s.rng.uniform(45,891,(1,2)),108,(4,2))
        s.line(pigments[s.rng.integers(0,5)],spline(list(pts),8),s.rng.uniform(.6,4.5),190)
    for j in range(315):
        x,y = s.rng.normal([454,521],[284,219])
        s.disc(pigments[s.rng.integers(0,5)],x,y,s.rng.uniform(1.,8.),166)


def cutouts(s,k):
    base,cold,bright,dark,warm = [
        '303931 7ca896 fff4be 153139 e28239','df553f 346578 c7e6cb 302d39 ffd96b',
        'eee2c6 b5b898 008485 182a31 d24c31','3c4172 558dbc fb4d37 171d42 ffb641',
        'efe7d9 469792 efb52d 24384f be3140','1c545e 84abad e7dab0 102f3f e47e44',
        'e6b546 b6452d c9d5b5 203149 436b67','693a38 477176 f2c274 193548 a84133'][k].split()
    s.rect(base,0,0,1000,1000)
    if k in (0,3,6):
        s.disc(cold,330,456,393)
        s.area(dark,[(65,767),(770,116),(849,273),(224,918)])
        s.area(warm,[(557,-10),(707,-10),(655,773),(944,773),(971,924),(536,915)])
        s.disc(bright,569,491,173)
        for j in range(31):
            s.line(base,[(57,120+j*19),(814,323+9*j)],3,137)
    elif k in (1,5,7):
        s.area(cold,[(-17,602),(557,85),(1123,316),(876,1023),(-21,1043)])
        s.area(dark,[(261,78),(817,433),(751,836),(182,742)])
        s.disc(warm,596,583,315)
        s.area(bright,[(341,107),(478,124),(314,711),(839,388),(947,514),(186,913)])
        s.line(base,[(39,774),(743,962),(886,54)],9)
        s.rect(base,512,615,569,888)
    else:
        for i in range(6):
            for j in range(6):
                x,y = 71+143*i,72+142*j
                colour = [cold,dark,bright,warm,base][s.rng.integers(0,5)]
                if (i+j+k)%3:
                    s.area(colour,[(x,y),(x+137,y+14),(x+93,y+128),(x,y+131)])
                else:
                    s.disc(colour,x+67,y+64,64,255,64)
        s.area(dark,[(118,170),(281,89),(825,822),(693,871)],178)
        s.line(warm,[(64,856),(921,92)],19,197)


def field(s,k):
    # Parallel ripples with a different phase and period on each bank.
    base,near,far,ink = [
        'f1e2c4 dcae64 b44836 333446','183b52 147377 79b398 eddb9f',
        'd6d9b9 65998d 553349 202945','4c3841 b74c30 e2a43c f8e8b9',
        'f1eeec dfddd1 a4a7a7 353b42','235566 dc6254 f9b450 f3d891'][k].split()
    s.rect(base,0,0,1000,1000)
    x = np.linspace(-64,1064,109)
    for j in range(124):
        f = j/123
        y = 937-778*f+68*np.cos(.0067*x+7*f+.617*k)
        y += (56+5*k)*np.sin(.011*x-(k*.518+3.4)*f)
        y += s.rng.normal(0,2.,len(x))
        path = list(zip(x,y))
        c = mix(near,far,.5+.5*sin(14*f+.7*k))
        s.area(c,path+[(1067,0),(-67,0)])
        s.line(ink if j%9==0 else base,path,2.6,213)
    for j in range(5):
        x = 337+86*j
        y = 624+29*j
        s.line(ink,[(x,y),(x+67,y-305)],9)
        s.disc(ink,x+67,y-305,22)


def ink(s,k):
    s.rect('ede6dd',0,0,1000,1000)
    pigment = ['282f33','153e43','542437','aa4028'][k%4]
    centre = s.rng.uniform(271,634,(2,))
    for j in range(7):
        q = s.rng.normal(centre,[213,223],(4,2))
        s.brush(pigment,list(q),s.rng.uniform(7,96),int(s.rng.uniform(71,219)),.61)
    for j in range(14):
        q = s.rng.normal(centre,[167,206],(4,2))
        s.line('161f2a',spline(list(q),23),1.9,204)
    s.rect('ae442d',736,841,779,906)
    s.rect('f1e6d3',743,853,769,893)


def painting(artist,index,width,height,side):
    s = Studio(width/height,1009+813*index+sum(map(ord,artist.__name__)))
    artist(s,index)
    stock = {current:'oil',grove:'oil',ink:'wash',cutouts:'paper'}.get(artist,'linen')
    return s.finish(side,stock)


def flats(s,k):
    """Low tide in the sloughs, cut in several layers of ink."""
    sky,haze,reed,deep,bank,light = [
        'b7d0ca f1d1a7 5c8383 263f50 965635 ffd591',
        '3f506a de6f55 344356 212938 c65838 f1cc7f',
        '152939 47727b 799595 0d2133 245057 f4ddae',
        'e2ab66 ef8549 956351 322d44 b33824 ffd973'][k].split()
    s.rect(sky,0,0,1000,1000)
    for j in range(19):
        s.rect(mix(sky,haze,(j/19)**1.6),0,14*j+109,1000,422)
    x = [217,518,791,334][k]
    s.disc(light,x,201,91)
    s.horizon(reed,341,47,22)
    s.horizon(deep,382,14,12)
    s.horizon(sky,424,4)
    s.area(bank,[(0,426),(649,485),(391,583),(626,636),(0,697)])
    s.area(reed,[(1000,469),(574,573),(851,619),(190,850),(978,707),(1000,712)])
    for i in range(114):
        x,y = s.rng.uniform([0,433],[961,902])
        s.line(light,[(x,y),(x+s.rng.uniform(3,56),y)],s.rng.uniform(1,6),148)
    s.horizon(bank,886,133,6)
    s.horizon(deep,943,112,7)
    for j in range(19):
        x = s.rng.uniform(0,914)
        h = s.rng.uniform(110,331)
        s.line(deep,[(x,1004),(x-16,975-h*.7),(x-14,935-h)],4)
        s.disc(deep,x-14,934-h,31,255,4)
    if k%2:
        # A thin truss and a few unequal reflections.
        for j in range(9):
            x,y = j*118,427-j*6
            s.rect(deep,x,y-26,x+8,y+46)
            s.line(deep,[(x,y),(x+66,y-76),(x+118,y-6)],4)
            s.line(reed,[(x,y+54),(x-16,y+106)],6,151)
        s.line(deep,[(0,420),(1000,369)],19)
        s.line(light,[(0,413),(1000,362)],3)
    for i in range(17):
        x,y = s.rng.normal([622,198],[134,61])
        w = s.rng.uniform(7,25)
        s.line(deep,[(x-w,y-3),(x-7,y-8),(x,y),(x+w*.5,y-12),(x+w,y-11)],3)


def orbit(s,k):
    sky,rim,fill,line,accent = [
        '263e4c 528786 86b2a3 f6cd97 f06340',
        'debd85 d45d42 89272f 152d43 f2e1b8',
        'd1dbd0 669996 297071 273039 881c3b',
        '793435 f88132 3b293d f1a83d 1b2331'][k].split()
    s.rect(sky,0,0,1000,1000)
    x,y = [(291,423),(641,623),(528,348),(196,806)][k]
    for i in range(48):
        r = 978-19.85*i
        s.disc(mix(rim,fill,i/48),x,y,r)
        s.disc(sky,x,y,r-6)
    for i in range(3):
        xx,yy = x+104*cos(k+3*i),y+201*sin(k+i)
        s.disc(accent if i%2 else line,xx,yy,186-45*i,237)
    for i in range(9):
        xx,yy = s.rng.uniform(111,892,2)
        s.line(line,[(x,y),(xx,yy)],2)
        s.disc(line,xx,yy,s.rng.uniform(5,37))
        s.disc(sky,xx,yy,4)


def press(s,k):
    """A cut paper relief of fallen leaves with a registered second colour."""
    paper,venation,outline,pigment,shadow = [
        'ece3d3 a78742 193e40 638776 776452',
        'd47638 fcda8b 492f2c 99372e 582523',
        '173749 bddade f3e5bc 357283 35485e',
        'f4cca1 9e4d36 6b3849 cf5e30 87442c'][k].split()
    s.rect(paper,0,0,1000,1000)
    for i in range(11):
        o = [522,932]+s.rng.normal([0,0],[139,63])
        a = s.rng.uniform(-1.262,1.262)
        d = np.array([sin(a),-cos(a)])*s.rng.uniform(421,866)
        h = s.rng.uniform(.29,.65)
        across = np.array([-d[1],d[0]])*.17
        t = np.linspace(0,1,53)[:,None]
        centre = o+d*(h+t*(1.-h))+across*.36*np.sin(t*4.4)
        edge = across*(np.sin(t*np.pi)**.84)*(.84+.17*np.cos(t*19.))
        q = np.vstack([centre-edge,(centre+edge)[::-1]])
        s.area(shadow,q+(14,15),101)
        s.area(pigment if i%3 else outline,q,240)
        s.line(venation,np.vstack([o,centre]),4)
        for j in range(8,45,5):
            s.line(venation,[centre[j-4],centre[j]-edge[j]*.91],2)
            s.line(venation,[centre[j-5],centre[j]+edge[j]*.94],2)
    for j in range(270):
        x,y = s.rng.uniform(17,974,2)
        s.line(paper,[(x,y),(x+5,y+13)],2,116)


def parcels(s,k):
    """Folded maps of fruit orchards, towns and salt ponds."""
    pigment = [
        'f7e2b6 e9a244 616e50 374330 993922 c67428',
        'ebe2d1 1d6575 227980 529891 373e4c d3865d',
        'edd1a5 9f4e3a d9492f dc844d 5f4140 3f3344',
        'a8cbc8 60898d 203747 284a54 507478 d3cdad'][k].split()
    s.rect(pigment[0],0,0,1000,1000)
    for i in range(97):
        q = s.rng.integers(-2,17,2)
        w,h = s.rng.integers(1,7,2)
        x,y = q*73
        s.rect(pigment[s.rng.integers(1,6)],x+4,y+4,x+73*w,y+73*h,208)
        if i%6==0:
            for j in range(11):
                z = x+73*w*(j+1)/12
                s.line(pigment[0],[(z,y+4),(z,y+73*h)],4,130)
    p = s.rng.uniform(-114.,104.,7)
    rows = [(-36,391),(163,480),(344,644),(592,676),(731,536),(849,344),(1133,294)]
    path = spline([(x,y+z) for (x,y),z in zip(rows,p)])
    s.line(pigment[0],path,43)
    s.line(pigment[4],path,23)
    s.line(pigment[0],[(221,-27),(468,720),(986,1012)],13,193)
