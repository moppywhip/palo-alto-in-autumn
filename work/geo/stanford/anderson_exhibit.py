"""Hang The long afternoon, an original exhibition for the playable museum."""
import io
from collections import namedtuple
import numpy as np
from PIL import Image, ImageDraw

from anderson_plan import (left, west, rear, gallery, lobby, point_on, walls)
from anderson_facade import lining
from anderson_graphics import title, light, ink as black, rust
from anderson_studio import (painting, switchback, coast, grove, room, current,
    cutouts, field, ink, flats, orbit, press, parcels)
from pieces import along, strip, unit


u = np.array([1.,0.])
v = np.array([0.,1.])
card = (245,240,225)
coal = (53,53,51)
reed = (162,127,84)
aluminium = (163,158,151)
medium = {switchback:'Acrylic on linen',coast:'Oil on linen',grove:'Oil on canvas',
          room:'Gouache on board',current:'Oil and graphite',cutouts:'Paper and ink',
          field:'Pigment on paper',ink:'Ink on rice paper',flats:'Woodcut on paper',
          orbit:'Screenprint',press:'Two-color woodcut',parcels:'Gouache on paper'}
Piece = namedtuple('Piece','title artist index at d width height y')


def installation():
    works = []

    def hang(at,d,w,h,artist,i,name,floor=gallery):
        y = floor+(1.494 if floor==lobby else 1.566)
        works.append(Piece(name,artist,i,np.array(at),d,w,h,y))

    # The first floor has smaller works on paper with deep linen liners.
    # Three small studies occupy a single wall behind the entry counter.
    for i in range(3):
        hang((69.47+i*.713,-30.79),u,.531,.798,press,i,'Leaf study '+str(i+1),lobby)
    hang((86.36,-26.041),v,1.544,1.981,grove,3,'Vermilion',lobby)
    hang((72.761,-31.05),-u,2.463,1.547,coast,4,'Off the Point',lobby)
    hang((71.942,-39.43),u,3.21,1.78,flats,0,'High Water',lobby)
    hang((76.08,-35.516),v,1.313,1.6,parcels,1,'Brine',lobby)
    hang((76.34,-35.211),-v,1.693,1.127,room,1,'Orange Light',lobby)
    # Temporary gallery beyond the sign wall. The broad northern window
    # looks along the edge of the campus, toward the oak canopy.
    hang((89.964,-30.92),-u,3.74,1.532,current,3,'Winter Score',lobby)
    hang((88.633,-43.49),u,2.242,2.048,cutouts,4,'Sample Book',lobby)
    for i in range(3):
        hang((84.06,-33.8-3.34*i),-v,1.413,1.743,ink,i,'Dry wash '+str(i+1),lobby)
    hang((71.762,-56.99),-u,1.965,1.35,flats,2,'Night Ferry',lobby)
    hang((73.416,west),u,1.297,1.733,press,3,'Canyon Maple',lobby)

    # The crest of the stair and the return face of the same service core.
    hang((80.838,west),u,3.831,2.561,switchback,0,'Switchback')
    hang((79.851,rear),-u,5.892,2.168,flats,1,'Along the Levee')
    hang((74.231,-64.883),v,1.965,2.331,orbit,2,'Lunar Green')

    def wing(row,x,side,*args):
        hang((x,walls[row]+side*.223),u*side,*args)

    # Four transverse wings on either side of the stair. Moving left at
    # the top leads to the abstract work, moving right to landscapes.
    wing(0,72.914,1,3.61,2.444,grove,0,'Ember Grove')
    wing(0,71.397,-1,1.78,1.519,room,0,'Last Plum')
    wing(0,74.675,-1,1.619,1.519,room,3,'Apple Season')
    wing(1,73.053,1,4.491,1.998,coast,1,'Dumbarton')
    wing(1,72.965,-1,3.633,2.133,current,1,'Inlet')
    for j in range(3):
        wing(2,71.393+j*1.61,1,1.348,2.233,field,j,'Seismograph '+str(j+1))
    wing(2,73.042,-1,3.185,1.978,grove,2,'Before the Rains')
    wing(3,71.257,1,1.616,2.104,cutouts,2,'Instances')
    wing(3,74.635,1,1.773,2.104,cutouts,5,'Blue Reverse')
    wing(3,73.126,-1,3.877,2.336,coast,3,'Headland')

    wing(0,86.022,1,2.55,2.14,orbit,1,'A Little Heat')
    wing(0,88.212,-1,4.513,2.253,current,0,'Surface Tension')
    wing(1,87.865,1,3.652,2.292,cutouts,3,'Rest Stop')
    wing(1,87.753,-1,4.101,2.13,parcels,2,'Gridded Town')
    wing(2,87.173,1,2.592,2.577,orbit,0,'Navigation')
    wing(2,87.342,-1,4.29,2.316,current,6,'The Oar')
    wing(3,87.205,1,2.114,2.539,cutouts,0,'Tilt')
    wing(3,87.173,-1,3.761,2.364,current,2,'Walking West')
    for i in range(3):
        at = np.array([84.925-.67*i,walls[i]-1.741])+[-.2125,-2.441]
        d = unit(np.array([-.425,-4.882]))
        hang(at+along(d,0,.165),d,1.745,2.12,ink,3+i,'Brush line '+str(i+1))

    def edge(i,pos,*args):
        # Hang from the surveyed planes, including the sloping back wall.
        a,b = lining[i],lining[(i+1)%6]
        d = unit(a-b)
        q = point_on((a,b),0 if i in (0,3) else 1,pos)
        hang(q+along(d,0,.088),d,*args)

    edge(0,69.883,3.216,2.11,room,2,'Four Red Apples')
    edge(0,90.871,2.381,2.34,parcels,0,'Orchard Road')
    edge(1,-24.982,3.23,2.49,current,4,'Lagoon')
    edge(1,-37.412,2.367,2.074,orbit,3,'Earth Satellite')
    edge(1,-45.663,3.634,1.967,cutouts,1,'Partly Cloudy')
    edge(1,-53.502,2.241,2.431,field,4,'Plateau')
    edge(2,-60.322,1.968,2.223,cutouts,7,'Maroon')
    edge(2,-73.357,4.965,2.556,current,7,'Still Warm')
    edge(3,69.227,4.383,2.154,parcels,3,'After Dark')
    edge(3,78.882,6.244,2.68,grove,1,'A Stand of Trees')
    edge(3,88.764,4.547,2.356,flats,3,'Tide Table')
    edge(4,-73.069,3.856,2.145,coast,0,'West of the Ridge')
    edge(5,-51.879,2.301,2.208,field,3,'South Slope')
    edge(5,-45.594,3.557,2.542,coast,2,'Last Crossing')
    edge(5,-37.448,2.382,2.16,cutouts,6,'Sun Dial')
    edge(5,-30.328,2.129,2.262,field,5,'Across the Flats')
    edge(5,-25.582,1.807,2.314,current,5,'Redwood Shade')
    # The narrow gallery ends on the other side of the stair screen.
    for i,z in enumerate((-28.754,-37.28,-45.68)):
        hang((left-.241,z),v,2.22,1.711,ink,6+i,'Trace '+str(i+1))
    return works


