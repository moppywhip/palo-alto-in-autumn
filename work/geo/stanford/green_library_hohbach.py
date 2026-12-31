"""Hohbach Hall, first floor of Green East.

A single gallery runs from the window in the link through the two
circulation counters to the study tables at the far perimeter glass.
The split oak baffles are open above and have a dark common soffit.
"""
from math import cos, sin, pi, tau

import numpy as np
from PIL import Image, ImageDraw

from green_library_east import link, rear, window
from green_library_escondido import outward, threshold, south, cement, steel, dark
from green_library_inside import monitor, book
from green_library_labels import plaque, white, ruby
from green_library_print import book_row, grain
from green_library_site import (
    Library, X, Z, at, tinted, bronze, cardinal, chalk, fine, glass, iron, landing,
    lamp, metal, oak, pane, plaster, satin, sienna, stone, trim, walnut, wood)
from pieces import along, strip

# The two widths reference the surveyed mullions at opposite ends.
front=-78.744
back=-123.241
end=-75.981
start=7.039
stop=14.341
middle=(start+stop)*.5
outer=22.681
width=stop-start
height=9.927
depth=height-threshold
charcoal=(41,43,43)
bone=(227,224,211)
paper=(236,233,222)
aluminium=(165,166,158)
timber=(182,136,85)
linen=(221,205,171)
led=(253,244,213)
toward=(-1.,0.)


def sine(t):
    return sin(t*tau)+.318*sin(t*tau*2.-.5)


def weave():
    """Muted bands in counterpoint to the baffles. Tufts run across the aisle."""
    rng=np.random.default_rng(200212)
    im=Image.new('RGB',(512,512),(155,150,145))
    d=ImageDraw.Draw(im)
    for j in range(512):
        k=j%496
        x=256-71*sine(j/256)
        centre=97+26*sin(k*.045)
        h=rng.uniform(.931,1.048)
        base=(168,166,163)
        d.line((0,j,511,j),fill=tinted(base,h))
        for b in range(0,512,8):
            t=.978-.099*cos((b-x)*pi/256)
            d.line((b,j,b+7,j),fill=tinted(base,t*h))
        for i in range(21):
            begin=rng.integers(-35,510)
            end=begin+rng.integers(4,51)
            factor=1.-.062*cos((begin-x)*pi/256)
            if abs(begin-x)<centre and j%13:
                factor-=.042
            d.line((begin,j,end,j),fill=tinted(base,h*factor*rng.uniform(.911,1.072)))
    return grain(im,11232,5.5)


def floors():
    p=Library()
    p.palette('Hohbach',weave(),landing,.849)
    def carpet(a,b,c,d):
        p.mat((a+b)*.5,(c+d)*.5,b-a,d-c,threshold,'Hohbach',
              start=((a-start)/width,(front-d)/8.355),
              repeat=((b-a)/width,(d-c)/8.355))
    carpet(window[0],outer,rear,front)
    carpet(13.202,outer,front,end)
    carpet(outer,window[1],rear,-90.083)
    # This little reveal lies below the sidelights but outside the mat.
    carpet(outer,south,-90.083,-90.017)
    yield from p.finish()


def acoustics():
    im=Image.new('RGB',(256,256),(229,226,215))
    d=ImageDraw.Draw(im)
    for j in range(4):
        t=j*64
        d.line((0,t,255,t),fill=(185,183,169))
        d.line((t,0,t,255),fill=(176,175,169))
        d.line((0,t+1,255,t+1),fill=(234,233,224))
    d.rectangle((76,137,115,177),fill=(179,178,170))
    for j in range(14):
        d.line((79,140+2*j,111,140+2*j),fill=(161,160,153))
    return im


