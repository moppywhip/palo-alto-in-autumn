"""Stair treads, stepped lawns and planting in the Huang terrace."""
from math import ceil

import numpy as np

from huang import (
    across, apron, base, bridge, concrete, count, far, grade, grass, lip,
    metal, near, panel, portal, rise, spacing, stone, toe, top, trees,
    turf, walk, wall)

trim = 'gallery metal'
edge = (181,169,149)
joint = (102,97,84)


def face(p,x,z,u,t,low,high,color=stone,finish='concrete'):
    p.face([(x,low,z),(u,low,t),(u,high,t),(x,high,z)],color,finish)


def handrail(p,a,b,z,low,high):
    """Short stainless return at each end, with a break at every landing."""
    at = [(a-.354,low+.924,z),(a,low+.924,z),
          (b,high+.924,z),(b+.319,high+.924,z)]
    for u,v in zip(at,at[1:]):
        p.tube(u,v,.024,metal,8,caps=False)
    for x,y in ((a,low),(b,high)):
        p.pole((x+.043,z),y-.025,.96,.019,metal,6,caps=False)
        p.pole((x+.043,z),y,.024,.051,joint,8,finish=trim)
    for x,y,z in (at[0],at[-1]):
        p.pole((x,z),y-.107,.113,.024,metal,8,finish=trim)


def flights(f,p,start,end,low,high,n,steps):
    """One bank of ten triples and another of five six-step flights."""
    step = (high-low)/(n*steps)
    width = (lip-toe)/n
    run = .342
    first = toe+.51
    panel(f,toe,first,start,end,low,concrete)
    for i in range(n):
        x = first+i*width
        last = x+run*(steps-1)
        y = low+i*step*steps
        for z in (start+.162,end-.162):
            handrail(p,x,last,z,y+step,y+step*steps)
        for j in range(steps):
            a = x+j*run
            b = a+run if j<steps-1 else min(lip,x+width)
            h = y+step*(j+1)
            panel(f,a,b,start,end,h,concrete)
            face(f,a,start,a,end,h-step,h,edge,walk)
            # Cast-in dark strips on the top of each nose.
            panel(p,a+.029,a+.064,start+.043,end-.043,h+.003,joint,trim)
            if j==steps-1:
                center = (start+end)/2
                panel(p,a+.066,b,center-.005,center+.005,h+.002,edge,trim)


def beds(f,p,a,b,y,start,end):
    """Two returning concrete cheeks hold the deeper bed behind the riser."""
    soil = (115,105,63)
    toe = (177,164,141)
    face(p,a,start,a,end,y-2*rise-.23,y,toe)
    for z in (start,end-.16):
        p.box(((a+b)*.5,z+.08),b-a,.16,y-2*rise-.11,2*rise+.11,
              concrete,finish='concrete')
    panel(f,a,a+.242,start,end,y,concrete)
    # Continue the soil under the projecting cheeks so that feet probing
    # the narrow coping have a floor beneath the building material.
    panel(f,a+.242,b,start,end,y-.048,soil,'grass')
    face(p,a+.242,end-.16,a+.242,start+.16,y-.071,y,edge)


def lawn(f,p,i):
    """Seat-height stone riser with a narrow coping and grass behind."""
    a = toe+i*spacing
    b = a+spacing
    y = base+rise*(i+1)
    face(p,a,grass,a,trees,y-rise-.06,y-.06,edge)
    face(p,a,grass,a,trees,y-.06,y,concrete)
    panel(f,a,a+.622,grass,trees,y,concrete)
    panel(f,a+.622,b,grass,grass+.159,y,stone)
    panel(f,a+.622,b,trees-.172,trees,y,stone)
    panel(f,a+.622,b,grass+.159,trees-.172,y,turf,'grass')
    # Narrow returns beside the top and bottom steps of each flight.
    face(p,b,grass,a,grass,y-rise,y,edge)
    for z in (grass+2.65,grass+5.42,grass+8.15):
        face(p,a-.002,z,a-.002,z+.013,y-rise,y,joint,trim)
        panel(p,a,a+.622,z,z+.013,y+.003,joint,trim)
    # A small flush step light in alternating risers.
    if i%2==0:
        z = grass+4.9
        face(p,a-.004,z,a-.004,z+.191,y-.248,y-.156,metal,trim)
        face(p,a-.006,z+.016,a-.006,z+.176,y-.23,y-.191,
             (217,201,159),'gallery lamp_glass')


def guard(p,a,b,low,high):
    """Horizontal cable rail with rigid top rail and steel stanchions."""
    x,z = a
    u,t = b
    n = ceil(np.hypot(u-x,t-z)/1.56)
    for i in range(n+1):
        r = i/n
        h = low+(high-low)*r
        at = (x+(u-x)*r,z+(t-z)*r)
        p.pole(at,h-.046,1.144,.023,metal,6)
        p.pole(at,h,.032,.065,joint,8,finish=trim)
    for i in range(1,11):
        h = .108*i
        p.tube((x,low+h,z),(u,high+h,t),.032 if i==10 else .007,
               metal,8 if i==10 else 4,caps=False,
               finish='brushed metal' if i in (4,9,10) else trim)


def upper(p):
    """Rail and narrow planting trough above the north windows."""
    xs = (portal,-136.,-126.,-116.,-110.25)
    for a,b in zip(xs,xs[1:]):
        y,h = grade(a,wall),grade(b,wall)
        guard(p,(a,wall-.065),(b,wall-.065),y+.06,h+.06)
        for c,d,col in ((wall-.844,wall-.78,edge),(wall-.78,wall-.214,(113,99,69)),
                        (wall-.214,wall,concrete)):
            panel(p,a,b,c,d,[y+.057,y+.057,h+.057,h+.057],col,'concrete')
        for z in (wall-.844,wall):
            p.face([(a,y-.04,z),(b,h-.04,z),(b,h+.058,z),(a,y+.058,z)],
                   edge,'concrete')
    y = grade(portal,wall)
    guard(p,(portal-.065,wall),(portal-.065,233.32),y,y)
    face(p,portal,233.36,portal,wall,base,10.11)
    # The trees continue back to the stair along the south gallery.
    # At the east end a low planter carries the wall into the lawn.
    p.face([(lip,top-.17,trees),(lip,top-.17,far),(lip,across(lip),far),
            (lip,top,trees)],edge,'concrete')


def terrace(f,p):
    flights(f,p,near,grass,base,top,count,3)
    flights(f,p,far,bridge,apron,across(lip),count//2,6)
    for i in range(count):
        lawn(f,p,i)
    for i in range(count//2):
        a = toe+2*spacing*i
        y = base+2*rise*(i+1)
        beds(f,p,a,a+spacing*2,y,wall,near)
        beds(f,p,a,a+spacing*2,y,trees,far)
    upper(p)
