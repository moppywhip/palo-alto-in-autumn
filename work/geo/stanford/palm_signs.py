"""Printed road plates and low campus directions along Palm Drive."""
from math import sin,cos,tau
import numpy as np
from PIL import Image,ImageDraw
from cantor import typeset
from pieces import Pieces

metal=(146,146,135)
silver=(176,173,161)
edge=(241,237,214)
red=(176,35,25)
dark=(39,42,41)
black=(24,24,23)


def octagonal_stop(p,x,z,y):
    for y0 in [y-.314,y+.285]:
        p.tube((x,y0,z-.061),(x,y0,z+.047),.012,metal)
        p.box((x,z+.034),.26,.023,y0-.027,.056,silver)
    # A metal back, rolled lip and reflective white keyline.
    def octagon(r,depth):
        return [(x+r*cos(tau*(i+.5)/8.),y+r*sin(tau*(i+.5)/8.),z+depth) for i in range(8)]
    back=octagon(.416,.047)
    outer=octagon(.416,.06)
    white=octagon(.4,.06)
    center=octagon(.378,.06)
    front=(x,y,z+.06)
    for i in range(8):
        p.face((back[i-1],back[i],outer[i],outer[i-1]),silver)
        p.face((outer[i-1],outer[i],white[i],white[i-1]),red)
        p.face((white[i-1],white[i],center[i],center[i-1]),edge)
        if i%2==0:
            p.face((center[i-1],center[i],center[i+1],front),red)
            p.face((back[i+1],back[i],back[i-1],(x,y,z+.047)),metal)
    sign=Image.new('RGB',(416,148),red)
    typeset(sign,'STOP',(9,16,398,114),edge,'Arial Bold',3.)
    p.palette('halt',sign,'stop sign metal',.67)
    p.run((x,z+.064),(1.,0.),.627,y-.112,.224,'halt')
    for h in [y-.314,y+.285]:
        p.tube((x,h,z+.059),(x,h,z+.071),.009,silver)


def leg(p,h):
    p.pole((0.,0.),-.244,h+.243,.036,dark,10)
    p.pole((0.,0.),-.032,.268,.054,(74,72,65),10)
    p.pole((0.,0.),.224,.024,.059,dark,12)
    for y in [.063,.171]:
        p.tube((0,y,-.062),(0,y,.062),.012,metal,6)


def plaque(p,label,w,h,y,paper,key,sign,ink=edge):
    panel=Image.new('RGB',(432,128),paper)
    draw=ImageDraw.Draw(panel)
    draw.rounded_rectangle((3,3,428,124),16,outline=ink,width=5)
    typeset(panel,label,(32,23,369,82),ink,'Arial Bold',4.)
    p.palette(key,panel,sign,.58)
    p.box((0.,.049),w,.019,y-h/2,h,silver)
    p.run((.0,.062),(1,0),w-.004,y-h/2+.002,h-.004,key)


def stop(p):
    leg(p,2.743)
    octagonal_stop(p,.0,.0,2.362)
    plaque(p,'4-WAY',.37,.135,1.886,red,'all way','stop sign metal')


def speed(p):
    leg(p,2.77)
    panel=Image.new('RGB',(360,453),edge)
    draw=ImageDraw.Draw(panel)
    draw.rounded_rectangle((7,7,351,445),14,outline=black,width=7)
    typeset(panel,'SPEED',(53,38,254,69),black,'Arial Bold',6.)
    typeset(panel,'LIMIT',(65,129,226,65),black,'Arial Bold',13.)
    typeset(panel,'25',(58,223,247,191),black,'Arial Bold',3.)
    p.palette('speed',panel,'traffic sign metal',.662)
    p.box((0.,.052),.611,.025,2.006,.765,metal)
    p.run((.0,.068),(1,0),.607,2.009,.759,'speed')


def warning(p,halt):
    # Square sheet installed point up. Crop the four corners in
    # geometry, so the diamond casts the same shadow as its silhouette.
    leg(p,2.868)
    yellow=(255,186,24)
    sign=Image.new('RGB',(600,600),yellow)
    d=ImageDraw.Draw(sign)
    d.line([(300,15),(585,300),(300,585),(15,300),(300,15)],black,8,joint='curve')
    if halt:
        d.polygon([(300+112*cos(tau*(i+.5)/8),367+112*sin(tau*(i+.5)/8)) for i in range(8)],red)
        d.polygon([(300,59),(407,187),(338,187),(338,227),
                   (262,227),(262,187),(193,187)],black)
    else:
        d.ellipse((256,122,305,170),fill=black)
        for pts,w in [([(300,200),(316,305)],69),([(286,211),(233,292)],27),
                      ([(295,205),(382,253),(391,310)],22),
                      ([(304,300),(284,363),(238,424)],32),([(321,292),(355,422)],32)]:
            d.line(pts,black,w,joint='curve')
            x,z=pts[-1]
            d.ellipse((x-w/2,z-w/2,x+w/2,z+w/2),black)
        for x0,x1,y in [(83,259,351),(309,324,351),(378,519,351),(191,409,462)]:
            d.line([(x0,y),(x1,y)],black,8)
    key='stop ahead' if halt else 'crosswalk'
    p.palette(key,sign,'traffic sign metal',.634)
    r=.537
    points=[(0.,-r),(r,.0),(0.,r),(-r,.0)]
    def plate(z):
        return [(x,y+2.46,z) for x,y in points]
    a,b=plate(.061),plate(.045)
    p.art[key].append((a,[(.5,1.),(1.,.5),(.5,.0),(.0,.5)]))
    p.face(b[::-1],metal)
    for i in range(4):
        p.face((a[i-1],b[i-1],b[i],a[i]),silver)
    for y in [2.123,2.805]:
        p.tube((0,y,-.064),(0,y,.072),.012,silver,6)
        p.box((0.,.031),.331,.023,y-.018,.045,dark)