def panels(p):
    p.palette('Hohbach ceiling',acoustics(),trim)
    def sheet(a,b,c,d,y):
        p.block((a+b)*.5,(c+d)*.5,b-a,d-c,y+.004,.109,white,plaster)
        p.mat((a+b)*.5,(c+d)*.5,b-a,d-c,y,'Hohbach ceiling',
              start=((a-start)/2.44,(front-d)/2.44),repeat=((b-a)/2.44,(d-c)/2.44))
    sheet(window[0],window[1],rear,back,height)
    sheet(window[0],start,back,front,height)
    sheet(stop,window[1],back,front,height)
    sheet(13.202,stop,front,end,height)
    sheet(stop,south,front,end,height)
    # Shallow square troffers beyond the end of the slat ceiling.
    for col in range(6):
        x=start-2.135+3.66*col
        for j in range(5):
            z=front-1.525-3.66*(12+j)
            p.slab(x,z,.651,.651,height-.011,aluminium)
            p.slab(x,z,.576,.576,height-.023,led,lamp)
    # Flush ribbons turned across the desk and meeting rooms.
    for i in range(14):
        z=-80.173-3.129*i
        for x,w in ((4.845,2.865),(16.65,2.357),(20.479,2.271)):
            p.slab(x,z,w+.035,.108,height-.014,aluminium)
            p.slab(x,z,w,.077,height-.022,led,lamp)
    for x in (15.122,17.354,20.183):
        p.slab(x,-77.64,.091,1.613,height-.015,led,lamp)


def oak_leaf(p,x0,x1,z,bottom,c):
    """One acoustic baffle with separate faces for the lit lower edge."""
    a,b=z-.023,z+.023
    top=height-.04
    p.face(strip((x0,b),(x1,b),bottom,top-bottom),c,trim)
    p.face(strip((x1,a),(x0,a),bottom,top-bottom),tinted(c,.891),trim)
    p.face(((x0,bottom,a),(x1,bottom,a),(x1,bottom,b),(x0,bottom,b)),
           tinted(c,1.136),trim)
    if x0>start+.004:
        p.face(strip((x0,a),(x0,b),bottom,top-bottom),tinted(c,.794),trim)
    if x1<stop-.004:
        p.face(strip((x1,b),(x1,a),bottom,top-bottom),tinted(c,.794),trim)


def baffles(p):
    p.block(middle,(back+front)*.5,width,front-back,height-.012,.091,(43,39,37),plaster)
    count=318
    for j in range(count):
        z=front-(front-back)*(j+.5)/count
        arg=(front-z)/8.355
        centre=middle+.812*sine(arg+.131)+.24*cos(j*7.14)
        shoulder=.035+.082*(1.+cos(10.597*j+1.8))
        y=9.747+.047*sine(arg)-.023*cos(11.127*j)
        h=.923+.084*cos(j*4.225)
        oak_leaf(p,start,centre-shoulder,z,y,tinted(timber,h))
        oak_leaf(p,centre+shoulder,stop,z,y-.072*sine(arg-.169),
                 tinted(timber,1.942-h))
    for x in (8.101,10.133,12.322,13.619):
        p.block(x,(back+front)*.5,.034,front-back,height-.104,.082,charcoal,fine)
    for i in range(13):
        z=-80.251-i*3.42
        x=middle+.252*sin(i*2.016)
        p.block(x,z,.392,.214,9.571,.148,charcoal,fine)
        for side in (-1,1):
            p.slab(x+.082*side,z,.093,.084,9.568,led,lamp)


def wall(p,a,b,c=paper,w=.128):
    p.beam(a,b,threshold,depth,w,c,plaster)
    p.beam(a,b,threshold,.105,w+.026,(112,97,78),trim)


def column(p,x,z):
    p.block(x,z,.42,.462,threshold,depth,cement,stone)
    p.block(x,z,.445,.48,threshold,.087,(126,121,110),metal)


