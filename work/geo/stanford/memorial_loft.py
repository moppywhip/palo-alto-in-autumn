"""Three narthex doors, stone fanlights and the choir gallery."""
from math import pi, sin, cos

from pieces import along
from memorial_room import (Room, point, line, X, nave, aisle, inner, wall, sand,
                           limestone, shade, bead, lead, brass, oak, walnut, timber,
                           pitch, metal, stone, carved, detail)
from memorial_arch import course, moulding, rosette, gallery


def fan(p,q,u,y,r,z):
    # Concentric amber and blue came, divided by radial bars of lead.
    for ri,ro,c in ((0.,.335,(251,196,63)),(.335,.404,(139,93,52)),(.404,.711,(182,206,227)),
                    (.711,.756,(72,95,126)),(.756,.869,(224,215,152)),(.869,1.,(71,91,104))):
        p.arc(q,u,y,r*ri,r*(ro-ri),z,c,'memorial pane',n=24)
    p.arc(q,u,y,r,.09,z+.084,pitch,timber,z-.123,n=32)
    p.arc(q,u,y,r+.09,.107,z+.129,oak,timber,z-.079,n=32)
    for j,a in enumerate(line(0.,pi,13)):
        def tip(f):
            return point(q+along(u,r*f*cos(a),z+.02),y+r*f*sin(a))
        p.tube(tip(.401),tip(.998),.018,lead,6,caps=False,finish=detail)
    rosette(p,q,u,y+.061,r*.265,z+.037,(187,136,55),9)


def leaf(p,q,u,w,h,c):
    # Rails with recessed oak panels and iron strap hinges.
    p.box(q,w,.1,.016,h-.016,c,u,timber)
    for x in (-1.,1.):
        p.box(q+along(u,x*(w-.094)*.5,.064),.094,.044,.024,h-.037,walnut,u,timber)
    for y in (.067,h*.42,h-.141):
        p.box(q+along(u,0.,.073),w-.176,.058,y,.105,oak,u,timber)
    for y in (h*.22,h-.322):
        p.box(q+along(u,-.084,.113),w-.12,.032,y,.083,lead,u,detail)
        for i in range(5):
            pt=q+along(u,-.418*w+i*(w-.245)*.25,.136)
            p.pole(pt,y+.023,.038,.016,brass,6,finish=detail)
        pt=q+along(u,w*.201,.12)
        for r in (-1.,1.):
            p.arc(pt,u,y+.041+r*.129,.123,.035,.016,lead,detail,.002,
                  pi*.97 if r<0 else pi*1.5,-pi*.5 if r<0 else pi*.04,n=10)
    p.box(q+along(u,.35*w,.121),.065,.084,.977,.178,brass,u,metal)


def doors(p):
    # The three screens line up with the arched fanlights. The taller
    # centre leaves are kept flush against the returns in the vestibule.
    for x,r in [(0.,1.241),(-5.73,.818),(5.73,.818)]:
        q=(x,inner)
        H=3.094
        p.surround(q,X,H,r,gallery,.328,sand,32,True)
        for s in (-1.,1.):
            u=(s,0.)
            moulding(p,q,u,H,r+.126,.574,.332)
            fan(p,q,u,H,r-.108,.312)
            p.block(x,inner+s*.372,2*r+.197,.105,2.936,.15,walnut,timber)
            for k in (-1,1):
                jamb=x+k*(r+.127)
                p.block(jamb,inner+s*.325,.451,.145,.014,3.041,limestone,stone)
                p.block(x+k*(r-.053),inner,.11,.729,.011,2.946,oak,timber)
                for y in (.115,2.691):
                    p.block(jamb,inner+s*.35,.552,.228,y,.157,bead,carved)
                for j in range(6):
                    rosette(p,(jamb,inner),u,.476+.391*j,.157,.406,shade)
        if x:
            leaf(p,q,(-1.,0.),2*r-.125,2.928,oak)
            p.block(x,inner,2*r-.136,.187,.013,2.897,walnut,timber)
        else:
            for k in (-1,1):
                leaf(p,(k*1.118,inner+.934),(0.,-k),1.15,2.93,oak)

    for s in (-1,1):
        for l,r in [(1.241,4.912),(6.548,aisle)]:
            p.block(s*(l+r)*.5,inner,r-l,.656,-.041,gallery+.041,sand,stone)
        for z in (inner-.371,inner+.371):
            p.block(s*3.084,z,1.886,.109,.582,2.122,limestone,stone)
            p.block(s*3.084,z,2.159,.123,.396,.179,bead,stone)
            for k in (-1,1):
                p.block(s*3.084+k*.985,z,.118,.121,.499,2.351,shade,stone)
            course(p,(s*3.084,z),(1 if z>inner else -1,0.),2.745,2.118,.196,.088)
        p.block(s*4.426,inner,3.502,.808,2.862,.148,sand,stone)


