"""Public rooms below Hoover Tower, in metres relative to the front landing.

The portal faces +z. The space behind the iron transom leads to the
elevator. Distances in the galleries are estimated from visitor photos
and the footprint and roof heights of the campus survey.
"""
from math import cos, sin, pi
import numpy as np
from PIL import Image, ImageDraw
from pieces import Pieces, along, print_word, revolve, strip
import hoover_lift
from hoover import axis, origin, landing

base = origin + (0., landing, 0.)
stone = (56,59,51)
wall = (229,220,201)
cap = (235,225,202)
dark = (67,55,53)
portal = -.691
rotunda = -8.427
rear = -13.353
span = 4.496
radius = 2.676
spring = 5.536
gold = (174,132,73)
leaf = (117,86,48)
plaster = 'museum plaster'
gilded = 'gilded metal'
metal = 'gallery metal'
carving = 'gallery carving'
marble = 'porphyry'
ink = (60,45,35)


def floors():
    p = Pieces(base, axis)
    def slab(x0, z0, x1, z1, rgb, mat='hoover marble'):
        p.face([(x0,0,z1),(x1,0,z1),(x1,0,z0),(x0,0,z0)],
               rgb, mat)
    slab(-span, rear, span, -.705, stone)
    slab(-span, -23.91, 1.64, rear, stone)
    for s in (-1,1):
        a,b = sorted((4.496*s,16.6*s))
        slab(a, -14.68, b, -5.509, (76,73,78), 'hoover carpet')
    yield from p.finish()


def column(p, x, z):
    # Turned red stone, expressed joints, gilded abacus and two rows
    # of curled leaves. Profiles follow the upper lobby photographs.
    mount = (x,z)
    p.box(mount,.977,.977,0,.178,(112,72,65),finish=marble)
    p.box(mount,.927,.927,.177,.091,(129,86,79),finish=marble)
    section = [(.456,.265),(.456,.312),(.446,.339),(.402,.354),
               (.391,.378),(.389,.403),(.38,.421),(.371,.433),
               (.365,1.787),(.358,1.789),(.358,1.797),(.365,1.8),
               (.356,3.221),(.35,3.224),(.35,3.232),(.356,3.235),
               (.348,4.453),(.373,4.466),(.382,4.479),(.382,4.498),
               (.368,4.511),(.371,4.53),(.386,4.537),(.386,4.584)]
    points,n,ix = revolve(section,(x,0.,z),48)
    xyz = np.einsum('ij,jk->ik',points,axis)+base
    normal = np.einsum('ij,jk->ik',n,axis)
    yield xyz, normal, ix, (114,64,62), dict(
        name=marble,pbrMetallicRoughness={'roughnessFactor':.199})
    for low,h,r,t,c in ((4.584,.052,.391,.393,leaf),(4.636,.23,.366,.392,leaf),
                        (4.866,.192,.402,.459,gold),(5.058,.134,.46,.563,leaf),
                        (5.192,.041,.561,.569,gold)):
        p.pole(mount,low,h,r,c,32,t,False,gilded)
    # The bottom row curves out of a dark throat. Wrap the underside
    # back under each gilded lip so the cornice reads from below.
    for count,top,width,flare,height in ((12,4.897,.148,.467,.241),
                                         (8,5.203,.273,.613,.345)):
        for i in range(count):
            phi = 2*pi*(i+.25)/count
            normal = (cos(phi),sin(phi))
            def at(s,y,depth):
                u,v = mount+along(normal,s,depth)
                return u,y,v
            def scroll(a,b,r,color):
                p.tube(a,b,r,color,13,finish=metal)
            profile = [(.369,top-height,.73),(.423,top-height*.51,.87),
                       (flare-.017,top-.156,1.),(flare+.027,top-.104,1.),
                       (flare+.021,top-.049,1.),(flare-.006,top-.023,.973),
                       (flare-.036,top,.921),(.387,top+.024,.671)]
            for j,((u,y0,k),(v,y1,l)) in enumerate(zip(profile,profile[1:])):
                def pt(s,y,r,t):
                    return at(s*width*t*.5,y,r+(1-s*s)*.013)
                for a,b in ((-1.,-.61),(-.61,0.),(0.,.61),(.61,1.)):
                    p.face([pt(a,y0,u,k),pt(b,y0,u,k),pt(b,y1,v,l),pt(a,y1,v,l)],
                           gold if j>=2 else leaf,carving)
                for sign in (-1,1):
                    # Return at the two ends of the curl.
                    p.face([pt(sign,y0,u,k),pt(sign,y1,v,l),pt(sign,y1,.352,l),
                            pt(sign,y0,.352,k)],(96,72,48),carving)
            for k,r,c in ((.038,.033,(144,107,64)),(.023,.021,(186,144,82))):
                scroll(at(-width*.517,top-k,flare-.024),at(width*.517,top-k,flare-.024),r,c)
            if count==12:
                scroll(at(0.,top-height,.367),at(0.,top-.109,flare+.026),
                       .014,(182,136,77))
    p.box(mount,1.106,1.106,5.214,.057,(89,74,57),finish=gilded)
    # One white, splayed impost, running out to the crossing of the
    # two arches, with a thin return just under the vault.
    p.box(mount,1.08,1.08,5.26,.023,cap,finish=plaster)
    def corners(y,r):
        return [(x+r*a,y,z+r*b) for a,b in ((1,1),(-1,1),(-1,-1),(1,-1))]
    a,b = corners(5.281,.532),corners(5.523,.731)
    for i in range(4):
        p.face([a[i],a[i-1],b[i-1],b[i]],cap,plaster)
    p.box(mount,1.473,1.473,5.519,.021,cap,finish=plaster)