def glazing(p):
    # The reader can see out through the original floor-to-ceiling frames.
    p.face(strip((window[0],rear),(window[1],rear),7.045,height-7.045),pane,glass)
    p.block((window[0]+window[1])*.5,rear,window[1]-window[0],.157,7.011,.12,steel,metal)
    for z in (-90.16,-97.073,-103.987,-110.903,-117.817,-124.73,-131.647,-138.558):
        for x in (start,stop):
            column(p,x,z)
    wall(p,(window[0],rear),(window[0],front))
    wall(p,(window[0],front),(start,front))
    wall(p,(link[1],front),(13.226,front))
    wall(p,(13.258,front),(13.258,end))
    wall(p,(13.202,end),(south,end))
    wall(p,(south,-90.081),(window[1],-90.081))
    wall(p,(window[1],-90.081),(window[1],rear))
    for x in (start,link[1]):
        p.block(x,front,.183,.384,threshold,depth,cement,stone)
    p.block((start+link[1])*.5,front,link[1]-start,.388,9.452,.556,cement,stone)
    for j in range(3):
        p.block(start+1.452*(j+1),front-.199,.011,.011,9.452,.556,(137,127,108),trim)
    # Seen only from the hall. The hall opening meets the stained panes.
    plaque(p,(start+.103,front-.109),outward,.872,8.431,.191,'west')
    plaque(p,(middle,front-.21),toward,.514,9.521,.201,'exit')


def terminal(p,q,u,y,show_name=False):
    monitor(p,q,u,y)
    # Thin dark veneered edge and integrated reader, facing the visitor.
    v=(-u[0],-u[1])
    a=q+along(v,0.,.04)
    p.box(a,.531,.008,y+.186,.297,(235,233,224),v,trim)
    if show_name:
        plaque(p,a,v,.426,y+.272,.099,'library')
    else:
        for i in range(3):
            p.box(a+along(v,-.079+i*.032,.011),.271+.059*i,.009,
                  y+.227+.061*i,.027,(126,91,79),v,trim)
    r=q+along(v,.438,.081)
    p.box(r,.124,.218,y,.055,iron,v,fine)
    p.box(r,.086,.137,y+.052,.017,(75,102,127),v,fine)


def casework(p,a,b,dl=.813):
    d=np.subtract(b,a)
    w=np.linalg.norm(d)
    u=d/w
    q=np.add(a,b)*.5
    y=threshold
    p.box(q,w-.091,dl-.144,y,.113,(122,123,120),u,metal)
    p.box(q,w,dl,y+.095,.591,bone,u,plaster)
    p.box(q,w-.024,dl-.047,y+.683,.054,aluminium,u,metal)
    p.box(q,w+.051,dl+.061,y+.727,.085,white,u,plaster)
    return q


def checkin(p):
    plaque(p,(13.324,-77.246),outward,2.113,8.342,.492,'hall')
    casework(p,(14.176,-78.627),(18.077,-78.627),.934)
    casework(p,(17.622,-78.223),(17.622,-76.587),.909)
    casework(p,(14.712,-78.173),(14.712,-77.46),.753)
    terminal(p,(17.487,-77.273),Z,threshold+.813,True)
    book(p,(15.299,-78.646),(.053,.9986),threshold+.814,.239,(110,96,88))
    plaque(p,(16.326,-79.11),toward,1.021,7.36,.196,'welcome')
    for z in (-79.597,-81.628,-83.659):
        for x in (17.379,18.341):
            p.pole((x,z),threshold,1.022,.085,steel,10,finish=metal)
            p.pole((x,z),threshold+.951,.044,.087,(105,186,135),10,
                   caps=False,finish=trim)
        p.block(17.86,z,.936,.054,threshold+.101,.821,pane,glass)
        p.block(17.86,z,.953,.077,threshold+.911,.114,steel,metal)
        p.block(18.219,z,.177,.076,threshold+1.023,.014,dark,trim)
        p.block(18.227,z,.131,.038,threshold+1.037,.003,(99,152,172),trim)
    p.block(17.427,-84.497,.023,1.568,threshold+.03,1.467,pane,glass)
    p.block(17.427,-84.497,.051,1.568,threshold+1.409,.046,steel,metal)
    # First two chairs and the shelf can also be seen from the street.
    p.block(17.416,-87.675,.147,4.948,threshold,depth,white,plaster)
    p.block(17.77,-87.735,.479,4.667,threshold,.104,aluminium,metal)
    p.block(17.551,-87.735,.062,4.569,threshold+.104,.938,(162,157,139),trim)
    for j in range(4):
        p.block(17.756,-87.735,.448,4.582,threshold+.106+j*.302,.032,bone,plaster)
    for j in range(6):
        z=-85.452-.908*j
        p.block(17.746,z,.424,.037,threshold+.107,.94,bone,plaster)
        if j==5:
            continue
        for k in range(3):
            if not (j+3*k)%4:
                continue
            width=.312+.176*sin(2.8*j+k)
            book_row(p,(17.829,z-.528+.135*cos(j*3.2+k)),outward,width,
                     threshold+.139+k*.302,.278,j,k)


