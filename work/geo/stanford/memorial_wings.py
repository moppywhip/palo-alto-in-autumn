"""Raked galleries over the sides of the church, with two ranks of columns.

From the aisle the balcony rail hides most of the seating. Walk under
the beam and the underside rises toward the five full-height windows.
"""
from math import pi, sin, cos, sqrt
import numpy as np

from pieces import along, strip
import memorial_lights as lights
from memorial_room import (Room, point, X, Z, pairs, line, wings, crossing, chapel,
                           stone, metal, detail, timber, carved, shade, bead, sand,
                           limestone, walnut, mahogany, oak, brass, lead, gold, pitch)
from memorial_arch import course, pillar, rosette, moulding
from memorial_art import (plaque, casing, east_arm, west_arm, titles, bronze,
                          lapis, ivory, medallion)
from memorial_loft import screen, leaf
from memorial_roof import beam, pendant, milk

level=5.068
front=12.076
back=7.519
ceiling=6.742


def rim(s,w,r,t):
    """Position and tangent in the half cylinders at the two ends."""
    return np.array((s*(w+r*cos(t)),crossing+s*r*sin(t))),(-s*sin(t),s*cos(t))


def tile(p,q,u,width,y,h,d=0.):
    # Continuous gold lattice in the spandrels and between lights.
    key='gold mosaic'
    p.maps[key]=dict(name=key)
    repeat=round(width/.438)
    a,b=q+along(u,-.5*width,d),q+along(u,.5*width,d)
    p.art[key].append((strip(a,b,y,h),[(0,0),(repeat,0),(repeat,h/.438),(0,h/.438)]))


def abaci(p,s,w):
    """Three inner arches, over four slender stone shafts."""
    u=(0.,s)
    d=2.536
    x=(w+2.537)*s
    y=4.146
    r=d-.332
    for k in [-3,-1,1,3]:
        g=np.array((x,crossing+k*d))
        pillar(p,g,y,.216)
        p.box(g,.619,.726,y-.166,.223,limestone,u,carved)
    for k in [-2,0,2]:
        g=(x,crossing+k*d)
        p.surround(g,u,y,r,ceiling,.228,sand,both=True)
        moulding(p,g,u,y,r,.437,.234,24,True)
        for sign in (-1.,1.):
            spot=g+along(u,sign*2.253)
            rosette(p,spot,u,y+1.959,.254,.272,gold)


def risers(p,s,w):
    # Walnut benches follow the rake, in blocks between three staircases.
    # The ends get shorter, following the curvature of the window wall.
    u=(0.,s)
    x0=front+.311
    pitch_x=.747
    for j in range(10):
        x=x0+(j+.5)*pitch_x
        end=sqrt(7.215**2-max(0.,x+.373-w)**2)
        # Keep the underside clear of the sloping ceiling. Only the
        # leading edge steps down vertically to the preceding tread.
        def height(step):
            reach=x0+pitch_x*(step+1)-(front-.031)
            run=w+2.537-(front-.031)
            return max(level+(back-level)*step/9,
                       level-.395+(ceiling-level+.568)*min(1.,reach/run)+.011*step)
        H=height(j)
        last=height(j-1) if j else level-.011
        p.block(s*x,crossing,.753,2*end,H-.104,.104,oak,timber)
        p.block(s*(x-.373),crossing,.064,2*end,last-.051,H-last+.05,oak,timber)
        for side in [-1.,1.]:
            for a,b in [(.626,min(4.763,end)),(5.728,end)]:
                if b<a+.29:continue
                depth=b-a
                center=crossing+side*(a+b)*.5
                p.block(s*(x+.27),center,.08,depth,H,.764,mahogany,timber)
                p.block(s*(x-.009),center,.5,depth,H+.376,.079,walnut,timber)
                p.block(s*(x+.284),center,.109,depth,H+.715,.071,oak,timber)
                for t in (a,b):
                    p.block(s*(x+.048),crossing+side*t,.528,.06,H,.588,walnut,timber)
        for z,width in [(0.,1.219),(-5.24,.921),(5.24,.921)]:
            if z and end<5.722:continue
            p.block(s*(x+.187),crossing+z,.378,width,H-.046,.046+.5*(height(j+1)-H),walnut,timber)