def lobby(p):
    p.block(0.,(wall+inner)*.5,2*aisle,wall-inner,4.893,.438,sand,stone)
    for s in (-1,1):
        p.block(s*(aisle+.05),(wall+inner)*.5,.146,wall-inner+.206,
                -.018,4.921,sand,stone)
        p.block(s*(aisle+.777)*.5,wall,aisle-.777,.313,
                -.022,5.466,sand,stone)
        p.block(s*8.439,26.096,.434,3.976,0.,5.,sand,stone)
        p.block(s*9.616,24.309,2.039,.393,0.,5.,sand,stone)
        p.block(s*9.568,24.087,1.354,.165,.02,2.811,walnut,timber)
        p.block(s*9.568,24.004,.938,.058,.383,2.05,oak,timber)
        p.block(s*8.93,24.059,.042,.094,.935,.138,brass,metal)
        p.block(s*8.34,25.72,.456,4.651,4.465,.454,shade,stone)
        p.block(s*4.234,(wall+inner)*.5,.39,wall-inner,4.53,.393,limestone,stone)
        # Reverse face of each outer pair.
        for k in (-1,1):
            leaf(p,(s*5.302-k*.363,wall-.193),(-1.,0.),.715,2.216,walnut)
        fan(p,(s*5.302,wall-.12),(-1.,0.),2.217,.643,.147)
        for i in (-1,1):
            p.block(s*5.302+i*.81,wall-.187,.115,.19,.072,2.227,shade,stone)
        for xx in (2.761,7.18):
            p.block(s*xx,wall-.188,1.868,.103,.463,2.57,(142,96,55),stone)
            for j in (-1,1):
                p.block(s*xx+j*.932,wall-.252,.028,.033,.448,2.594,bead,carved)
            course(p,(s*xx,wall),(-1.,0.),.435,1.871,.213,.269)
            course(p,(s*xx,wall),(-1.,0.),2.82,1.871,.213,.269)
    p.block(0.,wall,1.557,.316,2.195,3.392,walnut,timber)
    fan(p,(0.,wall-.147),(-1.,0.),2.202,.674,.059)
    for side in (-1.,1.):
        p.block(side*.787,28.226,.133,.48,.024,2.212,walnut,timber)


def screen(p,q,u,w,y):
    # Openings between the little turned balusters admit the organ
    # footlights. Square piers carry the broad polished cap.
    p.box(q,w,.422,y,.23,shade,u,stone)
    p.box(q,w,.456,y+.161,.087,bead,u,stone)
    p.box(q,w,.492,y+.846,.112,limestone,u,stone)
    p.box(q,w,.391,y+.953,.048,walnut,u,timber)
    count=round(w/.365)
    for j in range(count+1):
        at=q+along(u,w*(j/count-.5))
        if j==0 or j==count or j%8==0:
            p.box(at,.283,.38,y+.234,.621,limestone,u,stone)
        else:
            profile=[(.104,.236),(.124,.308),(.063,.49),(.073,.544),
                     (.045,.607),(.052,.778),(.109,.859)]
            p.lathe(at,[(r,y+t) for r,t in profile],sand,carved,10)
    p.box(q,w,.51,y-.356,.36,sand,u,stone)
    course(p,q,u,y-.337,w,.304,.264)


def choir_loft(p):
    p.block(0,25.,2*nave,6.21,gallery-.309,.419,sand,stone)
    screen(p,(0.,22.038),(-1.,0.),2*nave,gallery)
    for s in (-1.,1.):
        p.block(s*7.75,25.022,.476,6.054,gallery,7.714,shade,stone)
        p.block(s*(nave+aisle)*.5,inner,.28,.67,.041,gallery,shade,stone)
    p.block(0.,27.986,15.588,.346,gallery,7.62,pitch,timber)


def hall():
    p=Room()
    doors(p)
    lobby(p)
    choir_loft(p)
    return p.finish()
