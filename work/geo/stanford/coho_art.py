"""Original drawings, chalkboards and counter cards for the Coffee House.

The sitters are imaginary. Use the dates, frame density and two screens
as spatial cues, without reproducing any of the real drawings or menus.
"""
import numpy as np
from PIL import Image, ImageDraw

from coho import level, ink, gold, cocoa, trim, bronze
from old_union_print import typeset, print_word
from pieces import strip

paper = (250,240,213)
chalk = (238,231,218)
black = (34,32,31)
wine = (149,44,34)


def sketches():
    # Thirty-three small pen sketches. Tint only the shirt or tie. Vary
    # the profiles, partings, hairlines and tilt of the oval frames.
    roll = Image.new('RGB',(1152,1344),paper)
    g = ImageDraw.Draw(roll)
    rng = np.random.default_rng(5660)
    for i in range(33):
        xc,y = i%6*192, i//6*224
        size = int(rng.integers(33,54))
        x = xc+97+int(rng.integers(-12,11))
        left,right = x-size,x+size
        j = int(rng.integers(-10,12))
        top = y+int(rng.integers(23,49))
        jaw = y+int(rng.integers(136,164))
        tint = (wine,(36,77,79),(156,111,55),black,(85,47,52))[i%5]
        hair = (black,(83,52,41),(128,106,76))[i%3]
        def line(coords,w=3,c=black):
            g.line([(x+u,y+v) for u,v in coords],fill=c,width=w,joint='curve')
        # Mat, shoulders, collar and tie.
        g.rectangle((xc+5,y+5,xc+186,y+218),fill=(253,248,232),outline=(167,134,98),width=2)
        g.polygon(((xc+21,y+199),(xc+29,y+176),(x-21,jaw+4),(x+17,jaw+3),
                   (xc+156,y+175),(xc+173,y+199)),fill=tint,outline=black,width=2)
        g.polygon(((x-25,jaw-16),(x+24,jaw-11),(x+19,jaw+16),
                   (x+3,y+194),(x-21,jaw+17)),fill=paper,outline=black,width=3)
        line([(-21,jaw-y+14),(-9,167),(1,161),(9,169),(19,jaw-y+10)],2)
        if i%4==2:
            for pos in range(-4,5):
                u = pos*4
                g.ellipse((x+u-2,jaw+19-abs(pos)*2,x+u+2,jaw+23-abs(pos)*2),fill=hair)
        elif i%5==0:
            g.polygon([(x-16,jaw+8),(x+16,jaw+18),(x+16,jaw+8),(x-16,jaw+18)],fill=wine)
        elif i%3:
            line([(1,164),(-2,176),(2,192)],6)
        if i%4==1:
            g.ellipse((left-11,top-7,right+13,jaw+22),fill=hair)
        for u in (left,right):
            g.ellipse((u-9,y+80,u+9,y+113),fill=paper,outline=black,width=2)
        g.ellipse((left,top,right,jaw),fill=paper,outline=black,width=3)
        if i%8==2:
            for k in range(9):
                cx = x+.25*size*(k-4)
                cy = top+6+1.7*abs(k-4)**2
                g.ellipse((cx-14,cy-14,cx+13,cy+18),fill=hair)
        elif i%5==3:
            for k in (-1,1):
                g.arc((left+1,top+2,right-1,jaw),181 if k<0 else 251,259 if k<0 else 344,fill=hair,width=9)
                g.ellipse((x+size*k-4,y+110,x+size*k+4,y+122),fill=tint)
            g.chord((left-2,top-9,right+19,top+40),185,302,fill=hair)
        elif i%7:
            g.pieslice((left-2,top-4,right+2,min(y+109,top+68)),175,366,fill=hair)
            for k in range(6):
                start = left+8+k*(2*size-12)/6
                g.arc((start-2,top-9,start+24,top+44),231,353,fill=hair,width=3)
            line([(-size,top-y+29),(j,top-y+21),(size-8,top-y+33),(size,81)],4,hair)
        else:
            g.arc((left+8,top+7,right-8,top+65),199,300,fill=(118,84,55),width=3)
        eyes = int(rng.integers(79,92))
        wear = i in (1,2,5,9,11,16,21,22,25,29,32)
        for s in (-1,1):
            ex = x+j+s*18
            ey = y+eyes+s*i%5
            g.arc((ex-11,ey-5,ex+9,ey+5),184,359,fill=black,width=2)
            g.ellipse((ex-2,ey-2,ex+3,ey+4),fill=black)
            g.line((ex-11,ey-10,ex+11,ey-13+s*3),fill=hair,width=3)
            if wear:
                g.rounded_rectangle((ex-15,ey-9,ex+14,ey+11),radius=10 if i%2 else 3,
                                    outline=black,width=3)
        if wear:
            line([(j-3,eyes+1),(j+3,eyes+1)])
        line([(j,eyes+2),(j*1.65,110),(j-3,112)],2)
        g.arc((x+j-20,y+109,x+j+21,y+int(rng.integers(123,135))),11,169,fill=black,width=3)
        if i in (3,10,19,28):
            g.arc((left+4,y+39,right-5,jaw+2),21,153,fill=hair,width=12)
            for t in range(-16,17,4):
                line([(t,jaw-y-12),(t+3,jaw-y+3)],2,hair)
        if i%6==0:
            line([(j-20,118),(j,114),(j+19,119)],5,hair)
        line([(39,204),(53,194),(42,207),(58,199),(62,202),(69,197)],2)
    return roll


