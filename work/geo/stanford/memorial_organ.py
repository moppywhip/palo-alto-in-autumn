"""Gallery cases, speaking pipes and painted screens at the rear of the nave.

The front elevations are reconstructed from the view towards the loft.
Only the exposed pipes are modelled. These instruments are scenery.
"""
from math import sin, cos, pi, sqrt
import numpy as np

from pieces import along
from memorial_room import (Room, line, pairs, X, inner, walnut, pitch, mahogany, timber,
                           metal, bead, gold, brass, detail)
from memorial_arch import rosette, gallery
from memorial_roof import pendant
from memorial_art import picture, mosaic, casing, ivory

front=(-1.,0.)
poplar=(111,47,33)
red=(136,61,39)
pewter=(186,174,153)
verdigris=(58,85,72)
silver=(201,196,186)
slit=(40,29,24)
ebony=(32,21,19)


def pipe(p,x,z,y,h,r,polished):
    # Tapered toe, speaking mouth and open rim. Silver display pipes
    # on the two sides, tin and gilt lips on the older looking centre.
    q=(x,z)
    c=silver if polished else pewter
    toe=.13*h
    p.lathe(q,[(.21*r,y),(r,y+toe),(r,y+h-.057),
               (r*1.043,y+h-.046),(r*1.047,y+h),(.83*r,y+h)],c,metal,9)
    if not polished:
        p.lathe(q,[(r*1.02,y+toe*1.04),(r*1.029,y+toe*1.08)],brass,metal,9)
    lip=y+toe*1.159
    p.block(x,z-.961*r,1.082*r,.201*r,lip,.674*r,slit,detail)
    p.block(x,z-1.054*r,1.157*r,.112*r,lip-.12*r,.174*r,gold if not polished else c,metal)
    p.face([(x-r*.621,lip+.643*r,z-r*1.077),(x+r*.621,lip+.643*r,z-r*1.077),
            (x+.301*r,lip+1.678*r,z-.957*r),(x-.301*r,lip+1.678*r,z-.957*r)],
           (230,220,196) if polished else brass,metal)


def tower(p,x,z,y,w,h,n):
    # A projecting field of principal pipes. Slim gilt foliate brackets
    # grow inwards at the top where the instrument meets the cornice.
    p.block(x,z+.321,w,.59,y,h,ebony,timber)
    for j in range(n):
        k=(2*j+1)/n-1
        r=w/(n*2.31)
        pipe(p,x+w*k*.487,z-r-.236*(1.-k*k),y+.086,h-.182-.564*abs(k),r,False)
    for s in (-1,1):
        p.block(x+s*w*.501,z-.11,.095,.331,y,h,poplar,timber)
        for a in range(5):
            g=np.array((x+s*w*(.391-a*.07),z-.39))
            rosette(p,g,front,y+h-.347+a*.046,w*(.077-a*.009),.014,gold,5)
    for k,d,t,c in ((0.,.52,.131,poplar),(.129,.685,.173,verdigris),
                    (h-.129,.671,.149,red),(h,.818,.086,gold),(h+.076,.894,.071,mahogany)):
        p.block(x,z-.161,w+.15,d,y+k,t,c,timber if c!=gold else metal)


def console(p,x,y,z,w):
    # Three bands of naturals, dark accidentals and paired stop jambs.
    p.block(x,z,w,.765,y,1.381,walnut,timber)
    for i in range(3):
        a=y+.873+.113*i
        d=z-.584+.113*i
        p.block(x,d,w*.739,.214,a-.027,.032,mahogany,timber)
        for k in range(32):
            key=x+w*.7*((k+.5)/32-.5)
            p.block(key,d,w*.0199,.206,a,.029,ivory,detail)
            if k%7 not in (2,6) and k<31:
                p.block(key+w*.0109,d+.049,w*.012,.091,a+.022,.036,ebony,detail)
    for s in (-1.,1.):
        p.block(x+s*w*.445,z-.456,w*.122,.278,y+.636,.792,mahogany,timber)
        for j in range(5):
            for i in (-1,1):
                q=(x+(s*.445+i*.026)*w,z-.613)
                p.box(q,.039,.063,y+.891+.104*j,.039,bead,X,detail)
    p.block(x,z-1.173,w*.784,.415,y+.646,.059,pitch,timber)
    for s in (-1,1):
        p.block(x+s*w*.332,z-1.173,.048,.348,y,.679,walnut,timber)


