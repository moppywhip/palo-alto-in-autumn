"""Lamb's stained glass and the Salviati panels at Memorial Church.

The photos remain separate unmodified files. A bilinear map unskews each
bay, then the glass, lead, archivolt and stone casing each get their own
surface. Sources, adaptations and licenses are listed in CREDITS.md.
"""
from math import cos, sin, pi, tau, sqrt
from pathlib import Path
import numpy as np

from pieces import along
from memorial_room import (Room, point, line, pairs, nave, aisle, apsis, bead,
                           limestone, shade, brass, gold, lead, walnut, oak, pitch,
                           mahogany, timber, metal, detail, carved)
import memorial_lights as lights
from memorial_arch import bays, course, moulding, rosette

assets=Path(__file__).resolve().parents[2]/'assets'/'stanford'
mosaic='memorial tesserae'
glass='glass figure'
dark=(50,40,32)
lapis=(39,65,89)
bronze=(109,82,52)
ivory=(243,215,165)

# Corners TL, TR, BR, BL in the camera frame. Each small mosaic is
# rectified independently because the stone returns obscure adjacent panels.
plates={
    'temple':[(.478,.073),(.837,.073),(.836,.982),(.532,.982)],
    'baptism':[(.204,.024),(.794,.024),(.794,.944),(.204,.944)],
    'storm':[(.106,.123),(.613,.123),(.613,.855),(.106,.855)],
    'loaves':[(.027,.042),(.309,.042),(.309,.992),(.027,.992)],
    'magdalene':[(.116,.133),(.467,.133),(.467,.719),(.116,.719)],
    'shepherd':[(.552,.026),(.816,.026),(.816,.295),(.552,.295)],
    'bethany':[(.011,.01),(.981,.01),(.981,.988),(.011,.988)],
    'nazareth':[(.047,.089),(.931,.076),(.887,.972),(.047,.987)],
    'virgin':[(.089,.133),(.917,.122),(.928,.992),(.078,.992)],
    'sermon':[(.048,.029),(.936,.029),(.956,.986),(.024,.975)],
    'garden':[(.05,.011),(.957,.011),(.929,.967),(.063,.963)],
    'jairus':[(.071,.024),(.947,.014),(.983,.982),(.047,.993)],
    'leland':[(.068,.012),(.934,.012),(.947,.962),(.049,.983)],
    'pilate':[(.069,.086),(.37,.087),(.298,.933),(.046,.933)],
    'flight':[(.182,.179),(.294,.182),(.295,.642),(.178,.642)],
    'tomb':[(.344,.21),(.447,.198),(.451,.624),(.348,.637)],
    'mount':[(.36,.283),(.657,.215),(.703,.611),(.348,.629)],
    # Stored rotated clockwise in the EXIF rather than in the raster.
    'eve':[(.144,.886),(.144,.104),(.954,.088),(.954,.938)],
    'departure':[(.002,.327),(.075,.328),(.061,.651),(.006,.626)],
    'king':[(.322,.324),(.446,.367),(.446,.626),(.327,.603)],
    'cross':[(.614,.389),(.685,.359),(.718,.579),(.624,.606)],
    'gideon':[(.2,.351),(.31,.33),(.316,.623),(.192,.633)],
    'martha':[(.529,.299),(.606,.281),(.617,.614),(.538,.612)],
    'deborah':[(.775,.292),(.869,.273),(.901,.583),(.802,.604)],
    'sacrifice':[(.16,.532),(.236,.54),(.236,.651),(.166,.656)],
    'faith':[(.008,.571),(.053,.56),(.056,.686),(.008,.699)],
    'cry':[(.759,.539),(.824,.532),(.83,.663),(.763,.662)],
    'prayer':[(.942,.553),(.998,.574),(.998,.719),(.939,.697)],
    'camp':[(.019,.135),(.217,.28),(.219,.351),(.018,.257)],
    'joseph':[(.221,.277),(.291,.321),(.29,.382),(.221,.346)],
    'moses':[(.719,.321),(.78,.277),(.777,.346),(.72,.376)],
    'ruth':[(.802,.263),(.984,.114),(.985,.246),(.802,.357)],
    'men':[(.12,.024),(.182,.116),(.182,.207),(.12,.165)],
    'women':[(.82,.124),(.884,.039),(.882,.164),(.821,.211)],
    'jacob':[(.262,.211),(.283,.238),(.283,.31),(.262,.277)],
    'prophet':[(.718,.238),(.74,.21),(.742,.279),(.716,.302)],
    'glory':[(.423,.052),(.618,.093),(.629,.66),(.43,.641)],
    'bearing':[(.21,.159),(.421,.223),(.415,.636),(.199,.595)],
    'praising':[(.653,.266),(.891,.251),(.903,.661),(.659,.647)],
}
sheets={
    **dict.fromkeys(('sacrifice','faith','cry','prayer','camp','joseph',
                     'moses','ruth','men','women','jacob','prophet'),'nave'),
    'departure':'flight','king':'flight','cross':'flight',
    'gideon':'tomb','martha':'tomb','deborah':'tomb',
    'glory':'angels','bearing':'angels','praising':'angels',
}


