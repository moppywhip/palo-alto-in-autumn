"""Original lettering, illustrated shop windows and temporary notices."""
from PIL import Image, ImageDraw
import numpy as np

from pieces import print_word, typeset


cardinal = (136,29,47)
linen = (248,243,221)
oxide = (52,44,38)
columns = ('Subway','Union Square','Starbucks Coffee','Jamba Juice',
           'CoHo','Campus Bike Shop','Tresidder Marketplace')


def directories():
    """Red wraps on the diamond section columns around the spiral stair."""
    im = Image.new('RGB',(1024,1024),cardinal)
    g = ImageDraw.Draw(im)
    colours = ((162,124,43),(137,30,45),(41,99,77),(183,88,46),
               (112,68,44),(60,81,99),(89,104,69))
    for i,title in enumerate(columns):
        x = i*128
        colour = colours[i]
        g.rectangle((x+8,22,x+118,154),fill=linen)
        # A plain word and a small geometric marker instead of trade logos.
        g.ellipse((x+38,42,x+90,94),outline=colour,width=5)
        typeset(im,title[0],(x+55,56,18,24),colour)
        typeset(im,title.split()[0],(x+19,105,90,21),colour,spacing=4)
        text = Image.new('RGB',(772,111),cardinal)
        w = min(712,44*len(title))
        print_word(text,title,(8,22,w,67),linen,4)
        im.paste(text.transpose(Image.Transpose.ROTATE_270),(x+9,188))
    # The narrower side facing the stair carries a stacked list.
    for i,(label,colour) in enumerate(zip(columns,colours)):
        y = 23+141*i
        g.rectangle((905,y,1014,y+125),fill=linen)
        g.arc((939,y+19,979,y+59),15,329,fill=colour,width=6)
        lines = label.split(' ')
        for j,word in enumerate(lines):
            typeset(im,word,(917,y+64+j*22,85,17),colour,spacing=3)
    return im


def boards():
    sheet = Image.new('RGB',(512,512),linen)
    g = ImageDraw.Draw(sheet)
    g.rectangle((5,5,250,506),outline=oxide,width=4)
    g.rectangle((13,55,242,132),fill=cardinal)
    typeset(sheet,'UNION SQUARE',(24,25,207,19),cardinal,spacing=8)
    print_word(sheet,'DINING',(31,70,193,43),linen,2)
    for i,(a,b) in enumerate((('COFFEE','ESPRESSO   /   TEA'),('LUNCH','BOWLS   /   SANDWICHES'),
                              ('BAKERY','PASTRIES   /   CAKES'))):
        y = 193+i*89
        typeset(sheet,a,(47,y,165,22),oxide,spacing=8)
        typeset(sheet,b,(29,y+33,203,12),oxide,spacing=4)
        g.line((41,y+59,215,y+59),fill=cardinal,width=2)
    typeset(sheet,'TRESIDDER',(46,461,165,16),cardinal,spacing=19)
    g.rectangle((257,0,511,511),fill=(38,55,50))
    g.rectangle((263,6,505,505),outline=(176,156,111),width=2)
    typeset(sheet,'CoHo',(298,45,169,62),linen)
    typeset(sheet,'TODAY',(311,131,144,18),(226,167,98),spacing=30)
    for i,t in enumerate(('Cappuccino','Drip coffee','Chai latte','Fresh croissants')):
        typeset(sheet,t,(294,199+48*i,181,23),linen,'Georgia Italic')
    g.arc((353,393,412,463),-45,226,fill=linen,width=4)
    g.arc((400,402,431,436),253,473,fill=linen,width=4)
    g.line((337,466,432,466),fill=linen,width=3)
    return sheet


def names():
    sheet = Image.new('RGBA',(1024,512),(0,0,0,0))
    for i,(title,colour) in enumerate((('OLD UNION',oxide),('CLUBHOUSE',oxide),
                                       ('NITERY',oxide),('CAMPUS BIKE SHOP',linen),
                                       ('CoHo',linen),('TREEHOUSE',linen),
                                       ('TRESIDDER',oxide),('MEMORIAL UNION',oxide))):
        typeset(sheet,title,(20,i*64+8,984,48),(*colour,255),spacing=14)
    return sheet


