"""Small tileable finishes drawn for Green Library, in physical proportions."""
from math import cos, pi, sin, sqrt

import numpy as np
from PIL import Image, ImageDraw, ImageFont

from green_library_site import at, tinted
from pieces import strip, along


def grain(im,seed,strength=3.8):
    rng=np.random.default_rng(seed)
    w,h=im.size
    tint=rng.normal(0.,strength,(h,w,1))
    return Image.fromarray(np.clip(np.asarray(im)+tint,0,255).astype('u1'))


def scored():
    """Scored red cement, with a chain of grey inlaid circles."""
    im=Image.new('RGB',(512,512),(142,73,52))
    draw=ImageDraw.Draw(im)
    rng=np.random.default_rng(1908)
    for i in range(4):
        for j in range(4):
            x,y=i*128,j*128
            c=tinted((157,86,61),rng.uniform(.94,1.04))
            draw.rectangle((x,y,x+127,y+127),fill=c)
    for x in (0,256,512):
        for y in (0,256,512):
            draw.ellipse((x-157,y-157,x+157,y+157),outline=(101,69,59),width=23)
            draw.ellipse((x-155,y-155,x+155,y+155),outline=(151,141,121),width=19)
            draw.ellipse((x-151,y-151,x+151,y+151),outline=(181,164,141),width=11)
    for i in range(4):
        x=i*128
        draw.line((x,0,x,511),fill=(110,71,53),width=2)
        draw.line((0,x,511,x),fill=(110,71,53),width=2)
    return grain(im,1708)


def checker(terracotta=(157,88,67),limestone=(195,179,152)):
    """Quarter-metre tiles and dark oxide grout."""
    im=Image.new('RGB',(512,512),(116,97,79))
    draw=ImageDraw.Draw(im)
    rng=np.random.default_rng(1919)
    for i in range(8):
        for j in range(8):
            x,y=i*64,j*64
            c=tinted((terracotta,limestone)[(i+j)%2],rng.uniform(.93,1.045))
            draw.rectangle((x+1,y+1,x+63,y+63),fill=c)
            draw.line((x+1,y+63,x+1,y+1,x+63,y+1),fill=tinted(c,1.06))
            draw.line((x+63,y+1,x+63,y+63,x+1,y+63),fill=tinted(c,.92))
    return grain(im,3119)


def setts(base=(173,147,121),hexagonal=True):
    """Small cast pavers with chamfered edges, seamless over the repeat."""
    im=Image.new('RGB',(512,512),tinted(base,.67))
    draw=ImageDraw.Draw(im)
    rng=np.random.default_rng(1934)
    counts=rng.uniform(.87,1.09,(8,8))
    if hexagonal:
        for i in range(-1,9):
            for j in range(-1,9):
                x=i*64
                y=(j+.5*(i%2))*64
                c=tinted(base,counts[i%8,j%8])
                def tile(w):
                    return [(x+(128/3-w)*cos(k*pi/3),y+((32-w)*2/sqrt(3))*sin(k*pi/3))
                            for k in range(6)]
                draw.polygon(tile(1),fill=tinted(c,.88))
                draw.line(tile(1)[3:]+tile(1)[:1],fill=tinted(c,1.18),width=2)
                draw.polygon(tile(3),fill=c)
    else:
        for i in range(-1,9):
            for j in range(-1,17):
                x,y=(i+.5*(j%2))*64,j*32
                c=tinted(base,counts[i%8,j%8])
                draw.rectangle((x+1,y+1,x+63,y+31),fill=c)
                draw.line((x+1,y+31,x+1,y+1,x+63,y+1),fill=tinted(c,1.12))
                draw.line((x+63,y+1,x+63,y+31,x+1,y+31),fill=tinted(c,.82))
    return grain(im,619,6.3)