def vault(p):
    """Four intersecting barrel vaults meet on the diagonal groins."""
    centre = np.array((0.,rotunda))
    arc = np.linspace(-pi*.5,pi*.5,39)
    for d,extent in (((1.,0.),portal-rotunda),((-1.,0.),rotunda-rear),
                     ((0.,-1.),span),((0.,1.),span)):
        def xyz(t,depth=None,h=None):
            offset = radius*sin(t)
            if depth is None:
                depth = abs(offset)
            x,z = centre+along(d,offset,depth)
            return (x,spring+radius*cos(t) if h is None else h,z)
        for a,b in zip(arc,arc[1:]):
            p.face((xyz(a),xyz(b),xyz(b,extent),xyz(a,extent)),cap,plaster)
            # Lunettes close the ends of the three blind arches. Front
            # opening extends slightly above the spring.
            if d==(1.,0.):
                def edge(t):
                    dx = radius*sin(t)
                    return max(spring,10.3383-landing+max(0.,1.428**2-dx**2)**.5)
            else:
                def edge(t):
                    return spring
            p.face([xyz(a,extent,edge(a)),xyz(a,extent),
                    xyz(b,extent),xyz(b,extent,edge(b))],wall,plaster)
    # Close the lower quarters with shallow cross vaults on each corner.
    for sign in (-1,1):
        for front,depth in ((rotunda-radius, rear), (rotunda+radius, portal)):
            x0,x1 = sorted((radius*sign,span*sign))
            for a,b in zip(arc,arc[1:]):
                def pt(t,z):
                    return (x0+(x1-x0)*(.5+.5*sin(t)),spring+.886*cos(t),z)
                z0,z1 = sorted((front,depth))
                p.face([pt(a,z0),pt(b,z0),pt(b,z1),pt(a,z1)],wall,plaster)
                for z in [z0,z1]:
                    q,r = pt(a,z),pt(b,z)
                    shape = [(q[0],spring,z),q,r,(r[0],spring,z)]
                    if z==z0:
                        shape.reverse()
                    p.face(shape,wall,plaster)
            # A thin wall hides the joint behind the shoulder of the
            # main vault rising over each of the columns.
            p.face(strip((radius*sign,z0),(radius*sign,z1),spring,.912),wall,plaster)


