"""Original lobby prints and short directions in the hall.

Keep announcements evergreen. No invented dates, performers or quotes.
The house diagram is drawn from the vertices of the same seating plan
that places the chairs.
"""
from math import cos, sin, pi
import numpy as np
from PIL import Image, ImageDraw
from pieces import typeset

ivory = (244,238,221)
night = (32,31,29)
cardinal = (157,36,39)
teal = (22,77,86)
gold = (221,181,115)


def show(name):
    im = Image.new('RGB',(640,1024),night)
    d = ImageDraw.Draw(im)
    band = (6,155,633,843)
    if name=='Recital':
        d.rectangle(band,cardinal)
        # Outline of the tail, tangent gold strings and the ivory keys.
        d.ellipse((92,209,492,771),night)
        d.rectangle((92,445,485,806),night)
        d.ellipse((413,336,901,632),cardinal)
        d.polygon(((318,401),(549,622),(549,808),(246,808)),night)
        for j in range(27):
            d.line((129+8*j,650-284*sin(.049*j+1.33),132+j*14,709),gold,2)
        d.rectangle((126,704,519,724),ivory)
        for j in range(28):
            x = 126+14*j
            d.rectangle((x,709,x+12,783),ivory)
            if j%7 not in (2,6):
                d.rectangle((x+9,706,x+17,755),night)
    elif name=='Chamber':
        d.rectangle(band,teal)
        for j,(x,y,c,flip) in enumerate(((166,410,ivory,1),(323,389,gold,-1),(431,591,cardinal,-1))):
            a = j*.26-.154
            def point(u,v):
                return (int(x+cos(a)*u+sin(a)*v),int(y+cos(a)*v-sin(a)*u))
            # A concert programme composed of abstract resonator shapes.
            for r,k in ((95,-31),(119,93)):
                contour=[point(flip*r*cos(t),k+sin(t)*r) for t in np.linspace(0.,2.*pi,66)]
                d.polygon(contour,c)
            d.line((point(-31,-172),point(-16,36)),night,25)
            for k in range(4):
                d.line((point(k*8-41,-163),point(k*8-14,177)),night,2)
            d.line((point(-41,63),point(39,66)),night,8)
    else:
        d.rectangle(band,(186,69,39))
        for j in range(13):
            c = ivory if j%2==0 else gold
            t = j*.192
            d.arc((int(155-j*17),178+j*15,int(673-j*18),707+j*11),235+j*9,474+j*3,c,6)
            d.line((181+j*9,321+j*33,400+92*cos(t),241+j*39),night,4)
    typeset(im,'Stanford Live',(37,46,480,74),ivory,'Georgia')
    typeset(im,name,(36,874,369 if name=='Recital' else 437,69),ivory,'Georgia')
    typeset(im,'BING CONCERT HALL',(38,963,324,23),gold,'Arial Bold',22)
    return im


def ticket():
    im=Image.new('RGB',(1220,380),(64,44,39))
    typeset(im,'Stanford Live',(65,51,425,64),ivory)
    typeset(im,'Ticket Office',(59,169,925,133),ivory,'Georgia')
    return im


def panel(name,caption='',wine=False):
    im=Image.new('RGB',(1000,259),cardinal if wine else (53,43,36))
    w = min(894,61*len(name))
    typeset(im,name,((1000-w)//2,34 if caption else 67,w,98),ivory,'Arial')
    if caption:
        w=min(874,31*len(caption))
        typeset(im,caption,((1000-w)//2,163,w,53),gold,'Arial')
    return im


def seat_map(rows):
    im=Image.new('RGB',(906,1260),ivory)
    d=ImageDraw.Draw(im)
    typeset(im,'Bing Concert Hall',(58,63,764,86),cardinal)
    typeset(im,'STANFORD LIVE',(60,186,298,26),night,'Arial Bold',21)
    d.line((57,239,846,239),gold,2)
    # Bottom of the page is the audience entrance. Small strokes
    # preserve individual seats and gaps at the two centre aisles.
    def xy(x,z):
        return np.array([453+18.19*z,685-16.23*x])
    for x,y,z,u,v in rows:
        x1,z1 = xy(x,z)
        vec = np.array([u*.9,v*.804])*4.12
        hue = cardinal if abs(z)<9.1 and x<16.3 else teal
        d.line((x1-vec[0],z1-vec[1],x1+vec[0],z1+vec[1]),hue,6)
    d.arc((312,493,594,774),180,360,gold,4)
    typeset(im,'Stage',(386,562,134,43),night,'Georgia Italic')
    typeset(im,'Center',(368,1025,170,39),night)
    typeset(im,'Choral Terrace',(318,263,270,35),night)
    for x in (35,685):
        typeset(im,'Terraces',(x,949,179,32),teal)
    d.line((57,1091,846,1091),gold,2)
    typeset(im,'Main level',(54,1130,257,53),night)
    typeset(im,'L',(782,1123,51,65),cardinal,'Arial Bold')
    return im


def prints(rows):
    from bing import atrium
    p = atrium()
    p.palette('seating',seat_map(rows),'printed metal')
    p.palette('sales',ticket(),'printed metal')
    for s in ('Recital','Chamber','Orchestra'):
        p.palette(s,show(s),'printed metal')
    for key,title,line in [
        ('hall','Concert Hall','Center   /   Terraces'),
        ('chorus','Concert Hall','Choral Terrace'),
        ('service','Guest Services',''),
        ('bar','Refreshments',''),
        ('elevator','Elevator','L   /   SL'),
        ('studio','Bing Studio',''),
        ('toilets','Restrooms',''),
        ('tickets','Ticket Office',''),
        ('lobby','Lobby','')]:
        p.palette(key,panel(title,line,key in ('hall','chorus')),'printed metal')
    return p.maps
