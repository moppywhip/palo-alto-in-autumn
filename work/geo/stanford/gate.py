"""Stanford Stadium Gate 2 on the curved ticket plaza."""
import math
import numpy as np
from PIL import Image, ImageDraw

from pieces import along, strip, unit, print_word
from gridiron import chalk, cardinal

center=np.array([-48.32,162.44])
front=unit(np.array([.803,.596]))
sill=-2.426
interval=3.84
cream=(224,200,168)
brass=(134,84,54)
shade=(129,111,89)
buff=(193,161,124)
stone=(192,171,146)
bronze=(76,50,40)
red=(118,35,43)


def at(x,d=0.):
    return center+along(front,x,d)


def arch(p,c):
    # Wide chamfer at the imposts and a shallow soffit in the stucco.
    radius=1.237
    spring=sill+2.871
    for k in range(24):
        a,b=math.pi*(1-k/24),math.pi*(1-(k+1)/24)
        la,lb=radius*math.cos(a),radius*math.cos(b)
        ya,yb=spring+radius*math.sin(a),spring+radius*math.sin(b)
        def q(x,y,d):
            u,v=at(c+x,d)
            return u,y,v
        front_a,front_b=q(la,ya,.364),q(lb,yb,.364)
        back_a,back_b=q(la,ya,-.364),q(lb,yb,-.364)
        p.face((front_a,front_b,q(lb,sill+4.221,.364),q(la,sill+4.221,.364)),cream,'stucco')
        p.face((back_b,back_a,q(la,sill+4.221,-.364),q(lb,sill+4.221,-.364)),cream,'stucco')
        p.face((back_a,back_b,front_b,front_a),(208,184,156),'stucco')
        for d in [-.366,.366]:
            p.tube(q(la,ya,d),q(lb,yb,d),.032,(231,212,182),6,caps=False,finish='stucco')


def leaf(p,c,sign,opened):
    w=1.112
    direction=front if not opened else np.array([-front[1]*sign,front[0]*sign])
    post=c+sign*1.131
    pt=at(post,-.055)-direction*sign*w*.5
    # Rectangular tube frame, vertical pickets and a perforated upper
    # rail with bronze fasteners. Two leaves are pinned to each jamb.
    for u in [-.54,.54]:
        p.box(pt+along(direction,u),.072,.091,sill+.062,2.43,brass,direction)
    for y,h in [(.061,.123),(1.054,.109),(2.365,.129)]:
        p.box(pt,1.045,.082,sill+y,h,brass,direction)
    for u in np.linspace(-.422,.422,10):
        p.box(pt+along(direction,u),.022,.025,sill+.164,2.212,bronze,direction)
    for z in [.639,1.772,2.232]:
        p.box(pt,.99,.026,sill+z,.016,bronze,direction)
    for y in [.243,2.17]:
        p.pole(at(post,-.053),sill+y,.206,.055,(85,61,43))
    u=pt+along(direction,-sign*.404,.068)
    p.pole(u,sill+.774,.466,.021,brass)


def lettering(p,back):
    # Cast letters stand slightly proud of the wall and cast a shadow.
    rule={
      'A':['0,0 15,42 31,0','4,0 -3,0','24,0 34,0','6,16 24,16'],
      'G':['30,33 30,42','30,36 24,41 16,42 9,40 3,34 0,26 0,15 3,7 9,2 16,0 24,1 30,4 30,17','23,17 34,17'],
      'T':['0,33 1,41 31,41 32,33','16,41 16,0','9,0 23,0'],
      'E':['0,41 28,41 28,33','5,41 5,0','5,21 23,21','23,26 23,16','0,0 28,0 30,9'],
      '2':['0,32 3,38 8,41 16,42 21,40 25,36 26,31 25,25 20,18 0,0 27,0 28,7']
    }
    for i,ch in enumerate('GATE2'):
        def vertex(x,y):
            u,v=at(back*(-1.814+.822*i+(.32 if i==4 else 0)+.0141*(x-15)),back*.402)
            return u,sill+4.414+y*.0141,v
        for line in rule[ch]:
            pts=[vertex(*map(float,pt.split(','))) for pt in line.split()]
            for a,b in zip(pts,pts[1:]):
                p.tube(a,b,.0287,red,6)


