"""Paved forecourt, accessible routes and garden behind Sequoia Hall."""
from math import cos, pi, sin

import numpy as np
from PIL import Image, ImageDraw

from pieces import along, strip
import sequoia as s
from sequoia_hall import point, span
from varian_walks import steps

stone = (214,202,182)
sides = (166,145,124)
earth = (150,123,88)
turf = (119,143,73)
aluminum = (179,177,163)
walnut = (140,93,55)
teak = (172,118,70)


def pavers(f):
    # Alternating pairs of salmon-colored brick, as at the entrance.
    rng = np.random.default_rng(390530)
    art = Image.new('RGB',(512,512),(159,139,120))
    draw = ImageDraw.Draw(art)
    for i in range(8):
        for j in range(8):
            for k in range(2):
                a,b = (k,0) if (i+j)%2 else (0,k)
                w,h = (32,64) if (i+j)%2 else (64,32)
                x,y = i*64+32*a,j*64+32*b
                draw.rectangle((x+1,y+1,x+w-1,y+h-1),
                               fill=tuple(np.array([198,168,143])+int(rng.integers(-9,9))))
    f.palette('pavers',art,s.walk)


def grounds(f):
    pavers(f)
    for i,(x,u) in enumerate(zip(s.path,s.path[1:])):
        for j,(z,v) in enumerate(zip(s.depths,s.depths[1:])):
            if x==7.8 and z==137.06:
                continue
            q = np.array([[x,z],[x,v],[u,v],[u,z]])
            poly = [point(p,h) for p,h in zip(q,s.grade(*q.T))]
            if s.lawn[0]<=x<s.lawn[2] and s.lawn[1]<=z<s.lawn[3]:
                f.face(poly,turf,'grass')
            elif (x<5.05 and z<98.08) or (x>=12.72 and u<=15.58 and 108.34<=z<134.75):
                f.face(poly,earth,'earth')
            elif 5.05<=x<15.58 and 93.12<=z<108.34:
                f.print_face(poly,'pavers',x/1.833,v/1.833,u/1.833,z/1.833)
            elif x<-2.87 and 115.79<=z<130.58:
                f.face(poly,(191+i%3,150+j%3,129),'earth')
            else:
                f.face(poly,stone,s.walk)


def ramp(f,p):
    """Inclined paving to the left of the two shallow curved steps."""
    a,b = -span,-1.768
    level,toe = .077,4.644
    high,low = s.landing,s.base
    def pt(x,y,z):
        return point(s.entry(x,z),y)

    f.face([pt(a,high,level),pt(a,low,toe),pt(b,low,toe),pt(b,high,level)],sides,s.walk)
    f.face([pt(a,high,-1.91),pt(a,high,level),pt(b,high,level),pt(b,high,-1.91)],sides,s.walk)
    for x in (a,b):
        f.face([pt(x,low,-1.91),pt(x,low,level),pt(x,high,level),pt(x,high,-1.91)],sides,s.walk)
        f.face([pt(x,low,level),pt(x,low,toe),pt(x,low,toe),pt(x,high,level)],sides,s.walk)
        u = x+(.087 if x==a else -.087)
        # Square posts on a small upstand and two satin aluminum rails.
        for z in np.linspace(level,toe,4):
            y = np.interp(z,[level,toe],[high,low])
            p.box(s.entry(u,z),.051,.053,y-.023,.963,aluminum,s.across,'metal')
        for h,r in ((.064,.06),(.712,.019),(.930,.023)):
            p.tube(pt(u,high+h,level),pt(u,low+h,toe),r,aluminum,8,finish='metal')
    # The straight edge of the landing meets a pair of concentric steps.
    def curve(x):
        return 1.242-.035*x*x
    col = np.linspace(b,span,21)
    mid = (low+high)/2
    for u,w in zip(col,col[1:]):
        for dz,height,lower in ((0.,high,mid),(.439,mid,low)):
            c,d = curve(u)+dz,curve(w)+dz
            y,z = (c-.439,d-.439) if dz else (-1.91,-1.91)
            f.face([pt(u,height,y),pt(u,height,c),pt(w,height,d),pt(w,height,z)],sides,s.walk)
            f.face([pt(u,lower,c),pt(w,lower,d),pt(w,height,d),pt(u,height,c)],stone,s.walk)
            p.face([pt(u,height+.003,c-.041),pt(u,height+.003,c),pt(w,height+.003,d),
                    pt(w,height+.003,d-.041)],(128,114,95),s.fine)
    for x in (-1.409,1.492):
        z = curve(x)
        a,b = pt(x,high+.841,z-.406),pt(x,low+.817,z+.702)
        p.tube(a,b,.021,aluminum,9,finish='metal')
        for top in (a,b):
            p.tube((top[0],low-.02,top[2]),top,.022,aluminum,8,finish='metal')
    x = col[-1]
    for u,w,h in ((.642,curve(x),high),(curve(x),curve(x)+.439,mid)):
        p.face([pt(x,low,u),pt(x,h,u),pt(x,h,w),pt(x,low,w)],sides,'granite')