def picture(p,name,material):
    file=sheets.get(name,name)
    key=(file,material)
    if key not in p.maps:
        p.maps[key]=dict(name=material,sheet=(assets/('Memorial-'+file+'.jpg')).read_bytes(),
                         pbrMetallicRoughness={'roughnessFactor':.54})
    return key


def image_panel(p,name,q,u,y,w,h,material=mosaic,cap=False,uv=None):
    key=picture(p,name,material)
    coords=np.asarray(plates[name] if uv is None else uv)
    def sample(x,k,reflect):
        vertex=point(q+along(u,(x-.5)*w),y+k)
        v=1.-k/h
        t=1.-x if reflect else x
        tex=(coords[0]*(1-t)+coords[1]*t)*(1-v)+(coords[3]*(1-t)+coords[2]*t)*v
        return vertex,tex
    # The top row follows the arch. Stop the flat rows just below the
    # spring so the outermost two triangles still have positive area.
    def column(t):
        x=.5+.5*cos(t)
        height=h-.5*w*(1.-sin(t)) if cap else h
        flat=min(h*.756,h-.509*w) if cap else .8*h
        return x,[*line(0.,flat,4),height]
    for (x0,h0),(x1,h1) in pairs(map(column,line(pi,0.,28 if cap else 5))):
        # The hanging lamps obscure one edge of the arched ornament.
        # Borrow the corresponding edge of that same light. Keep the
        # figure and the inscription below the crown undisturbed.
        lamp=(name=='flight' and x0>=.57) or (name=='tomb' and x1<=.445)
        for i in range(5):
            flip=i==4 and lamp
            block=(sample(x0,h0[i],flip),sample(x1,h1[i],flip),
                   sample(x1,h1[i+1],flip),sample(x0,h0[i+1],flip))
            p.art[key].append(tuple(zip(*block)))


def medallion(p,q,u,y,w):
    # Interlocking trefoils, sunk into the wall between the tablets.
    def flower(a,r):
        d=w*(.417+.069*cos(4*a))*r
        return point(q+along(u,d*cos(a)),y+d*sin(a))
    for a,b in pairs(line(0.,tau,44)):
        p.face((flower(a,1.01),flower(b,1.01),flower(b,.931),flower(a,.931)),bronze,detail)
        p.face((flower(a,.931),flower(b,.931),flower(b,.849),flower(a,.849)),gold,metal)
        p.face((flower(a,.85),flower(b,.85),flower(b,.012),flower(a,.012)),limestone,detail)
    rosette(p,q,u,y,w*.119,.015,shade)


