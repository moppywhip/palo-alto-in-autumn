"""Window bays of the Student Store, credit union and campus repair shop.

Work in the frame of each storefront. The closed doors and returns are
solid, even where there is a clear view through the back of a display.
"""
from math import cos, sin, pi

from old_union_site import axis, origin, bronze, trim
from green_library_garden import bicycle
from green_library_site import Library
from pieces import along
from tresidder_print import (signs, plaque, wrap, lettering, white, navy, gold,
                             cream, red, black, pine)
from tresidder_site import Bay, west, east, sections, lit, frame
from coho import pendant

wood = 'wood'
stucco = 'plaster'
knit = 'canvas'
grey = (144,146,142)
silver = (171,178,170)
bark = (96,56,35)
maple = (189,141,86)
pale = (222,214,192)
cherry = (119,36,42)


def bay(p,side,x=0.):
    _,_,floor,_ = next(row for row in sections(side) if row[0]<=x<row[1])
    return Bay(p,side,x,floor)


def lining(p,side,a,b,width=7.93,colour=pale):
    """Cap the view below the balcony without filling the clerestories."""
    x = .5*(a+b)
    r = bay(p,side,x)
    w = b-a
    r.box(0,width,-.57,w,.145,r.head+.563,colour,stucco)
    r.box(0,width*.5+.085,r.head-.114,w,width-.139,.106,(190,180,162),stucco)
    for end in (-.5*w,.5*w):
        r.box(end,.5*width+.039,-.54,.098,width-.127,r.head+.513,colour,stucco)
    for i in range(round(w/2.405)):
        q = w*((i+.5)/round(w/2.405)-.5)
        if (side is east and a>39.) or (side is west and b<8.21):
            continue
        for d in (2.618,width-1.528):
            r.box(q,d,r.head-.152,1.127,.299,.035,frame,bronze)
            r.box(q,d,r.head-.165,1.052,.216,.029,(247,236,212),lit)


def till(r,x,d,y):
    r.box(x,d,y,.279,.218,.032,black,bronze)
    r.post(x,d,y,.211,.041,black)
    r.box(x,d,y+.145,.422,.081,.264,black,bronze)
    r.box(x,d-.042,y+.193,.375,.016,.186,(133,177,171),trim)
    r.box(x,d-.053,y+.321,.268,.012,.031,white,lit)
    r.box(x-.238,d-.056,y+.014,.134,.215,.085,black,bronze)
    r.box(x-.244,d-.095,y+.096,.1,.085,.016,grey,trim)


def stand(r,x,d,bottom,w,top,colour=bark):
    r.box(x,d,bottom,w-.148,.619,.105,black,wood)
    r.box(x,d,bottom+.105,w,.731,top-bottom-.149,colour,wood)
    r.box(x,d,top-.046,w+.107,.805,.046,pale,'polished stone')
    n = round(w/.62)
    for i in range(n):
        u = x+w*((i+.5)/n-.5)
        r.box(u,d-.371,bottom+.154,w/n-.014,.027,top-bottom-.301,colour,wood)
        r.box(u,d-.397,top-.261,.164,.038,.012,silver,bronze)


def racks(p):
    """Two tiers of commuter bikes and the bike in the work stand."""
    paints = ((168,43,35),(42,93,99),(233,183,92),(69,76,81),
              (94,115,65),(218,214,190),(53,57,96))
    for k,(side,x,d,a,height) in enumerate((
            (east,3.528,1.059,-.09,.19),(east,5.693,.972,.27,.19),
            (east,9.542,1.204,-.41,.17),(east,12.945,1.145,.19,.17),
            (east,4.415,5.121,.216,.389),(east,8.611,5.799,.04,.864),
            (west,40.717,1.997,-1.2,.04),(west,45.161,.982,-.081,.148),
            (west,47.241,1.099,-.33,.148),(west,46.732,4.503,.25,1.194),
            (west,49.814,1.167,.09,.201),(west,52.066,1.257,-.381,.201))):
        r = bay(p,side,x)
        direction = along(r.u,cos(a),sin(a))
        if height<=.21:
            r.box(0,d,0.,1.913,.618,height,frame,bronze,a)
            r.box(0,d,height-.023,1.939,.641,.022,maple,wood,a)
        else:
            r.box(0,d,0.,1.116,.654,.053,grey,bronze)
            r.post(0,d+.29,.026,height+.59,.049,navy)
            r.tube((0,d+.29,height+.574),(0,d,height+.59),.028,black)
        bicycle(p,r.at(0,d),direction,r.floor+height,paints[k%len(paints)],k%3==1)


