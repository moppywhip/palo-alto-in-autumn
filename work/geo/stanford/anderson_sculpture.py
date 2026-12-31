"""Freestanding works for The long afternoon.

The sculpture outdoors opens around a patch of sky. Its two folded plates
stand on independent shoes. Inside, smaller objects pick up the changing
shape of the opening as the visitor moves around them.
"""
from math import sin,cos,pi
import numpy as np
from PIL import Image, ImageDraw

from anderson_plan import pt, gallery, lobby, plaster, white, iron, zinc
from anderson_studio import spline, mix
from anderson_graphics import title, ink, rust, light, paper
from anderson_garden import front, outward, here, bed_at
from pieces import along, unit, strip


u = np.array((1.,0.))
v = np.array((0.,1.))
up = np.array((0.,1.,0.))
steel = (55,69,80)
copper = (163,85,49)
gold = (205,159,88)
teal = (56,106,101)
blue = (31,72,104)
detail = 'gallery carving'
paint = 'gallery metal'


def plinth(p,at,d,w,depth,y,h,colour=white):
    p.box(at,w-.074,depth-.074,y,.074,(78,69,60),d,zinc)
    p.box(at,w,depth,y+.067,h-.067,colour,d,plaster)
    if h>.431:
        p.box(at,w+.002,depth+.002,y+h-.034,.034,(237,232,220),d,plaster)
    return y+h