def carpet():
    """Mottled burgundy carpet tiles in the refurbished reading room."""
    rng=np.random.default_rng(1917)
    a=np.empty((512,512,3),dtype=float)
    for i in range(8):
        for j in range(8):
            swatch=rng.uniform(.78,1.14)*np.array((105,65,58))
            swatch[0]+=rng.uniform(-18,17)
            tile=rng.integers(-12,9,size=(64,1,1))+rng.integers(-5,5,size=(1,64,1))
            stripes=np.tile(rng.integers(-6,6,size=(16,1,1)),(1,4,1)).reshape(64,1,1)
            a[64*i:64*i+64,64*j:64*j+64,:]=swatch+(tile+stripes).transpose(
                (0,1,2) if (i+j)%2 else (1,0,2))
    return grain(Image.fromarray(a.astype('u1')),625,8.)


def volumes():
    """Eight different rows per sheet. Gilt bands, paper call slips and
    uneven heights stay legible from across the central aisle.
    """
    im=Image.new('RGB',(1024,1024),(50,33,25))
    draw=ImageDraw.Draw(im)
    rng=np.random.default_rng(1914)
    swatches=((67,84,77),(80,103,102),(48,59,74),(66,85,117),(127,56,43),
              (167,94,54),(108,52,50),(85,49,51),(46,47,44),(166,139,89),
              (208,181,125),(166,119,76),(140,117,98),(179,175,146))
    font=ImageFont.load_default(size=8)
    for j in range(8):
        y=128*j
        x=2
        while x<1011:
            w=int(rng.integers(7,21))
            c=swatches[rng.integers(len(swatches))]
            copies=int(rng.integers(2,9)) if rng.random()<.29 else 1
            t=y+int(rng.integers(8,43))
            emboss=int(rng.integers(0,3))
            for k in range(copies):
                if x+w>1023:
                    break
                tint=tinted(c,rng.uniform(.86,1.08))
                draw.rectangle((x,t,x+w-1,y+126),fill=tint)
                draw.line((x,t+1,x,y+124),fill=tinted(tint,1.48))
                draw.line((x+w-2,t,x+w-2,y+126),fill=tinted(tint,.57),width=2)
                draw.line((x,t,x+w-1,t),fill=tinted(tint,1.2))
                ink=(216,179,105) if sum(c)<355 else (90,57,42)
                if emboss==1:
                    for line in (t+3,t+6,t+30,t+32):
                        draw.line((x+1,line,x+w-3,line),fill=ink)
                if w>=12 and emboss!=2:
                    for row in range(3):
                        g=int(rng.integers(1,w//3+1))
                        yy=t+13+3*row
                        draw.line((x+g,yy,x+w-g-1,yy),fill=ink)
                    draw.text((x+w*.5,t+35),str(1+k),anchor='mt',fill=ink,font=font)
                else:
                    for s in range(int(rng.integers(8,19))):
                        a=int(rng.integers(1,4))
                        draw.line((x+2,t+7+3*s,x+2+a,t+7+3*s),fill=ink)
                if rng.random()<.79:
                    t0=y+int(rng.integers(97,105))
                    draw.rectangle((x+1,t0,x+w-2,t0+13),fill=(206,193,171))
                    for yy in (t0+3,t0+5,t0+9):
                        draw.line((x+2,yy,x+w-4,yy),fill=(91,76,65))
                x+=w+1
            if x+w>1023:
                break
            if rng.random()<.071:
                x+=int(rng.integers(6,28))
    return grain(im,72,2.8)


def book_row(p,q,u,width,y,h,row,index):
    key='library stacks'
    if key not in p.maps:
        p.palette(key,volumes(),'gallery print')
    a=(row*3+index*5+index//2)%8
    fraction=min(1.,width*.37)
    edge=(.99-fraction)*(((9*index+row*11)%17)/17)+.005
    left=q+along(u,-width*.5)
    right=q+along(u,width*.5)
    p.print_face(strip(left,right,y,h),key,edge,(a+.01)/8,edge+fraction,(a+.992)/8)
