"""The curved Statistics entrance and its two wings.

The low corner is open under a shallow concave band of lettering. The
copper roof fans out above three groups of clerestory windows. The wings
continue on either side with tile hips and deep, arched window reveals.
"""
from math import cos, pi, sin, sqrt

import numpy as np
from PIL import Image, ImageDraw

from pieces import along, strip, typeset, unit
import sequoia as s

west,north = -34.97,100.14
inner,court = -2.961,115.881
east,south = 12.516,s.rear[1]
header,cap,sill,eaves = 8.982,9.754,11.312,12.854
span = 3.847
granite = (134,113,105)
stone = (222,206,177)
reveal = (179,159,129)
glass = (72,99,115)
shadow = (64,74,72)
timber = (90,61,47)
aluminum = (166,164,150)
dark = (65,53,46)


def point(a,y):
    return a[0],y,a[1]


def sheets(p):
    # Split-face courses and the finer mortar lines above the plinth.
    rng = np.random.default_rng(4530)
    art = Image.new('RGB',(640,384),reveal)
    draw = ImageDraw.Draw(art)
    for j in range(4):
        for i in range(4):
            x = 214*i-107*(j%2)
            tone = tuple(np.array(stone)+int(rng.integers(-5,5)))
            draw.rectangle((x+1,96*j+1,x+213,96*j+95),fill=tone)
    noise = rng.normal(0.,2.7,(384,640,1))
    p.palette('blocks',Image.fromarray(np.uint8(np.asarray(art)+noise)),'limestone')
    art = Image.new('RGB',(1536,152),(217,201,174))
    typeset(art,'SEQUOIA HALL',(446,44,644,25),dark,spacing=133)
    typeset(art,'STATISTICS   DEPARTMENT',(473,84,590,14),dark,spacing=75)
    p.palette('statistics',art,'limestone')


def masonry(p,a,b,y,h,start=0.):
    w = np.linalg.norm(b-a)
    p.print_face(strip(a,b,y,h),'blocks',start/2.79,-(y+h)/1.642,
                 (start+w)/2.79,-y/1.642)


def window(p,center,axis,width,y,h,divisions=2):
    """Glazing with slender bronze mullions set back in the opening."""
    w = width/2
    a,b = center-w*axis,center+w*axis
    p.face(strip(a,b,y,h),glass,'glass')
    for u in np.linspace(-w+.034,w-.034,divisions+1):
        p.box(center+along(axis,u,.013),.067,.064,y,h,aluminum,axis,'metal')
    for level in (y,y+h-.061):
        p.box(center+along(axis,0.,.012),width,.093,level,.061,aluminum,axis,'metal')


def bay(p,at,direction,pitch,level,arch):
    """Ground-floor recesses. A flat aluminum transom spans each arch."""
    def pos(x,d=0.):
        return at+along(direction,x,d)

    radius = pitch*.359
    depth = .463
    bottom,spring = level+.798,level+2.859
    left,right = -pitch*.5,pitch*.5
    p.face(strip(pos(left),pos(right),4.96,level+.562-4.96),granite,'granite')
    masonry(p,pos(left),pos(right),level+.562,bottom-level-.562)
    for a,b in ((left,-radius),(radius,right)):
        masonry(p,pos(a),pos(b),bottom,spring-bottom)
    a,b = pos(-radius),pos(radius)
    u,v = pos(-radius,-depth),pos(radius,-depth)
    p.face(strip(u,a,bottom,spring-bottom),reveal,'limestone')
    p.face(strip(b,v,bottom,spring-bottom),reveal,'limestone')
    p.box(pos(0.,-.183),radius*2+.06,.59,bottom-.036,.065,stone,direction,'limestone')
    window(p,pos(0.,-depth),direction,2*radius,bottom,spring-bottom,3)
    p.box(pos(0.,-.213),radius*2,.531,spring-.061,.131,aluminum,direction,'metal')
    if arch:
        for i in range(10):
            x,t = pi*i/10.,pi*(i+1)/10.
            aa,bb = pos(-radius*cos(x)),pos(-radius*cos(t))
            y,h = spring+.702*sin(x),spring+.702*sin(t)
            p.face([point(aa,y),point(bb,h),point(bb,spring+.803),point(aa,spring+.803)],
                   stone,'limestone')
            c,d = aa-along(direction,0.,depth),bb-along(direction,0.,depth)
            p.face([point(aa,y),point(bb,h),point(d,h),point(c,y)],reveal,'limestone')
            p.face([point(c,spring),point(d,spring),point(d,h),point(c,y)],shadow,'glass')
        for a,b in ((left,-radius),(radius,right)):
            masonry(p,pos(a),pos(b),spring,.803)
        spring += .803
    masonry(p,pos(left),pos(right),spring,sill-spring)


