"""Chancel furnishings. All heights are relative to the nave floor."""
from math import sin, cos, pi, tau, sqrt
import numpy as np

from pieces import along, strip
from memorial_room import (Room, point, line, pairs, landing, altar, apsis, X, Z,
                           marble, bead, limestone, sand, brass, gold, walnut, lead,
                           mahogany, timber, stone, carved, detail, metal)
from memorial_arch import rosette, course
from memorial_art import sanctuary, radial, lapis, bronze, plaque

wax=(251,235,201)
relief=(226,211,180)
sienna=(123,62,28)
carpet=(135,25,27)


def taper(p,q,y,h,k):
    """A brass pricket with a fluted stem and an ivory taper."""
    profile=[(.005,0.),(.186,0.),(.166,.056),(.119,.072),(.104,.121),
             (.065,.136),(.049,.201),(.076,.241),(.051,.281),
             (.034,.319),(.033,.617),(.066,.663),(.032,.719),
             (.031,.783),(.109,.836),(.134,.907),(.055,.918),(.006,.918)]
    p.lathe(q,[(r*k,y+a*h) for r,a in profile],brass,metal,14)
    p.pole(q,y+h*.893,.448*k,.044*k,wax,10,finish=carved)
    p.pole(q,y+h*.893+.448*k,.023*k,.006*k,lead,4,finish=detail)


def niche(p,q,u):
    # Gold-lined round head, fluted catch basin and a taper on axis.
    g=q+along(u,0.,-.236)
    r=.616
    H=4.381
    for a,b in pairs(line(0.,pi,20)):
        def at(t):
            return g+along(u,r*cos(t),-.193*sin(t))
        color=tuple(int(v*(.782+.197*sin(a+.44))) for v in gold)
        p.face(strip(at(b),at(a),altar,H-altar),color,metal)
    p.arc(g,u,H,.003,r,.007,brass,metal,n=22)
    for R,width,d,c,mat in ((.578,.058,.092,bronze,metal),(.636,.043,.074,gold,metal),
                             (.678,.164,.046,brass,metal),(.843,.034,.041,bronze,detail)):
        p.arc(q,u,H,R,width,d,c,mat,back=-.263,n=22)
    course(p,q,u,5.278,1.88,.264,.062)
    # The bowl projects out of the wall below each gilded arch.
    p.lathe(q,[(.033,1.584),(.139,1.753),(.327,1.85),(.443,2.031),
               (.487,2.073),(.482,2.126),(.321,2.162),(.004,2.14)],brass,metal,22)
    p.lathe(q,[(.456,2.047),(.466,2.063),(.461,2.09)],bronze,detail,20)
    taper(p,q,2.115,1.073,.733)
    for s in [-1.,1.]:
        p.block(*(q+along(u,s*.742,-.174)),.318,.358,altar,3.08,brass,metal,u)
        rosette(p,q+along(u,s*.85,.047),u,5.013,.179,.025,lapis,7)
    p.box(q+along(u,0.,-.47),1.853,.187,altar,4.226,gold,u,metal)


def colonnade(p):
    a=.275
    delta=(pi*.5-a)/5
    for s in [-1.,1.]:
        for j in range(5):
            q,u=radial(s*(a+(j+.5)*delta),7.103)
            niche(p,q,u)
        for j in range(6):
            g,u=radial(s*(a+j*delta),7.139)
            p.lathe(g,[(.303,altar),(.313,1.48),(.224,1.55),(.264,1.619),
                       (.207,1.69),(.192,1.752),(.171,3.89),(.222,3.993),
                       (.171,4.063),(.284,4.307),(.293,4.339)],sand,carved,17)
            p.box(g,.622,.556,4.324,.125,limestone,u,carved)
            p.box(g,.591,.503,4.198,.145,bead,u,carved)
            course(p,g,u,4.195,.581,.165,.268)
            for h in [1.574,3.955,4.1]:
                p.pole(g,h,.04,.222,brass,12,caps=False,finish=metal)
            # A projecting post under each shaft also stops the visitor
            # before the decorative bowls and thin gilt surfaces.
            p.box(g,.467,.479,altar,.19,relief,u,stone)
            if j<5:
                q,u=radial(s*(a+(j+.5)*delta),7.493)
                p.box(q,1.966,.22,altar,1.013,brass,u,stone)
    sanctuary(p)