def signs(p):
    sign=Image.new('RGB',(384,512),(68,57,50))
    draw=ImageDraw.Draw(sign)
    draw.rectangle((12,12,372,500),outline=(208,195,159),width=3)
    print_word(sign,'STANFORD',(58,39,268,53),stroke=6)
    print_word(sign,'STADIUM',(79,107,226,43),stroke=6)
    draw.line((40,179,344,179),fill=chalk,width=3)
    print_word(sign,'GATE 2',(55,207,274,86),stroke=6)
    print_word(sign,'FIELD ACCESS',(41,354,302,37),stroke=2)
    draw.polygon([(119,430),(220,430),(220,410),(268,441),(220,470),(220,451),(119,451)],fill=chalk)
    p.palette('plaque',sign,'brass metal')
    ticket=Image.new('RGB',(512,384),(241,227,199))
    draw=ImageDraw.Draw(ticket)
    draw.rectangle((0,0,512,102),fill=cardinal)
    print_word(ticket,'STADIUM ENTRY',(55,27,402,50),stroke=6)
    print_word(ticket,'CLEAR BAG POLICY',(60,138,392,37),bronze,4)
    for i in range(3):
        x=i*156+100
        draw.rounded_rectangle((x-39,231,x+39,311),9,outline=bronze,width=6)
        draw.arc((x-22,201,x+22,274),180,360,bronze,5)
        draw.line((x-24,344,x+24,344),bronze,5)
    p.palette('policy',ticket,'metal')
    for u in [-3.84,3.84]:
        p.box(at(u,.388),.686,.072,sill+1.06,.932,bronze,front)
        p.run(at(u),front,.653,sill+1.088,.877,'plaque',.428)
    for u in [-7.68,7.68]:
        p.run(at(u),front,.856,sill+1.071,.639,'policy',.369)
    p.run(at(0),-front,.674,sill+1.094,.886,'plaque',.384)


def gate(p):
    pier=interval-2*1.237
    for j in range(-3,4):
        for y,h,width,depth,color in [(-.511,1.647,pier+.063,.782,stone),
                                      (1.136,1.568,pier,.728,cream),
                                      (2.704,.167,pier+.05,.768,stone),
                                      (2.871,1.35,pier,.728,cream)]:
            p.box(at(j*interval),width,depth,sill+y,h,color,front,'stucco')
    for j in range(-3,3):
        c=(j+.5)*interval
        arch(p,c)
        for i in [-1,1]:
            leaf(p,c,i,j in (-1,0))
    width=interval*6+pier
    for y,h,d,w,color in [(4.221,1.042,.728,0.,cream),(5.263,.102,.793,.08,buff),
                         (5.365,.267,.914,.174,cream),(5.632,.052,1.033,.33,shade),
                         (5.684,.136,1.113,.414,buff),(5.82,.361,1.149,.48,stone),
                         (6.181,.084,1.252,.56,cream)]:
        p.box(center,width+w,d,sill+y,h,color,front,'stucco')
    for sign in [1,-1]:
        lettering(p,sign)
    signs(p)

