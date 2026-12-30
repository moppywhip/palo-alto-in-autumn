"""Frost soundcheck. Dimensions of the rig are relative to the truss grid.
The particular backline and the colours of the lamps are artistic choices.
"""
from math import cos,sin,tau

import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from pieces import Pieces,along,picture,strip,unit
from frost import origin,axis,deck,direction,steel,frame,nickel,yoke


graphite=(50,50,51)
black=(33,32,36)
wire=(26,25,26)
rim=(87,89,88)
silver=(179,174,161)
lens=(250,100,50)
amber=(250,183,77)
blue=(69,156,249)


def gallery(p):
    # A narrow access walk wraps the leading edge between the two
    # columns. Return the guard rails into the bottom roof chord.
    p.box([.1,23.07],22.28,1.09,9.652,.14,frame)
    for z in (22.627,23.554):
        p.box([.1,z],22.33,.108,9.457,.202,rim)
        p.box([.1,z],22.373,.153,9.632,.092,nickel)
        for y in (10.316,10.86):
            yoke(p,[-11.04,y,z],[11.24,y,z],.023,silver)
        for x in np.linspace(-11.04,11.24,20):
            p.pole([x,z],9.762,1.104,.026,nickel,6)
        for x in np.linspace(-10.473,10.687,19):
            p.box([x,z-.478],.068,.956,9.55,.132,frame)
    for x in (-11.04,11.24):
        for h in (10.316,10.86):
            yoke(p,[x,h,22.627],[x,h,23.554],.024,nickel)
    for j,x in enumerate(np.linspace(-10.47,10.68,9)):
        h=13.973-.00676*x*x
        yoke(p,[x,9.68,22.654],[x,h,22.654],.022,nickel)
        p.box([x,22.648],.144,.135,9.35,.39,steel)
        if j%2==1:
            p.box([x,22.842],.21,.251,9.38,.223,nickel)
            p.tube([x,9.462,22.842],[x,9.314,23.034],.068,graphite,9)


def lamp_bar(p,z,h,r,n):
    # The independently hoisted tubes in front of the curtain hang
    # lower than the roof beams. Use a triangular cross section.
    for d,y in ((-.19,h),(.19,h),(0.,h+.31)):
        yoke(p,[-r,y,z+d],[r,y,z+d],.033,frame)
    for j in range(n):
        a=(j*2./n-1)*r
        b=a+2.*r/n
        for d in (-.19,.19):
            yoke(p,[a,h,z+d],[(a+b)*.5,h+.31,z],.015,rim)
            yoke(p,[(a+b)*.5,h+.31,z],[b,h,z+d],.015,frame)
        if j%7==2:
            yoke(p,[a,h+.24,z],[a,9.81,z],.017,graphite)
            p.box([a,z],.21,.243,h+.272,.256,black)


def lantern(p,x,z,y,lean,colour):
    p.box([x,z],.434,.348,y-.186,.201,black)
    for side in (-1,1):
        p.box([x+side*.19,z],.072,.146,y-.417,.296,graphite)
    m=np.array([x,y-.394,z])
    a=unit(np.array([lean,-.796,.684]))
    p.tube(m-a*.228,m+a*.16,.17,black,12,.182)
    p.tube(m+a*.14,m+a*.22,.164,graphite,12,.197)
    p.tube(m+a*.218,m+a*.232,.156,colour,12,finish='stage lens')


def cluster(p,side):
    # Sweep the bottom of each line array toward the front rows.
    # Use the same hinge point for the edges of adjacent cabinets.
    x=side*10.24
    here=np.array([x,9.108,18.091])
    along_x=np.array([.9982,0.,-.06*side])
    into_house=np.array([.06*side,0.,.9982])
    vertical=np.array([0.,1.,0.])
    p.box(here[[0,2]],1.17,.772,9.097,.141,rim)
    for i in (-1,1):
        for d in (-.21,.28):
            yoke(p,[x+i*.47,9.18,18.1+d],[x+i*.222,9.789,17.139],.038,black)
    for j in range(13):
        a=.029+.008*j+.0174*max(0,j-6)**2
        down=into_house*(-sin(a))-vertical*cos(a)
        front=into_house*cos(a)-vertical*sin(a)
        h=.303
        def panel(lo,hi,depth,width):
            return [here+along_x*(sign*width)+down*y+front*depth for sign,y in
                    ((-1,hi),(1,hi),(1,lo),(-1,lo))]
        face=panel(.007,h,.169,.576)
        back=panel(.012,h-.024,-.471,.532)
        p.face(face,graphite)
        p.face(back[::-1],black)
        for k in range(4):
            p.face([face[k-1],back[k-1],back[k],face[k]],black)
        p.face(panel(.023,h-.014,.174,.534),(37+j%3*2,37+j%3*2,39),'mesh')
        p.face(panel(.132,.19,.179,.045),(155,149,131))
        for sign in (-1,1):
            c=here+along_x*sign*.576
            yoke(p,c,c+down*h,.018,rim)
        here=here+down*(h+.012)