def wing(p,a,b,n,arch=True,level=5.861):
    a,b = np.array(a),np.array(b)
    axis = unit(b-a)
    width = np.linalg.norm(b-a)
    pitch = width/n
    p.box((a+b)/2,width,.126,sill-.103,.11,stone,axis,'limestone')
    for i in range(n):
        pt = a+axis*(i+.5)*pitch
        bay(p,pt,axis,pitch,level,arch)
        window(p,pt-along(axis,0.,.151),axis,pitch,sill,eaves-sill,4)
        p.box(pt+along(axis,-pitch*.5,-.017),.184,.358,sill,eaves-sill,timber,axis,'wood')


def portal(p,center,axis,y,primary=False):
    """Paired doors with sidelights, kick plates and dark inset hardware."""
    def pos(u,d):
        return center+along(axis,u,d)

    for a,width in ((-1.238,.43),(-.46,.92),(.46,.92),(1.238,.43)):
        window(p,pos(a,.041),axis,width,y,2.308,1)
    for x in (-1.507,-.988,0.,.988,1.507):
        p.box(pos(x,.093),.101,.194,y,2.347,aluminum,axis,'metal')
    for x in (-.46,.46):
        for h,k in ((0.,.256),(.772,.154),(2.203,.146)):
            p.box(pos(x,.093),.912,.136,y+h,k,aluminum,axis,'metal')
        u = np.sign(x)*.122
        p.box(pos(u,.195),.037,.043,y+.863,.557,dark,axis,s.fine)
        for h in (.884,1.39):
            p.box(pos(u,.162),.041,.114,y+h,.034,dark,axis,s.fine)
    p.box(pos(0.,.088),3.36,.282,y+2.332,.396,stone,axis,'limestone')
    if primary:
        for i,words in enumerate((('SEQUOIA','HALL'),('390','JANE STANFORD WAY'))):
            art = Image.new('RGB',(272,106),glass)
            for j,word in enumerate(words):
                w = min(243,len(word)*22)
                typeset(art,word,((272-w)//2,18+j*36,w,23 if len(word)<12 else 14))
            key = words[0]
            p.palette(key,art,'gallery print')
            p.run(pos((i-.5)*.916,.05),axis,.643,y+1.279,.248,key)


def arc(x):
    return s.entry(x,11.7-sqrt(11.7**2-x*x))


def pots(p):
    """The low red pots on either end of the step in the granite base."""
    for i in (-1,1):
        q = s.entry(i*1.789,-1.578)
        p.box(q,.466,.39,s.landing,.656,granite,s.across,'granite')
        p.pole(q,6.49,.202,.099,(159,74,57),10,end_radius=.138,finish=s.fine)
        p.pole(q,6.659,.044,.149,(175,81,59),10,finish=s.fine)
        for j in range(12):
            u = np.array([cos(2.4*j+i),sin(2.4*j+i)])
            offset = (.202-.013*j)*u
            left = q+.55*offset+along(u,0.,.033)
            right = left-along(u,0.,.066)
            p.face([point(q,6.68),point(left,6.852),point(q+offset,6.93+j*.019),
                    point(right,6.852)],(85+3*j,105+2*j,49+j),'yucca leaf')


def rotunda(p):
    u = s.across
    def side(x,z):
        return s.entry(x,z)

    for x in (-span,span):
        corner = side(x,-1.76)
        face = arc(x)
        a,b = (face,corner) if x<0. else (corner,face)
        p.face(strip(a,b,5.35,1.159),granite,'granite')
        masonry(p,a,b,6.509,header-6.509)
        join = np.array([east,face[1]]) if x<0. else np.array([face[0],north])
        c,d = (join,face) if x<0. else (face,join)
        p.face(strip(c,d,4.96,1.549),granite,'granite')
        masonry(p,c,d,6.509,eaves-6.509)
        a,b = sorted((x,np.sign(x)*1.52))
        c,d = side(a,-1.76),side(b,-1.76)
        p.face(strip(c,d,5.35,1.159),granite,'granite')
        masonry(p,c,d,6.509,header-6.509)
    masonry(p,side(-1.52,-1.76),side(1.52,-1.76),s.landing+2.34,
            header-s.landing-2.34)
    portal(p,s.door,u,s.landing,True)
    pots(p)
    sections = 36
    for i in range(sections):
        x,z = -span+2*span*i/sections,-span+2*span*(i+1)/sections
        a,b = arc(x),arc(z)
        p.face([point(b,header),point(a,header),point(side(x,-1.76),header),
                point(side(z,-1.76),header)],reveal,'limestone')
        p.print_face(strip(a,b,header,cap-header),'statistics',i/sections,0.,(i+1)/sections,1.)
        masonry(p,a,b,cap,sill-cap,x+span)
        p.face(strip(a,b,sill,eaves-sill),glass,'glass')
        if i%12 in (0,2,6,10):
            thick = i%12==0
            p.box(a,.151 if thick else .083,.153,sill,eaves-sill,timber if thick else aluminum,
                  unit(b-a),'wood' if thick else 'metal')
        p.box((a+b)/2,np.linalg.norm(b-a)+.004,.146,sill-.109,.125,stone,unit(b-a),'limestone')
    # Reader, power switch and door bell beside the ramp.
    for x in (-2.86,-2.56,-2.361,2.719):
        p.box(side(x,-1.728),.153,.12,s.landing+.962,.166,aluminum,u,s.fine)
        p.box(side(x,-1.656),.105,.031,s.landing+.987,.108,dark,u,s.fine)


def rear(p):
    x,z = s.rear
    a,b = x-1.52,x+1.52
    wing(p,(inner,z),(a,z),3,False,s.back)
    masonry(p,np.array([b,z]),np.array([east,z]),s.back+.531,eaves-s.back-.531)
    p.box(((east+b)/2,z),(east-b),.1,5.29,s.back+.531-5.29,granite,(1.,0.),'granite')
    masonry(p,np.array([a,z]),np.array([b,z]),s.back+2.33,eaves-s.back-2.33)
    portal(p,s.rear,np.array([1.,0.]),s.back)
    # Shallow curved hood visible from Via Pueblo below the hipped roof.
    def hood(i):
        return np.array([4.626+5.661*sin(i),south-2.36+4.93*cos(i)])

    for t in np.linspace(-1.,1.,21)[:-1]:
        a,b = hood(t),hood(t+.1)
        u,v = [a[0],south-.21],[b[0],south-.21]
        p.face(strip(a,b,9.12,.271),stone,'limestone')
        p.face([point(a,9.12),point(u,9.12),point(v,9.12),point(b,9.12)],reveal,'limestone')
        p.face([point(a,9.391),point(b,9.391),point(v,9.391),point(u,9.391)],timber,'copper')


def roof(p):
    """Clay hips over the straight runs and a standing seam copper fan."""
    a,b,c,d = (-36.51,99.),(-36.51,117.29),(-4.83,117.29),(-4.83,135.97)
    e = (13.687,135.97)
    peak = np.array([4.779,108.175])
    low,high = 12.884,17.564
    left = (-25.52,108.175)
    end = (4.779,125.71)

    def plane(u,v,j,k,color=(165,101,73),name='clay roof_tile'):
        p.face([point(u,low),point(v,low),point(k,high),point(j,high)],color,name)
        p.face(strip(u,v,low-.203,.218),timber,'wood')
        # Deep dark soffit under the upturned edge.
        near = np.asarray(v)-u
        inner = along(unit(near),0.,-2.12)
        p.face([point(v,low-.203),point(u,low-.203),
                point(inner+u,low-.203),point(inner+v,low-.203)],dark,'wood')

    def fan(x):
        return s.entry(x,1.48+10.54-sqrt(10.54**2-x*x))

    n = fan(5.14)
    m = fan(-5.14)
    plane(n,a,peak,left)
    plane(a,b,left,left)
    plane(b,c,left,peak)
    plane(c,d,peak,end)
    plane(d,e,end,end)
    plane(e,m,end,peak)
    edges = [fan(x) for x in np.linspace(-5.14,5.14,19)]
    for u,v in zip(edges,edges[1:]):
        plane(u,v,peak,peak,(94,87,75),'copper')
        p.tube(point(u,low+.013),point(peak,high+.018),.031,timber,5,caps=False,finish='copper')
    for u,v in ((left,peak),(peak,end)):
        p.tube(point(u,high),point(v,high),.108,(160,83,58),8,finish='clay roof_tile')
    p.box(peak,1.99,1.94,high-.61,1.728,timber,finish='copper')
    p.box(peak,2.058,2.007,high+1.087,.095,dark,finish='copper')


def build(p):
    sheets(p)
    wing(p,(arc(span)[0],north),(west,north),9)
    wing(p,(west,north),(west,court),3,False)
    wing(p,(west,court),(inner,court),5)
    wing(p,(inner,court),(inner,south),4)
    wing(p,(east,south),(east,arc(-span)[1]),6,False)
    rotunda(p)
    rear(p)
    roof(p)
