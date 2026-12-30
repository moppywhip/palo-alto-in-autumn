"""Stanford Stadium. Local u runs across the field away from the press
box and positive v points towards the south tunnel. All units are metres.
Keep turf and chalk in the same surface so that even the thin inbounds
marks get proper mip filtering on a long view down the field.
"""
import io
import math

import numpy as np
from PIL import Image, ImageDraw

# Solve the long axis between the bases of the two goalposts. The
# centre of the surveyed field is 35 cm north of their midpoint.
angle = math.atan2(19.411539, 114.904349)
c, s = math.cos(angle), math.sin(angle)
axis = np.array([[c,0,s],[0,1,0],[-s,0,c]])
origin = np.array([-792.72012,0.,819.41048])
floor = -10.30
centre = -.35
yard = .9144
cardinal = (137,30,48)
chalk = (241,239,221)


def world(points):
    return np.einsum('...i,ij->...j',points,axis)+origin


def relative(points):
    return np.einsum('...i,ji->...j',points-origin,axis)


def other_ground(node, mid):
    if node == 306:
        # Remove just the old turf and the top of the bevelled pad.
        return (mid[:,1]>-10.) | (mid[:,1]<-10.306)
    if node == 307:
        return mid[:,1]>-10.
    return True


# Original block lettering. A component can be cut out by reversing the
# ink, allowing the mown stripes to show through the counters.
block = {
 'S': [
  '20 0 80 0 100 14 100 31 71 31 71 19 29 19 29 40 81 40 100 54 100 86 80 100 20 100 0 86 0 68 29 68 29 81 71 81 71 60 19 60 0 46 0 14'],
 'T': ['0 0 100 0 100 30 76 30 76 20 64 20 64 83 76 83 76 100 24 100 24 83 36 83 36 20 24 20 24 30 0 30'],
 'A': [
  '0 84 9 84 32 0 68 0 91 84 100 84 100 100 58 100 58 84 65 84 62 71 38 71 35 84 42 84 42 100 0 100',
  '50 20 41 55 59 55'],
 'N': ['0 0 35 0 68 54 68 16 60 16 60 0 100 0 100 16 93 16 93 100 68 100 32 42 32 84 40 84 40 100 0 100 0 84 7 84 7 16 0 16'],
 'F': ['0 0 100 0 100 30 76 30 76 19 37 19 37 41 60 41 60 34 81 34 81 66 60 66 60 60 37 60 37 83 52 83 52 100 0 100 0 83 10 83 10 17 0 17'],
 'O': [
  '20 0 80 0 100 14 100 86 80 100 20 100 0 86 0 14',
  '32 19 68 19 72 22 72 78 68 81 32 81 28 78 28 22'],
 'R': [
  '0 0 80 0 100 14 100 45 84 57 100 84 100 100 73 100 53 61 36 61 36 84 45 84 45 100 0 100 0 84 9 84 9 16 0 16',
  '36 19 69 19 73 22 73 40 69 43 36 43'],
 'D': [
  '0 0 75 0 100 18 100 82 75 100 0 100 0 84 9 84 9 16 0 16',
  '36 19 64 19 73 25 73 75 64 81 36 81'],
 '1': ['15 13 48 0 64 0 64 89 84 89 84 100 20 100 20 89 41 89 41 18 15 27'],
 '2': ['0 23 0 14 20 0 80 0 100 14 100 43 22 76 22 87 80 87 80 79 100 79 100 100 0 100 0 68 78 35 78 15 74 12 26 12 22 15 22 23'],
 '3': ['0 23 0 13 21 0 80 0 100 13 100 42 86 50 100 58 100 86 80 100 20 100 0 87 0 77 23 77 23 85 28 88 73 88 78 84 78 60 73 56 37 56 37 44 73 44 78 40 78 16 73 12 27 12 22 16 22 23'],
 '4': ['52 0 79 0 79 63 100 63 100 76 79 76 79 100 57 100 57 76 0 76 0 61','57 17 19 63 57 63'],
 '5': ['0 0 100 0 100 13 21 13 21 42 81 42 100 55 100 86 80 100 21 100 0 87 0 78 22 78 22 85 27 88 73 88 78 84 78 58 74 55 0 55'],
 '0': ['21 0 79 0 100 14 100 86 79 100 21 100 0 86 0 14','26 12 74 12 78 15 78 85 74 88 26 88 22 85 22 15'],
}


