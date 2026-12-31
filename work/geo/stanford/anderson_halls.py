"""The ground-floor rooms and the non-sequential upper galleries."""
import numpy as np
from PIL import Image, ImageDraw

from anderson_plan import (point_on, pt, wall, rail, left, opening, lobby, gallery,
    arc, soffit, walls, base, spine, west, rear, iron, satin, white,
    ivory, ash, skirt, plaster, zinc, seating)
from anderson_graphics import letters, plaque, signage, counter, catalogue
from pieces import along, unit, typeset


u = np.array([1.,0.])
v = np.array([0.,1.])
oak = 'varnished oak'
honey = (171,128,85)
book = (229,222,206)
header = 10.924


def partition(p,a,b,low=lobby,high=soffit,depth=.26):
    # Painted wall with a narrow recessed reveal at the hardwood.
    wall(p,a,b,low-.012,low+.062,depth-.041,skirt,zinc)
    wall(p,a,b,low+.058,high,depth,white)
    wall(p,a,b,low+.058,low+.073,depth+.002,(213,207,194),plaster)


def lift(p,y):
    q = np.array([76.627,west+.029])
    p.box(q,1.966,.061,y,2.458,(105,101,95),u,zinc)
    p.box(q+.033*v,1.813,.033,y,2.385,(66,62,56),u,zinc)
    for sign in (-1,1):
        a = q+v*.055+u*sign*.446
        p.box(a,.884,.028,y+.009,2.336,(175,169,157),u,'brushed metal')
        p.box(a+sign*u*.495,.075,.103,y,2.413,satin,u,'brushed metal')
    p.box(q+.085*v,1.993,.124,y+2.377,.059,satin,u,zinc)
    p.box(q+.071*v,1.911,.146,y,.008,(156,154,146),u,zinc)
    call = q+1.185*u
    p.box(call,.114,.035,y+.948,.241,satin,u,zinc)
    p.tube(pt(call,y+1.079),pt(call+.025*v,y+1.079),.032,iron,14)
    p.tube(pt(call+.018*v,y+1.079),pt(call+.028*v,y+1.079),.022,book,14)
    p.box(q+.058*v,.22,.046,y+2.524,.113,iron,u,zinc)
    p.box(q+.086*v,.035,.013,y+2.568,.018,(255,190,120),u,'gallery lamp_glass')
    letters(p,q+1.155*u+.015*v,u,y+1.421,.528,'ELEVATOR')


def flush(p,q,d,tag,y=lobby):
    n = along(d,0,1)
    q = np.asarray(q)
    p.box(q,.996,.028,y,2.297,(128,122,112),d,zinc)
    p.box(q+n*.015,.959,.035,y+.012,2.263,(219,216,205),d,plaster)
    pivot = q+.364*d+.043*n
    p.box(pivot,.069,.024,y+.915,.173,satin,d,zinc)
    rail(p,pivot+.039*n,pivot+.039*n-.127*d,y+1.016,.015,iron)
    p.box(q+.031*n,.937,.013,y+.048,.167,satin,d,zinc)
    if tag:
        letters(p,q+.044*n,d,y+1.446,.639,tag)


def racks(seed):
    """A randomised shelf of book spines. Titles name media and places."""
    rng = np.random.default_rng(seed)
    im = Image.new('RGB',(512,256),(60,42,31))
    d = ImageDraw.Draw(im)
    colours = [(97,78,60),(58,89,88),(139,151,139),(145,52,37),(181,140,90),
               (44,57,75),(62,59,59),(207,188,164),(232,218,188),(145,94,62)]
    x = 4
    while x<503:
        w = int(rng.uniform(8,36))
        rgb = colours[rng.integers(len(colours))]
        ink = (42,37,32) if rgb[0]>129 else (233,217,179)
        x0 = x+1
        x1 = x+w
        top = int(rng.uniform(14,89))
        d.rectangle((x0,top,x1,254),rgb)
        d.line((x0,top,x0,256),tuple(min(255,i+18) for i in rgb),1)
        if w>15:
            text = rng.choice(['FORM','COLOUR','COAST','PAINT','PAPER','ART','STUDIES','LINE'])
            tile = Image.new('RGB',(94,w-6),rgb)
            typeset(tile,text,(3,1,82,w-8),ink,'Arial Bold',31)
            im.paste(tile.transpose(Image.Transpose.ROTATE_270),(x0+2,top+14))
            d.line((x0+3,227,x1-2,227),ink,2)
            d.rectangle((x0+4,235,x1-3,246),ink)
        else:
            for row in (.29,.66,.75):
                y = int(top+row*(249-top))
                d.line((x0,y,x1,y),ink,2)
        x += w+2
    return im


