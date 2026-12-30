"""A piece of the Berlin Wall on a wheeled steel support.

The front and broken sides share their outermost vertices. Use the same
paint coordinates on the bevel where it flakes away on the right. The
larger exposed stones have their own silhouettes and cast tiny shadows.
"""
from math import cos, pi, sin
import numpy as np
from PIL import Image, ImageDraw


def pigment():
    """Bands, drips and overspray on a 1.55 by 1.03 metre piece."""
    rng = np.random.default_rng(19891109)
    im = Image.new('RGB',(1240,824),(204,193,176))
    d = ImageDraw.Draw(im,'RGBA')
    d.polygon(((87,70),(570,28),(571,728),(312,742),(305,676),(57,688)),
              fill=(45,88,158,203))
    d.polygon(((89,53),(348,47),(297,754),(49,765)),fill=(115,156,180,77))
    d.polygon(((612,75),(1056,83),(1042,698),(654,704)),fill=(240,222,202,163))

    def spray(rgb,w,*points):
        # Build opacity over several passes. Small overshoots and runs
        # follow the long direction of each stroke.
        d.line(points,rgb+(74,),width=w+7,joint='curve')
        d.line(points,rgb+(153,),width=w,joint='curve')
        for (a,b),(c,e) in zip(points,points[1:]):
            count = int(np.hypot(c-a,e-b)*2)
            for t,(x,y) in zip(rng.random(count),rng.normal(0,w*.73,(count,2))):
                u,v = a+(c-a)*t+x,b+(e-b)*t+y
                d.ellipse((u,v,u+2,v+1),rgb+(158,))
        for x,y in points[1::2]:
            d.line(((x,y),(x-2,y+rng.uniform(19,67))),rgb+(117,),3)

    black = (37,26,26)
    red = (150,26,30)
    for x in [165,246,405]:
        spray((34,68,119),28,(x,68),(x-46,665))
    spray((233,220,195),22,(62,461),(313,491),(349,41))
    spray((249,210,74),17,(79,303),(139,56),(148,283),(197,38),(247,289),(286,294))
    spray((238,192,49),21,(217,390),(277,336),(126,307),(115,382),(317,479))
    spray((183,39,22),22,(136,688),(118,763),(158,756),(182,694),(224,688),(201,764))
    spray(red,22,(427,34),(432,141),(396,87),(451,42),(474,126),(518,54))
    spray((191,50,37),22,(425,114),(422,254),(402,385),(477,386),(449,124),(493,139))
    spray((187,43,22),14,(563,451),(373,425),(366,380),(597,404))
    spray((55,40,28),18,(607,688),(648,84),(1052,80),(1048,250))
    spray(red,25,(788,743),(562,739),(617,69),(1046,87),(1045,266))
    spray((38,88,47),16,(658,147),(693,347),(679,166),(764,306),(780,116),(839,342),
          (747,236),(890,149),(916,252),(948,143),(949,292))
    spray(black,31,(777,199),(780,314),(998,309),(986,389),(814,381),(818,544))
    spray((119,4,15),29,(811,110),(742,439),(768,528),(801,375),(967,391),(932,690))
    spray(red,24,(784,148),(779,304),(1008,298),(990,362),(806,361),(805,569),
          (855,431),(871,670),(806,649),(738,676),(838,744))
    spray((33,30,29),8,(168,360),(320,555),(587,651),(737,668),(958,736))
    # Patches that have spalled through all layers of paint.
    for u,v,w,h in rng.random((790,4)):
        a,b = int(u*1240),int(v*823)
        k = 8.4 if u>.661 else 3.4
        d.ellipse((a,b,a+w*w*k+1,b+h*h*k+1),(169,150,122,175))
    return im


def chipped(p, x, z):
    p.palette('coating',pigment(),'weathered paint',.894)
    rng = np.random.default_rng(19610813)
    c = (x,.803,z)
    def point(u,v,h):
        # The fragment rests on a slight rake. The vertical faces of
        # the acrylic hood stay clear of the lower edge.
        return (x+u,v,z+h-(v-c[1])*.139)

    boundary = [
        (-.691,.373),(-.712,.683),(-.693,.771),(-.669,1.101),
        (-.634,1.241),(-.424,1.257),(-.281,1.236),(-.171,1.278),
        (.12,1.273),(.215,1.236),(.528,1.248),(.732,1.207),(.711,.966),
        (.679,.921),(.71,.763),(.7,.486),(.654,.35),(.514,.321),
        (-.214,.321),(-.614,.346)]
    rings = [[],[],[],[],[]]
    for a,b in zip(boundary,boundary[1:]+boundary[:1]):
        for t in np.linspace(0,1,int(np.linalg.norm(np.subtract(b,a))/.038)+1,endpoint=False):
            u,v = (1-t)*np.array(a)+t*np.array(b)
            u += rng.uniform(-.009,.009)
            v = max(.32,v+rng.uniform(-.013,.013))
            chip = rng.uniform(.079,.142) if u>.54 else rng.uniform(.015,.061)
            for row,(scale,depth) in enumerate(((.927,-.17),(1.,-.119),(1.,.039),
                                                 (1.-chip,.131),(.946-chip,.17))):
                n = rng.uniform(-.014,.014)
                rings[row].append(point(u*scale+n,c[1]+(v-c[1])*scale,depth+n))
    def painted(shape):
        uv = [(.5+(a-x)/1.55,.5-(b-c[1])/1.03) for a,b,_ in shape]
        p.art['coating'].append((shape,uv))

    stone = 'dressed travertine'
    for i in range(len(rings[0])):
        for j,(a,b) in enumerate(zip(rings,rings[1:])):
            quad = [a[i-1],a[i],b[i],b[i-1]]
            if j==3 and rng.random()>.61:
                painted(quad)
            else:
                k = int(rng.integers(-27,38))
                p.face(quad,(151+k,141+k,123+k),stone)
        for row,h in ((0,-.171),(4,.174)):
            centre = point(0,c[1],h)
            quad = [rings[row][i],rings[row][i-1],centre,centre]
            if row:
                painted(quad)
            else:
                p.face(quad[::-1],(147,138,119),stone)
        # A scattering of angular gravel at the sawn edge.
        if rng.random()<.65:
            pos = (np.array(rings[2][i])+rings[3][i])/2
            a = rng.uniform(0,pi)
            end = pos+np.array((.008*cos(a),.006*sin(a),.017))
            k = int(rng.integers(98,196))
            p.tube(pos,end,.018,(k,k-11,k-28),5,.011,True,stone)
