"""Venetian mosaics on the Cantor facade.

The photographs are packed as independent, unmodified sheets. Only the UVs
pick out the small areas between the stone frames. See CREDITS.md for the
authors, licenses and the separately drawn interpretations.
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

from pieces import print_word, strip

assets=Path(__file__).resolve().parents[2]/'assets'/'stanford'

# Clockwise corners, in pixels from top left. Use the inner edge of the
# gold outline. The masonry itself casts the top and side shadows.
photos={
    'Rome':('Stevensaylor-Rome',[(115,156),(811,194),(842,594),(127,571)]),
    'Painting':('94rain-80',[(1759,1017),(2215,1067),(2216,1326),(1755,1287)]),
    'Sculpture':('Stevensaylor-Sculpture',[(177,234),(962,179),(967,632),(154,673)]),
    'Archeology':('Stevensaylor-Archeology',[(170,196),(988,196),(1012,648),(163,651)]),
}

# These are further into the portico. The returns of the jambs are
# illuminated by the reflected light from the stair.
door_art=[
    [(970,1119),(1092,1122),(1092,1177),(969,1175)],
    [(1194,1121),(1319,1122),(1320,1179),(1194,1177)],
    [(1430,1122),(1540,1122),(1541,1179),(1430,1177)]
]


def photograph(p,name,corners,key,bounds):
    if name not in p.maps:
        src=assets/(name+'.jpg')
        p.maps[name]=dict(name=key,sheet=src.read_bytes(),
                          pbrMetallicRoughness={'roughnessFactor':.55})
    with Image.open(assets/(name+'.jpg')) as im:
        uv=np.asarray(corners)/im.size

    # Subdivide the skewed exposures so the diagonal of the rectangle
    # is invisible across people's faces and the lines of the frame.
    q=np.asarray(bounds)
    def mix(values,s,t):
        return ((1-t)*((1-s)*values[0]+s*values[1])
                +t*((1-s)*values[3]+s*values[2]))
    for j in range(5):
        for i in range(8):
            h=[(i/8,(j+1)/5),((i+1)/8,(j+1)/5),((i+1)/8,j/5),(i/8,j/5)]
            p.art[name].append(([mix(q[[3,2,1,0]],s,t) for s,t in h],
                                [mix(uv,s,t) for s,t in h]))


def install(p):
    order=['Rome','Painting','Architecture','Egypt',
           'Cyprus','Sculpture','Archeology','Progress and Civilisation']
    for title,x in zip(order,[-31.77,-26.495,-21.29,-16.06,16.64,21.85,27.07,32.27]):
        # The bottom cartouche has to clear the projecting stone sill
        # when viewed from the grass underneath. The inherited recess
        # is window depth (47 cm) all the way through the mural.
        z=(-5.635 if x<0 else -5.403)-.000627*(x+(16.06 if x<0 else -16.64))
        p.box((x,z-.024),3.59,.038,12.362,2.082,(195,164,101),
              dir_x=(1.,-.000627),finish='gilding metal')
        a,b=(x-1.724,z+.001),(x+1.724,z-.001)
        shape=strip(a,b,12.524,1.854)
        if title in photos:
            photograph(p,*photos[title],'salviati smalti',shape)
        else:
            p.palette(title,study(title),'salviati smalti',.55)
            p.print_face(shape,title)

    for i,x in enumerate((-4.549,-.004,4.54)):
        z=-8.495+.00063*x
        middle=strip((x-1.022,z),(x+1.022,z),8.524,1.053)
        photograph(p,'Monniaux-2006',door_art[i],'mosaic transom',middle)

class Painter:
    """Local coordinates in the central field, 500 wide by 250 high."""
    def __init__(self):
        self.image=Image.new('RGB',(500,250),'#af947e')
        self.pen=ImageDraw.Draw(self.image)

    def patch(self,c,*xy):
        self.pen.polygon(xy,'#'+c)

    def line(self,c,w,*xy):
        self.pen.line(xy,'#'+c,width=w,joint='curve')

    def oval(self,c,x,y,rx,ry):
        self.pen.ellipse((x-rx,y-ry,x+rx,y+ry),'#'+c)

    def sky(self,a,b):
        for y in range(250):
            t=min(y/145,1.)
            self.pen.line((0,y,500,y),tuple(round(i+(j-i)*t) for i,j in zip(a,b)))

    def head(self,x,y,r,skin,hair,d=1):
        self.oval(hair,x-d,y-1,r+1,r+1)
        self.oval(skin,x+d*r*.26,y+r*.48,r*.82,r*.92)
        self.patch(skin,x,y,x+d*r*.91,y,x+d*r*1.29,y+r*.81,x,y+r)
        self.line('594442',1,x+d*r*.61,y+r*.31,x+d*r*.86,y+r*.24)
        self.line(hair,2,x-d*r,y,x,y,x+d*r*.55,y-r*.49,x+d*r,y)
        self.oval('ae8463',x-r*.1,y-r*.6,.52*r,.2*r)


def cyprus(m,rng):
    # The harbor panel at the inside end of the east wing. The bow
    # of a red ship breaks the diagonal of the quay, below the hills.
    P,L,E=m.patch,m.line,m.oval
    m.sky((130,160,183),(232,206,163))
    for _ in range(32):
        x=rng.integers(0,500)
        y=32+11*np.sin(x/50)+rng.integers(-6,6)
        E('ded5c1',x,y,rng.integers(8,34),rng.integers(1,6))
    P('aba7ac',0,68,42,35,87,48,116,28,181,47,203,31,237,49,291,51,
      318,65,358,48,403,69,461,45,500,59,500,150,0,150)
    P('767489',0,56,48,69,99,60,133,76,170,73,230,89,271,69,335,92,
      392,76,433,93,475,81,500,69,500,147,0,147)
    P('7a765d',0,82,67,94,150,91,190,101,246,82,328,101,419,98,500,81,500,166,0,166)
    P('ae8e69',0,111,500,107,500,250,0,250)
    for i in range(117):
        x,y=rng.integers(0,500),rng.integers(103,151)
        w=rng.integers(7,24)
        h=rng.integers(4,17)
        P('795751',x,y,x+w,y,x+w,y+h,x,y+h)
        P(rng.choice(['c1977a','c29f74','d8b993','a7856b']),x,y,x+w-4,y,x+w-4,y+h,x,y+h)
        L('e5cf9f',2,x,y,x+w-4,y)
        L('645351',1,x+3,y+2,x+3,y+h-2)
    P('788486',210,150,391,143,500,167,500,250,12,250)
    for _ in range(158):
        x=rng.integers(25,500)
        y=rng.integers(161,250)
        L(rng.choice(['b8aa93','676e77','aca597']),1,x,y,x+int(rng.integers(6,29)),y-1)
    P('6d5149',0,144,198,133,253,143,113,237,0,245)
    P('bc9066',0,148,174,142,223,147,79,218,0,225)
    L('f0cc99',5,55,248,257,149,400,143)
    for i in range(7):
        x=18+22*i
        P('c4966b',x,147,x+11,142,x+11,170,x,173)
        L('f4d8a4',2,x,147,x+11,142)
        L('4c4649',5,x+12,146,x+12,168)
    P('743936',135,219,299,212,372,179,342,223,285,234,152,235)
    P('bd654a',144,217,296,211,353,193,326,218,156,229)
    L('e7cb99',3,123,205,153,217,300,210,351,193,376,169)
    for x,y in ((191,136),(259,91)):
        L('604743',5,x,y,x,213)
        L('e6c993',2,x+2,y,x+2,208)
        L('61564a',1,x,y+9,x-55,209)
        L('ede2c8',1,x,y+7,x+72,207)
        P('e0d2b6',x+6,y+9,x+58,191,x+38,184,x+3,190)
        L('a9907a',3,x+5,y+11,x+40,181)
    for x,y in ((472,221),(403,202),(485,176),(31,208)):
        E('695c49',x,y,19,16)
        E('887745',x-6,y-7,11,9)


def egypt(m,rng):
    P,L,E=m.patch,m.line,m.oval
    m.sky((124,115,151),(222,160,117))
    for j in range(28):
        y=int(rng.integers(4,135))
        x=int(rng.integers(0,440))
        L(rng.choice(['dba889','988095','bd9391']),2,x,y,x+int(rng.integers(8,79)),y)
    P('a27867',0,133,178,106,269,131,415,102,500,107,500,250,0,250)
    P('b69b8a',0,147,171,151,318,138,500,160,500,250,0,250)
    P('948698',21,161,126,11,251,150)
    P('564c62',126,11,151,144,251,150)
    P('767285',0,91,77,42,150,157,0,169)
    for j in range(54):
        x,y=rng.integers(0,500),rng.integers(167,250)
        E(rng.choice(['887767','b3a58a','8b756a','dcc79b']),x,y,17,2)
    for x,y,h in ((43,200,171),(81,165,113),(11,188,128)):
        L('594d48',7,x,y,x+4,y-h)
        L('977960',2,x+3,y,x+8,y-h)
        for i in range(15):
            a=i*.45
            d=36*np.cos(a)
            rise=21*np.sin(a)
            P(rng.choice(['60624f','505650','787349','8a885b']),x,y-h+8,x+d*.71,y-h+rise-8,
              x+d*1.62,y-h+rise*1.54+19,x+d*.71,y-h+rise+2)
    for x,y,r in ((277,155,.85),(364,150,1.16)):
        # Long necks, lightly bent near legs, and saddles.
        E('705654',x+4,y+54*r,65*r,4)
        for dx,end in ((-24,-33),(-12,1),(19,29),(28,45)):
            L('604642',5,x+dx*r,y-7,x+(dx-6)*r,y+21*r,x+end*r,y+53*r,x+(end-8)*r,y+54*r)
        E('69504b',x,y-10,39*r,21*r)
        E('9f744f',x-2,y-16,37*r,14*r)
        L('845f47',12,x-22*r,y-4,x-48*r,y-12,x-59*r,y-41,x-71*r,y-45)
        L('d2ae84',3,x-23*r,y-9,x-45*r,y-17,x-54*r,y-45)
        E('5b4242',x-68*r,y-45,10*r,5*r)
        P('674549',x-19,y-26,x+25,y-33,x+20,y,x-25,y+2)
        L('e3c896',3,x-24,y-1,x+20,y-3)
        q=y-77*r
        P('654853',x-8,q+8,x+6,q+6,x+20,y-25,x-23,y-19)
        P('a28782',x-3,q+8,x+7,q+5,x+15,y-34,x-12,y-28)
        L('dcc399',6,x,q+13,x-15,q+23,x-28,q+21)
        L('615052',1,x-23,q+20,x-63*r,y-38)
        m.head(x,q,7*r,'ad8861','4d4644',-1)
    E('8a665e',424,222,32,4)
    P('dad9c1',412,147,425,142,430,172,448,218,416,221,406,212)
    P('989c98',411,151,401,202,415,218,425,216)
    L('d5c9b7',7,412,153,394,145,391,126)
    m.head(419,137,8,'825f49','4b4140',-1)

def architecture(m,rng):
    P,L,E=m.patch,m.line,m.oval
    m.sky((137,158,181),(222,204,173))
    P('666478',0,0,258,0,249,177,0,214)
    P('c7bea6',0,0,202,0,192,21,17,35,13,210,0,208)
    for i in range(5):
        x=26+36*i
        P('9f9ca5',x,29,x+26,25,x+28,182,x-3,188)
        L('c3c2bf',7,x+8,30,x+5,181)
        L('4f525e',4,x-2,31,x+21,28)
    P('a39982',390,43,500,33,500,219,390,211)
    P('706765',428,68,479,62,479,201,428,203)
    L('efd5a6',8,374,44,498,30)
    P('978875',0,179,500,180,500,250,0,250)
    for j in range(49):
        x,y=rng.integers(0,500),rng.integers(180,250)
        L(rng.choice(['746251','cdb593','8b8770']),2,x,y,x+16,y)
    # Seated assistant, timber and pieces of marble.
    E('534451',48,151,29,41)
    m.head(57,99,14,'bb9872','524948')
    P('9ca382',16,163,32,121,68,110,90,138,70,186,3,208)
    P('586452',24,142,39,128,53,158,56,194,11,211)
    L('a08c80',11,63,124,78,149,111,134)
    # The builder behind the raised blueprint.
    P('cbb08a',125,108,149,51,170,50,200,74,218,126,214,215,173,233,150,151)
    P('ded7b8',132,93,151,56,162,52,187,78,157,103)
    P('80614c',162,146,190,106,218,98,207,194,184,206)
    L('be956b',9,142,73,155,32,174,22)
    m.head(149,46,12,'bb8c60','544137',-1)
    # The central robed figure points to the height on the plan.
    P('87596a',258,45,303,44,317,123,336,208,284,214,259,145)
    P('bf8898',270,53,290,45,276,122,301,204,289,201,258,125)
    P('d19e99',297,50,307,60,300,139,307,199,282,125)
    L('653f50',4,258,94,311,103)
    L('b38775',13,269,58,237,49,217,15)
    L('d6ae96',5,268,54,241,41,217,14)
    L('c29983',13,299,54,316,98,280,90)
    m.head(284,30,14,'cfaa94','503c46',-1)
    # Apprentice on the right pushes against the lintel.
    P('715656',382,79,411,82,461,135,436,158,391,119,366,133,316,125,318,113,356,113)
    P('b69080',376,86,397,90,424,116,377,111,365,120,330,119)
    P('637790',414,122,447,132,451,160,410,181,383,153)
    L('725551',16,410,162,372,179,363,213,339,217)
    L('a07a6b',12,439,151,454,191,478,209)
    m.head(366,75,15,'9a705c','413c42',-1)
    # Plans and rule.
    P('b4b6b2',123,108,210,111,237,205,150,219)
    P('82939d',73,111,136,108,178,215,113,219)
    L('4f5c69',3,88,119,129,120,161,207,119,211,88,119)
    for i in range(3):
        L('59667a',2,109+9*i,150+22*i,126+8*i,151+22*i,133+8*i,166+22*i,115+9*i,166+22*i)
    P('817343',166,132,218,112,237,221,177,223)
    P('adb5bd',140,94,174,61,202,64,220,123,159,146)
    P('d9dfd8',152,100,172,74,177,125,207,106,211,118,162,139)
    L('d6b19a',12,158,87,133,110,111,122,103,138)
    L('56464b',4,155,151,228,118,282,103)
    L('6f4244',2,244,164,195,87,200,104)
    m.head(147,69,12,'b38c6e','59483e',-1)
    L('dbd9c7',4,126,66,159,58,165,65)
    P('b1b0ac',190,175,228,171,278,186,273,234,197,227)
    P('77767f',231,181,277,186,272,232,223,225)
    for x,y in [(172,227),(316,222),(300,214),(55,221),(454,237)]:
        P('cccab6',x-13,y-3,x+3,y-9,x+14,y+1,x+1,y+7)


def progress(m,rng):
    P,L,E=m.patch,m.line,m.oval
    P('803e59',0,0,500,0,500,250,0,250)
    P('906074',0,138,500,105,500,250,0,250)
    P('696478',0,0,119,0,112,209,0,234)
    P('b5a899',0,238,490,196,500,250,0,250)
    P('483e4d',158,138,254,129,265,160,186,238,142,235)
    # Gilded cabinet with blue and white tile panels.
    P('4a4147',243,72,355,53,367,201,251,213)
    P('86684c',262,56,312,33,371,51,362,83,255,98)
    for y in [60,83,142,197]:
        L('bb9657',5,248,y,348,y-5,371,y)
    for i in range(3):
        x=255+i*32
        P('baab9b',x,83,x+28,81,x+30,132,x+1,135)
        for u in [x+7,x+20]:
            for v in [92,111,126]:
                E('757c99',u,v,5,4)
                E('d4cbb7',u,v,3,1)
    L('534c5b',9,381,151,477,141,478,212)
    L('827055',9,397,200,395,147,475,140,466,205)
    L('c19865',2,404,148,460,141)
    for x,y,r,c1,c2 in [(454,82,24,'706f9c','b9b0bf'),(409,49,21,'634744','bc955b'),
                         (230,80,24,'927d82','cbc7b3'),(316,47,16,'754f45','967846'),
                         (258,188,19,'664e47','bba062'),(482,175,12,'645779','968498')]:
        E(c1,x,y,r,r*1.19)
        E(c2,x-6,y-5,r*.56,r*.87)
        L(c1,int(r*.77),x,y-r*.85,x,y-r*1.77)
        L(c2,4,x-.55*r,y-r*1.68,x+.55*r,y-r*1.68)
        L(c2,4,x-.57*r,y+r*1.12,x+.53*r,y+r*1.12)
        E('eadbaa',x-6,y-9,3,4)
    E('554858',310,188,44,41)
    E('a5adb0',307,180,41,40)
    for i in range(50):
        dr=34-(i//16)*10
        E('69658a',307+dr*np.sin(i*.4),180+dr*np.cos(i*.4),3,5)
    P('47393e',321,223,452,185,462,198,340,243,311,240)
    L('b38e64',5,331,235,456,194)
    # Seated and standing figures at the display.
    P('574252',65,174,170,170,175,186,166,238,158,238,152,186,73,195)
    P('af7547',64,54,103,48,89,135,96,155,65,229,6,250,28,162)
    P('d8b279',79,58,93,61,65,141,80,144,50,215,19,234,41,171,45,98)
    L('edd2a0',8,70,80,43,151,40,209)
    L('b79980',11,94,72,118,103,145,99)
    m.head(99,42,15,'c59475','6a4540')
    P('be9388',94,86,136,77,150,126,135,154,112,150,97,119)
    L('d7b79a',12,145,88,180,110,231,88,240,81)
    m.head(136,67,15,'b78c76','443644')
    P('927581',98,85,118,79,135,118,151,137,197,137,215,207,
      183,209,165,166,153,176,120,231,86,223,137,171,104,155)
    L('d4b7ab',9,112,98,114,138,145,159,164,152,183,149,206,207)
    L('78575e',5,106,230,132,235)
    L('78575e',5,207,208,233,208)


def study(title):
    # Independently drawn panels for recesses with partial or obstructed
    # photographs. Follow the scene, lettering and gold margins separately.
    numbers={'Architecture':0,'Egypt':1,'Cyprus':2,'Progress and Civilisation':3}
    k=numbers[title]
    rng=np.random.default_rng(1870+k)
    m=Painter()
    (architecture,egypt,cyprus,progress)[k](m,rng)
    plate=Image.new('RGB',(548,313),(226,198,139))
    plate.paste(m.image,(24,21))
    draw=ImageDraw.Draw(plate)
    draw.rectangle((23,20,524,271),outline=(147,120,82),width=1)
    h=len(title)
    width=15*h+32
    x=274-width//2
    draw.rectangle((x,273,x+width,308),outline=(112,91,62),width=2)
    print_word(plate,title.upper(),(x+13,281,width-26,19),ink=(58,46,48))
    # Small shifts in value from tile to tile. The material handles
    # the view-dependent gloss of the glass.
    base=np.asarray(plate).astype('f')
    yy,xx=np.indices(base.shape[:2])
    a=rng.normal(0,8.,(109,186))
    jitter=rng.normal(0,.43,xx.shape)
    base+=a[np.int32(yy*.333+1.5+jitter),np.int32(xx*.333+1.5+jitter)][:,:,None]
    return Image.fromarray(base.clip(0,255).astype('u1'))