def board_art():
    sheet = Image.new('RGB',(1536,1024),(47,46,44))
    g = ImageDraw.Draw(sheet)
    # Keep the type readable from the ordering aisle. The café's real
    # menu changes, so leave out prices and hours.
    menus = (
        ('COFFEE',('Espresso','Cappuccino','Latte','Caramel latte','Drip coffee','Iced coffee')),
        ('BAKERY',('Croissant','Chocolate croissant','Blueberry muffin','Coffee cake','Brownie','Cookie')),
        ('PANINI',('Grilled cheese','BLT','Club sandwich','Pulled pork','Brie & apple','Caprese')),
        ('PASTA',('Chicken penne','Salmon pasta','Meatballs','Vegetable pasta','Chicken risotto','Salmon risotto')),
        ('SPECIALS',('Chai latte','Hot chocolate','London fog','Matcha','Horchata latte','Havana latte')),
        ('SALADS',('Kale & farro','Edamame','Greek salad','Provençal','Athenian','Kale & quinoa')))
    for i,(title,lines) in enumerate(menus):
        x,y = i%3*512,i//3*512
        g.rectangle((x+8,y+8,x+503,y+503),outline=(174,144,98),width=4)
        typeset(sheet,title,(x+91,y+58,330,49),chalk,spacing=12)
        for j,words in enumerate(lines):
            c = (218,183,113) if j in (2,5) else chalk
            typeset(sheet,words,(x+57,y+148+j*54,min(355,len(words)*19),27),c,'Georgia Italic')
            g.ellipse((x+441,y+157+54*j,x+449,y+165+54*j),fill=c)
        g.line((x+93,y+464,x+421,y+464),fill=(174,144,98),width=3)
    return sheet


def screens():
    # Quiet campus stills on the two small televisions. Painted layers
    # give the roof arcade and foothills a different silhouette on each.
    im = Image.new('RGB',(512,576),(131,168,187))
    g = ImageDraw.Draw(im)
    for i in range(2):
        y = i*288
        for j,c in enumerate(((141,147,144),(148,132,92),(80,102,82))):
            points = [(x,y+104+j*22+26*np.sin(x*.017+i+j)) for x in range(0,521,10)]
            g.polygon([*points,(517,y+248),(0,y+248)],fill=c)
        g.rectangle((0,y+207,511,y+287),fill=(151,153,94))
        if not i:
            g.rectangle((0,y+151,511,y+224),fill=(235,198,127))
            g.rectangle((0,y+131,511,y+148),fill=(180,87,46))
            for x in range(0,513,55):
                g.rounded_rectangle((x-14,y+169,x+23,y+245),radius=18,fill=(70,54,44))
            g.polygon(((189,131),(246,67),(301,131)),fill=(231,201,144))
            g.ellipse((231,94,260,123),fill=(145,77,49))
        for x,w in ((44,37),(468,44),(386,27)):
            g.rectangle((x-4,y+81,x+6,y+237),fill=cocoa)
            for a in np.linspace(-2.4,2.4,12):
                g.line((x,y+84,x+w*np.sin(a),y+91-w*np.cos(a)),fill=(44,70,46),width=14)
        g.rectangle((0,y+244,511,y+287),fill=(24,34,41))
        print_word(im,('WHITE PLAZA','THE DISH')[i],(23,y+255,153,19),chalk,1)
    return im


def wall_print(r,x,d,h,width,height,art,col,row,cols,rows,sign=1):
    c = r.at(x,d)
    a = c-r.front.back*(width*.5*sign)
    b = c+r.front.back*(width*.5*sign)
    r.p.print_face(strip(a,b,r.floor+h,height),art,
                   (col+.011)/cols,(row+.011)/rows,(col+.989)/cols,(row+.989)/rows)


def gallery(p):
    p.palette('coffee_portraits',sketches(),'gallery print')
    p.palette('coffee_boards',board_art(),'gallery print')
    p.palette('coffee_screens',screens(),'gallery lamp_glass')
    r = level(p)
    for j,d in enumerate((3.122,11.068)):
        r.box(24.903,d,2.107,.185,1.707,.976,ink,bronze)
        wall_print(r,25.003,d,2.138,1.648,.909,'coffee_screens',0,j,1,2)
    i = 0
    for j,(h,w,H) in enumerate(((1.157,.604,.702),(2.079,.713,.863))):
        for d in (.868,1.557,2.306,3.067,3.826,5.005,5.74,6.493,7.322,8.099,
                  8.856,10.274,11.043,11.82,12.61,13.42,14.142,14.96):
            if j and (d<4.32 or 10.046<d<12.162):
                continue
            depth = w*.947 if d<2. else w
            r.box(24.885,d,h,.084,depth,H,cocoa,trim)
            r.box(24.932,d,h+.023,.025,depth-.044,H-.046,gold,bronze)
            wall_print(r,24.951,d,h+.043,depth-.08,H-.087,'coffee_portraits',i%6,i//6,6,6)
            i+=1
    for x,d,h in ((36.735,1.822,1.388),(37.825,12.501,1.858),
                  (37.825,13.354,1.929),(37.825,14.211,1.901),
                  (37.825,15.107,1.902)):
        r.box(x,d,h,.077,.756,.873,cocoa,trim)
        wall_print(r,x-.042,d,h+.04,.672,.796,'coffee_portraits',i%6,i//6,6,6,-1)
        i+=1
    assert i==33