def showroom(p):
    p.axis,p.origin = axis,origin
    racks(p)
    # Pairs of alloy rims hang on hooks above a lower service bench.
    for side,x in ((east,8.752),(west,45.973)):
        r = bay(p,side,x)
        for i in range(8):
            a = -2.61+.744*i
            off = .238 if i%2 else 0.
            r.box(a,7.404,2.638-off,.054,.632,.07,frame,bronze)
            p.arch(r.at(a,7.181),r.u,2.294+r.floor-off,.333,.048,black,
                   .029,-.029,trim,stop=2*pi,n=18)
            p.arch(r.at(a,7.182),r.u,2.294+r.floor-off,.293,.018,silver,
                   .025,-.025,bronze,stop=2*pi,n=18)
        stand(r,-.774,6.922,-.425,5.003,.921,navy)
        for i in range(7):
            u = -.468*i-.312
            r.box(u,6.964,.921,.283,.197,.145,(141,58,43),trim)
            r.post(u-.069,6.922,.92,.203,.049,grey,7)
            r.post(u-.069,6.922,1.119,.046,.016,red,6)
    return p.finish()


def security_display(p):
    # A step up between CoHo and the rental desk leaves an isolated
    # display bay with a return at x=37.958. Stop before that jamb.
    r = bay(p,west,38.108)
    r.box(0.,1.693,-.094,2.337,.164,3.514,(71,68,63),wood)
    r.box(0.,.867,2.497,2.344,1.42,.076,maple,wood)
    r.box(0.,.671,2.465,1.716,.096,.04,white,lit)
    r.box(0.,.922,-.151,2.31,1.341,.39,bark,wood)
    r.box(0.,.912,.237,2.317,1.368,.036,maple,wood)
    for i in range(12):
        r.box(0.,1.586,.46+i*.155,2.282,.023,.028,grey,bronze)
    # Two tiers of D locks with rubber sleeves and key barrels.
    for i in range(6):
        for j in range(2):
            x = -.933+.371*i
            y = .852+.713*j
            c = (navy,black,frame,red,black,(209,152,43))[(i+j*2)%6]
            r.box(x,1.402,y+.309,.019,.437,.021,silver,bronze)
            for a in (-.083,.083):
                r.post(x+a,1.246,y,.238,.016,black,7)
            for s in range(7):
                a,b = pi*s/7,pi*(s+1)/7
                r.tube((x+.083*cos(a),1.246,y+.235+.083*sin(a)),
                       (x+.083*cos(b),1.246,y+.235+.083*sin(b)),.016,black)
            r.tube((x-.117,1.246,y),(x+.117,1.246,y),.027,c,9)
            r.box(x,1.198,y-.169,.19,.027,.115,white)
            r.box(x,1.182,y-.117,.144,.017,.028,red)
    # Three floor pumps with T handles in front of the panel.
    for i,x in enumerate((-.713,-.322,.826)):
        r.box(x,.665,.277,.21,.222,.027,black,bronze)
        r.post(x,.67,.302,.509,.036,(red,navy,gold)[i],9)
        r.post(x,.67,.808,.162,.016,silver,8)
        r.tube((x-.114,.67,.961),(x+.114,.67,.961),.022,black,8)
        r.tube((x,.67,.803),(x+.109,.66,.379),.011,black,6)
        r.tube((x+.109,.66,.379),(x,.67,.316),.011,black,6)
    plaque(r,'bike',.0,1.498,2.018,1.846,.367)


