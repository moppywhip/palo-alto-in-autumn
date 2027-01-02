"""Lettering, hanging boards and product cards for the ground floor shops."""
from PIL import Image, ImageDraw

from pieces import typeset, print_word, strip

cream = (245,236,215)
white = (250,248,238)
red = (155,30,47)
gold = (240,164,52)
navy = (22,58,77)
pine = (22,82,60)
black = (40,39,36)
plum = (110,25,51)

# Each sign occupies one 1024 x 128 strip. Allow space left and right for
# the under-window cards that serve as the repair and register labels.
labels = {
    'bike': ('Campus Bike Shop',white,red,'Georgia Italic'),
    'repair': ('SERVICE  &  REPAIRS',red,white,'block'),
    'rent': ('RENTALS',white,red,'block'),
    'card': ('STANFORD',red,cream,'Georgia Bold'),
    'student': ('STANFORD STUDENT STORE',white,(122,112,97),'Georgia'),
    'shirt': ('STANFORD',white,red,'Georgia Bold'),
    'sfcu': ('Stanford Federal Credit Union',navy,white,'block'),
    'bank': ('STANFORD  FCU',white,navy,'block'),
    'meeting': ('TRESIDDER MEMORIAL UNION',red,cream,'Georgia'),
    'jamba': ('Jamba',(241,184,43),(92,68,80),'Georgia Bold'),
    'blend': ('SMOOTHIES    •    JUICES    •    BOWLS',(114,56,99),white,'block'),
    'star': ('STARBUCKS  COFFEE',(64,43,33),white,'block'),
    'order': ('ORDER  HERE',pine,white,'block'),
    'collect': ('PICK  UP',pine,white,'block'),
    'market': ('DECADENCE MINI MARKET',(107,36,41),cream,'block'),
    'food': ('U N I O N     S Q U A R E',(218,211,199),(61,51,49),'Georgia'),
    'decadence': ('Decadence',(69,37,27),(240,199,164),'Georgia Italic'),
    'deli': ('Decadence   MINI MARKET',cream,plum,'Georgia Bold'),
    'express': ('PANDA EXPRESS',(145,31,36),white,'block'),
    'sajj': ('SAJJ   MEDITERRANEAN',(47,73,65),cream,'block'),
    'kikka': ('KIKKA   SUSHI',(191,61,34),white,'block'),
    'zaida': ("Zaida’s Kitchen",(43,91,93),gold,'Georgia Bold'),
    'subway': ('SUBWAY',(36,87,43),(250,188,48),'block'),
    'pretzels': ("WETZEL’S  PRETZELS",(49,56,126),(251,204,76),'block'),
    'post': ('TRESIDDER PACKAGE CENTER',red,white,'block'),
    'tree': ('THE TREEHOUSE',(40,72,51),cream,'Georgia Bold'),
    'new': ('NEW  ARRIVALS',cream,red,'Georgia'),
    'pizza': ('PIZZA  •  BURGERS  •  BURRITOS',(68,29,21),white,'block'),
    'service': ('STUDENT SERVICES CENTER',red,white,'block'),
    'hours': ('TUNE-UPS',cream,black,'block'),
}
names = tuple(labels)