def rear_portal(p):
    """Pink stone surround with a recessed, gilded transom grille."""
    buff = (186,160,141)
    shadow = (81,60,50)
    lintel = 3.05
    aperture = 1.056
    for s in (-1,1):
        width = span-aperture
        c = s*(aperture+width*.5)
        p.box((c,rear-.11),width,.22,0,spring,wall,finish=plaster)
        p.box((c,rear+.015),width,.044,0,.288,(138,82,74),finish=marble)
        for x,w,d,rgb in ((1.188,.281,.176,buff),(1.067,.077,.204,shadow),
                          (1.113,.044,.244,buff),(1.29,.038,.194,buff),
                          (1.342,.061,.236,(168,139,120))):
            p.box((s*x,rear),w,d*2,-.001,lintel+.037,rgb,finish='veined stone')
    p.box((0,rear-.11),2*aperture,.22,lintel,spring-lintel,wall,finish=plaster)
    for y,w,h,d,rgb in ((3.01,2.258,.097,.207,shadow),(3.092,2.831,.061,.242,buff),
                       (3.151,2.862,.058,.265,buff),(3.202,3.056,.067,.331,buff),
                       (3.261,2.973,.179,.283,buff),(3.435,3.166,.048,.326,buff)):
        p.box((0,rear),w,d*2,y,h,rgb,finish='veined stone')
    p.box((0,rear+.071),2.116,.079,2.386,.662,(64,47,36),finish=metal)
    for i in range(-7,8):
        p.box((i*.14,rear+.14),.017,.025,2.391,.638,gold,finish=metal)
    for y in [2.4,2.519,2.811,2.961,3.01]:
        p.box((0,rear+.138),2.105,.029,y,.017,gold,finish=metal)
    for i in [-6,-3,0,3,6]:
        for j in range(8):
            d = np.array([cos(j*pi/4),sin(j*pi/4)])
            q = np.array((i*.14,2.665))
            a,b = q+d*.046,q+d*.119
            p.tube((a[0],a[1],rear+.164),(b[0],b[1],rear+.164),
                   .026,gold,6,.009,False,metal)
        p.tube((i*.14,2.665,rear+.113),(i*.14,2.665,rear+.193),
               .058,leaf,12,.039,True,metal)
    # Eleven lines set into light stone over the grille. Track the caps
    # to the available width, including the longer rows at the foot.
    text = ['· THIS STRUCTURE IS ·','DEDICATED TO THE USE','AND PRESERVATION OF',
            'THE COLLECTION OF','BOOKS & MANUSCRIPTS','ON WAR · REVOLUTION',
            '& PEACE GATHERED BY','· HERBERT HOOVER ·','THIRTY · FIRST PRESIDENT',
            'OF THE UNITED STATES','· A · D · MDCCCCXLI ·']
    tile = Image.new('RGB',(1014,1024),(212,196,177))
    for i,row in enumerate(text):
        widths = [.32 if x==' ' else .87 if x in 'MW' else .29 if x in '·I' else .65 for x in row]
        blank = (963-58*sum(widths))/(len(widths)-1)
        left = 25.
        for ch,width in zip(row,widths):
            if ch=='·':
                ImageDraw.Draw(tile).ellipse((left+4,56+i*92,left+11,63+i*92),(153,106,46))
            elif ch!=' ':
                for k,tint in [(-2,(113,82,50)),(2,(236,204,155)),(0,(179,125,56))]:
                    print_word(tile,ch,(round(left)+k,26+i*92+k,round(58*width),54),tint)
            left += blank+58*width
    p.palette('dedication',tile,'gallery print')
    p.box((0,rear+.029),2.241,.088,3.708,2.252,buff,finish='veined stone')
    p.print_face(strip((-1.111,rear+.077),(1.111,rear+.077),3.722,2.228),'dedication')


def entrance(p):
    # Plaster return inside the semicircular front window.
    r = 1.414
    sill = 10.3383-landing
    for sign in (-1,1):
        c = sign*(span+r)*.5
        p.box((c,portal+.083),span-r,.275,0,spring,wall,finish=plaster)
        p.box((sign*(r+.023),portal-.056),.086,.122,0,sill,(83,68,59),finish=metal)
        p.box((c,portal-.05),span-r,.074,0,.303,(133,73,67),finish=marble)
    arc = np.linspace(0,pi,41)
    for a,b in zip(arc,arc[1:]):
        def pt(t,h):
            y = sill+r*sin(t)
            return (r*cos(t),max(y,spring) if h else y,portal-.055)
        if min(pt(a,False)[1],pt(b,False)[1])<spring:
            p.face([pt(b,False),pt(b,True),pt(a,True),pt(a,False)],wall,plaster)