def shelving(p,origin,d,bays):
    n = along(d,0,1)
    w = bays*.915
    p.box(origin,w,.359,lobby+.025,2.387,honey,d,oak)
    p.box(origin+.178*n,w-.048,.012,lobby+.086,2.289,(69,47,35),d,oak)
    for x in range(bays+1):
        centre = origin+d*(x*.915-w/2)
        p.box(centre+n*.18,.036,.339,lobby+.073,2.33,(194,158,117),d,oak)
    for j in range(7):
        y = lobby+.076+j*.382
        p.box(origin+n*.184,w,.34,y,.036,honey,d,oak)
        if j==6:
            break
        for i in range(bays):
            a = origin+d*(i*.915+.4575-w/2)+n*(.262+.023*((i+j)%3))
            p.run(a,d,.887,y+.034,.348,'books'+str((5*i+j*7+j//3)%9))


def seat(p,here,d,y=lobby):
    # A bent timber back rail returns around the corners of a light chair.
    n = along(d,0,1)
    p.box(here,.455,.423,y+.433,.054,ash,d,oak)
    for sign in (-1,1):
        a = here+sign*.198*d
        for t,h in ((1,.444),(-1,.806)):
            b = a+.178*n*t
            p.tube(pt(b+.027*t*n,y),pt(b,y+h),.019,iron,6,caps=False,finish=zinc)
        rail(p,a+.175*n,a-.175*n,y+.234,.012,iron)
    p.box(here-.18*n,.427,.033,y+.656,.168,honey,d,oak)


def reading_room(p):
    for j in range(9):
        p.palette('books'+str(j),racks(123+j),'gallery print')
    shelving(p,np.array((75.87,-47.73)),v,10)
    shelving(p,np.array((71.78,-56.52)),u,7)
    shelving(p,np.array((71.66,-39.86)),-u,7)
    for x,z,sign,reader in seating['chairs']:
        q = np.array((x,z))
        seat(p,q,-sign*v)
        if reader:
            catalogue(p,q,sign*u)
    for k,xy in zip((-1,1),seating['tables']):
        centre = np.array(xy)
        p.box(centre,1.466,3.704,lobby+.741,.082,(190,156,116),u,oak)
        p.box(centre,1.207,3.501,lobby+.693,.056,(92,68,48),u,oak)
        p.box(centre,.093,3.146,lobby+.817,.017,iron,u,zinc)
        for s in (-1,1):
            for t in (-1,1):
                spot = centre+[.57*s,1.574*t]
                p.box(spot,.071,.074,lobby,.729,honey,u,oak)
            q = centre+[s*.385,k*.565*s]
            for j in range(3):
                axis = unit((.972,.084*s*j))
                p.box(q,.264,.322,lobby+.825+j*.027,.024,book,axis,'paper')
                p.box(q,.269,.328,lobby+.844+j*.027,.006,
                      [(73,104,113),(149,66,39),(80,73,59)][j],axis,'paper')
        # Slender reading light centred over the shared raceway.
        for s in (-1,1):
            q = centre+s*1.096*v
            p.pole(q,lobby+.826,.335,.017,satin,8,finish=zinc)
        p.box(centre,.067,2.308,lobby+1.158,.047,satin,u,zinc)
        p.box(centre,.071,2.285,lobby+1.154,.009,(255,236,199),u,'gallery lamp_glass')


def ground_rooms(p):
    signage(p)
    counter(p)
    # Wisch Family Gallery and reading room. Hold two open slots on
    # either side of the long book wall and a public path to the side door.
    for x0,x1,z in ((68.47,left,-30.92),(67.05,left,-39.56),(67.76,left,-56.86)):
        partition(p,(x0,z),(x1,z))
    for a,b in ((-32.94,-38.39),(-42.49,-52.94),(-55.18,-56.85)):
        partition(p,(left,a),(left,b))
    letters(p,np.array((73.325,-30.787)),u,lobby+1.664,2.559,'WISCH FAMILY GALLERY')
    letters(p,np.array((76.344,-44.703)),-v,lobby+1.605,3.504,'DENNING FAMILY RESOURCE CENTER')
    reading_room(p)
    # Project room and stair access at the north end of the front glass.
    partition(p,(83.93,-30.79),(83.93,-43.64))
    partition(p,(83.98,-43.62),(93.004,-43.62))
    partition(p,(86.63,-30.79),(94.12,-30.79))
    partition(p,(86.49,-30.8),(86.49,-22.041))
    partition(p,(83.019,-43.62),(83.94,-43.62))
    # The spine is a half-height guard upstairs and a sign wall at the
    # reception end. Offset its bronze letters from the moving stair rail.
    q = np.array((spine(-29.12),-29.12))
    d = unit((.0808,1.))
    p.run(q,d,2.917,lobby+2.241,.578,'name',.139)
    plaque(p,q+along(d,-.938,.149),d,lobby+.965,.442,.881,'directory')
    # Offices, staff stair and lift bank at the back of the public hall.
    partition(p,(67.14,west-.13),(92.22,west-.13))
    partition(p,(79.54,west),(79.54,-49.91))
    partition(p,(79.54,-49.91),(83.015,-49.91))
    for z,word in ((-53.48,'RESTROOM'),(-56.63,'RESTROOM'),(-60.81,'STAFF')):
        flush(p,np.array([79.401,z]),v,word)
    lift(p,lobby)
    flush(p,(70.38,west+.008),u,'STAFF')
    # Two deep frames at the side exit line up with the study room slot.
    for z in (-60.05,-57.43):
        x = point_on(base[[4,5]],1,z)[0]
        p.box((x+.267,z),.681,.227,lobby,soffit-lobby,white,u,plaster)
    # The wall over the entrance slot continues up to the bowed ceiling.
    for z in walls[:3]:
        h = arc(left,z)
        p.box((left-.05,z),.444,.449,lobby,h-lobby+.035,ivory,u,plaster)
    # Three short panels along the south edge of the stair have narrow
    # viewing gaps beside the piers. Tuck them into the curved shell.
    for z in (-28.754,-37.28,-45.68):
        a,b = (left-.109,z+2.537),(left-.109,z-2.537)
        partition(p,a,b,gallery,max(arc(*a),arc(*b))+.056,.264)


def upper(p):
    # The southern wings meet the three tall piers. Their separated
    # counterparts run along the opposite side of the great stair.
    for i,z in enumerate(walls):
        partition(p,(69.66,z),(76.47,z),gallery,header,.446)
        partition(p,(84.107-.261*i,z),(92.21-.51*i,z),gallery,header,.446)
        if i<3:
            a = np.array([84.925-.67*i,z-1.741])
            b = a+[-.425,-4.882]
            partition(p,a,b,gallery,10.571,.33)
    # West services. The painting at the top of the stairs occupies the
    # broad face beside the lift, visible from the first tread below.
    centre = (80.051,.5*(west+rear))
    p.box(centre,11.64,west-rear,gallery,header-gallery,white,u,plaster)
    lift(p,gallery)
    flush(p,(84.602,west+.002),u,'',gallery)
    flush(p,(84.602,rear-.002),-u,'',gallery)
    # End the service enclosure within the transverse picture wall.
    p.box((90.81,-31.226),5.616,4.003,gallery,4.963,white,u,plaster)
    flush(p,(88.002,-31.492),v,'EXIT',gallery)
    # A screened stair enclosure in the north wall. The Cantor window
    # remains open on the opposite side, with a seat in its deep reveal.
    p.box((91.464,-64.9),3.714,4.155,gallery,5.292,white,u,plaster)
    flush(p,(89.597,-65.025),v,'EXIT',gallery)
    for x,z,angle,length in seating['oak']:
        bench(p,np.array((x,z)),np.array((np.cos(angle),np.sin(angle))),length)


def bench(p,at,d,length):
    p.box(at,length,.586,gallery+.394,.091,(202,170,132),d,oak)
    for s in (-1.,1.):
        leg = at+s*(.5*length-.243)*d
        p.box(leg,.083,.535,gallery,.406,(188,152,112),d,oak)
        p.box(leg,.077,.493,gallery,.025,iron,d,zinc)


def light(p,start,target):
    direction = unit(np.subtract(target,start))
    a = np.add(start,[0.,-.105,0.])
    end = a+.183*direction
    p.tube(start,a,.014,white,6,caps=False,finish='gallery metal')
    p.tube(a-.035*direction,end,.049,ivory,8,finish='gallery metal')
    p.tube(end,end+.013*direction,.042,(255,238,210),8,finish='gallery lamp_glass')


def tracks(p):
    # Aim two short heads from each flush slot at the nearest hanging
    # faces. The slots themselves follow the slope of the ceiling.
    for x in (69.9,73.19,76.69,79.64,82.14,85.66,89.34):
        for k in range(12):
            z = -26.17-4.198*k
            if (x>87.8 and (z<-55. or z>-32.6)) or (74.12<x<86. and -67.<z<-62.5):
                continue
            def at(s):
                return (x,arc(x,s)-.011,s)
            for r in (-1,1):
                p.tube(at(z),at(z+r*1.514),.017,(76,70,61),6,caps=False,finish='gallery metal')
                target = (x+(1.065 if x<73. else -.428),gallery+1.52,z+2.41*r)
                light(p,at(z+.843*r),target)
    for x in (68.6,71.61,74.52,77.71,80.62,84.46,87.71,90.87):
        for z in (-26.86,-30.18,-34.2,-37.72,-42.19,-46.3,-50.61,-55.18,-59.86):
            if 76.<x<83.8 and end_of_void(x,z):
                continue
            p.pole((x,z),soffit-.019,.02,.092,iron,10,finish='gallery metal')
            p.pole((x,z),soffit-.023,.012,.066,(255,245,219),10,finish='gallery lamp_glass')


def end_of_void(x,z):
    return z> -51.54 and z<opening and x<spine(z)