def glyph(letter):
    for line in block[letter]:
        p = np.fromstring(line, sep=' ', dtype=float).reshape(-1,2)
        yield p * .01 - .5

class Turf:
    """Two 72 m square pages with nine metres of common coverage.

    Draw high contrast stencils at double resolution, then reduce before
    generating the normal mip chain in Metal. Do not mirror the middle S.
    """
    def __init__(self):
        self.scale = 4096 / 72.
        self.sheet = Image.new('RGB', (4096, 8192), (89,121,59))
        self.draw = ImageDraw.Draw(self.sheet)

    def pixels(self, points):
        return [(round(2048+u*self.scale),round(4096+v*self.scale)) for u,v in points]

    def poly(self, points, ink=chalk):
        self.draw.polygon(self.pixels(points),fill=ink)

    def line(self, points, width, ink=chalk):
        self.draw.line(self.pixels(points),fill=ink,width=round(width*self.scale),joint='curve')

    def stripe(self,u,v,w,h,ink=chalk):
        self.poly([(u-w/2,v-h/2),(u+w/2,v-h/2),(u+w/2,v+h/2),(u-w/2,v+h/2)],ink)

    def stencil(self,letter,x,y,w,h,angle=0,ink=chalk):
        dx,dy=math.cos(angle),math.sin(angle)
        for j,shape in enumerate(glyph(letter)):
            points=[(x+dx*u*w-dy*v*h,y+dy*u*w+dx*v*h) for u,v in shape]
            self.poly(points,(88,121,57) if j else ink)

    def centre_mark(self):
        def turn(u,v):
            return (-v,u)
        shape=next(glyph('S'))
        outline=[turn(x*7.91,y*11.96) for x,y in shape]
        self.poly(outline,cardinal)
        self.line(outline+[outline[0]],.215)
        # Stencil of a coast redwood. The lowest limbs reach across the
        # lower counter of the S. They end above the wide root flare.
        branches=[(.24,-4.12),(.58,-3.56),(.28,-3.62),(.93,-2.95),
                  (.46,-3.),(1.24,-2.13),(.54,-2.29),(1.41,-1.47),
                  (.82,-1.58),(1.86,-.53),(.78,-.76),(2.26,.31),
                  (1.04,.056),(2.56,1.126),(1.19,.86),(2.79,2.118),
                  (1.29,1.787),(3.075,2.903),(1.44,2.52),(3.342,3.679),
                  (1.362,3.3),(2.889,4.17),(.54,3.806),(.51,4.933),(.67,5.486)]
        tree=[turn(0,-5.75)]+[turn(u,v) for u,v in branches]
        tree+=[turn(1.492,5.95),turn(-1.492,5.95)]+[turn(-u,v) for u,v in branches[::-1]]
        self.line(tree+tree[:1],.173,cardinal)
        self.poly(tree)

    def conference(self,x,y):
        # The accelerator under the letters tapers to the left.
        def transform(points):
            return [(x-v,y+u-.48*v) for u,v in points]
        self.poly(transform([(-3.21,1.21),(2.73,1.21),(2.73,.9),(-2.1,.9)]))
        self.poly(transform([(-3.04,.733),(-2.19,-1.178),(-1.22,-1.178),(-1.22,.733),
                             (-1.92,.733),(-1.92,.471),(-2.29,.471),(-2.408,.733)]))
        self.poly(transform([(-1.92,-.619),(-1.92,.14),(-2.198,.14)]),(84,113,62))
        for u in [-1.08, .893]:
            self.poly(transform([(u+a,b) for a,b in [
                (0,-.51),(.55,-1.179),(1.96,-1.179),(1.96,-.724),(.86,-.724),
                (.69,-.48),(.69,.288),(1.96,.288),(1.96,.727),(0,.727)]]))

    def paint(self):
        W=yard*80/3
        H=yard*60
        line=.1016
        for j in range(-12,12):
            shade=(101,133,65) if j%2 else (94,127,60)
            self.stripe(0,(j+.5)*yard*5,2*W,yard*5,shade)
        for hand in [-1,1]:
            self.stripe(0,(H+.94)*hand,2*W+3.76,1.88,cardinal)
            self.stripe(hand*(W+.94),0,1.88,2*H,cardinal)
            self.stripe(0,H*hand,2*W+line,line)
            self.stripe(hand*W,0,line,2*H)
            # Team areas, broken outer limit and coaching hatch marks.
            self.stripe(hand*(W+2.28),0,4.44,50*yard,(213,214,208))
            self.stripe(hand*(W+1.78),0,.073,50*yard,cardinal)
            for i in range(-16,17):
                self.line([(hand*(W+1.82),i*1.32-.77),(hand*(W+4.388),i*1.32+.77)],.068,cardinal)
            for j in range(-44,45,2):
                self.stripe(j*.607,hand*(H+2.973),.632,.091)
            for j in range(-45,46):
                if abs(j)<20:continue
                self.stripe(hand*(W+2.96),j*1.214,.091,.648)
                self.stripe(hand*(W+4.01),j*1.214,.122,.68,(228,193,62))
            for j,ch in enumerate('STANFORD'):
                self.stencil(ch,hand*(3.5-j)*4.421,hand*55*yard,3.823,5.94,0 if hand<0 else math.pi)
        for j in range(-50,51):
            v=j*yard
            if j%5==0:
                self.stripe(0,v,2*W,line)
            else:
                for x in [-1,1]:
                    self.stripe(x*6.407,v,.6096,line)
                    self.stripe(x*(W-.501),v,.6096,line)
            if abs(j)==47:
                self.stripe(0,v,.9144,.102)
            if abs(j)<50 and j%10==0:
                for d in [-1,1]:
                    for k,digit in enumerate(str(50-abs(j))):
                        self.stencil(digit,d*16.99,v+d*(.5-k)*1.43,1.093,1.829,-d*math.pi*.5)
                    if j:
                        a=1 if j>0 else -1
                        self.poly([(d*16.18,v+a*1.416),(d*16.18,v+a*2.273),(d*16.646,v+a*1.416)])
        self.conference(10.663,-22.86)
        self.conference(-10.663,22.86)
        self.centre_mark()
        return self

    def sheet_bytes(self, half):
        top=256 if half<0 else 3840
        page=self.sheet.crop((0,top,4096,top+4096))
        buf=io.BytesIO()
        page.resize((2048,2048),Image.Resampling.LANCZOS).save(buf,format='PNG')
        return buf.getvalue()

    def tiles(self):
        # Share the perimeter with all eight segments of the chamfered
        # edge. A 4.5 m apron across midfield keeps low mips continuous.
        for d in [-1,1]:
            v=[0.,d*20,d*42,d*61.017,d*65.018]
            pos=[]
            uv=[]
            faces=[]
            for k,y in enumerate(v):
                half=31.009 if k==len(v)-1 else 35.01
                for u in [-half,-18.,0.,18.,half]:
                    pos.append((u,floor,y+centre))
                    uv.append((.5+u/72.,.5+(y-31.5*d)/72.))
                if k==0:
                    continue
                for j in range(4):
                    i=5*k+j
                    for a,b,g in [(i-5,i,i-4),(i-4,i,i+1)]:
                        faces.append((a,b,g) if d>0 else (a,g,b))
            material={'name':'stadium_turf','sheet':self.sheet_bytes(d),'uv':np.array(uv)}
            up=np.broadcast_to((0.,1.,0.),(len(pos),3))
            yield world(pos),up,np.array(faces),np.array([255,255,255]),material