def boards():
    im = Image.new('RGB',(2048,2048),white)
    g = ImageDraw.Draw(im)
    for i,(key,(title,bg,fg,font)) in enumerate(labels.items()):
        x,y = 1024*(i//16),128*(i%16)
        g.rectangle((x,y,x+1023,y+127),fill=bg)
        if key in ('bike','bank','rent','tree','hours','new','deli'):
            g.rectangle((x+12,y+8,x+1011,y+119),outline=fg,width=3)
        if font=='block':
            print_word(im,title,(x+65,y+33,894,64),fg,6)
        else:
            h = 79 if font.endswith('Italic') else 66
            typeset(im,title,(x+61,y+(128-h)//2,902,h),fg,font,5)
    return im


def lettering(r,key,x,d,h,w,rise,flip=False):
    i = names.index(key)
    a,b = r.at(x-w*.5,d),r.at(x+w*.5,d)
    if flip:
        a,b = b,a
    r.p.print_face(strip(a,b,r.floor+h,rise),'tresidder_names',
                   (i//16+.003)/2,(i%16+.016)/16,(i//16+.997)/2,(i%16+.984)/16)


def plaque(r,key,x,d,h,w,rise):
    r.box(x,d,h,w,.056,rise,labels[key][1],'printed metal')
    lettering(r,key,x,d-.036,h,w,rise)


def wrap(p,r,key,x,d,lower,w,h):
    # Two-sided blade sign readable from either end of the gallery.
    from tresidder_site import Bay, Front
    a = r.at(x,d)
    t = Bay(p,Front(a,a+r.front.back),0.,r.floor)
    t.box(0.,0.,lower,w,.088,h,labels[key][1],'painted metal')
    lettering(t,key,0.,-.051,lower,w,h)
    lettering(t,key,0.,.051,lower,w,h,True)
    for dx in (-.32*w,.32*w):
        t.post(dx,.0,lower+h,t.head-lower-h,.013,black,6)


def signs(p):
    p.palette('tresidder_names',boards(),'gallery print')

# A group of individual menu panels hung over each of the counters.
# These are descriptions, leaving out prices and opening hours.
menus = {
    'star': ('ESPRESSO', 'Latte', 'Cappuccino', 'Americano', 'Mocha'),
    'order': ('BREWED COFFEE','Hot coffee','Cold brew','Iced coffee','Tea'),
    'jamba': ('BLENDS','Smoothies','Fruit bowls','Juices','Boosts'),
    'express': ('FROM THE WOK','Orange Chicken','Broccoli Beef','Chow Mein','Fried Rice'),
    'zaida': ('OAXACA','Tacos','Corn tortillas','Rice','Beans'),
    'kikka': ('SUSHI','Rolls','Poke bowls','Nigiri','Sushi to go'),
    'sajj': ('MEDITERRANEAN','Rice bowls','Wraps','Salads','Falafel'),
    'subway': ('SUBS','Fresh bread','Sandwiches','Salads','Wraps'),
    'pretzels': ('FRESH BAKED','Original','Bites','Dips','Drinks'),
    'decadence': ('SWEETS','Gelato','Soft serve','Cookies','Cupcakes'),
    'deli': ('TO GO','Sandwiches','Salads','Sushi','Drinks'),
    'tree': ('GRILL','Pizza','Burgers','Burritos','Drinks')
}


def menu_panels():
    im = Image.new('RGB',(1536,1536),black)
    g = ImageDraw.Draw(im)
    for k,(key,items) in enumerate(menus.items()):
        x,y = k%4*384,k//4*512
        accent = labels[key][1]
        bg,fg = ((39,38,33),cream) if k<2 else (white,black)
        g.rectangle((x,y,x+383,y+511),fill=bg)
        g.rectangle((x+8,y+8,x+375,y+116),fill=accent)
        typeset(im,items[0],(x+34,y+43,316,36),labels[key][2],'Georgia Bold')
        for i,item in enumerate(items[1:]):
            w = min(298,20*len(item))
            h = y+155+i*89
            typeset(im,item,(x+41,h,w,28),fg,'Georgia')
            g.line((x+40,h+57,x+337,h+57),fill=(175,148,95),width=2)
    return im


def menu(r,key,x,d,h,w=.81):
    n = list(menus).index(key)
    rise = w*4/3
    r.box(x,d,h-.037,w+.074,.084,rise+.074,black,'wood')
    a,b = r.at(x-w*.5,d-.048),r.at(x+w*.5,d-.048)
    r.p.print_face(strip(a,b,r.floor+h,rise),'tresidder_menus',
                   (n%4+.004)/4,(n//4+.004)/3,(n%4+.996)/4,(n//4+.996)/3)