def card(p,q,d,y,number):
    q = np.asarray(q)
    p.box(q,.178,.013,y,.107,paper,d,paint)
    a,b = q+along(d,-.087,.009),q+along(d,.087,.009)
    x,z = (number%2)*.5,(number//2)*.25
    p.print_face(strip(a,b,y+.002,.103),'sculpture labels',x+.006,z+.006,x+.494,z+.244)


def sign(p,q,d,y,number):
    p.pole(q,y,.705,.017,iron,6,finish=zinc)
    p.pole(q,y,.015,.118,iron,12,finish=zinc)
    p.box(q,.203,.014,y+.653,.131,iron,d,zinc)
    card(p,q+along(d,0,.012),d,y+.664,number)


def tube(p,a,b,r,c):
    p.tube(a,b,r,c,7,finish=paint)


def plate(p,centres,broad,thin,colour,finish=paint):
    """A rolled steel strip, four sides through every station."""
    last = None
    colours = [colour,mix(colour,(241,211,167),.21),mix(colour,steel,.20),
               mix(colour,(36,40,47),.34)]
    for q,w,t in zip(centres,broad,thin):
        row = np.array([q+w+t,q-w+t,q-w-t,q+w-t])
        if last is not None:
            for i,c in enumerate(colours):
                p.face((last[i-1],last[i],row[i],row[i-1]),c,finish)
        else:
            p.face(row[::-1],colours[3],finish)
        last = row
    p.face(last,colour,finish)


def fold(p,q,d,y,height,scheme,solid=False):
    # The two roots are splayed apart and anchored separately. A smaller
    # tapering blade rises in the air between them like a needle.
    side = along(d,0,1)
    length = np.array(pt(d,0.))*height
    depth = np.array(pt(side,0.))*height
    vertical = up*height
    for i,path in enumerate([
            [(-.293,0.),(-.412,.294),(-.312,.616),(.032,.883),(.311,1.0)],
            [(.349,0.),(.319,.224),(.118,.426),(-.213,.522),(-.409,.792)],
            [(-.061,0.),(-.027,.247),(.153,.665),(.135,.758),(.051,.92)]]):
        t = np.linspace(0.,1.,29)
        w = np.interp(t,[0.,.48,1.],[.068,.073,.006])[:,None]
        x,h = spline(path,7).T
        angle = i*.56+3.415*t
        r = np.array([-.108,.078,.179])[i]+.05*np.sin(4.6*t)
        centres = pt(q,y)+x[:,None]*length+h[:,None]*vertical+r[:,None]*depth
        broad = w*(np.cos(angle[:,None])*length+np.sin(angle[:,None])*depth)
        edge = .009*(np.cos(angle[:,None])*depth-np.sin(angle[:,None])*length)
        plate(p,centres,broad,edge,scheme[i],zinc if solid else paint)
        a = centres[0]
        p.box(a[[0,2]],height*.196,height*.182,y-.009,.045,steel,d,zinc)
        if solid:
            for k in (-1,1):
                for j in (-1,1):
                    foot = a[[0,2]]+along(d,k*.08*height,j*.074*height)
                    p.pole(foot,y+.033,.036,.024,iron,6,finish=zinc)


def outside(p):
    d = unit(front+.28*outward)
    centre = here(-7.842,17.724)
    y = bed_at(-7.842,17.724)
    p.box(centre,3.237,1.644,y-.178,.268,(123,117,107),d,'cast stone')
    p.box(centre,3.155,1.524,y+.089,.031,(56,61,64),d,zinc)
    fold(p,centre,d,y+.12,3.351,((36,74,91),(96,140,132),(176,98,55)),True)
    sign(p,here(-5.843,18.902),front,bed_at(-5.843,18.902),0)


def loom(p,q,y):
    # Crossed threads fill a pair of skew frames. Each coloured bundle
    # changes from a face-on veil to a narrow line when seen edge-on.
    c = pt(q,y)
    for j in range(3):
        colours = [(150,56,34),teal,gold]
        angle = -1.34+.743*j
        x = np.array([cos(angle),0.,sin(angle)])
        z = np.cross(x,up)
        a = c-.29*x-.24*z
        b = c+.25*x+.07*z
        l = c+1.414*up+.419*z-.25*x
        r = c+1.717*up+.493*x-.25*z
        for e,f in ((a,l),(r,b),(l,r),(b,a)):
            tube(p,e,f,.022,steel)
        for k in np.linspace(0,1,15):
            start = a*(1.-k)+l*k
            end = b*k+r*(1.-k)
            tube(p,start,end,.0095,mix(colours[j],gold,.22*k))


def vessel(p,q,y,size,glaze,folded=False):
    # Turn the soft stoneware and pull its lip out while the clay is wet.
    # The larger vessel has a square foot and six lobes. The darker slip
    # collects beneath each roll. The glaze follows the ridges of the clay.
    if folded:
        section = [(0,0),(.236,0),(.255,.039),(.26,.12),(.342,.159),
                   (.394,.25),(.369,.316),(.283,.321),(.328,.383),
                   (.389,.473),(.333,.544),(.265,.54),(.234,.606),
                   (.249,.73),(.367,.872),(.386,.911),(.352,.929),
                   (.31,.876),(.19,.687),(.142,.377),(.125,.17),(0,.122)]
    else:
        section = [(0,0),(.19,0),(.22,.09),(.38,.26),(.431,.49),
                   (.36,.66),(.266,.742),(.28,.929),(.331,.975),(.283,.991),
                   (.23,.904),(.213,.758),(.292,.654),(.363,.475),(.315,.284),(.106,.089),(0,.082)]
    a = np.linspace(0.,2*pi,52,endpoint=False)
    ring = np.column_stack([np.cos(a),np.zeros_like(a),np.sin(a)])
    prev = None
    for i,(r,h) in enumerate(spline(section,3)):
        h = max(0.,h)
        if folded:
            ripple = np.sin(6*a+6.29*h)
            rr = r*(1.+.168*ripple*min(1.,2.*h)-.073*np.cos(a*4+h*2))
            yy = h+.087*np.sin(a*2+9.*h)*h*h
            shift = [-.042*sin(8*h),0.,.061*h]
        else:
            ripple = np.sin(4*a+.47)
            rr = r*(1.+.106*ripple*h+.08*np.cos(a*3+h*6))
            yy = h*(1.+.048*np.sin(a*3+.51*h))
            shift = [.11*h**2,0.,-.064*h]
        if r==0.:
            yy[:] = h
        row = pt(q,y)+size*(rr[:,None]*ring+yy[:,None]*up+shift)
        if prev is not None:
            mouth = 47 if folded else 26
            tint = .5+.341*np.sin(6*h+.428*ripple+a)-.098*np.cos(13*a)+.047*np.sin(31*a+h)
            c = np.array(glaze[0])+(np.subtract(glaze[1],glaze[0])*tint[:,None])
            if i in (mouth,mouth+1) or folded and i in (13,28):
                c[:] = gold
            elif i>mouth+1:
                c = .72*np.array(steel)+.28*c
            for j,colour in enumerate(c):
                p.face((prev[j],prev[j-1],row[j-1],row[j]),colour,detail)
        prev = row


def eddy(p,q,y,size):
    # Offset, open coils of varying radius. Three feet touch the base.
    for j,rgb in enumerate([copper,teal,gold]):
        a = np.linspace(0.,2*pi,57)
        phi = -.93+.786*j
        direction = np.array([cos(phi),0.,sin(phi)])
        tangent = np.cross(direction,up)
        ring = np.cos(a[:,None])*direction+np.sin(a[:,None])*up
        radius = .37+.089*j
        z = .17*np.cos(a*2.+.69*j)
        centre = pt(q,y)+size*((radius+.04)*up+radius*ring+z[:,None]*tangent)
        plate(p,centre,ring*.048*size,np.broadcast_to(.039*size*tangent,ring.shape),rgb)


def timber(p,q,y):
    """Cross-lap bundles of walnut and ash, pinned with short brass rods."""
    walnut = (116,64,43)
    ash = (201,163,103)
    madder = (149,49,30)
    # Each end lies beyond the two bars below. Rotate each pair through
    # a little more than ninety degrees so the daylight between turns.
    for i in range(14):
        phi = i*(pi/2+.129)-.24
        d = np.array([cos(phi),sin(phi)])
        centre = q+[.107*sin(.58*i),.095*cos(.492*i)]
        h = y+i*.107
        for k in (-1,1):
            length = 1.017+.161*sin(1.26*i+.84*k)
            bar = centre+along(d,.07*sin(i+2*k),k*(.252+.052*cos(.477*i)))
            wood = walnut if k<0 else ash
            colour = madder if i in (2,8,11) and k*(-1)**i==1 else wood
            p.box(bar,length,.133,h,.107,colour,d,detail)
            # Dark end grain and pairs of shallow kerfs beneath each pin.
            for sign in (-1,1):
                end = bar+sign*length*.5*d
                p.box(end,.004,.131,h+.001,.104,mix(colour,iron,.29),d,detail)
                p.box(end-.055*sign*d,.011,.136,h+.006,.098,steel,d,detail)
                p.pole(end-.119*sign*d,h+.067,.047,.021,gold,8,finish=paint)


def reeds(p,q,y):
    """A hollow sheaf of hand-folded copper leaves."""
    p.pole(q,y,.062,.349,steel,28,finish=paint)
    p.pole(q,y+.05,.031,.325,copper,28,finish=paint)
    for i in range(15):
        angle = i*2.4
        d = np.array([cos(angle),0.,sin(angle)])
        t = np.cross(d,up)
        height = 1.094+.991*(i/14.)**.812+.128*cos(i*1.83)
        root = np.array(pt(q,y+.076))+d*(.211-.008*i)
        tip = root+up*height+d*(.367-.027*i)+t*(.127*sin(1.535*i))
        start = root*.51+tip*.49
        tube(p,root,start+.121*up,.013,steel)
        leaf = (gold,teal,(181,78,40),(81,128,125),(156,100,55))[i%5]
        # Each face bends away from a raised midrib. Pinch the tip and
        # stem into the same fold so they catch a narrow line of light.
        curve = []
        for s in np.linspace(0,1,12):
            width = .003+.101*sin(pi*s)**.83
            ctr = (1-s)*start+s*tip-.114*sin(pi*s)*d
            wide = width*(t*cos(1.395*s)+d*sin(1.395*s))
            ridge = ctr+.465*width*(d*cos(1.395*s)-t*sin(1.395*s))
            curve.append([ctr-wide,ridge,ctr+wide])
        for a,b in zip(curve,curve[1:]):
            p.face([a[0],b[0],b[1],a[1]],leaf,paint)
            p.face([a[1],b[1],b[2],a[2]],mix(leaf,steel,.222),paint)


def eclipse(p,q,d,y):
    """Two rolled shells frame the brass disk at different heights."""
    right = np.array(pt(d,0.))
    side = np.cross(right,up)
    anchor = np.array(pt(q,y))
    ochre = (160,73,39)
    night = (34,54,70)
    for index,body in enumerate((night,ochre)):
        sign = index*2-1
        rim = mix(body,gold,.47)
        back = mix(body,iron,.372)
        bands = []
        for a in np.linspace(0.,2*pi,75):
            # A low-cut foot supports a sweep that runs to one side at
            # the crown. The jacked metal lip is brightest at the eye.
            h = 1.482+1.748*sin(a)+sign*.174*cos(a)
            x = 1.026*cos(a)+sign*(.246+.216*sin(2*a)-.18*sin(a))
            z = sign*(.435+.283*cos(2*a+.662))
            outside = anchor+max(.013,h)*up+x*right+z*side
            inside = (anchor+(1.985+.759*sin(a)+.062*sign)*up+
                      (.734*cos(a)+.119*sign)*right+sign*(.415+.126*cos(2*a))*side)
            edge = .039*side
            bands.append([outside-edge,outside+edge,inside+edge,inside-edge])
        for row,next_ in zip(bands,bands[1:]):
            for k,c in enumerate((back,body,rim,back)):
                j = (k+1)%4
                p.face([row[k],row[j],next_[j],next_[k]],c,zinc)
        # Welded shoes bear the plates just above the plinth.
        a = [r[0] for r in bands if r[0][1]<y+.062]
        base = np.mean(a,axis=0)[[0,2]]
        p.box(base,1.421,.442,y,.075,iron,d,zinc)
    pivot = anchor+1.878*up+.029*right
    rod = pivot+1.068*up
    tube(p,rod-.424*side,rod+.424*side,.028,steel)
    tube(p,pivot,rod,.013,steel)
    p.tube(pivot-.069*side,pivot+.069*side,.468,gold,52,finish=paint)
    for sign in (-1,1):
        tip = pivot+sign*.074*side
        p.tube(tip,tip+sign*.036*side,.348,(227,173,72),40,end_radius=.068,finish=paint)


def exhibit(p):
    titles = [('Open interval','Painted steel'),('Unravelling','Wire and brass'),
              ('Apricot glaze','Stoneware'),('Countercurrent','Bronze and brass'),
              ('Joinery','Walnut and ash'),('Hearth','Stoneware'),
              ('Reeds','Copper and steel'),('Eclipse','Steel and brass')]
    im = Image.new('RGB',(512,512),paper)
    draw = ImageDraw.Draw(im)
    for i,(label,text) in enumerate(titles):
        x,y = (i%2)*256,(i//2)*128
        draw.rectangle((x+19,y+14,x+41,y+18),rust)
        title(im,label,(x+19,y+31,min(len(label)*15,218),25),ink)
        title(im,text,(x+19,y+79,min(len(text)*11,211),18),ink,light,0)
    p.palette('sculpture labels',im,'gallery print')
    outside(p)
    # First floor, from the front glass towards the north project room.
    q = np.array([78.916,-24.167])
    loom(p,q,plinth(p,q,u,1.054,1.055,lobby,.542))
    card(p,q+.537*v,u,lobby+.274,1)
    q = np.array([70.571,-35.492])
    vessel(p,q,plinth(p,q,u,.772,.771,lobby,.966),.756,(copper,(244,188,104)))
    card(p,q+.395*u,-v,lobby+.675,2)
    q = np.array([88.571,-37.411])
    eddy(p,q,plinth(p,q,u,1.487,1.487,lobby,.633),1.374)
    card(p,q+.755*v,u,lobby+.388,3)
    # Two quiet works in the window rooms, one along the northern wing,
    # and a larger pair of pierced steel plates in the tall west gallery.
    q = np.array([72.567,-26.906])
    timber(p,q,plinth(p,q,u,1.59,1.366,gallery,.405))
    card(p,q+.806*u,-v,gallery+.223,4)
    q = np.array([72.317,-53.953])
    vessel(p,q,plinth(p,q,u,1.077,1.078,gallery,.817),1.058,((23,53,85),(75,148,149)),True)
    card(p,q-.55*v,-u,gallery+.521,5)
    q = np.array([87.621,-45.454])
    reeds(p,q,plinth(p,q,u,1.319,1.317,gallery,.308))
    card(p,q-.673*v,-u,gallery+.129,6)
    q = np.array([79.467,-72.419])
    d = unit([.824,.59])
    eclipse(p,q,d,plinth(p,q,d,3.002,1.946,gallery,.338,(178,157,129)))
    card(p,q+along(d,.914,.981),d,gallery+.136,7)