def casing(p,q,u,name,w,y,h,border=.239,uv=None):
    """A stained glass light with a narrow rebate and deep arch return."""
    r=w*.5
    spring=y+h-r
    for m,z,t,c,mat in ((.0,.013,.041,dark,detail),(.041,.006,.073,brass,metal),
                        (.113,.018,border-.113,limestone,carved)):
        p.arc(q,u,spring,r+m,t,z,c,mat,-.034,n=26)
        for s in (-1,1):
            a=q+along(u,s*(r+m+.5*t),z-.033)
            p.block(*a,t,.066,y,spring-y,c,mat,u)
    if name is not None:
        prints={'pilate','temple','baptism','storm','loaves','magdalene','shepherd','bethany'}
        mat='engraved glass' if name in prints else glass
        image_panel(p,name,q,u,y,w,h,mat,True,uv)
    else:
        # Colored roundels high in the clerestory and in the galleries.
        # Keep the coordinates continuous across the curved cap.
        top='leaded glass'
        p.maps[top]=dict(name=top)
        for a,b in pairs(line(pi,0.,18)):
            def edge(t):
                k=.5+.5*cos(t)
                ht=h-r+r*sin(t)
                return (point(q+along(u,(k-.5)*w),y),
                        point(q+along(u,(k-.5)*w),y+ht)),((k,1.),(k,1.-ht/h))
            (A,B),(s,t)=edge(a)
            (C,D),(v,f)=edge(b)
            p.art[top].append(([A,C,D,B],[s,v,f,t]))
    # Horizontal saddle bars cast thin shadows from either side.
    for k in range(1,8):
        a=y+k*h/8
        t=sqrt(max(0.,r*r-max(0.,a-spring)**2))
        p.block(*np.add(q,along(u,0.,.021)),2.*t,.031,a,.024 if h>3. else .017,lead,detail,u)
    p.block(*np.add(q,along(u,0.,.049)),w+.081,.163,y-.059,.064,brass,metal,u)
    p.block(*q,w+2.*border,.398,y-.188,.13,limestone,carved,u)


def reveal(p,s):
    # Turned oak doors to the transepts, with mosaic lunettes above.
    u=(0.,s)
    q=np.array((7.414*s,3.049))
    w=4.141
    p.section(q,u,2.463,0.,2.728,pitch,timber)
    for d in (-1,1):
        f=q+along(u,.481*d,.024)
        p.block(*f,.961,.044,0.,2.657,mahogany,timber,u)
        for y in (.157,1.425):
            p.block(*np.add(f,along(u,0.,.034)),.704,.041,y,1.078,walnut,timber,u)
            p.block(*np.add(f,along(u,0.,.061)),.596,.034,y+.057,.971,oak,timber,u)
        g=q+along(u,.141*d,.167)
        p.pole(g,.903,.346,.026,brass,7,finish=metal)
        p.block(*np.add(f,along(u,d*.804,.054)),.46,.314,.016,3.021,bead,carved,u)
    p.block(*q,2.958,.201,2.777,.266,limestone,carved,u)
    p.block(*q,2.012,.19,2.39,.376,lapis,detail,u)
    course(p,q,u,2.832,2.727,.144,.106)
    p.block(*q,4.284,.412,3.116,.121,limestone,carved,u)
    for d in (-1.,1.):
        for off,color,r in [(.176,shade,.316),(.15,limestone,.187)]:
            g=q+along(u,d*(.5*w+off),r*.64)
            p.block(*g,r,.1+r,.078,6.641,color,carved,u)
        p.block(*g,.606,.623,6.522,.239,bead,carved,u)
    image_panel(p,'eve' if s<0 else 'mount',q+along(u,0.,.022),u,3.237,w,5.516,cap=True)
    moulding(p,q,u,6.68,w*.5,.609,.045)