def soffit(p,s,w):
    """Follow the lower side of the rake with panelled coffers and lamps."""
    x0=front-.031
    x1=w+2.537
    def corner(x,z):
        y=level-.568+(ceiling-level+.568)*min(1.,(x-x0)/(x1-x0))
        return np.array((s*x,y,crossing+z))
    def trim(a,b):
        beam(p,a,b,.115,.123,limestone,carved)
        beam(p,a-(0.,.059,0.),b-(0.,.059,0.),.053,.034,shade,carved)
    runs=list(line(x0,x1,5))
    for x in runs:trim(corner(x,-7.702),corner(x,7.702))
    for z in line(-7.691,7.691,12):trim(corner(x0,z),corner(x1,z))
    p.face((corner(x0,-7.721),corner(x0,7.721),corner(x1,7.721),corner(x1,-7.721)),sand,stone)
    # Flat landing beyond the arches. Clip it to the curved exterior,
    # including the two narrow returns alongside the outer piers.
    for a,b in pairs(line(0.,pi,48)):
        def edge(t,r,y):return (s*(w+r*sin(t)),y,crossing+r*cos(t))
        for y,c,mat in [(ceiling,shade,stone),(back,walnut,timber)]:
            def near(t):return edge(t,2.537/max(.327,sin(t)),y)
            if (a+b)*.5<.32 or (a+b)*.5>pi-.32:continue
            p.face((near(a),edge(a,7.811,y),edge(b,7.811,y),near(b)),c,mat)
    for i,(a,b) in enumerate(pairs(runs)):
        for k in range(12):
            if (i+k)%2:continue
            x,y,z=corner((a+b)*.5,(k-5.5)*1.279)
            p.pole((x,z),y-.086,.208,.103,bead,10,finish=carved)
            p.pole((x,z),y-.095,.041,.063,(245,213,154),10,finish=milk)


def balcony(p,s,w):
    q=np.array((s*front,crossing))
    u=(0.,s)
    screen(p,q,u,15.308,level)
    course(p,q,u,level-.531,15.313,.244,.30)
    course(p,q,u,level-.176,15.313,.169,.30)
    p.box(q,15.356,.434,level-.302,.112,limestone,u,stone)
    p.box(q,15.317,.411,level-.658,.137,bead,u,carved)
    p.box(q,15.366,.556,level-.56,.461,shade,u,stone)
    for side in (-1.,1.):
        column=(s*front,crossing+side*2.494)
        pillar(p,column,level-.641,.263)
        p.box(column,.823,.858,level-.798,.126,limestone,u,carved)
        for i in (2.486,5.926):
            g=q+along(u,i*side)
            p.box(g,1.123,.558,level+.078,.857,sand,u,carved)
            course(p,g,u,level+.109,1.083,.77,.297)
            rosette(p,g,u,level+.498,.352,.326,bead,10)
    abaci(p,s,w)
    soffit(p,s,w)
    risers(p,s,w)
    for sign in (-1.,1.):
        pendant(p,(s*(w+.839),crossing+sign*3.118),10.373,14.596,.439)
    pendant(p,(s*(w+2.862),crossing),10.432,15.792,.413)