def drapery(p):
    # Individual folded drops behind the backline. Leave a way
    # through to both service doors, and the stone exposed at each side.
    top=6.966
    rng=np.random.default_rng(39181)
    for side in (-1.,1.):
        def sheet(i,row):
            a=i/95.
            t=row/7.
            ripple=.102*sin(14.*tau*a+.76*t)+.026*sin(29*tau*a-1.6*t)
            w=a*7.693+.038+t**3*(.703*(1.-a)+.112*a)
            speed=1.+t*.018
            return np.array([w*side,top-t*(top-deck-.18)+.036*t*sin(32.*a),
                             4.102+ripple*speed+.037*sin(.39*i+5.*t)-.12*t])
        columns=[sheet(i,j) for j in range(8) for i in range(96)]
        for i in range(95):
            v=35+rng.integers(-3,4)
            for j in range(7):
                k=i+96*j
                fabric=[columns[q] for q in (k+96,k+97,k+1,k)]
                p.face(fabric[::int(side)],(v-1,v,v+4),'stage velvet')
    for u in (-7.614,7.614):
        p.pole([u,4.141],deck,.163,.197,rim)
        p.pole([u,4.141],deck+.092,top-deck,.061,graphite)


def overhead(p):
    gallery(p)
    for side in (-1.,1.):
        cluster(p,side)
    lamp_bar(p,14.5,8.67,9.25,32)
    lamp_bar(p,4.04,7.025,8.48,26)
    drapery(p)
    for i,x in enumerate(np.linspace(-8.63,8.63,11)):
        lantern(p,x,14.49,8.65,-x*.043,(amber,lens,blue,amber)[i%4])
    for i,x in enumerate(np.linspace(-6.91,6.91,7)):
        lantern(p,x,4.18,7.02,-x*.023,(amber,lens,lens)[(i+1)%3])


def tripod(p,x,z,floor,h,r=.296,tint=silver):
    p.pole([x,z],floor+.052,h-.052,.017,tint,6)
    p.pole([x,z],floor+.165,.084,.027,black,6)
    for a in (0.,tau/3.,2*tau/3.):
        u,v=r*direction(a)
        yoke(p,[x,floor+.214,z],[x+u,floor+.019,z+v],.013,tint)
        p.pole([x+u,z+v],floor,.043,.022,black,5)


def kit(p,x,z):
    # A low riser with a black skirt, a dark red lacquer kit, metal
    # hoops and lugs, two inclined brass cymbals and a closed hi-hat.
    h=deck+.342
    p.box([x,z],3.58,2.51,deck,.339,black,finish='skirt')
    p.box([x,z],3.64,2.59,h-.068,.068,rim)
    p.box([x,z],3.431,2.375,h,.011,(85,43,37),finish='weave')
    for d in (-1.,1.):
        p.box([x+1.784*d,z],.042,2.53,deck,.31,graphite)
    for j in (-1.46,-.82,0,.82,1.46):
        p.box([x+j,z+1.258],.092,.014,h-.15,.049,nickel)
    def drum(center,axis,radius,depth,shell,head,hoops):
        center,axis=np.array(center),unit(np.array(axis))
        side=unit(np.cross(axis,[1.,0.,0.]))
        along=np.cross(side,axis)
        lo,hi=center-axis*(depth*.5),center+axis*(depth*.5)
        p.tube(lo,hi,radius,shell,20)
        for end in (lo,hi):
            p.tube(end-axis*.017,end+axis*.017,radius+.013,silver,20)
        p.tube(hi,hi+axis*.019,radius-.009,head,20)
        for a in np.arange(hoops)*tau/hoops:
            w=(radius+.005)*(side*sin(a)+along*cos(a))
            yoke(p,lo+w,hi+w,.0078,nickel)
    wine=(157,41,25)
    heads=(199,191,174)
    kick=np.array([x,h+.337,z+.416])
    drum(kick,[0.,0.,1.],.303,.478,wine,black,10)
    p.tube(kick+[.133,-.12,.252],kick+[.133,-.12,.26],.054,rim,12)
    p.tube(kick+[.133,-.12,.257],kick+[.133,-.12,.264],.046,(16,15,17),12)
    for i in (-1,1):
        yoke(p,kick+[i*.21,-.024,.124],kick+[i*.367,-.327,.168],.017)
        p.pole([x+i*.091,z+.411],h+.538,.25,.014,silver,7)
    for i in (-1.,1.):
        drum([x+i*.188,h+.762,z+.425],[i*.15,1.,-.351],.153+.017*i,.207,wine,heads,7)
    for u,v,y,r,d,col in ((.357,-.056,.596,.167,.128,silver),(-.53,-.072,.488,.219,.348,wine)):
        drum([x+u,h+y,z+v],[.018,1.,-.032],r,d,col,heads,8)
        tripod(p,x+u,z+v,h+.011,y-d*.35,.161)
    p.pole([x,z-.48],h+.432,.107,.189,graphite,14)
    tripod(p,x,z-.48,h+.011,.46,.173)
    for u,v,y,r,t in ((-.838,.274,.891,.258,.21),(-.448,.713,1.24,.221,-.12),
                      (.552,.703,1.222,.217,.17),(.719,-.129,.871,.197,.0)):
        tripod(p,x+u,z+v,h+.011,y,.227)
        a=unit(np.array([u*.183,1.,t]))
        c=np.array([x+u,h+y,z+v])
        for i in range(2 if t==0 else 1):
            q=c-.048*i*a
            p.tube(q-.028*a,q,r,(208,157,76),20,.075)
            p.tube(q,q+.021*a,.063,(201,145,69),14,.025)
        p.tube(c,c+.068*a,.011,black,6)