def shop(p):
    # Changes in the floor slab run underneath the service bays.
    security_display(p)
    lining(p,west,39.512,west.length)
    lining(p,east,0.,15.547,7.891)
    for face,door in ((west,42.194),(east,1.278)):
        r = bay(p,face,door)
        wrap(p,r,'bike',1.419,-.722,2.314,1.237,.321)
        plaque(r,'bike',.0,-.078,min(2.479,r.head-.464),2.24,.406)
    r = bay(p,east,3.798)
    stand(r,0,3.638,0.,3.807,.974,(129,74,48))
    till(r,1.124,3.637,.974)
    plaque(r,'repair',-.57,3.216,.339,2.027,.381)
    r = bay(p,west,42.317)
    stand(r,.61,3.68,.0,2.61,.964,navy)
    till(r,.209,3.561,.964)
    plaque(r,'rent',.621,3.263,.353,1.431,.353)
    # Helmet display with foam liners, shell colours and vents.
    r = bay(p,east,8.105)
    for dx in (-.716,.716):
        r.box(dx,.973,0.,.042,.423,1.94,black,bronze)
    for j in range(4):
        h = .187+.472*j
        r.box(0,.973,h,1.487,.424,.04,maple,wood)
        for i in range(4):
            x = -.522+i*.35
            color = (navy,red,(227,194,81),black,white)[(i+2*j)%5]
            r.post(x,1.036,h+.041,.082,.127,black,9,trim,.137)
            r.post(x,1.036,h+.094,.066,.151,color,11,trim,.133)
            r.post(x,1.036,h+.158,.067,.132,color,11,trim,.078)
            for k in (-1,0,1):
                r.box(x+k*.051,.908+.014*abs(k),h+.142,.016,.031,.044,black,trim)
    plaque(r,'hours',0.,.706,1.917,1.207,.269)
    yield from showroom(Library())


def sweater(r,x,d,h,colour,hood):
    # Hanging crewneck. The two folded sleeves angle out from the seam.
    for s in (-1.,1.):
        edge = ((x+.185*s,d,h+.567),(x+.346*s,d-.022,h+.103))
        r.p.beam(r.pt(*edge[0]),r.pt(*edge[1]),r.u,.128,.12,colour,knit)
        r.box(x+s*.337,d-.022,h+.069,.121,.122,.058,colour,knit)
        r.tube((x,d,h+.682),(x+s*.192,d,h+.552),.009,maple,5,wood)
    r.tube((x,d,h+.66),(x,d,h+.747),.007,grey)
    r.box(x,d,h,.419,.148,.545,colour,knit)
    r.box(x,d,h+.538,.375,.143,.063,colour,knit)
    r.box(x,d,h-.016,.405,.15,.049,colour,knit)
    r.post(x,d,h+.549,.071,.096,colour,9,knit,.077)
    if hood:
        r.post(x,d+.061,h+.516,.122,.121,colour,10,knit,.14)
        for a in (-1,1):
            r.tube((x+.036*a,d-.088,h+.568),(x+.044*a,d-.093,h+.363),.004,cream,4,trim)
    lettering(r,'shirt' if colour==white else 'card',x,d-.081,h+.38,.357,.087)