def arrow(draw,x,y,size,s):
    draw.polygon([(x+s*size*i,y+size*j) for i,j in
                  [(-1,-.138),(.337,-.138),(-.142,-.622),(.22,-.622),(1.,0.),
                   (.22,.622),(-.146,.622),(.337,.138),(-1,.138)]],fill=edge)


def wayfinding(p,place):
    # Brown directional blades slip between grey rectangular uprights.
    # The two rows on the Roth sign have different background colours.
    mahogany=(54,38,37)
    brown=(68,53,48)
    parking=place=='parking'
    w,h=(1.022,1.094) if parking else (1.824,.852)
    base=.264 if parking else .293
    for s in (-1,1):
        x=(w+.073)*s*.5
        p.box((x,0.),.081,.112,-.26,h+base+.293,metal)
        p.box((x,0.),.083,.113,h+base+.031,.013,silver)
        p.box((x,0.),.151,.171,-.091,.146,(133,125,107))
        for t in [.137,.363,.610]:
            p.tube((x,base+h*t,.042),(x,base+h*t,.059),.008,silver,6)
    W=752
    H=round(h*W/w)
    panel=Image.new('RGB',(W,H),brown)
    draw=ImageDraw.Draw(panel)
    title='MUSEUM WAY' if place=='museum' else 'ROTH WAY'
    if parking:
        draw.rectangle((0,0,W,114),mahogany)
        typeset(panel,title,(58,25,298,51),edge,'Arial Bold',8)
        typeset(panel,'VISITOR PARKING',(54,158,643,77),edge,'Arial Bold',6)
        arrow(draw,W/2,366,126,1.)
        typeset(panel,title,(238,486,277,44),edge,'Arial Bold',9)
        typeset(panel,'ONLY PERMIT & DISABLED',(47,647,661,48),edge,'Arial Bold',5)
        typeset(panel,'PARKING ON THE OVAL',(92,718,570,47),edge,'Arial Bold',5)
    else:
        draw.rectangle((0,0,W,93),mahogany)
        typeset(panel,title,(135,23,339 if place=='museum' else 291,56),edge,'Georgia',7.)
        if place=='museum':
            arrow(draw,64,162,41,1)
            typeset(panel,'Cantor Arts Center',(125,120,553,57))
            typeset(panel,'Rodin Sculpture Garden',(125,214,584,56))
        else:
            draw.rectangle((0,94,W,214),(61,77,60))
            arrow(draw,63,155,41,-1)
            arrow(draw,63,276,41,1)
            typeset(panel,'ROTH WAY GARAGE',(126,123,573,58))
            typeset(panel,'Frost Amphitheater',(127,243,572,65))
    p.palette(place,panel,'direction sign metal',.738)
    p.box((.0,0.),w,.068,base,h,brown)
    p.run((0.,.049),(1.,0.),w-.006,base+.003,h-.006,place)
    for t in ([.26,.71] if parking else [.366,.729]):
        p.box((.0,-.041),w,.033,base+h*t,.036,(51,45,44))

# Survey coordinates along and across Palm Drive. The height is read from
# the finished surface at each post. For screen direction the last value
# rotates the normal of the sign in the horizontal plane.
signs=[
    (stop,514.12,6.517,2.865,-1,.075),
    (wayfinding,516.766,8.697,2.671,-1,.107,'roth'),
    (stop,533.085,-8.391,2.32,1,-.016),
    (warning,540.84,-9.45,2.31,-1,.13,False),
    (wayfinding,564.8,-9.212,2.061,1,.103,'parking'),
    (warning,589.314,-9.40,1.885,1,.076,True),
    (warning,639.941,6.391,1.723,-1,.031,False),
    (warning,640.083,-9.282,1.592,1,.075,False),
    (wayfinding,665.684,-9.287,1.63,1,.06,'museum'),
    (speed,839.213,-7.98,1.656,1,.056),
    (warning,848.088,-7.443,1.64,1,.075,False),
    (stop,857.562,7.13,1.681,-1,.014),
    (stop,890.482,-7.32,1.826,1,.039),
]


def replace_plates(part,name,vertices,ix,oval):
    # Two unlettered survey octagons on Campus Drive. Leave all
    # plates on the perpendicular approaches and all curb faces.
    if (part,name) not in [(464,'ground_5bb21663'),(465,'ground_5bb21663'),(466,'ground_23cfc1da')]:
        return ix
    q=vertices['p'][ix]
    x,z=oval.local(q.mean(1)).T
    blanks=((abs(x-857.56)<.2)&(abs(z-7.13)<.47))|((abs(x-890.48)<.2)&(abs(z+7.32)<.47))
    return ix[~(blanks&(q[:,:,1].max(1)>2.7))]


def fixtures(oval):
    for draw,x,z,y,s,a,*options in signs:
        if not oval.streets:continue
        wx,wz=oval.world([x,z])
        angle=oval.bearing+a
        pose=s*np.array([[sin(angle),0.,-cos(angle)],[0.,s,0.],[cos(angle),0.,sin(angle)]])
        p=Pieces(np.array([wx,y,wz]),pose)
        draw(p,*options)
        yield from p.finish()