def keys(p,x,z):
    # An electric stage piano. The audience sees the red casing and
    # the patch leads, the keyboard faces a padded stool upstage.
    pt=np.array([x,z])
    u=direction(.315)
    ivory=(222,217,202)
    red=(182,44,23)
    p.box(pt,1.326,.392,deck+.755,.116,red,u)
    p.box(pt+along(u,0,-.082),1.236,.213,deck+.824,.049,black,u)
    p.box(pt+along(u,0,.114),1.283,.132,deck+.867,.035,graphite,u)
    def here(a,b,y):
        i,j=pt+along(u,a,b)
        return [i,deck+y,j]
    for sign in (-1,1):
        for d in (-.107,.107):
            yoke(p,here(sign*.511,d,.019),here(-sign*.417,d,.743),.017,graphite)
        for y,w in ((.022,.513),(.736,.411)):
            yoke(p,here(sign*w,-.222,y),here(sign*w,.222,y),.026,black)
        p.box(pt+along(u,sign*.633),.056,.397,deck+.849,.062,red,u)
    for j in range(52):
        pos=(j-25.5)*.02274
        p.box(pt+along(u,pos,-.101),.02187,.196,deck+.862,.031,ivory,u)
        if j<51 and j%7 in (0,2,3,5,6):
            p.box(pt+along(u,pos+.0117,-.055),.0131,.115,deck+.892,.018,black,u)
    for j in range(13):
        p.pole(pt+along(u,-.529+j*.044,.141),deck+.897,.029,.0138,rim,5)
        p.box(pt+along(u,-.525+j*.044,.087),.025,.036,deck+.901,.009,
              ((112,109,106),red,ivory)[j%3],u)
    p.box(pt+along(u,.103,.118),.132,.078,deck+.902,.004,(85,180,219),u,'stage lens')
    p.box(pt+along(u,.167,-.158),.09,.19,deck,.031,rim,u)
    p.box(pt+along(u,.167,-.163),.06,.148,deck+.026,.017,nickel,u)
    lead(p,[here(.167,-.063,.009),here(.384,-.037,.008),
            here(.483,.117,.008),here(.47,.222,.021),here(.475,.218,.81)],.006)
    chair=pt+along(u,0,-.514)
    p.box(chair,.586,.282,deck+.492,.094,graphite,u)
    for sign in (-1.,1.):
        for dx in (-1.,1.):
            p.pole(chair+along(u,.235*dx,.099*sign),deck,.521,.018,rim,6)
    return here(.477,.223,.803)


def mic(p,x,z,a,y,tilt=.14):
    tripod(p,x,z,deck,y,.339,graphite)
    u=direction(a)
    base=np.array([x,deck+y,z])
    arm=np.array([u[0],tilt,u[1]])
    yoke(p,base-arm*.193,base+arm*.481,.014,black)
    p.tube(base+arm*.348,base+arm*.531,.019,graphite,8,.023)
    p.tube(base+arm*.53,base+arm*.587,.027,silver,9,.031)
    p.tube(base+arm*.587,base+arm*.602,.031,rim,9,.015)
    p.pole([x,z],deck+y-.042,.068,.033,rim,6)
    for v in (-.131,-.093):
        p.tube(base+arm*v,base+arm*(v+.021),.019,(182,110,34),6)


