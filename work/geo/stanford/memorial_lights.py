"""Single figures in the clerestory. See Willis Hall (1921), p. 49.

The sources describe the order of the figures in the four arms. The
miniature designs here, including gestures and glass colours, are
interpretations. The nineteen narrative lights have a separate source.
"""
from math import pi, cos, sin
import numpy as np

from pieces import along
from memorial_room import point, pairs, line

# Order around the gallery, from the organ along the east side and
# finishing opposite. A pair of lights shares a mullion.
east_nave=('Abraham','Hagar','Moses','Pharaoh’s Daughter','Joshua','Deborah')
east=('David','Ruth','Solomon','Queen of Sheba','Elijah','Esther',
      'Isaiah','Judith','Daniel','Hannah')
west=('Simeon','Anne','Matthew','Faith','Mark','Charity',
      'Luke','Dorcas','Paul','Martha')
west_nave=('Stephen','Agnes','Peter','Priscilla','John','Hope')

wine=(159,42,38)
lapis=(39,84,153)
green=(32,125,102)
sky=(108,159,184)
violet=(96,64,131)
linen=(214,196,144)
gold=(232,169,79)
russet=(168,77,48)
ivory=(216,200,179)
saffron=(204,133,45)
rose=(162,78,117)
lead=(35,28,37)
pane='memorial pane'

# Mantle, tunic, hood or hair, turn toward left or right and attribute.
design={
    'Abraham':(wine,linen,ivory,1,'staff'),
    'Hagar':(sky,rose,linen,-1,'child'),
    'Moses':(wine,green,ivory,1,'tablets'),
    'Pharaoh’s Daughter':(linen,sky,gold,-1,'child'),
    'Joshua':(russet,lapis,gold,-1,'sword'),
    'Deborah':(green,ivory,wine,1,'scroll'),
    'David':(wine,ivory,gold,1,'harp'),
    'Ruth':(sky,rose,ivory,-1,'wheat'),
    'Solomon':(violet,linen,gold,-1,'staff'),
    'Queen of Sheba':(wine,green,gold,1,'jar'),
    'Elijah':(russet,sky,ivory,1,'staff'),
    'Esther':(green,wine,gold,-1,'scroll'),
    'Isaiah':(violet,linen,ivory,1,'scroll'),
    'Judith':(sky,wine,saffron,1,'sword'),
    'Daniel':(wine,green,russet,-1,'prayer'),
    'Hannah':(violet,rose,ivory,-1,'prayer'),
    'Simeon':(lapis,linen,ivory,1,'child'),
    'Anne':(green,wine,linen,-1,'book'),
    'Matthew':(violet,sky,ivory,-1,'book'),
    'Faith':(ivory,rose,sky,1,'cross'),
    'Mark':(wine,linen,russet,1,'book'),
    'Charity':(rose,sky,linen,-1,'child'),
    'Luke':(green,wine,ivory,-1,'scroll'),
    'Dorcas':(lapis,linen,violet,1,'cloth'),
    'Paul':(russet,sky,ivory,1,'sword'),
    'Martha':(violet,rose,linen,-1,'jar'),
    'Stephen':(wine,linen,russet,-1,'branch'),
    'Agnes':(sky,ivory,wine,1,'branch'),
    'Peter':(saffron,lapis,ivory,1,'keys'),
    'Priscilla':(green,rose,ivory,-1,'scroll'),
    'John':(wine,green,russet,-1,'book'),
    'Hope':(ivory,lapis,green,1,'anchor'),
}