def outfitters(p):
    lining(p,west,15.83,24.653,7.947,white)
    lining(p,east,28.967,34.867,7.872,white)
    for face,door,width in ((west,21.154,4.55),(east,32.058,2.746)):
        r = bay(p,face,door)
        plaque(r,'student',0.,-.066,2.517,width,.449)
        r.box(.0,1.121,.006,1.542,1.55,.019,cherry,knit)
        stand(r,.0,5.634,.0,2.821,.961,white)
        till(r,.546,5.564,.962)
        plaque(r,'card',0.,5.208,.327,1.442,.346)
        for j in (-1,1):
            a = j*1.834
            r.box(a,1.257,.025,1.359,.884,.266,white,wood)
            for z in (-.674,.674):
                r.box(a+z,1.579,.116,.046,.321,2.266,white,wood)
            r.box(a,1.486,2.36,1.406,.474,.064,pale,wood)
            r.tube((a-.72,1.236,2.206),(a+.72,1.236,2.206),.017,silver)
            sweater(r,a-.327,1.237,1.471,red if j>0 else white,j<0)
            sweater(r,a+.337,1.237,1.468,white if j>0 else red,j>0)
            for i in range(3):
                y = .297+.345*i
                r.box(a,1.277,y,1.35,.556,.042,white,wood)
                for k in range(3):
                    c = (red,cream,grey,navy)[(i+k+j)%4]
                    for n in range(4):
                        r.box(a-.428+k*.433,1.29-.007*n,y+.042+.062*n,
                              .365,.46,.059,c,knit,.023*sin(j+n))
        for t in (-1,1):
            x = t*1.717
            r.tube((x-.671,3.881,1.574),(x+.671,3.881,1.574),.021,grey)
            for i in (-1,1):
                r.post(x+.68*i,3.881,0.,1.583,.018,grey)
                r.box(x+.68*i,3.88,0.,.061,.575,.038,grey,bronze)
            for i in range(10):
                c = (red,(82,89,90),white,navy,cherry)[i//2]
                r.box(x-.544+.124*i,3.881,.73,.097,.447,.79,c,knit)
    r = bay(p,west,17.41)
    plaque(r,'new',.0,.835,1.748,1.414,.36)
    for i in range(3):
        r.box(0,1.053,.21+.538*i,2.4,.956,.046,pale,wood)
        for j in range(5):
            u = -.923+j*.451
            c = (red,grey,cream,pine)[(j+i)%4]
            r.post(u,1.017,.264+i*.538,.145,.136,c,9,knit,.092)
            r.box(u,.892,.276+i*.538,.199,.17,.019,c,knit)
            r.box(u,.882,.307+i*.538,.071,.011,.047,white,knit)


def credit(p):
    lining(p,west,.037,8.183)
    lining(p,west,8.26,15.739,7.973,(225,217,203))
    r = bay(p,west,10.133)
    plaque(r,'sfcu',1.511,-.081,2.559,4.499,.465)
    stand(r,1.76,4.689,.0,5.857,1.112,maple)
    plaque(r,'bank',1.577,4.257,.423,2.371,.367)
    for i in range(3):
        u = .054+1.837*i
        till(r,u,4.686,1.112)
        r.post(u,1.962,.0,.987,.03,silver,8)
        r.post(u,1.962,.0,.042,.191,navy,12)
        if i:
            r.box(u-.91,1.96,.88,1.782,.019,.046,navy,knit)
        for dx in (-.432,.432):
            r.box(u+dx,4.689,1.115,.034,.049,1.143,grey,bronze)
        r.pane(u-.414,u+.414,4.689,1.427,2.116)
    for i in range(2):
        x = 3.747+1.103*i
        r.box(x,1.167,0.,.998,.679,2.079,navy,bronze)
        r.box(x,.821,.701,.81,.114,.816,grey,bronze)
        r.box(x-.091,.755,1.017,.423,.041,.328,black,bronze)
        r.box(x-.091,.721,1.027,.381,.038,.296,(132,173,192),trim)
        r.box(x+.223,.743,.801,.187,.079,.067,black,bronze)
        plaque(r,'bank',x,.802,1.743,.897,.19)
    r = bay(p,west,3.761)
    plaque(r,'meeting',0.,-.071,2.627,3.637,.407)
    stand(r,-.162,5.439,.0,4.211,1.056,bark)
    till(r,-1.296,5.44,1.056)
    plaque(r,'meeting',-.079,5.022,.418,2.615,.33)
    for u in (-2.41,0.,2.438):
        pendant(r,u,2.073,2.757,.9)
    # Waiting area with low corner seats and a slatted coffee table.
    for i in (-1.,1.):
        x = 2.716*i
        for j in range(3):
            d = 1.854+j*.793
            r.box(x,d,0.,.715,.778,.221,bark,wood)
            r.box(x,d,.214,.85,.784,.189,cherry,knit)
            r.box(x+.394*i,d,.362,.18,.784,.458,(102,49,43),knit)
        for j in (-1.,1.):
            r.box(x,2.649+j*1.191,.229,.799,.116,.333,bark,wood)
        r.box(x-.996*i,2.61,.0,.388,.708,.315,bark,wood)
        for k in range(9):
            r.box(x-.996*i,2.107+k*.126,.311,.507,.113,.04,maple,wood)
        r.box(x-.997*i,2.525,.354,.213,.258,.019,cream,trim,.077*i)
        r.box(x-.997*i,2.525,.371,.213,.258,.004,red,trim,.077*i)


def stores(p):
    signs(p)
    credit(p)
    outfitters(p)
    yield from shop(p)