def pueblo(f,p):
    # A short direct descent from Via Pueblo. The level path under the
    # curved hood is also served by the sloped walks along the two wings.
    steps(f,p,(9.385,137.06),(0.,1.),3.17,1.14,3,s.back,6.246)


def beds(p):
    # The sequoia sits in a circular well in the brick. Only a narrow,
    # flush edging separates the jacaranda and gravel from the grass.
    for q,r,y in ((s.well,1.741,s.base),(s.jacaranda,.746,float(s.grade(*s.jacaranda)))):
        for i in range(36):
            a,b = [np.array([cos(t*pi/18),sin(t*pi/18)]) for t in (i,i+1)]
            inside,outside = y+.029,y+.049
            p.face([point(q,inside),point(q+b*r,inside),point(q+a*r,inside),point(q,inside)],
                   earth,'earth')
            p.face([point(q+a*r,outside),point(q+b*r,outside),point(q+b*(r+.126),outside),
                    point(q+a*(r+.126),outside)],stone,s.fine)
            p.face(strip(q+b*(r+.126),q+a*(r+.126),y-.029,.078),sides,s.fine)
    a,b,c,d = s.lawn
    for j in (b,d):
        for x,w in zip(s.path,s.path[1:]):
            if x<a or w>c:
                continue
            p.face([(u,s.grade(u,z)+.012,z) for u,z in
                    ((x,j-.071),(x,j+.071),(w,j+.071),(w,j-.071))],stone,s.fine)
    for x in (a,c):
        p.face([(u,s.grade(u,z)+.012,z) for u,z in
                ((x-.071,b),(x-.071,d),(x+.071,d),(x+.071,b))],stone,s.fine)


def bench(p):
    """A slatted seat with a raked back beside the main doors."""
    for x,z,heading,*occupants in s.layout['benches']:
        u = np.array([sin(heading),-cos(heading)])
        y,h = s.base,s.layout['height']
        w = s.layout['spacing']*len(occupants)
        def wood(a,b,d,t,f,k,color=teak):
            p.box((x,z)+along(u,a,b),d,t,y+f,k,color,u,'wood')

        for q in np.linspace(-.237,.237,7):
            wood(0.,q,w,.071,h-.045,.045)
        for j in (-1.,1.):
            a = j*(w-.062)/2
            wood(a,0.,.083,.571,.634,.065)
            wood(a,.191,.079,.081,-.012,.651,walnut)
            wood(a,-.229,.085,.083,-.012,.964,walnut)
        wood(0.,.217,w,.063,h-.133,.087,walnut)
        wood(0.,-.248,w,.079,h-.133,.087,walnut)
        wood(0.,-.309,w,.081,.887,.081)
        for a in np.linspace(-w/2+.126,w/2-.126,20):
            at = np.array([x,z])+along(u,a,-.278)
            for side in (-1.,1.):
                center = at+along(u,0.,side*.024)
                l,r = center-u*.034,center+u*.034
                tilt = along(u,0.,-.071)
                p.face([point(l,y+.381),point(r,y+.381),point(r+tilt,y+.908),
                        point(l+tilt,y+.908)],teak,s.fine)


def build(f,p):
    grounds(f)
    ramp(f,p)
    pueblo(f,p)
    beds(p)
    bench(p)