def sheets(p,works):
    # Group by size. The canvas at the top of the stair gets a quarter
    # sheet to itself. Extend edge pigments into the gutter for mipmaps.
    order = sorted(range(len(works)),key=lambda i:(
        works[i].artist==switchback,works[i].width*works[i].height),reverse=True)
    layouts = [(0,0,1024)]
    layouts += [(i*512,j*512,512) for i in range(4) for j in range(4) if max(i,j)>=2]
    small = [(i*292,j*292,292) for i in range(7) for j in range(7)]
    if len(works)>len(layouts)+len(small):
        raise ValueError('Anderson exhibition print atlas is full')
    grid = {}
    for key,slots in (('large prints',layouts),('small prints',small)):
        sheet = Image.new('RGB',(2048,2048),card)
        for (x,y,side),i in zip(slots,order):
            work = works[i]
            im = painting(work.artist,work.index,work.width,work.height,side-18)
            im = im.resize((side-18,side-18),Image.Resampling.LANCZOS)
            sheet.paste(Image.fromarray(np.pad(np.asarray(im),((9,9),(9,9),(0,0)),'edge')),(x,y))
            grid[i] = (key,(x+9.5)/2048,(y+9.5)/2048,(x+side-9.5)/2048,(y+side-9.5)/2048)
        order = order[len(slots):]
        buf = io.BytesIO()
        sheet.save(buf,'JPEG',quality=93,subsampling=0)
        p.maps[key] = dict(name='gallery print',sheet=buf.getvalue(),
                           pbrMetallicRoughness={'roughnessFactor':.732})
    return grid


def labels(p,works):
    sheet = Image.new('RGB',(1024,1024),card)
    draw = ImageDraw.Draw(sheet)
    tags = []
    for i,work in enumerate(works):
        x,y = 128*(i%8),128*(i//8)
        draw.rectangle((x+9,y+17,x+26,y+20),rust)
        title(sheet,work.title,(x+9,y+31,min(111,len(work.title)*9),18),black,tracking=0)
        text = medium[work.artist]
        title(sheet,text,(x+9,y+64,min(109,len(text)*6),14),black,light,0)
        dimensions = '%d x %d cm'%(round(work.height*100),round(work.width*100))
        title(sheet,dimensions,(x+9,y+91,72,11),black,light,0)
        tags.append(('small cards',(x+2)/1024,(y+2)/1024,(x+126)/1024,(y+126)/1024))
    p.palette('small cards',sheet,'gallery print')
    return tags


def frame(p,work,print_uv,tag):
    title_,artist,i,at,d,w,h,y = work
    n = along(d,0.,1.)
    # Raked shadows under a float frame, with a narrow linen mount on
    # works on paper. Keep the back of the frame in contact with the wall.
    mount = artist in (ink,press,flats,orbit,parcels,field)
    border = min(.067,w*.051) if mount else .012
    width,height = w+2*border,h+2*border
    y0 = y-height*.5
    edge = .018 if mount else .029
    shade = reed if artist in (flats,grove,press,coast) else aluminium if artist==orbit else coal
    style = 'gallery metal'
    p.box(at+n*.008,width-.017,.018,y0-.013,height,coal,d,style)
    p.box(at+n*.038,width,.056,y0,height,card if mount else coal,d,style)
    for sign in (-1.,1.):
        a = at+sign*d*(width+edge)*.5+n*.045
        p.box(a,edge,.073,y0-edge,height+2*edge,shade,d,style)
        k = y+sign*(height+edge)*.5
        p.box(at+n*.045,width,.072,k-edge*.5,edge,shade,d,style)
    a = at+n*.069
    p.print_face(strip(a-d*w*.5,a+d*w*.5,y-h*.5,h),*print_uv)
    # Place the three leaf captions under the close-spaced study frames.
    if artist==press and i<3:
        a = at+.03*n
        yy = y0-.244
    else:
        a = at+d*(width*.5+.267)+n*.01
        yy = y-.438
    p.box(a,.189,.017,yy-.002,.122,card,d,style)
    a += n*.013
    p.print_face(strip(a-.093*d,a+.093*d,yy,.118),*tag)


def exhibit(p):
    works = installation()
    atlas = sheets(p,works)
    tags = labels(p,works)
    for i,work in enumerate(works):
        frame(p,work,atlas[i],tags[i])