def lift(p):
    z=-90.187
    wall(p,(17.44,z),(window[1],z),cement)
    wall(p,(16.687,z),(17.446,z),cement)
    # Twin stainless reveals and a flush call strip.
    q=(15.79,z+.069)
    p.box(q,1.905,.081,threshold,depth,cement,X,stone)
    for sign in (-1,1):
        r=q+along(X,sign*.416,.072)
        p.box(r,.831,.052,threshold,2.136,aluminium,X,metal)
        p.box(q+along(X,sign*.865,.115),.062,.092,threshold,2.223,steel,X,metal)
    p.block(q[0],q[1]+.105,1.796,.085,9.174,.076,dark,metal)
    p.block(16.9,q[1]+.081,.127,.037,8.124,.321,iron,fine)
    p.block(16.9,q[1]+.106,.053,.012,8.219,.053,(231,180,123),lamp)
    plaque(p,(q[0],q[1]+.139),X,.616,9.351,.195,'floor')
    wall(p,(14.367,z),(14.924,z),cement)


def service(p):
    lift(p)
    # Two counters with a shallow dogleg between the public and staff sides.
    for i,key in enumerate(('circulation','reference')):
        z=-90.16-i*6.914
        plaque(p,(stop-.217,z),Z,.271,7.902,1.231,key,True)
        casework(p,(14.52,z-.373),(15.05,z-1.365),.809)
        casework(p,(15.05,z-1.365),(15.05,z-5.708),.809)
        casework(p,(15.05,z-5.708),(14.529,z-6.457),.809)
        for j in range(2 if i==0 else 1):
            zz=z-2.416-j*2.222
            terminal(p,(14.956,zz),outward,threshold+.813,True)
            book(p,(15.142,zz+.609),Z,threshold+.814,.222,(85,97,126))
            book(p,(15.119,zz+.581),(.164,.986),threshold+.858,.214,cardinal)
    for z in (-101.923,-97.142,-92.435):
        casework(p,(23.423,z+2.154),(23.423,z-2.154))
    # A tall bank of multicoloured bindings terminates the counter run.
    for j in range(3):
        z=-102.98+j*1.025
        p.block(22.714,z,.621,1.026,threshold,2.519,linen,wood)
        for k in range(7):
            y=threshold+.073+k*.343
            p.block(22.369,z,.176,1.03,y,.033,linen,trim)
            book_row(p,(22.4,z),Z,.973,y+.033,.311,k,j)
    wall(p,(14.325,-103.986),(window[1],-103.986),linen)
    wall(p,(14.34,-110.943),(window[1],-110.943),linen)
    p.block(14.389,-107.48,.192,6.917,threshold,depth,timber,wood)
    for i in range(23):
        p.block(14.285,-104.124-.303*i,.016,.017,threshold,depth,(125,91,62),trim)
    for z in (-105.574,-109.509):
        p.block(14.247,z,.088,1.159,threshold,2.216,(145,94,48),wood)
        p.block(14.192,z+.421,.057,.063,7.942,.243,steel,fine)
        p.block(14.201,z,.034,.485,8.311,.699,(120,131,128),metal)
    plaque(p,(14.256,-107.541),Z,.986,8.541,.204,'study')


def hall():
    from green_library_textiles import gallery
    from green_library_study import study
    p=Library()
    panels(p)
    baffles(p)
    glazing(p)
    checkin(p)
    service(p)
    gallery(p)
    study(p)
    yield from p.finish()