def mosaics(p,s,w):
    names=(('temple','baptism','sermon','storm','jairus') if s<0 else
           ('loaves','magdalene','shepherd','bethany','garden'))
    # Five large scenes below the galleries. Ten single figures above.
    group=lights.east if s<0 else lights.west
    for j,(name,t) in enumerate(zip(names,line(-1.18,1.18,4))):
        q,u=rim(s,w,7.442,t)
        casing(p,q,u,name,1.946,2.623,3.994,.198)
        q,u=rim(s,w,7.375,t)
        for index,k in enumerate((-1,1)):
            at=q+along(u,k*.686)
            p.box(at,1.389,.138,7.917,3.34,shade,u,stone)
            p.box(at,1.273,.216,8.016,3.131,sand,u,carved)
            p.box(at,1.235,.261,8.086,2.991,lead,u,detail)
            frame=at+along(u,0.,.145)
            casing(p,frame,u,None,1.012,8.302,2.643,.134)
            lights.light(p,frame,u,group[2*j+index],1.012,8.302,2.643)
        for y in (7.841,11.203):
            p.box(q,2.976,.448,y,.112,limestone,u,carved)
    for t in line(-1.475,1.475,5):
        q,u=rim(s,w,7.556,t)
        tile(p,q,u,2.434,2.519,4.273)
        tile(p,q,u,2.087,7.742,3.905,.016)
        for k in [-1.,1.]:
            g=q+along(u,1.16*k,.043)
            p.box(g,.073,.173,2.518,4.246,sand,u,carved)
    for a,b in pairs(line(-pi*.5,pi*.5,38)):
        x,u=rim(s,w,7.478,.5*(a+b))
        course(p,x,u,2.258,.624,.201,.041)
        p.box(x,.635,.21,2.444,.108,bead,u,carved)
        p.box(x,.645,.133,6.719,.125,limestone,u,carved)
        p.box(x,.656,.125,7.539,.256,bead,u,carved)
    labels=east_arm if s<0 else west_arm
    for k,(t,label) in enumerate(zip(line(-1.34,1.34,7),labels)):
        q,u=rim(s,w,7.475,t)
        p.box(q,2.569,.184,.011,2.281,sand,u,stone)
        p.box(q,2.579,.23,.012,.203,shade,u,stone)
        plaque(p,q+along(u,0.,.133),u,label,1.248,1.898,1.139)
        if k%2==0:
            g,v=rim(s,w,7.326,t+1.34/7)
            medallion(p,g,v,1.217,.837)
    for k in (-1.,1.):
        z=crossing+k*(chapel-.239)
        u=(-k,0.)
        for j in range(4):
            q=np.array((s*(9.224+1.534*j),z))
            tile(p,q,u,1.559,6.038,5.684,.083)
        q=np.array((s*10.236,z))
        for side in (-1.,1.):leaf(p,q+along(u,side*.478,.143),u,.944,2.574,walnut)
        p.box(q,2.061,.193,.011,2.674,mahogany,u,timber)
        p.box(q,2.248,.409,2.661,.158,limestone,u,carved)
        p.arc(q,u,2.799,.001,.997,.114,brass,metal,n=24)
        rosette(p,q,u,3.019,.559,.133,lapis)
        moulding(p,q,u,2.801,1.022,.339,.151,24)
        for x in (-1.199,1.199):
            g=q+along(u,x,.131)
            p.box(g,.269,.226,.007,2.854,limestone,u,stone)
            course(p,g,u,.126,.266,2.491,.144)


def tablets(p):
    for s in (-1.,1.):
        for i in range(2):
            x=s*7.653
            z=crossing+7.66-15.32*i
            # The two short arch returns face north into the nave.
            loc=(x,z+1.6)
            p.block(*loc,1.412,.282,.078,1.57,limestone,stone)
            index=(0 if s<0 else 4) if not i else (2 if s<0 else 3)
            plaque(p,np.array((x,z+1.753)),X,titles[index],.873,1.163,1.119)
            if not i:
                loc=(x,z-1.6)
                p.block(*loc,1.413,.276,.078,1.573,limestone,stone)
                plaque(p,np.array((x,z-1.748)),(-1.,0.),titles[index+1],.873,1.163,1.119)



def single_manual(p,q,u,y,w,d,n):
    """One shallow keyboard shared by the portable instruments."""
    p.box(q,w+.081,d+.044,y-.047,.051,pitch,u,timber)
    for i in range(n):
        x=w*((i+.5)/n-.5)
        p.box(q+along(u,x),w*.917/n,d,y,.024,ivory,u,detail)
        if i%7 not in (2,6) and i<n-1:
            p.box(q+along(u,x+w/(2*n),-.024),w*.58/n,d*.625,y+.019,.021,lead,u,detail)