def light(p,q,u,name,w,y,h):
    cloak,gown,hair,d,attribute=design[name]
    # Small depth offsets keep the lead sections clear of both the
    # stained ground and the horizontal iron bars in front.
    def pt(x,t,f):
        return point(q+along(u,d*x*w,.002+.0007*f),y+t*h)
    def panel(c,f,*corners):
        p.face([pt(x,t,f) for x,t in corners],c,pane)
    def box(c,f,l,r,b,t):
        panel(c,f,(l,b),(r,b),(r,t),(l,t))
    def disc(c,f,x,z,r,n=10):
        def tip(t):return (x+r*cos(t),z+r*w/h*sin(t))
        for a,b in pairs(line(0.,2*pi,n)):
            panel(c,f,(x,z),tip(a),tip(b),(x,z))
    def stroke(c,f,a,b,t):
        x,z=a
        X,Z=b
        L=np.hypot(X-x,(Z-z)*h/w)
        dx,dz=(Z-z)*h/w/L*t,-(X-x)*w/h/L*t
        panel(c,f,(x-dx,z-dz),(x+dx,z+dz),(X+dx,Z+dz),(X-dx,Z-dz))
    def tone(c,m):return tuple(min(249,round(k*m)) for k in c)
    # Old glass crown, ruby border and the stone pedestal.
    for s in (-1,1):
        box(gold,1,s*.337,s*.371,.067,.759)
        box(wine,1,s*.367,s*.394,.068,.732)
    for l,t,c in [(.357,.071,saffron),(.294,.1,linen),(.237,.131,lead)]:
        box(c,3,-l,l,t,t+.026)
    disc(gold,2,-.021,.747,.187,16)
    disc(linen,3,-.021,.747,.148,14)
    # Himation and the contrasting hem, with splayed folds.
    panel(lead,3,(-.251,.14),(.249,.14),(.234,.615),(-.239,.594))
    panel(gown,4,(-.227,.156),(.222,.154),(.137,.511),(-.094,.551))
    for i in range(6):
        a=-.213+.07*i
        panel(tone(gown,(.547,.888,1.105)[i%3]),5,(a,.158),(a+.047,.157),
              (a*.416+.027,.464),(a*.408,.467))
    panel(cloak,6,(-.264,.391),(.206,.546),(.163,.663),(-.203,.638))
    panel(tone(cloak,.732),7,(-.256,.217),(-.104,.274),(.013,.636),(-.263,.574))
    panel(tone(cloak,.883),7,(.096,.539),(.273,.316),(.215,.608),(.109,.644))
    for i in range(4):
        stroke(tone(cloak,.537+.291*(i%2)),8,(-.213+i*.052,.318+i*.049),(.154,.606),.018)
    stroke(gold,8,(-.219,.258),(-.063,.33),.014)
    skin=(194,137,94)
    disc(lead,7,-.022,.707,.133)
    disc(hair,8,-.032,.715,.118)
    disc(skin,9,.019,.697,.081)
    stroke(lead,10,(.01,.707),(.071,.699),.009)
    stroke(skin,9,(.021,.674),(.017,.64),.047)
    if hair==gold:
        box(gold,10,-.132,.076,.751,.769)
        for i in range(3):disc(gold,10,-.11+.079*i,.776,.022,6)
    # Hands and the emblem that distinguishes the individual figure.
    tilt=.038 if name[0]<'M' else -.014
    stroke(tone(cloak,1.149),10,(-.232,.507),(-.036,.477+tilt),.054)
    stroke(tone(cloak,.849),10,(.204,.484),(.11,.546),.053)
    if attribute in ('staff','cross','sword','anchor','branch','wheat'):
        stroke(gold,11,(.136,.216),(.18,.706),.017)
        if attribute in ('cross','sword','anchor'):
            k=.626 if attribute=='cross' else .398 if attribute=='sword' else .566
            box(gold,12,.057,.285,k,k+.019)
        if attribute=='sword':stroke(ivory,12,(.156,.418),(.181,.716),.032)
        elif attribute=='anchor':
            for s in (-1,1):stroke(gold,12,(.136,.216),(.136+.093*s,.267),.021)
        elif attribute in ('branch','wheat'):
            for i in range(7):
                a=.525+.026*i
                stroke(green if attribute=='branch' else gold,12,(.17,a),(.17+(-1)**i*.067,a+.042),.023)
        elif attribute=='staff':disc(gold,12,.178,.714,.038)
    elif attribute in ('tablets','book','cloth','scroll'):
        box(lead,11,-.098,.142,.445,.599)
        box(ivory if attribute!='cloth' else rose,12,-.086,.13,.451,.592)
        if attribute!='scroll':box(saffron,13,.004,.018,.451,.592)
        for i in range(4):
            box(wine,13,-.069,.103,.482+.023*i,.489+.023*i)
    elif attribute=='child':
        stroke(linen,11,(-.126,.488),(.083,.55),.091)
        disc(skin,12,.101,.589,.061)
    elif attribute=='harp':
        stroke(gold,11,(-.143,.453),(.181,.652),.028)
        stroke(gold,11,(-.143,.453),(.164,.442),.029)
        for i in range(4):stroke(linen,12,(.147-i*.059,.443),(.163-i*.059,.627-i*.036),.009)
    elif attribute=='keys':
        for i in (0,1):
            x=.019+i*.082
            disc(gold,12,x,.54,.046)
            stroke(gold,12,(x,.539),(x,.427),.014)
            box(gold,12,x-.039,x,.425,.449)
    elif attribute=='jar':
        box(gold,11,-.071,.12,.466,.556)
        box(linen,12,-.023,.067,.544,.593)
    else:
        stroke(skin,12,(-.041,.493),(.051,.593),.028)
        stroke(skin,12,(.106,.536),(.051,.593),.028)
    disc(skin,14,-.036,.477+tilt,.047)
    disc(skin,14,.111,.546,.042)