def aisles(p):
    for s,names,subjects in [(-1,('nazareth','flight','virgin'),
                                ('sacrifice','faith','king','departure','cross')),
                             (1,('pilate','tomb','leland'),
                                ('cry','prayer','gideon','martha','deborah'))]:
        u=(0.,s)
        reveal(p,s)
        for j,(a,b) in enumerate(pairs(bays)):
            z=(a+b)*.5
            q=np.array(((aisle-.07)*s,z))
            casing(p,q,u,names[j],1.866,2.141,4.393,.248)
            label=east_nave[2-j] if s<0 else west_nave[j]
            plaque(p,q+along(u,0.,.032),u,label,1.178,1.827,1.086)
            # Mosaic band, from the edge of the door to the corner pier.
            for r in (-1,1):
                f=q+along(u,s*r*1.941,-.044)
                k=2*j+(1 if r>0 else 0)
                if k<len(subjects):
                    image_panel(p,subjects[k],f,u,2.164,1.468,3.501)
                else:
                    p.section(f,u,1.45,2.17,3.49,(189,142,73),carved)
                    for h in (2.69,3.98,5.18):rosette(p,f,u,h,.493,.021,lapis)
            medallion(p,q+along(u,-1.944),u,1.286,1.294)
            # Paired clerestory windows in the high nave.
            loc=np.array((s*(nave-.374),z))
            group=lights.east_nave if s<0 else lights.west_nave
            for k,r in enumerate((-1.,1.)):
                station=loc+along(u,r*.913)
                casing(p,station,u,None,1.161,9.811,2.622)
                lights.light(p,station,u,group[(2-j if s<0 else j)*2+k],1.161,9.811,2.622)
            p.block(*loc,5.478,.145,9.611,.127,limestone,carved,u)
            f=loc+along(u,0.,.025)
            if j!=2:
                band=('joseph','camp') if s<0 else ('moses','ruth')
                image_panel(p,band[j],f,u,8.051,5.413,1.342)
                study=('jacob','men') if s<0 else ('prophet','women')
                image_panel(p,study[j],f+along(u,s*2.197),u,9.746,1.038,2.777)
            else:
                course(p,f,u,8.056,5.413,1.338,.011)
    p.lathe((9.81,20.063),[(.562,.002),(.561,.148),(.426,.204),(.329,.252),
                            (.146,.412),(.176,.863),(.463,1.033),(.493,1.189),
                            (.481,1.257),(.398,1.253),(.356,1.116),(.001,1.067)],
             ivory,'memorial stone',28)
    p.lathe((9.81,20.063),[(.489,1.201),(.495,1.224),(.493,1.241)],brass,metal,28)


# Inscriptions in the circuit recorded by Willis Hall (1921). Coordinates
# are in points on full-page scans. Only the text field between the rules is
# mapped. The gilded tablets on the four crossing piers are set separately.
east_nave=[(52,392,486),(52,524,563),(53,85,156)]
west_nave=[(57,547,577),(58,80,159),(58,194,285)]
east_arm=[(53,397,457),(53,494,567),(54,83,176),(54,219,310),
          (54,354,445),(54,488,559),(55,92,165),(55,202,262)]
west_arm=[(56,83,161),(56,205,286),(56,329,429),(56,472,562),
          (57,96,177),(57,213,284),(57,321,392),(57,429,490)]
titles=[(53,240,332,0),(53,240,332,1),(55,364,447,0),(55,364,447,1),
        (58,357,450,0),(58,357,450,1)]


def plaque(p,q,u,label,y,w=1.872,h=1.134):
    page,top,bottom,*column=label
    l,r=[(30,366),(39,376),(27,365),(42,381),(21,361),(44,381),(29,366)][page-52]
    if column:
        bounds={53:((39,191),(226,376)),55:((44,193),(226,381)),
                58:((29,184),(212,365))}
        l,r=bounds[page][column[0]]
    # A flat stone with relieved corner lobes and a twin metal fillet.
    # Each quadrant ends on the edge of the next straight portion.
    def rim(radius):
        for sx,sy,i in [(1,1,0),(-1,1,1),(-1,-1,2),(1,-1,3)]:
            for a in line(i*pi*.5,(i+1)*pi*.5,6):
                yield point(q+along(u,w*sx*.5+radius*cos(a),.016),
                            y+h*sy*.5+radius*sin(a))
    def ribbon(r,dr,color,mat):
        ring=list(zip(rim(r),rim(r+dr)))
        for (a,b),(d,e) in pairs(ring+ring[:1]):
            p.face((a,b,e,d),color,mat)
    ribbon(.023,.024,brass,metal)
    ribbon(.048,.028,shade,carved)
    ribbon(.077,.014,brass,metal)
    uv=np.asarray(((l,top),(r,top),(r,bottom),(l,bottom)))/(409.,626.)
    a=min(w*.881/(r-l),h*.904/(bottom-top)*.834)
    D=(bottom-top)*a*1.184
    p.section(q,u,w+.033,y-.5*h-.016,h+.032,(255,255,255),'memorial inscription')
    image_panel(p,'tablets-'+str(page),q+along(u,0.,.008),u,
                y-.5*D,a*(r-l),D,'memorial inscription',uv=uv)

# The angel bands run around the inner cylinder. The three lights stand
# forward of the wall enough for a jamb and a return on either side.
def radial(t,r):
    return np.array((r*sin(t),apsis-r*cos(t))), (cos(t),sin(t))