def continuo(p,q,u):
    # Pasi Opus 8b. Recessed book-matched walnut panels and a separate
    # blower trunk, on one narrow rolling dolly. The cover folds up.
    honey=(175,113,66)
    brown=(145,86,50)
    dolly=q+along(u,.268)
    p.box(dolly,1.91,.674,.061,.038,brass,u,metal)
    for s in (-1.,1.):
        for t in (-1.,1.):
            c=dolly+along(u,.851*t,.247*s)
            p.pole(c,.014,.051,.041,lead,8,finish=detail)
    p.box(q,1.253,.581,.099,1.03,brown,u,stone)
    for s in (-1.,1.):
        d=q+along(u,0.,.307*s)
        for x in (-.288,.288):
            c=d+along(u,x)
            p.box(c,.501,.047,.262,.692,honey,u,timber)
            p.box(c+along(u,0.,.025*s),.419,.035,.312,.553,brown,u,timber)
        p.box(d,.083,.057,.223,.746,honey,u,timber)
        p.box(d,1.17,.042,.113,.114,honey,u,timber)
    for y in (.216,.961,1.089):p.box(q,1.27,.656,y,.053,honey,u,timber)
    p.box(q+along(u,.958),.492,.538,.117,.381,brown,u,stone)
    p.box(q+along(u,.956),.52,.563,.472,.049,honey,u,timber)
    p.box(q+along(u,.959,.275),.132,.03,.26,.038,walnut,u,detail)
    single_manual(p,q+along(u,0.,.349),u,1.052,.89,.143,32)
    for i in range(3):
        p.box(q+along(u,.635,-.147+i*.126),.086,.037,.884,.036,brass,u,metal)
    for t,c,material in ((.0,walnut,timber),(.006,honey,timber)):
        def corner(x,h):
            return point(q+along(u,x,.086-h*.351+t),1.131+h)
        w=.409-t*6
        p.face([corner(-w,.018+t*5),corner(w,.018+t*5),corner(w,.427-t*5),
                corner(-w,.427-t*5)],c,material)
    p.box(q+along(u,0.,.105),.846,.097,1.154,.031,honey,u,timber)


def tudor(p,q,u):
    # The Potter-Brinegar organ and the two wedge bellows alongside it.
    # The cast pipes are framed by slender gilded vertical mouldings.
    from memorial_organ import pipe
    p.box(q,1.303,.468,.063,2.681,walnut,u,stone)
    for j in range(5):
        c=q+along(u,(j-2)*.245,.258)
        for h in (.108,.614):
            p.box(c,.198,.066,h,.488,pitch,u,timber)
            p.box(c+along(u,0.,.027),.151,.056,h+.039,.406,mahogany,u,timber)
        height=1.26 if j%2 else 1.481
        p.box(c,.236,.276,1.126,height,pitch,u,timber)
        for k in range(5):
            d=c+along(u,(k-2)*.042,.176)
            pipe(p,*d,1.222,height-.17-.057*abs(k-2),.0196,False)
        for side in [-1.,1.]:
            d=c+along(u,side*.119,.193)
            p.box(d,.034,.059,1.121,height,oak,u,timber)
            p.box(d+along(u,0.,.032),.01,.012,1.153,height-.05,gold,u,metal)
        p.box(c,.258,.526,height+1.088,.039,mahogany,u,timber)
        rosette(p,c+along(u,0.,.241),u,height+1.011,.078,.002,gold,7)
    for y,h in ((.019,.081),(1.072,.064),(1.174,.047),(2.697,.083)):
        p.box(q,1.354,.827,y,h,mahogany,u,timber)
    for i in (-1.,1.):
        c=q+along(u,1.224+.193*i)
        p.box(c,.376,.694,.019,.292,walnut,u,stone)
        for side in (-1.,1.):
            p.box(c+along(u,0.,.262*side),.394,.061,.009,.416,oak,u,timber)
        for k in range(7):
            p.box(c,.386 if k%2 else .363,.78,.296+k*.024,.021,
                  (181,145,121) if k%2 else shade,u,carved)
        p.box(c,.393,.917,.453,.042,bead,u,carved)
        for k in range(4):
            for sign in (-1.,1.):
                p.pole(c+along(u,.144*sign,.295-k*.184),.493,.017,.013,brass,6,finish=metal)
        p.box(c+along(u,0.,.364),.191,.137,.488,.028,mahogany,u,timber)
    # One short velvet cord below the explanatory stand.
    for s in (-1.,1.):
        d=q+along(u,s*1.36+.547,1.029)
        p.pole(d,.006,.052,.147,brass,12,finish=metal)
        p.pole(d,.034,.871,.022,brass,8,finish=metal)
        p.pole(d,.831,.083,.048,gold,10,finish=metal)
    def loop(t):return point(q+along(u,t*1.36+.547,1.029),.651+.206*t*t)
    for a,b in pairs(map(loop,line(-1.,1.,14))):
        p.tube(a,b,.028,(131,28,26),7,caps=False,finish=detail)
    c=q+along(u,-.18,.829)
    p.pole(c,.001,.037,.144,lead,12,finish=detail)
    p.pole(c,.01,.994,.017,lead,7,finish=detail)
    p.box(c,.343,.195,1.,.033,bronze,u,detail)
    p.box(c,.313,.174,1.031,.004,ivory,u,detail)



