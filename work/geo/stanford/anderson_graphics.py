"""Cast nameplates, wayfinding, and a guide to the in-game exhibition."""
import numpy as np
from PIL import Image, ImageDraw

from anderson_plan import (deck, downstairs, atrium, walls, left,
    lobby, iron, satin, zinc, pt)
from pieces import typeset, along, unit, strip


ink = (36,33,33)
umber = (80,66,55)
amber = (230,157,55)
lake = (37,75,90)
rust = (155,53,34)
paper = (248,243,231)
heavy = 'Arial Bold'
light = 'Arial'


def title(im,text,rect,colour=ink,font=heavy,tracking=16):
    typeset(im,text,rect,colour,font,tracking)


def nameplate(street=False):
    # Dark bronze letters standing off their backing. A soft shadow on
    # the stone and a thin bright top edge remain legible at a distance.
    base = (216,197,171) if street else (201,199,195)
    rng = np.random.default_rng(64127)
    grain = rng.normal(0.,3.,(340 if street else 204,1024,1))
    image = Image.fromarray(np.uint8(base+grain))
    words = [('ANDERSON COLLECTION',(57,54,910,63)),
             ('at STANFORD UNIVERSITY',(192,141,774,46))]
    if street:
        words.append(('314 LOMITA DRIVE',(473,249,492,38)))
    for word,(x,y,w,h) in words:
        for dx,dy,c in [(4,7,(128,112,94)),(1,-1,(254,237,216)),
                        (1,3,(71,57,46)),(0,0,(37,30,25))]:
            title(image,word,(x+dx,y+dy,w,h),c,heavy,44)
    return image


def cover():
    """Wrap the gallery plan in a west-facing abstract landscape."""
    im = Image.new('RGB',(292,496),lake)
    d = ImageDraw.Draw(im)
    d.ellipse((103,181,311,389),amber)
    for colour,pts in [
            ((75,132,136),[(0,261),(73,273),(182,318),(292,326)]),
            (rust,[(0,359),(113,338),(241,283),(292,270)]),
            ((212,96,64),[(0,354),(87,361),(200,353),(292,311)])]:
        d.polygon(pts+[(292,496),(0,496)],colour)
    d.line([(53,372),(176,392),(107,406),(29,415),(104,429)],paper,2)
    title(im,'ANDERSON COLLECTION',(23,25,226,11),paper)
    title(im,'The long',(21,82,168,37),paper,light,0)
    title(im,'afternoon',(19,128,218,36),paper,light,0)
    title(im,'GALLERY GUIDE',(19,457,156,13),paper)
    return im


def diagram():
    im = Image.new('RGB',(544,1016),paper)
    d = ImageDraw.Draw(im)
    title(im,'ANDERSON COLLECTION',(36,27,405,24),ink)
    title(im,'at STANFORD UNIVERSITY',(92,62,350,17),ink)
    title(im,'The long afternoon',(34,123,421,44),rust,light,0)
    for i,shape in enumerate((deck,downstairs)):
        def at(u,v):
            return 28+(v+83)*7.4,256+345*i+(100-u)*7.4
        def bar(a,b):
            d.line([at(*a),at(*b)],ink,4)
        title(im,['2    MAIN GALLERIES','1    LOBBY'][i],(37,204+345*i,244-110*i,22),lake)
        d.polygon([at(x,y) for x,y in shape.exterior.coords],(226,213,191),ink,4)
        d.polygon([at(x,y) for x,y in atrium.exterior.coords],amber,rust,2)
        for z in np.linspace(-49.83,-32.2,24):
            bar((79.33,z),(82.3+.08*(z+32),z))
        if not i:
            for z in walls:
                bar((69.8,z),(76.2,z))
                bar((84.,z),(91.,z))
        else:
            for z in (-31.1,-39.6,-56.82):
                bar((68.,z),(76.,z))
            bar((76.,-56.82),(76.,-31.1))
            title(im,'Study',(216,795,76,18),ink)
            title(im,'Wisch',(325,795,58,17),ink)
        title(im,'Stair',(326,394+i*345,51,15),ink)
    title(im,'314 LOMITA DRIVE',(35,949,276,20),ink)
    return im


def signage(p):
    p.palette('directory',diagram(),'gallery print')
    p.palette('guide',cover(),'gallery print')
    p.palette('name',nameplate(),'gallery print')


def plaque(p,at,u,y,w,h,tag):
    p.box(at,w+.03,.019,y-.011,h+.022,iron,u,zinc)
    p.run(at,u,w,y,h,tag,.014)


# Keep the text at its true aspect on a square texture. Stretching a
# whole square across a room name loses the letters in lower mip levels.
wording = ('WISCH FAMILY GALLERY','DENNING FAMILY RESOURCE CENTER',
           'ELEVATOR','RESTROOM','STAFF','EXIT')


def line_box(text):
    width = 970 if len(text)>10 else 424
    height = round(width/(.78*len(text)))
    return (1024-width)//2,84+170*wording.index(text)-height//2,width,height


def wall_names():
    im = Image.new('RGB',(1024,1024),(242,239,231))
    for text in wording:
        x,y,w,h = line_box(text)
        margin = h//7
        for shift,c in ((2,(177,163,147)),(0,ink)):
            title(im,text,(x+12+shift,y+margin+shift,w-24,h-2*margin),c,heavy,31)
    return im