def lead(p,points,r=.009):
    # The leads follow short quadratic curves around the stage boxes.
    a=np.array(points[0],dtype=float)
    for i in range(1,len(points),2):
        b,c=map(np.asarray,points[i:i+2])
        prev=a
        for j in range(1,9):
            t=j*.125
            w=(1.-t)**2*a+2*(1.-t)*t*b+t*t*c
            yoke(p,prev,w,r,wire)
            prev=w
        a=c


def guitar(p,x,z):
    # A six-string on a folding stand. Trace the upper and lower
    # bouts with a pair of cubics and reflect in the fretboard.
    u=direction(-.325)
    def point(w,h,d):
        k,m=np.array([x,z])+along(u,w,d-.146*h)
        return np.array([k,h+deck,m])
    def band(w,h,d,a,b,c,rgb):
        p.box(point(w,h,d)[[0,2]],a,b,h+deck,c,rgb,u,'wood')
    for i in (-1.,1.):
        yoke(p,point(0,.254,-.094),point(i*.184,.016,.147),.017,black)
        yoke(p,point(i*.124,.054,-.031),point(i*.124,.086,.145),.013,graphite)
    yoke(p,point(0,.37,-.097),point(0,.012,-.211),.019,graphite)
    yoke(p,point(0,.104,-.097),point(0,.761,-.092),.017,graphite)
    yoke(p,point(-.083,.744,-.063),point(.083,.744,-.063),.018,black)
    half=[]
    for start,a,b,end in (([0,.094],[.231,.082],[.254,.253],[.147,.354]),
                          ([.147,.354],[.058,.427],[.269,.566],[0,.611])):
        for i in range(15):
            t=i/15
            half.append(np.array([start,a,b,end]).T@
                        [(1-t)**3,3*(1-t)**2*t,3*t*t*(1-t),t**3])
    outline=half+[[0,.611]]+[[-w,h] for w,h in half[:0:-1]]
    center=point(0.,.364,.072)
    wood=(171,86,37)
    for i in range(len(outline)):
        a=outline[i-1]
        b=outline[i]
        p.face([center,point(*a,.072),point(*b,.072),point(*b,.072)],(221,157,84),'wood')
        p.face([point(0,.364,-.053),point(*b,-.053),point(*a,-.053),
                point(*a,-.053)],(111,46,19),'wood')
        p.face([point(*a,-.053),point(*b,-.053),point(*b,.072),point(*a,.072)],wood,'wood')
        yoke(p,point(*a,.072),point(*b,.072),.0039,(238,202,132))
    for d,r,c in ((.074,.065,wood),(.077,.057,(227,195,142)),(.081,.049,black)):
        p.tube(point(0,.433,d),point(0,.433,d+.003),r,c,22)
    band(0.,.213,.085,.157,.017,.027,(82,46,32))
    for i in (-1.,1.):
        yoke(p,point(.026*i,.518,.049),point(.018*i,1.045,.051),.012,wood)
    p.face([point(a,b,.079) for a,b in ((-.029,.52),(.029,.52),(.023,1.05),(-.023,1.05))],
           (58,39,32),'wood')
    band(0.,1.036,.046,.069,.041,.154,wood)
    for i in range(17):
        h=1.072-.718*(1.-2**(-i/12.))
        yoke(p,point(-.028,h,.081),point(.028,h,.081),.0021,silver)
    for i in range(6):
        j=(i-2.5)
        yoke(p,point(j*.01,.226,.096),point(j*.0068,1.07,.09),.00075,silver)
        s=.057 if i%2 else -.057
        yoke(p,point(0,1.083+(i//2)*.039,.028),point(s,1.083+(i//2)*.039,.028),.007,nickel)


def stagebox(p,x,z,a,amp=False):
    u=direction(a)
    at=np.array([x,z])
    w=.881 if amp else 1.031
    h=.786 if amp else .574
    if amp:
        p.box(at,w,.456,deck,h,black,u)
        p.box(at+along(u,0,.231),w-.047,.024,deck+.048,h-.194,(101,89,74),u,'mesh')
        p.box(at+along(u,0,.232),w-.061,.013,deck+h-.134,.077,(157,124,73),u)
        for j in range(11):
            p.box(at+along(u,-.354+.062*j,.251),.027,.022,deck+h-.114,.036,graphite,u)
        p.box(at,.32,.065,deck+h,.037,graphite,u)
    else:
        for s in (-1.,1.):
            for k in (-1.,1.):
                pos=at+along(u,.44*s,.218*k)
                p.pole(pos,deck,.143,.036,rim,6)
                p.pole(pos,deck+.092,h+.017,.023,nickel,5)
        p.box(at,w,.525,deck+.12,h,graphite,u,'case')
        for v in (.126,.551,.685):
            p.box(at,w+.011,.541,deck+v,.018,nickel,u)
        for i in (-1.,1.):
            p.box(at+along(u,i*.317,.274),.113,.018,deck+.486,.131,nickel,u)
            p.box(at+along(u,i*.317,.287),.069,.018,deck+.513,.074,black,u)
        p.box(at+along(u,.023,.273),.133,.016,deck+.309,.08,(203,194,155),u)


def monitor(p,x,z,a):
    u=direction(a)
    at=np.array([x,z])
    p.box(at,.779,.463,deck,.141,black,u)
    def panel(depth,y,w):
        return strip(at+along(u,-w,depth),at+along(u,w,depth),deck+y,.004)[:2]
    b=panel(-.227,.138,.39)
    c=panel(.231,.392,.39)
    f=panel(.231,.125,.39)
    p.face([*b,*c[::-1]],graphite)
    p.face([*f,*c[::-1]],black)
    for i in range(2):
        p.face([b[i],c[i],f[i],f[i]] if i else [c[i],b[i],f[i],f[i]],black)
    p.box(at+along(u,0,.236),.074,.012,deck+.171,.034,(179,167,148),u)
    for j in range(5):
        t=.137+j*.184
        a,b=panel(-.227+.46*t,.146+.254*t,.37)
        yoke(p,a,b,.005,rim)


def instruments(p):
    kit(p,2.57,9.77)
    start=keys(p,-5.667,11.57)
    guitar(p,-1.734,11.556)
    stagebox(p,-1.973,10.44,-.151,True)
    stagebox(p,5.54,9.692,-.312,True)
    for x,z,a in ((-8.802,7.544,.42),(-9.974,8.038,.365),
                  (8.768,7.819,-.258),(8.893,6.863,-.033),(12.58,10.218,-1.116)):
        stagebox(p,x,z,a)
    for i in (-1,1):
        for k in (1,2):
            monitor(p,i*k*3.581,17.817-k*.534,i*.155*k)
        mic(p,i*4.11,13.416,-1.67-i*.34,1.39,.285)
    mic(p,.126,14.412,-1.45,1.552,-.046)
    mic(p,-5.223,11.393,-2.381,1.234,-.021)
    monitor(p,0.,18.276,.0)
    def bend(x,z):
        return (x,deck+.013,z)
    lead(p,[start,bend(-4.777,12.),bend(-5.017,12.018),bend(-5.898,12.377),
            bend(-6.662,11.629),bend(-9.887,8.84),bend(-9.94,8.083)])
    lead(p,[bend(.126,14.412),bend(-.711,12.963),bend(-.584,13.562),
            bend(-.461,14.53),bend(-1.357,13.508),bend(-3.59,11.073),bend(-1.745,10.51)])
    lead(p,[bend(4.11,13.416),bend(6.773,12.708),bend(5.188,12.463),
            bend(4.22,12.354),bend(4.748,11.206),bend(5.121,10.712),bend(5.403,9.807)])


def floor_shade(p):
    # Project the near stage equipment in three layers. Small contact
    # shadows remain anchored to the feet even when the low sun no longer
    # throws a shadow through the roof. One chart spans the entire stage.
    n=1024
    layers=[Image.new('L',(n,n)) for _ in range(3)]
    target=[ImageDraw.Draw(im) for im in layers]
    for faces in p.plain.values():
        for points,_ in faces:
            x,h,z=np.asarray(points).T
            y=h.min()-deck
            if y>2.:continue
            q=np.column_stack([.5+x/36.,(z+2.)/24.])*n
            target[0 if y<.046 else 1 if y<.57 else 2].polygon(q.ravel().tolist(),fill=255)
    value=np.ones((n,n),dtype='f')
    for im,blur,amount in zip(layers,(1.36,4.6,10.4),(.469,.286,.188)):
        shade=im.filter(ImageFilter.GaussianBlur(blur))
        value*=1-np.asarray(shade)*(amount/255.)
    return picture(Image.fromarray(np.uint8(253*value)))


def rig():
    p=Pieces(origin,axis)
    overhead(p)
    instruments(p)
    return p


def fixtures(p):
    for pos,normal,ix,tint,mat in p.finish():
        if mat['name']=='stage velvet':
            mat['uv']=np.einsum('ij,kj->ik',pos-origin,axis[:2])
        yield pos,normal,ix,tint,mat