def side(p, sign):
    """Plaster piers, the red stone skirting and a pair of open glass leaves."""
    x = sign*span
    door = rotunda-.31
    dx = (0.,float(sign))
    left,right = -1.165,1.165
    frame = (40,38,32)
    for a,b in ((rear,door+left),(door+right,portal)):
        c = (x+sign*.118,(a+b)*.5)
        p.box(c,b-a,.236,0,spring,wall,dx,plaster)
        p.box((x-sign*.015,(a+b)*.5),b-a,.055,0,.288,(133,73,67),dx,marble)
    p.box((x+sign*.118,door),2.33,.236,2.832,spring-2.832,wall,dx,plaster)
    p.box((x+sign*.034,door),2.396,.289,2.469,.181,frame,dx,'iron')
    p.face(strip((x,door+left),(x,door+right),2.618,.233),(45,255,0),'clear glazing')
    for z in [left+.155,right-.155]:
        p.box((x+sign*.087,door+z),.047,.132,0,2.53,frame,dx,'iron')
        p.face(strip((x+sign*.064,door+z),(x+sign*1.149,door+z),
                     .022,2.409),(78,255,0),'clear glazing')
        p.box((x+sign*1.109,door+z),.047,.038,.017,2.383,frame,finish='iron')
        for end in [.031,2.385]:
            p.box((x+sign*.585,door+z),1.111,.076,end,.049,frame,finish='iron')
        k = -.115*np.sign(z)
        p.pole((x+sign*.923,door+z+k),.818,.726,.014,(175,135,69),10,finish=metal)
        for y in (.893,1.463):
            p.tube((x+sign*.923,y,door+z+k),(x+sign*.923,y,door+z),
                   .014,leaf,8,finish=metal)
    # Cornice steps where the four arch shoulders meet the plaster.
    p.box((x-sign*.034,(portal+rear)*.5),portal-rear,.081,
          spring-.241,.231,cap,dx,plaster)
    for z in (rotunda-radius,rotunda+radius):
        p.box((x-sign*.063,z),1.166,.129,.288,spring-.284,wall,dx,plaster)
        p.box((x-sign*.094,z),1.323,.196,spring-.345,.35,cap,dx,plaster)


def corridor(p):
    # The rear passage turns left to meet the shaft under the bells.
    start = -21.492
    end = rear-.186
    for x in (-span,1.64):
        p.box((x,(start+end)*.5),.136,end-start,0,3.387,wall,finish=plaster)
        p.box((x,(start+end)*.5),.158,end-start,0,.215,(106,69,63),finish=marble)
    p.box((-1.432,(start+end)*.5),6.194,end-start,3.381,.096,cap,finish=plaster)
    # Close the full span to the right jamb of the elevator. Keep one
    # face across the return so the outdoor light cannot show between
    # separate plaster panels. The plinth wraps through to the car.
    a,b = hoover_lift.centre[0]+1.09,1.661
    p.box(((a+b)*.5,start-.094),b-a,.188,0,3.436,wall,finish=plaster)
    p.box(((a+b)*.5,start-.073),b-a,.174,0,.215,(106,69,63),finish=marble)
    for z in [-15.086,-17.765,-20.411]:
        for x in (.31,-3.13):
            p.pole((x,z),3.353,.032,.164,(84,69,53),16,finish=metal)
            p.pole((x,z),3.347,.008,.121,(230,193,153),16,finish='gallery lamp_glass')


def hall():
    p = Pieces(base,axis)
    for s in (-1,1):
        for t in (-1,1):
            yield from column(p,s*radius,rotunda+t*radius)
        side(p,s)
    entrance(p)
    rear_portal(p)
    vault(p)
    corridor(p)
    hoover_lift.stop(p, False)
    yield from p.finish()