def letters(p,at,u,y,w,text):
    if 'letters' not in p.maps:
        p.palette('letters',wall_names(),'gallery print')
    x,t,width,height = line_box(text)
    h = min(.15,height*w/width)
    a,b = (at+along(u,side*w,.006) for side in (-.5,.5))
    p.print_face(strip(a,b,y,h),'letters',x/1024,t/1024,(x+width)/1024,(t+height)/1024)


def booklets(p,at,u,y):
    for i in range(4):
        a = at+along(u,.003*i,.021*i)
        p.box(a,.163,.017,y,.266,paper,u,zinc)
        p.run(a,u,.155,y+.005,.257,'guide',.01)
    p.box(at+along(u,0,.09),.197,.019,y,.046,satin,u,zinc)
    p.box(at+along(u,0,.044),.213,.115,y-.012,.021,iron,u,zinc)


def counter(p):
    """The folded solid surface desk, facing the east glazing."""
    at = np.array((70.43,-29.03))
    u = unit((1.,.064))
    mid = at+along(u,.16,0)
    p.box(mid,3.178,.754,lobby,.101,iron,u,zinc)
    p.box(mid,3.184,.789,lobby+.083,.906,paper,u,'museum plaster')
    p.box(at,3.587,.837,lobby+.974,.058,(239,235,227),u,'museum plaster')
    # Raked end and cantilevered writing return.
    for side in (-1,1):
        low = at+along(u,-1.407,.396*side)
        hi = at+along(u,-1.793,.396*side)
        p.face([(low[0],lobby+.084,low[1]),(low[0]+.031,lobby+.084,low[1]),
                (low[0]+.031,lobby+.976,low[1]),(hi[0],lobby+.976,hi[1])],
               paper,'museum plaster')
    a,b = at+along(u,-1.407,-.396),at+along(u,-1.407,.396)
    c,d = at+along(u,-1.793,-.396),at+along(u,-1.793,.396)
    p.face([(a[0],lobby+.084,a[1]),(b[0],lobby+.084,b[1]),
            (d[0],lobby+.981,d[1]),(c[0],lobby+.981,c[1])],paper,'museum plaster')
    booklets(p,at+along(u,-1.16,.093),u,lobby+1.044)
    booklets(p,at+along(u,1.208,.085),u,lobby+1.044)
    # Visitor tablet on its own stand and a line of guide booklets.
    monitor = at+along(u,.548,-.143)
    p.box(monitor,.194,.153,lobby+1.036,.023,satin,u,zinc)
    p.box(monitor,.054,.033,lobby+1.05,.138,iron,u,zinc)
    p.box(monitor,.268,.024,lobby+1.118,.179,iron,u,zinc)
    p.box(monitor+along(u,0,-.015),.239,.009,lobby+1.135,.144,lake,u,zinc)
    for j in range(3):
        v = at+along(u,-.64+.206*j,.112)
        p.box(v,.153,.235,lobby+1.036,.038,paper,u,zinc)
        a,b,c,d = (v+along(u,x,z) for x,z in ((-.076,.116),(.076,.116),(.076,-.116),(-.076,-.116)))
        p.print_face([(x,lobby+1.076,z) for x,z in (a,b,c,d)],'guide')


def catalogue(p,q,forward):
    """A folded spread on the table, open to a painting hung upstairs."""
    from anderson_studio import painting, switchback, grove

    left = forward[0]>0
    tag = 'switchback' if left else 'ember grove'
    text = 'Switchback' if left else 'Ember Grove'
    page = Image.new('RGB',(640,384),paper)
    draw = ImageDraw.Draw(page)
    draw.rectangle((28,31,62,35),rust)
    title(page,'THE LONG AFTERNOON',(28,69,218,16),rust,heavy,19)
    title(page,text,(28,116,228,37),ink,light,0)
    title(page,'Acrylic on linen' if left else 'Oil on canvas',(28,183,162,16),ink,light,0)
    title(page,'Anderson Collection',(28,338,151,13),umber,light,0)
    title(page,'17' if left else '23',(588,338,20,13),umber,light,0)
    mini = painting(switchback if left else grove,0,3.831 if left else 3.61,
                    2.561 if left else 2.444,268)
    page.paste(mini.resize((268,181),Image.Resampling.LANCZOS),(346,96))
    for j in range(10):
        c = int(139+10.5*j)
        for sign in (-1,1):
            x = 320+j*sign
            draw.line((x,0,x,383),(c,c-6,c-12))
    p.palette(tag,page,'gallery print')
    across = along(forward,0,1)
    at = q+.558*forward
    y = lobby+.824
    p.box(at,.412,.254,y,.007,rust,across,'paper')
    p.box(at,.405,.249,y+.006,.011,paper,across,'paper')
    # Slight lift on both sides of the binding.
    for i in range(-4,4):
        def edge(k,s):
            a = abs(k)
            return pt(at+.05*k*across+.122*s*forward,y+[.021,.025,.027,.024,.019][a])
        p.print_face([edge(i,-1),edge(i+1,-1),edge(i+1,1),edge(i,1)],
                     tag,.5+i*.125,0.,.5+(i+1)*.125,1.)