def painted_curve(p,name,a,b,r,y,h,corners,parts=12):
    key=picture(p,name,mosaic)
    tl,tr,br,bl=np.asarray(corners)/(844.,603.)
    def sample(x):
        pos,_=radial(a+(b-a)*x,r)
        return [(point(pos,y+k*h),
                 (1-k)*((1-x)*bl+x*br)+k*((1-x)*tl+x*tr))
                for k in line(0.,1.,6)]
    for left,right in pairs(map(sample,line(0.,1.,parts))):
        for i in range(6):
            p.art[key].append(tuple(zip(left[i],right[i],right[i+1],left[i+1])))


def sanctuary(p):
    # Archangels flank the Nativity, the Crucifixion and the Ascension.
    # Use a close photograph for the middle pair and an axial one for
    # the outer panels which turn quite sharply out of view.
    for t,name,rect in [(-.611,'apse',[(259,195),(309,194),(310,327),(260,326)]),
                        (0.,'glory',None),
                        (.611,'apse',[(534,195),(584,194),(583,326),(535,327)])]:
        q,u=radial(t,7.514)
        uv=np.asarray(rect)/(844.,603.) if rect else None
        casing(p,q,u,name,1.972,6.041,4.403,.148,uv)
        moulding(p,q,u,9.458,.997,.991,.044,36)
        for sign in (-1.,1.):
            g=q+along(u,sign*1.468)
            course(p,g,u,9.089,.855,.243,.071)
            p.block(*g,.944,.226,9.053,.074,limestone,carved,u)
            p.block(*g,.942,.252,9.357,.073,bead,carved,u)
    for s,name in [(-1,'bearing'),(1,'praising')]:
        q,u=radial(.3055*s,7.433)
        image_panel(p,name,q,u,6.071,2.266,2.975)
    for a,b,box in [(-1.446,-.759,((163,234),(255,241),(255,329),(163,331))),
                    (.759,1.446,((588,240),(680,234),(680,331),(588,329)))]:
        painted_curve(p,'apse',a,b,7.641,6.043,3.001,box)
    for a,b,box in [(-1.488,-.882,((168,131),(235,133),(233,229),(165,223))),
                    (.882,1.488,((609,134),(675,131),(679,223),(611,228)))]:
        painted_curve(p,'apse',a,b,7.621,9.117,2.579,box)
    for y,t,r,c,mat in [(5.386,.295,7.289,gold,metal),(5.662,.073,7.229,shade,detail),
                        (5.725,.155,7.23,limestone,carved),(5.876,.147,7.182,bead,carved),
                        (9.038,.121,7.388,limestone,carved),(9.149,.119,7.342,gold,metal),
                        (11.599,.184,7.379,brass,metal)]:
        # Carry the impost courses across the murals, stopping at the
        # jambs. A continuous ring would run across all three lights.
        runs=[(-pi*.5,pi*.5)]
        if 9.<y<9.5:
            runs=[(-pi*.5,-.748),(-.474,-.137),(.137,.474),(.748,pi*.5)]
        for a,b in runs:
            arc=(a+1.5*pi,b+1.5*pi,round((b-a)*24))
            p.band((0.,apsis),r,y,t,c,mat,*arc)
            p.annulus((0.,apsis),r,7.791-r,y+.001,c,mat,*arc)
            p.annulus((0.,apsis),r,7.791-r,y+t-.001,c,mat,*arc)
    for t in (-.899,-.306,.306,.899):
        q,u=radial(t,7.43)
        rosette(p,q,u,11.122,.416,.135,gold)
    # Supper panel on the rear wall, framed by two carved pilasters.
    q,u=radial(0.,7.147)
    p.section(q,u,4.021,1.314,4.376,brass,metal)
    uv=np.asarray(((367,349),(477,349),(477,405),(367,405)))/(844.,603.)
    image_panel(p,'apse',q+along(u,0.,.036),u,3.539,3.738,1.837,uv=uv)
    for y in (3.426,5.384):
        p.block(*q,4.012,.134,y,.117,gold,metal)
    for s in (-1.,1.):
        p.block(*np.add(q,along(u,s*1.98)),.171,.283,1.322,4.354,bead,carved)
    course(p,q,u,3.211,3.83,.154,.084)
    for j in range(3):course(p,q,u,1.355+.606*j,3.811,.593,.043)


def paintings():
    p=Room()
    aisles(p)
    return p.finish()