def rail(p):
    # White marble rail and the two leaves of the central brass gate
    # open back on themselves, leaving the red runner free up the steps.
    y=altar
    z=apsis-.16
    for s in [-1.,1.]:
        for lo,hi in ((.98,3.976),(3.976,6.992)):
            x=s*(lo+hi)*.5
            p.block(x,z,hi-lo,.339,y,.113,marble,stone)
            p.block(x,z,hi-lo,.204,y+.633,.106,marble,stone)
            p.block(x,z,hi-lo,.318,y+.718,.047,relief,carved)
            p.block(x,z,hi-lo,.213,y+.759,.021,brass,metal)
            for j in range(1,10):
                t=lo+(hi-lo)*j/10
                p.lathe((s*t,z),[(r,y+h) for r,h in
                        [(.084,.108),(.091,.158),(.042,.259),(.072,.353),
                         (.047,.438),(.041,.56),(.073,.637)]],marble,carved,9)
        for k in (.981,3.976,6.992):
            p.block(k*s,z,.285,.315,y,.751,marble,stone)
            p.block(k*s,z,.378,.393,y+.725,.084,relief,carved)
            rosette(p,np.array((k*s,z+.167)),X,y+.448,.113,.007,brass)
        pt=np.array((s*.978,z-.48))
        # Small arches along the leaves, with turned handles.
        for a in (0.,.338,.683):
            p.block(*pt,.05,.974,y+.046+a,.028,brass,metal)
        for j in range(8):
            g=pt+along(Z,(j/7-.5)*.947)
            p.pole(g,y,.838,.019,brass,7,finish=metal)
            if j<7:p.arc(g+along(Z,.0677),Z,y+.536,.051,.016,.017,gold,metal,-.017,n=8)


def table(p):
    # Carved marble altar under the Supper mosaic.
    y=altar
    z=-24.168
    p.block(0,z,2.97,1.284,y,1.056,marble,stone)
    for w,d,h,t,c in ((3.354,1.49,0.,.158,relief),(3.207,1.438,.145,.062,marble),
                       (3.143,1.396,.861,.123,relief),(3.263,1.424,.971,.107,marble),
                       (3.401,1.603,1.071,.066,relief)):
        p.block(0,z,w,d,y+h,t,c,carved)
    for side in (-1.,1.):
        u=(side,0.)
        front=np.array((0.,z+side*.653))
        for k in range(-6,7):
            g=front+along(u,k*.211)
            p.block(*g,.132,.03,y+.217,.592,relief,carved)
            rosette(p,g,u,y+.568,.102,.029,marble)
        p.arc(front,u,y+.546,.001,.388,.075,marble,carved,end=tau,n=32)
        p.arc(front,u,y+.546,.343,.027,.086,brass,metal,end=tau,n=32)
        rosette(p,front,u,y+.546,.293,.089,relief,12)
        course(p,front,u,y+.866,3.079,.104,.057)
        taper(p,(1.412*side,z-.236),y+1.135,.664,.73)
    # The narrow cross stands on the shelf behind the altar.
    g=(0.,z-.438)
    p.lathe(g,[(.279,2.452),(.248,2.494),(.157,2.538),(.039,2.613)],brass,metal,18)
    p.block(*g,.067,.043,2.556,.892,bronze,metal)
    p.block(*g,.462,.051,3.119,.057,brass,metal)
    rosette(p,np.array(g),X,3.137,.134,.059,gold)


def reading_desk(p,q,u,y,width,brass_desk=False):
    # Raised lip and two leaves of the open book sloping toward the aisle.
    material=metal if brass_desk else timber
    def along_desk(x,z,h):return point(q+along(u,x*width,z),y-.268*z+h)
    def leaf(l,r,z0,z1,h0,h1,color,mat=carved):
        p.face([along_desk(l,z0,h0),along_desk(l,z1,h0),
                along_desk(r,z1,h1),along_desk(r,z0,h1)],color,mat)
    leaf(-.5,.5,-.248,.25,0.,0.,bronze if brass_desk else walnut,material)
    leaf(-.5,.5,-.248,.25,-.039,-.039,mahogany,material)
    for d in (-1,1):
        z=.25*d
        p.box(q+along(u,0.,z),width,.029,y-.268*z-.04,.081,brass,u,metal)
        p.tube(along_desk(.485*d,-.235,-.029),along_desk(.485*d,.235,-.029),
               .019,brass,6,finish=metal)
        leaf(0.,.429*d,-.181,.229,.005,.005,mahogany)
        leaf(0.,.381*d,-.173,.218,.023,.051,wax)
        for i in range(12):
            f=-.104+.023*i
            leaf(d*.047,d*(.285 if i%4==3 else .343),f,f+.003,.028,.051,bronze,detail)
    leaf(.043,.071,.046,.275,.035,.039,carpet,detail)