def pavers(p):
    # Dressed stone skirt, from the joint at the ticket kiosk to the
    # outside arch. Slope at the entrance, without a step at the jambs.
    def q(x,d):
        u,v=at(x,d)
        return u,-2.428+.009*x+min(0.,.026*(2.2-d)),v
    for j in range(-3,3):
        for d,e in [(4.45,2.2),(2.2,-3.685)]:
            x,w=interval*j,interval*(j+1)
            p.face((q(x,d),q(w,d),q(w,e),q(x,e)),(209,192,169),'concrete')
    # Walk around the ticket office. Its rear service doors and the
    # restored upper landing make a shallow bend in the pavement.
    turn=[(q(4.32,-3.685),q(-4.13,-3.685)),
          ((-40.13,-2.391,156.46),(-43.5,-2.322,152.11)),
          ((-38.,-2.332,156.23),(-38.,-2.323,152.16)),
          ((-25.,-2.222,156.89),(-25.,-2.222,152.82)),
          ((-15.,-2.216,157.76),(-15.,-2.009,153.69)),
          ((-6.,-2.242,158.499),(-6.,-2.214,154.429)),
          ((2.,-2.281,158.31),(2.,-2.27,154.24)),
          ((7.8,-2.312,157.92),(7.8,-2.312,154.68))]
    for (a,b),(c,d) in zip(turn,turn[1:]):
        p.face((a,c,d,b),(191,174,151),'concrete')
        for l,r in [(a,c),(d,b)]:
            p.face((l,r,(r[0],r[1]-.382,r[2]),(l[0],l[1]-.382,l[2])),stone,'concrete')


def wayfinding(p):
    # Enamel guide blades facing the middle arches and the road.
    for name,title,small in [('field','FIELD','South tunnel'),('steps','FIELD','South tunnel'),('exit','EXIT','Gate 2')]:
        im=Image.new('RGB',(512,278),(105,32,44))
        draw=ImageDraw.Draw(im)
        draw.rectangle((7,7,504,270),outline=(231,212,185),width=4)
        print_word(im,title,(38,57,269,75),stroke=9)
        print_word(im,small,(38,165,362,59),stroke=3)
        arrow=[(340,77),(410,77),(410,48),(474,95),(410,142),(410,112),(340,112)]
        if name=='steps':
            arrow=[(407+y-95,95-x+407) for x,y in arrow]
        draw.polygon(arrow,fill=chalk)
        p.palette(name,im,'metal')
    for u,v,y,a,key in [(-43.267,151.755,-2.313,.243,'field'),(5.27,154.032,-2.472,1.33,'steps'),
                        (24.916,143.292,-8.74,-.028,'field'),(21.889,151.115,-8.35,1.315,'exit')]:
        axis=np.array([math.cos(a),math.sin(a)])
        p.pole((u,v),y-.31,2.26,.053,bronze)
        p.box((u,v),1.095,.118,y+1.357,.612,bronze,axis)
        p.run((u,v),axis,1.074,y+1.37,.585,key,.064)


def plaza(p):
    wayfinding(p)
    # Turf islands within the existing circular concrete seating rims.
    for i,(u,v,y,r) in enumerate([(-44.668,179.415,-2.137,2.084),(-34.505,187.132,-1.909,3.048),
                                  (-20.368,191.710,-1.987,2.948),(-6.682,193.97,-2.123,1.945)]):
        p.pole((u,v),y-.19,.19,r,(119,144,71),36,finish='grass')
        if i not in (1,2):
            continue
        p.pole((u,v),y,.24,.328,bronze,16)
        p.pole((u,v),y+.227,.792,.188,shade,12,end_radius=.117)
        p.pole((u,v),y+1.01,6.594,.091,bronze,12,end_radius=.06)
        for k in [-1,1]:
            p.box((u+.147*k,v),.243,.403,y+7.2,.288,bronze)
            p.box((u+.148*k,v),.226,.381,y+7.177,.027,(245,235,205),finish='lamp_glass')
    for u in [-5.72,5.71]:
        pos=at(u,1.56)
        p.pole(pos,sill-.06,.897,.305,bronze,16)
        p.pole(pos,sill+.83,.117,.341,brass,16)
        p.pole(pos,sill+.944,.09,.24,(42,39,40),16,end_radius=.22)
        for t in range(18):
            a=t*math.pi/9
            p.pole(pos+.303*np.array([math.cos(a),math.sin(a)]),sill,.795,.0152,brass,5,caps=False)