def notices():
    im = Image.new('RGB',(512,512),(148,101,64))
    g = ImageDraw.Draw(im)
    rng = np.random.default_rng(5192)
    for i,(a,b,c) in enumerate((('POETRY','open mic',(223,210,168)),
                                  ('BIKE','workshop',(183,206,199)),
                                  ('REUSE','book swap',(240,184,121)),
                                  ('NITERY','theater',(188,164,162)),
                                  ('FALL','film night',(215,187,129)),
                                  ('JAZZ','live at CoHo',(181,203,209)))):
        item = Image.new('RGB',(162,227),c)
        dr = ImageDraw.Draw(item)
        dr.rectangle((7,7,154,219),outline=oxide,width=2)
        typeset(item,a,(16,25,130,26),oxide,spacing=5)
        colour = ((142,40,47),(33,72,86),(151,87,40))[i%3]
        dr.ellipse((34,57,125,148),fill=colour)
        dr.ellipse((45,74,113,140),fill=c)
        dr.polygon(((28,141),(83,87),(133,142)),fill=colour)
        typeset(item,b,(19,164,125,21),oxide)
        for j in range(3):
            dr.line((32,192+6*j,135,192+6*j),fill=oxide,width=2)
        dr.ellipse((74,11,87,23),fill=(102,85,64))
        leaf = item.convert('RGBA').rotate(rng.uniform(-5.5,6.3),Image.Resampling.BICUBIC)
        im.paste(leaf,(5+i%3*169,17+i//3*246),leaf)
    for i in range(9):
        x = i*54+33
        g.line((x,488,x+24,488),fill=(98,64,45),width=2)
    return im


def windows():
    """Four bands of warm colour behind measured, retained exterior mullions."""
    im = Image.new('RGB',(1024,1024),(28,28,26))
    dr = ImageDraw.Draw(im)
    rng = np.random.default_rng(7831)
    for i in range(4):
        y = i*256
        wall = ((47,36,32),(69,47,31),(59,53,40),(62,30,24))[i]
        dr.rectangle((0,y+22,1023,y+226),fill=wall)
        for k in range(7):
            x = 24+k*146
            dr.rectangle((x,y+71,x+115,y+187),fill=(24,24,22))
            for j in range(4):
                h = y+88+j*24
                for z in range(7):
                    c = rng.choice(((67,39,26),(66,55,42),(51,48,35),(42,50,51),(79,63,38)))
                    dr.rectangle((x+7+z*15,h-12,x+17+z*15,h+4),fill=tuple(c))
                dr.line((x,h+5,x+115,h+5),fill=(69,48,34),width=3)
            if i==0 and k%2==0:
                dr.rectangle((x,y+64,x+114,y+211),fill=(47,42,35))
                dr.rectangle((x+12,y+76,x+98,y+198),outline=(80,66,43),width=3)
        for x in (98,392,643,952):
            dr.line((x,y+7,x,y+43),fill=(18,20,18),width=3)
            dr.polygon(((x-8,y+38),(x+8,y+38),(x+23,y+55),(x-23,y+55)),fill=(107,72,40))
            dr.ellipse((x-18,y+53,x+18,y+61),fill=(227,179,103))
        for x in (250,791):
            dr.rectangle((x-29,y+106,x+29,y+174),fill=(112,94,68))
            dr.rectangle((x-24,y+116,x+24,y+122),fill=(69,40,21))
            for j in range(4):
                dr.line((x-19,y+131+7*j,x+16,y+131+7*j),fill=(71,49,31),width=2)
        if i:
            dr.rectangle((0,y+184,1023,y+232),fill=(38,31,26))
            dr.line((0,y+181,1023,y+181),fill=(85,64,42),width=7)
        for x in range(34,1024,236):
            dr.line((x,y,x,y+255),fill=(18,19,20),width=7)
        dr.line((0,y+66,1023,y+66),fill=(19,21,22),width=5)
    return im


def charts(p):
    p.palette('wrap',directories(),'gallery print')
    p.palette('notices',notices(),'gallery print')
    p.palette('boards',boards(),'gallery print')
    p.palette('letters',names(),'gallery metal')
    p.maps['letters'].update(alphaMode='MASK',alphaCutoff=.45)
    p.palette('panes',windows(),'gallery lamp_glass')