def chapel_chair(p,q,u,navy):
    # Tapering rear legs continue upward to support the curved back.
    seat=(39,63,99) if navy else (151,74,37)
    for sign in (-1,1):
        x=sign*.212
        a=q+along(u,x,.203)
        p.box(a,.046,.046,.004,.462,walnut,u,timber)
        b=q+along(u,x,-.202)
        beam(p,point(b,.004),point(b+along(u,0.,-.041),1.039),.055,.061,oak)
        p.box(q+along(u,x),.039,.396,.167,.036,mahogany,u,timber)
        p.box(q+along(u,x*1.077,-.016),.051,.469,.634,.051,walnut,u,timber)
        p.box(q+along(u,x,.178),.037,.044,.443,.211,oak,u,timber)
    p.box(q,.462,.466,.389,.063,mahogany,u,timber)
    p.box(q,.401,.393,.451,.039,seat,u,detail)
    p.box(q+along(u,0.,-.227),.399,.048,.614,.314,oak,u,timber)
    for i in (-1,0,1):
        p.box(q+along(u,.106*i,-.213),.07,.046,.648,.229,seat,u,detail)
    for i in range(7):
        x=(i-3)*.068
        at=q+along(u,x,-.243+.031*(x/.242)**2)
        p.box(at,.074,.073,.936,.093-.516*x*x,walnut,u,timber)
    for h in (.507,.919):
        p.box(q+along(u,0.,-.235),.427,.051,h,.032,mahogany,u,timber)


def chapel_table(p):
    # The small altar in the west chapel uses glass tesserae recovered
    # after the earthquake. This is an interpretation of its inset.
    from memorial_chancel import taper
    q=np.array((21.563,crossing))
    p.box(q,1.492,.696,.004,.077,mahogany,Z,stone)
    p.box(q,1.211,.494,.08,.858,walnut,Z,timber)
    for i in [-1.,1.]:
        g=q+along(Z,.567*i)
        p.box(g,.098,.638,.042,.936,oak,Z,timber)
        p.box(g,.155,.683,.767,.141,mahogany,Z,timber)
        taper(p,q+along(Z,.568*i,-.043),1.024,.388,.446)
    for y,w,d,h,c in ((.842,1.439,.734,.066,mahogany),(.908,1.569,.771,.085,oak),
                       (.99,1.631,.835,.034,walnut)):
        p.box(q,w,d,y,h,c,Z,timber)
    front=q+along(Z,0.,.26)
    p.box(front,1.019,.026,.178,.596,brass,Z,metal)
    tile(p,front,Z,.994,.189,.568,.023)
    rosette(p,front,Z,.463,.253,.043,lapis,8)
    rosette(p,front,Z,.463,.179,.063,ivory,4)
    p.box(q+along(Z,-.061,.044),.351,.246,1.025,.054,mahogany,Z,detail)
    p.box(q+along(Z,-.061,.046),.344,.241,1.031,.041,ivory,Z,detail)
    for side in (-1.,1.):
        for i in range(2):
            g=np.array((19.023-.918*i,crossing+side*1.393))
            facing=(-side*.271,-.963)
            chapel_chair(p,g,facing,False)


def chancel_chairs():
    p=Room()
    # Two threes to either side of the altar, facing into the crossing.
    for s in (-1.,1.):
        for k in (-1,0,1):
            t=(.584+.127*k)*s
            g=(5.93*sin(t),-20.15-5.93*cos(t))
            chapel_chair(p,np.array(g),(cos(t),sin(t)),True)
    # The chair model is relative to the floor on which it rests.
    from memorial_room import altar
    for pos,n,idx,rgb,material in p.finish():
        yield pos+(0.,altar,0.),n,idx,rgb,material


def side_chapel(p):
    s,w=wings[1]
    q,u=rim(s,w,6.435,-.522)
    tudor(p,q,u)
    q,u=rim(s,w,6.552,.512)
    continuo(p,q,u)
    chapel_table(p)


def galleries():
    p=Room()
    for side,w in wings:
        balcony(p,side,w)
        mosaics(p,side,w)
    tablets(p)
    side_chapel(p)
    yield from p.finish()
    yield from chancel_chairs()
