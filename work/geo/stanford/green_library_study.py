"""Study seats, archive glazing, meeting rooms and shelves in Hohbach Hall."""
from math import cos, sin, pi, tau

import numpy as np
from PIL import Image, ImageDraw

from green_library_hohbach import (
    start, stop, front, back, window, height, depth, wall, bone, paper, charcoal,
    aluminium, timber, linen, led, toward, column)
from green_library_escondido import outward, threshold, steel
from green_library_labels import plaque
from green_library_inside import book
from green_library_print import grain, book_row
from green_library_site import (
    X, Z, at, seats, tinted, bronze, brass, cardinal, chalk, fine, glass, iron,
    lamp, lettering, metal, oak, pane, plaster, satin, sienna, stone, trim,
    walnut, wood)
from pieces import along, strip, typeset

red=(159,79,65)
tweed=(93,99,112)
beech=(200,158,110)
pale=(213,184,143)
sand=(180,161,135)
black=(44,45,44)
radii={'tub':1.065,'table':.894,'study':.997}


def birds():
    """Small gouache studies of the birds of the courtyard."""
    im=Image.new('RGB',(320,320),paper)
    d=ImageDraw.Draw(im)
    rng=np.random.default_rng(177)
    for j in range(4):
        x,y=160*(j%2),160*(j//2)
        c=((85,121,139),(53,65,75),(165,91,54),(106,103,55))[j]
        a=((215,213,185),(89,126,130),(206,180,143),(205,217,208))[j]
        d.rectangle((x+6,y+5,x+154,y+154),fill=a)
        for i in range(84):
            v,w=rng.integers(9,143,2)
            d.ellipse((x+v,y+w,x+v+11,y+w+9),fill=tinted(a,rng.uniform(.963,1.031)))
        d.line((x+6,y+138,x+153,y+93),fill=bronze,width=4)
        for i in range(3):
            z=x+29+i*11
            d.ellipse((z-19,y+89,z,y+137-i*5),fill=(114,118,67),outline=(102,107,71))
        # Short legs, folded wings, tapering tail and an ivory throat.
        u=x-2+3*j
        for k in (0,9):
            d.line((u+77+k,y+92,u+85+k,y+115),fill=bronze,width=2)
        d.polygon(((u+81,y+78),(u+20,y+107),(u+14,y+101),(u+77,y+60)),fill=c)
        d.ellipse((u+51,y+54,u+111,y+101),fill=tinted(c,1.162))
        d.ellipse((u+76,y+33,u+115,y+76),fill=c)
        d.ellipse((u+81,y+65,u+108,y+95),fill=(228,193,137))
        d.ellipse((u+55,y+57,u+91,y+81),fill=tinted(c,.85))
        d.polygon(((u+60,y+62),(u+92,y+76),(u+27,y+93)),fill=tinted(c,.84))
        d.polygon(((u+111,y+46),(u+136,y+52),(u+112,y+55)),fill=bronze)
        d.ellipse((u+98,y+41,u+107,y+49),fill=paper)
        d.ellipse((u+100,y+42,u+107,y+48),fill=black)
    return grain(im,1933,5.32)


def studies(p):
    p.palette('warblers',birds(),lettering)
    for j,(dz,y,w,h) in enumerate((
        (1.841,8.329,.555,.757),(1.179,8.681,.645,.758),(.417,8.89,.764,.816),
        (-.316,8.818,.581,.684),(-1.261,8.771,.958,.827),(-1.963,8.524,.342,.634),
        (1.173,8.143,.48,.48),(.413,8.213,.637,.565),(-.496,8.091,.708,.61))):
        z=-87.668+dz
        p.block(17.534,z,.077,w, y,h,black,trim)
        p.block(17.573,z,.007,w-.032,y+.016,h-.032,paper,trim)
        face=strip((17.581,z+w*.417),(17.581,z-w*.417),y+.07,h-.137)
        x0,z0=(j%2)*.5,((j//2)%2)*.5
        p.print_face(face,'warblers',x0+.01,z0+.01,x0+.49,z0+.49)
    # Small monochrome landscape prints behind the reference desk.
    for i,z in enumerate((-91.733,-93.777,-95.027,-96.33,-97.58,-98.921)):
        p.block(23.765,z,.107,1.111,8.615,.784,timber,wood)
        p.block(23.701,z,.028,1.038,8.654,.697,(141,141,133),trim)
        for j in range(13):
            t=z-.47+.077*j
            h=.116+.165*(1.+cos(i*3.27+j*.661))
            r=73+7*((j+i*2)%9)
            p.block(23.684,t,.013,.076,8.658,h,(r,r+1,r-5),trim)


def etching():
    im=Image.new('RGBA',(320,64),(241,238,226,0))
    typeset(im,'SILICON VALLEY ARCHIVES',(7,4,306,23),(241,238,226,255))
    typeset(im,'ARCHIVES SILICON VALLEY',(7,36,306,23),(241,238,226,255))
    return im


def window_wall(p,x,z0,z1,side,n,lettered):
    mid=.5*(z0+z1)
    for y,h in ((threshold,.101),(height-.096,.096)):
        p.block(x,mid,.105,z1-z0,y,h,black,metal)
    for j in range(n+1):
        z=z0+(z1-z0)*j/n
        p.block(x,z,.104,.064,threshold,depth,black,metal)
        if j==n:
            break
        w=(z1-z0)/n-.056
        centre=z+w*.5+.032
        p.block(x,centre,.014,w,threshold+.062,depth-.11,pane,glass)
        if j==n-1:
            p.block(x,centre,.093,w,9.24,.073,black,metal)
            p.block(x+side*.092,z+.154,.092,.046,7.884,.624,black,fine)
        if lettered:
            q=(x+side*.029,centre)
            u=(0.,-side)
            a=q+along(u,-.5*w)
            b=q+along(u,.5*w)
            p.print_face(strip(a,b,8.127,.535),'etch',0.,0.,w/1.821,1.989)


def swivel(p,q,u):
    y=threshold
    p.box(q,.524,.514,y+.427,.071,black,u,metal)
    p.box(q+along(u,0.,-.224),.491,.069,y+.464,.564,charcoal,u,metal)
    p.pole(q,y+.089,.361,.032,steel,6,finish=fine)
    for i in range(5):
        a=tau*i/5
        f=q+along((cos(a),sin(a)),.298)
        p.wire(at(q,y+.119),at(f,y+.046),.016,black,fine,4)
    for s in (-1,1):
        t=q+along(u,s*.25)
        p.box(t,.033,.036,y+.477,.186,black,u,fine)
        p.box(t,.068,.335,y+.632,.037,black,u,fine)


def archive(p):
    p.palette('etch',etching(),lettering)
    p.maps['etch'].update(alphaMode='MASK',alphaCutoff=.47)
    window_wall(p,start,-103.861,-90.241,1,9,True)
    wall(p,(window[0],-103.953),(start,-103.953))
    # The frosted band is cut through so the meeting room remains visible.
    z=-96.832
    p.block(4.839,z,1.429,6.092,threshold+.734,.041,beech,wood)
    for sign in (-1,1):
        p.block(4.829,z+sign*2.445,.929,.151,threshold,.747,aluminium,metal)
        for j in range(5):
            swivel(p,(4.849+sign*1.204,z-2.286+1.146*j),(0.,sign))
    p.block(2.737,z,.075,3.284,8.039,1.339,charcoal,metal)
    plaque(p,(2.786,z),outward,2.735,8.535,.283,'archives')
    # Low oak bench under the conference display.
    p.block(2.964,z,.613,7.338,threshold+.103,.369,beech,wood)
    p.block(2.964,z,.563,7.164,threshold,.111,walnut,wood)
    wall(p,(start,-103.953),(start,back))
    wall(p,(window[0],back),(start,back))
    for i in range(6):
        z=-105.443-i*3.087
        p.block(7.181,z,.158,2.494,threshold,2.546,timber,wood)
        p.block(7.268,z,.022,2.405,threshold+.118,2.285,(145,98,61),trim)
        for k in range(7):
            y=threshold+.115+k*.329
            p.block(7.362,z,.278,2.472,y,.04,timber,wood)
            book_row(p,(7.426,z),outward,2.449,y+.042,.291,k,i+1)
        p.block(7.352,z,.296,2.492,threshold+2.409,.082,linen,wood)


def lecture(p):
    wall(p,(stop,back),(window[1],back))
    window_wall(p,stop,back,-110.977,-1,9,False)
    y=threshold
    for j in range(4):
        for i in range(6):
            x=16.352+1.161*j
            z=-117.231+(i-2.5)*1.173
            p.block(x,z,.516,.526,y+.421,.069,(59,63,67),metal)
            p.block(x-.258,z,.074,.521,y+.417,.482,(52,52,57),metal)
            for s in (-1,1):
                p.block(x,z+.21*s,.38,.036,y,.433,black,fine)
    p.block(23.705,-117.211,.182,8.764,y,depth,timber,wood)
    p.block(23.579,-117.211,.123,3.556,y+.968,1.642,black,metal)
    p.block(23.514,-117.211,.012,3.457,y+1.019,1.543,cardinal,trim)
    plaque(p,(23.489,-117.211),Z,1.577,8.616,.327,'library')
    p.block(22.78,-117.201,.742,4.987,y,.642,beech,wood)
    p.block(22.78,-117.201,.827,5.056,y+.637,.046,bone,plaster)


def armchair(p,q,u,fabric,low):
    y=threshold
    dark=tinted(fabric,.824)
    # Two sweeping upholstered shells around a round seat. Lower chairs
    # near the windows have fully enclosed plinths in matching upholstery.
    if low:
        p.pole(q,y,.429,.289,dark,12,end_radius=.364,finish=plaster)
    else:
        for s in (-1,1):
            for t in (-1,1):
                p.wire(at(q+along(u,.225*s,.221*t),y),
                       at(q+along(u,.188*s,.176*t),y+.419),.022,
                       timber if fabric==red else charcoal,wood,5)
    r=.367 if low else .316
    p.pole(q,y+.37,.095,r-.029,fabric,12,finish=plaster)
    def end(k):
        a=k*1.744/5.
        v=along(u,sin(a),-cos(a))
        h=.731+.156*cos(a)
        return (at(q+v*(r-.064),y+.389),at(q+v*(r-.039),y+h-.012),
                at(q+v*(r+.043),y+h),at(q+v*r,y+.351))
    f=end(-5)
    p.face(f,dark,plaster)
    for k in range(-4,6):
        g=end(k)
        for i,c in ((0,fabric),(1,tinted(fabric,1.09)),(2,dark)):
            p.face((f[i],f[i+1],g[i+1],g[i]),c,plaster)
        f=g
    p.face(f[::-1],dark,plaster)


def study_table(p,q,u):
    y=threshold
    p.box(q,2.629,1.357,y+.701,.071,pale,u,wood)
    for s in (-1,1):
        p.box(q+along(u,1.244*s),.111,1.338,y,.711,pale,u,wood)
        p.box(q+along(u,0.,.59*s),2.395,.063,y+.577,.144,beech,u,wood)
    p.box(q,.406,.804,y+.011,.708,beech,u,wood)
    p.box(q,.166,.129,y+.753,.031,steel,u,fine)
    p.pole(q,y+.771,.421,.011,steel,6,finish=fine)
    p.box(q,.077,.696,y+1.168,.031,aluminium,u,fine)
    p.box(q,.058,.67,y+1.153,.017,led,u,lamp)


def round_table(p,q,low):
    y=threshold
    height=.443 if low else .748
    p.lathe(q,((.273,.0),(.271,.023),(.047,.038),
               (.036,height-.038)),black,metal,9,y)
    p.pole(q,y+height-.04,.04,.511,bone if low else pale,16,
           finish=plaster if low else wood)


def desk_accessories(p,q,u,y,j):
    if j%2 and y>7.581:
        p.box(q,.307,.23,y,.014,aluminium,u,fine)
        p.box(q+along(u,0.,-.104),.301,.021,y+.014,.189,steel,u,fine)
        p.box(q+along(u,0.,-.092),.28,.008,y+.031,.162,(64,81,99),u,trim)
        p.box(q+along(u,0.,-.013),.27,.119,y+.014,.004,charcoal,u,trim)
    else:
        book(p,q,u,y,.214,cardinal if j%2 else tweed)


def seating(p):
    seen=set()
    for j,(kind,x,z,a,left,right) in enumerate(seats['hohbach']):
        q=np.array((x,z))
        u=(cos(a),sin(a))
        low=kind=='tub'
        if kind=='study':
            if j%2==0:
                study_table(p,q+along(u,-.6265),u)
        elif (x,z) not in seen:
            round_table(p,q,low)
            seen.add((x,z))
        for s,k in ((-1,left),(1,right)):
            where=q+along(u,.0,radii[kind]*s)
            facing=(-u[0]*s,-u[1]*s)
            armchair(p,where,facing,tweed if low and z< -120 else red,low)
            if k:
                off=.421 if kind=='study' else .239
                desk_accessories(p,q+along(u,.073*s,s*off),facing,
                                 threshold+(.443 if low else .773 if kind=='study' else .749),j)


def study(p):
    archive(p)
    lecture(p)
    studies(p)
    seating(p)