def pulpit(p):
    """Octagonal carved stone ambo over a twisted column, on the east."""
    top=landing+1.884
    q=np.array((-5.712,-16.741))
    start=landing
    u=(.935,-.354)
    p.box(q,1.979,1.955,.038,start,marble,X,stone)
    p.box(q,2.067,2.058,start-.171,.177,relief,X,carved)
    plaque(p,q+along(X,0.,1.036),X,(55,484,533,0),.533,1.504,.464)
    p.lathe(q,[(.313,start),(.31,start+.133),(.223,start+.197),
               (.234,top-1.246),(.422,top-1.087),(.789,top-.947),
               (.877,top-.847),(.855,top-.772)],relief,stone,32)
    for j in range(10):
        def cord(x):
            a=tau*(j/10+.304*x)
            return point(q+along(X,.225*sin(a),.225*cos(a)),start+.168+.504*x)
        for a,b in pairs(map(cord,line(0.,1.,10))):
            p.tube(a,b,.041,marble,6,caps=False,finish=carved)
    # Two alternating raised borders and cable mouldings.
    for h,r,w in [(-1.101,.531,.056),(-.919,.849,.087),(-.866,.913,.048),
                  (-.753,.926,.054),(-.149,.924,.058),(-.089,.987,.062)]:
        p.lathe(q,[(r-.137,top+h-.037),(r,top+h),(r+.006,top+h+w),
                   (r-.083,top+h+w+.032)],marble,carved,24)
    for j in range(-2,4):
        a=j*pi*.25
        d=np.array((u[0]*cos(a)-u[1]*sin(a),u[1]*cos(a)+u[0]*sin(a)))
        f=q+along(d,0.,.819)
        p.box(f,.758,.119,top-.791,.721,marble,d,stone)
        course(p,f,d,top-.733,.739,.094,.066)
        g=f+along(d,0.,.067)
        p.arc(g,d,top-.378,.213,.048,.044,relief,carved,.002,tau,n=18)
        rosette(p,g,d,top-.378,.187,.027,relief,10)
        for s in [-1,1]:
            p.box(g+along(d,s*.323),.07,.096,top-.724,.604,relief,d,carved)
    p.pole(q+along(u,0.,.681),top-.118,.168,.071,bronze,8,finish=metal)
    reading_desk(p,q+along(u,0.,.714),u,top+.089,.561)
    # Seven treads behind the pulpit facing the rail.
    for j in range(7):
        p.block(q[0],q[1]-1.758+.224*j,.888,.227,start,.134*(j+1),sand,stone)