def fisk(p):
    # Central poplar case, divided into lower positive and taller fields.
    z=25.147
    p.block(0,z+1.311,7.433,2.645,gallery,5.188,poplar,timber)
    p.block(0,z+.863,4.572,1.754,gallery+5.17,3.296,poplar,timber)
    p.block(0,z+.411,1.749,.941,gallery+8.173,1.55,mahogany,timber)
    for j in range(-8,9):
        x=j*.418
        p.block(x,z-.023,.371,.074,gallery+.125,1.457,walnut,timber)
    for w,h in [(7.47,1.613),(7.498,1.874),(7.152,4.725),(4.65,5.212),(4.641,8.338)]:
        p.block(0,z-.171,w,.454,gallery+h,.137,mahogany,timber)
        p.block(0,z-.215,w,.517,gallery+h+.094,.03,brass,metal)
    for s in (-1.,1.):
        tower(p,2.494*s,z-.278,7.631,.634,2.479,5)
        tower(p,1.848*s,z-.159,7.63,.602,1.902,5)
        tower(p,3.132*s,z-.127,7.629,.62,1.877,5)
        tower(p,1.729*s,z-.07,10.438,.937,3.792,7)
        p.block(s*2.576,z-.016,.536,.213,10.273,2.963,poplar,timber)
        tower(p,2.865*s,z+.308,10.241,1.004,2.579,11)
        rosette(p,(3.121*s,z-.351),front,9.902,.257,.018,gold,8)
        for j in range(6):
            x=(.667+.094*j)*s
            pipe(p,x,z-.125,10.449,2.993-.153*j,.041,False)
        for x,h in [(1.291,9.803),(3.639,7.554)]:
            p.block(s*x,z-.169,.135,.267,gallery,h,red,timber)
            for j in range(3):
                p.block(s*x,z-.24,.292,.507,gallery+h-j*.066,.057,gold if j==1 else walnut,detail)
    tower(p,0.,z-.239,10.381,1.129,5.237,7)
    for j in range(-1,2):
        x=j*.938
        q=np.array((x,z-.049))
        p.arc(q,front,9.159,.001,.418,.034,ebony,detail,n=20)
        p.arc(q,front,9.159,.42,.054,.091,red,timber,.032,n=20)
        p.block(*q,.839,.079,8.131,1.036,ebony,detail)
    # Fanned music gallery with a warm walnut panelled front.
    for j in range(-3,4):
        a=j*.159
        u=(-cos(a),-sin(a))
        q=(sin(a)*2.759,27.012-cos(a)*2.759)
        p.box(q,.445,.168,7.838,.683,mahogany,u,timber)
        p.box(q+along(u,0.,.071),.355,.067,7.915,.511,poplar,u,timber)
        p.box(q,.47,.257,8.502,.069,red,u,timber)
    console(p,0.,gallery+.106,24.222,1.711)


def silver_wings(p):
    for s in (-1.,1.):
        center=s*6.362
        p.block(center,25.633,2.595,4.814,gallery,4.019,pitch,timber)
        p.block(center,23.093,2.557,.221,gallery,.789,walnut,timber)
        for j in range(15):
            k=(j+.5)/15
            x=s*(5.381+2.164*k)
            pipe(p,x,22.993,gallery+.791,5.412-.854*k,.069,True)
        for h,t in [(0.,.064),(.653,.211),(2.184,.078),(4.176,.21)]:
            p.block(center,22.841,2.46,.213,gallery+h,t,walnut,timber)
        q=np.array((center,22.747))
        p.arc(q,front,gallery+3.057,1.022,.154,.024,walnut,timber,-.164,n=18)
        for j in range(5):
            a=j*pi/4
            pipe(p,s*(5.142+.331*cos(a)),22.973-.361*sin(a),gallery+.648,
                 5.888-.207*cos(a),.128,True)
        for h in (.081,.664,2.486):
            p.pole((s*5.142,22.964),gallery+h,.124,.516,walnut,16,finish=timber)
        p.block(s*5.134,22.995,.934,.846,gallery,.721,mahogany,timber)
        for j in range(12):
            x=s*5.003;z=23.54+j*.313
            pipe(p,x,z,gallery+.788,4.68-.114*j,.121,True)
        # Small blue lancet windows behind the two projecting cases.
        casing(p,np.array((s*4.369,27.786)),front,None,1.043,6.658,3.266)
        pendant(p,np.array((s*4.056,23.413)),9.587,15.944,.431)


def lunettes(p):
    # The curved edge under each mural follows its own archivolt. Both
    # the arch geometry and the photographic source have to agree here.
    key=picture(p,'narthex',mosaic)
    nodal=(inner-.357)
    source=np.array((416.,554.))  # displayed size, before EXIF rotation
    def mapping(x,f):
        # Photo looks back from the crossing, so positive x is screen left.
        px=207.5-x*22.41
        py=476.4-(f-3.109)*22.5
        return (py/source[1],1.-px/source[0])
    def vertex(x,t):
        d=min(abs(abs(x)-5.73)/1.431,abs(x)/1.933)
        a=1.431 if abs(x)>3.28 else 1.933
        low=3.106+a*sqrt(max(0.,1.-d*d))
        h=low+(5.179-low)*t
        return (x,h,nodal),mapping(x,h)
    for a,b in pairs(line(7.677,-7.677,120)):
        for i in range(4):
            j=i*.25
            p.art[key].append(tuple(zip(vertex(a,j),vertex(b,j),vertex(b,j+.25),vertex(a,j+.25))))


def organs():
    p=Room()
    fisk(p)
    silver_wings(p)
    lunettes(p)
    return p.finish()