def lectern(p):
    """The bronze figure at the west steps, facing slightly into the nave."""
    q=np.array((5.745,-16.698))
    u=(.967,.255)
    bronze_robe=(128,89,58)
    dark=(85,62,44)
    gilt=(174,114,57)
    p.box(q,1.865,1.962,.021,landing,marble,X,stone)
    p.box(q,1.982,2.024,landing-.151,.169,relief,X,carved)
    plaque(p,q+along(X,0.,1.021),X,(55,484,533,1),.533,1.475,.464)
    p.lathe(q,[(.421,landing),(.422,.992),(.308,1.036),(.269,1.147),
               (.241,1.269),(.267,1.305),(.297,1.323),(.219,1.387),
               (.152,1.455),(.041,1.467)],brass,stone,26)
    p.lathe(q,[(.356,1.016),(.313,1.095),(.291,1.091)],brass,metal,26)
    def v(x,h,z=0.):return np.asarray(point(q+along(u,x,z),h))
    def form(profile,color,folds=0):
        def row(a):
            pts=[]
            for x,h,z,w,r,k in profile:
                dr=1.+k*sin(folds*a+.748*h*folds+.51*sin(a*3))
                pts.append(v(x+w*dr*cos(a),h+.021*k*cos(6*a),z+r*dr*sin(a)))
            return pts
        for left,right in pairs(map(row,line(0.,tau,36 if folds else 18))):
            for i in range(1,len(left)):
                p.face((left[i-1],left[i],right[i],right[i-1]),color,metal)
    # Draped garment with one knee slightly forward and a high belt.
    form([(-.028,1.427,.011,.181,.109,.112),(-.033,1.492,.015,.198,.139,.173),
          (-.031,1.568,-.006,.171,.123,.11),(.016,1.791,.008,.148,.132,.131),
          (.022,1.928,.003,.136,.123,.127),(.022,1.954,.015,.163,.113,.137),
          (.015,1.989,.005,.169,.113,.165),(.007,2.067,.006,.12,.088,.122),
          (0.,2.174,.011,.145,.107,.159),(0.,2.284,-.005,.188,.101,.138),
          (0.,2.321,-.024,.166,.088,.171),(0.,2.333,.028,.051,.067,.054),
          (0.,2.378,.018,.047,.042,.023)],bronze_robe,11)
    form([(0.,2.354,.078,.028,.017,0.),(0.,2.383,.057,.063,.063,0.),
          (0.,2.442,.024,.083,.087,0.),(0.,2.5,.009,.086,.083,0.),
          (0.,2.543,.001,.047,.061,0.),(0.,2.552,.001,.006,.007,0.)],gilt)
    form([(0.,2.329,-.052,.097,.051,.17),(0.,2.381,-.045,.114,.061,.137),
          (0.,2.474,-.033,.109,.09,.137),(0.,2.508,.001,.106,.105,.113),
          (0.,2.556,.007,.069,.084,.104),(0.,2.57,.007,.008,.012,.117)],dark,8)
    def joint(a,b,r,R,color):
        p.tube(v(*a),v(*b),r,color,9,end_radius=R,finish=metal)
    joint((0.,2.469,.10),(0.,2.425,.128),.008,.014,gilt)
    for s in (-1.,1.):
        joint((s*.012,2.465,.114),(s*.055,2.47,.086),.008,.005,bronze)
        joint((s*.009,2.45,.113),(s*.048,2.453,.098),.005,.004,dark)
        joint((s*.122,2.281,.0),(s*.231,2.312,.094),.087,.067,bronze_robe)
        joint((s*.227,2.308,.096),(s*.274,2.457,.219),.065,.041,bronze_robe)
        joint((s*.264,2.427,.196),(s*.281,2.466,.221),.074,.076,dark)
        joint((s*.279,2.445,.209),(s*.285,2.538,.313),.035,.026,gilt)
        joint((s*.283,2.52,.31),(s*.23,2.549,.349),.027,.019,gilt)
        # The wings frame the shoulders with overlapping lancet feathers.
        for i in range(12):
            t=i/11
            a=v(s*(.064+t*.06),2.129+.156*t,-.044)
            b=v(s*(.166+t*.115),2.132+.389*t,-.154)
            c=v(s*(.26+.222*t),1.971+.729*t,-.207-.031*sin(pi*t))
            d=v(s*(.257+.187*t),1.973+.663*t,-.216)
            m=(b+c)*.5+v(.0,.02,-.042)-v(.0,0.,0.)
            p.face((a,b,c,m),gilt,metal)
            p.face((a,m,c,d),bronze_robe,metal)
        joint((s*.071,1.439,.016),(s*.079,1.417,.152),.042,.04,gilt)
    reading_desk(p,q+along(u,0.,.339),u,2.583,.767,True)


def steps(p):
    # Short handrails trace the curved ends of the seven front steps.
    for s in (-1.,1.):
        x=s*4.919
        def at(r,h):
            return (x,h,-22.12+sqrt(r*r-x*x))
        for j in range(4):
            r=7.953+j*.691
            base=landing-j*.264
            p.tube(at(r,base-.248),at(r,base+.862),.036,brass,10,finish=metal)
            p.tube(at(r,base+.788),at(r,base+.874),.056,brass,10,finish=metal)
            if j:p.tube(at(r-.691,base+1.12),at(r,base+.856),.041,gold,12,finish=metal)


def chancel():
    p=Room()
    colonnade(p)
    rail(p)
    table(p)
    pulpit(p)
    lectern(p)
    steps(p)
    return p.finish()
