"""Tileable material and botanical masks for the renderer. Authored entirely here."""
import numpy as np, random,math
from math import sin,cos,pi,sqrt
from scipy import ndimage as ndi
from PIL import Image,ImageDraw, ImageFilter
from pathlib import Path
r=random.Random(480)
rg=np.random.default_rng(1284)
dim=512
Y,X=np.mgrid[0:dim,0:dim];u=X/dim;v=Y/dim
def noise(x=1,y=None,axis=None):
 if y is None:y=x
 if x==1 and y==1:return rg.standard_normal((dim,dim))
 return ndi.map_coordinates(rg.standard_normal((int(dim/y),int(dim/x))),[v*int(dim/y),u*int(dim/x)],order=3,mode='grid-wrap')
def save(n,a):
 if isinstance(a,np.ndarray):
  if a.ndim==2:a=np.dstack([a]*3)
  im=Image.fromarray(np.uint8(np.clip(a,0,255)))
 else:im=a
 if im.mode=='RGBA':
  # Extend colors through transparent texels for clean linear filtering.
  im=im.resize((dim,dim),Image.Resampling.LANCZOS)
  b=np.array(im)
  m=b[:,:,3]<16
  if m.any() and not m.all():
   ix=ndi.distance_transform_edt(m,return_distances=False,return_indices=True)
   b[m,:3]=b[ix[0][m],ix[1][m],:3]
   # Keep the bleed colors when the browser uses premultiplied pixel buffers.
   b[m,3]=6
  im=Image.fromarray(b)
 im.save('assets/m%02d.webp'%n,quality=86,method=5,exact=True)
def stone(scale=1):
 return noise()*9+noise(2)*4+noise(4)*3+noise(8)*2+noise(16)*2+noise(32)*3+noise(64)*2
def joint(t,w=1):
 a=np.minimum(t%1,1-t%1)
 return -80*np.exp(-np.square(a/(.009*w)))-14*np.exp(-np.square(a/(.05*w)))+15*np.exp(-np.square((t%1-.018*w)/(.01*w)))
def cracks(n=8):
 im=Image.new('L',(dim,dim))
 d=ImageDraw.Draw(im)
 def paint(x,y,a,l,h):
  for t in range(l):
   b=a+r.gauss(0,.42)
   k=r.uniform(1,5)
   nx=x+k*cos(b);ny=y+k*sin(b)
   if nx<1 or ny<1 or nx>=511 or ny>=511:break
   d.line([(x,y),(nx,ny)],fill=int(255*min(1,h*(l-t)/min(l,7))),width=1)
   if h>.62 and r.random()<.075:paint(x,y,b+r.choice([-1,1])*.7,14,.5)
   a+=r.gauss(0,.13);x,y=nx,ny
 for i in range(n):paint(r.uniform(70,445),r.uniform(65,439),r.uniform(0,6.28),r.randint(10,100),1)
 b=np.float32(im)/255
 return -b*54-ndi.gaussian_filter(b,1.5)*21+np.roll(b,1,axis=0)*25
save(0,202+noise()*1.8)
save(1,201+stone()*.67+noise(64)*4.5)
dust=stone()*1.23+noise(128)*7+noise(18)*3
save(2,198+dust+noise()*15+cracks(12)+np.where(noise()>1.75,33,0))
slabs=(rg.standard_normal((4,4))*5)[Y//128,X//128]
save(3,198+slabs+stone()*.91+noise(32)*3+joint(u*4+noise(12)*.001,.94)+joint(v*4+noise(12)*.001,.94)+cracks(3)*.72)
# lawn and scattered bits of small straw
g=187+noise(1)*12+noise(3)*17+noise(10)*6+noise(30)*11+noise(70)*8
a=noise(84)*8+noise(6)*5
im=Image.fromarray(np.uint8(np.clip(np.dstack([g+a,g,g-a]),0,255)))
d=ImageDraw.Draw(im,'RGBA')
for _ in range(39200):
 x=r.randint(0,511);y=r.randint(0,511);c=r.choice([(70,68,43,70),(252,231,151,93),(248,250,214,122),(122,133,88,95),(198,202,151,80)])
 d.line((x,y,x+r.uniform(-2,4),y-r.uniform(1,6)),fill=c)
save(4,im)
def block(nx,ny,df,mortar,smoothness=1,shake=False):
 t=v*ny+noise(10)*.008/smoothness
 j=np.floor(t).astype(int)
 T=u*nx+(j%2)*.5+noise(10)*.006/smoothness
 if shake:T+=rg.uniform(0,.6,ny)[j%ny]
 i=np.floor(T).astype(int)
 s1=np.minimum(t%1,1-t%1);s2=np.minimum(T%1,1-T%1)
 joint=np.minimum(s1,s2*(ny/nx))
 col=rg.normal(0,df,(ny,nx))[j%ny,i%nx]
 age=rg.normal(0,df*.55,(ny,nx))[j%ny,i%nx]
 h=190+col+stone()*.8
 if shake:
  h+=noise(1,16)*9+noise(3,36)*4+32*(t%1-.55)
 h+=np.where(s1<.074,(.074-s1)*470*np.sign(.5-(t%1)),0)
 h+=np.where(s2<.038,(.038-s2)*640*np.sign(.5-(T%1)),0)
 f=np.clip((joint-.034/smoothness)*90,0,1)
 layers=[]
 for c in [0,1,2]:
  layers.append((h+(c-1)*age)*f+(mortar[c]+stone()*.6)*(1-f))
 return np.dstack(layers)
save(5,block(9,24,18,[151,213,240],.83))
board=v*15+noise(48)*.004
base=199+noise(24,1)*3+noise(96,3)*2+noise()*3+rg.normal(0,3,15)[np.floor(board).astype(int)%15]
save(6,base-60*np.exp(-12*(board%1))+8*(board%1)+joint(board,2))
save(7,block(13,11,16,[65,65,65],1.08,True))
x1=u*16
z1=v*10
save(8,179+38*np.sin(x1*2*pi)+7*np.sin(x1*4*pi)+joint(z1+np.sin(x1*2*pi)*.027,2)+noise()*7+noise(22)*7+rg.normal(0,10,(10,16))[np.floor(z1).astype(int),np.floor(x1).astype(int)])
save(9,block(9,16,13,[104,101,100],1.6)+noise()[:,:,None]*12)
warp=noise(27,60)*.014+noise(8,43)*.006
def barkn(w,h):
 return ndi.map_coordinates(rg.standard_normal((h,w)),[v*h,(u+warp)*w],order=3,mode='grid-wrap')
bark=181+noise()*10+barkn(86,12)*13+barkn(32,7)*20+barkn(24,10)*17+barkn(12,5)*14-48*(barkn(49,12)<-1.18)+cracks()
save(10,bark+noise(1,14)*11+barkn(161,21)*10)
# Plane-tree mottling
j=noise(43)+.62*noise(25)+.39*noise(13)+.21*noise(5)+noise(2)*.15
b=195+np.select([j<-.6,j<-.05,j<.49,j<1.16],[29,13,-2,-19],-48)+barkn(97,16)*7+barkn(37,5)*6
save(11,b+noise(60)*6+noise(3)*5+noise()*8-12*np.abs(np.gradient(b)[1])*.063+cracks(9)*.41)
g=200+noise(2,45)*8+noise(1,25)*7+noise()*5+noise(18,48)*4+joint(u*10,2)
save(12,g)
save(13,184+noise(2)*23+noise(6)*16+noise(27)*7+noise()*17)
save(14,block(4,8,11,[128,126,119],1.55))
save(15,201+noise()*6+np.sin(Y*pi*.5)*5+np.cos(X*pi)*4)
save(36,190+noise(4)*12+noise(1)*19+noise(12)*11+noise(64)*12)
save(37,block(6,6,7,[139,141,143],1.1))
save(38,block(10,20,16,[143,145,148],1.25))
save(44,182+noise(4)*17+noise()*27+noise(2,9)*14+noise(6,2)*11+noise(21)*13)
# Plane leaves have asymmetric lobes, petioles, branching veins and a highlight on one half.
D=1024
def vec(c,a,x,y):return (c[0]+cos(a)*x-sin(a)*y,c[1]+sin(a)*x+cos(a)*y)
maple=[(-.03,.25),(-.29,.31),(-.245,.198),(-.455,.105),(-.40,.07),(-.59,-.125),(-.465,-.142),(-.46,-.28),(-.35,-.23),(-.295,-.34),(-.207,-.175),(-.225,-.415),(-.19,-.38),(-.204,-.61),(-.115,-.55),(-.016,-.775),(.09,-.55),(.174,-.63),(.172,-.46),(.232,-.50),(.17,-.176),(.303,-.38),(.346,-.27),(.513,-.29),(.45,-.142),(.579,-.115),(.398,.039),(.45,.125),(.25,.165),(.279,.278),(.016,.24)]
oval=[(-.31*sin(i*pi/11),.34-i*.096) for i in range(12)]+[(.31*sin(i*pi/11),.34-i*.096)for i in range(10,0,-1)]
def new():
 global im,d
 im=Image.new('RGBA',(D,D));d=ImageDraw.Draw(im)
def add(c,offset):
 return tuple(max(0,min(255,int(t+offset))) for t in c)+(255,)
def leaf(x,y,a,h,col,style=0,detail=True):
 mx=r.uniform(.67,1.07);my=r.uniform(.82,1.08)
 pts=maple if not style else oval
 f=lambda X,Y:vec((x,y),a,X*h*mx,Y*h*my)
 if detail:d.line([f(0,.532),f(0,.13)],fill=add(col,-45),width=max(1,int(h*.017)))
 shape=[f(*p) for p in pts]
 d.polygon(shape,fill=add(col,-9))
 d.polygon(shape[:len(pts)//2+1]+[f(.01,-.167),f(0,.235)],fill=add(col,9))
 if detail:
  d.line([f(0,.25),f(.014,-.16),f(0,-.701)],fill=add(col,26),width=max(1,int(h*.012)))
  for i in [-1,1]:
   for j in range(3):
    d.line([f(.004,.22-j*.218),f(i*(.438-j*.135),-.106-j*.196)],fill=add(col,17),width=max(1,int(h*.008)))
def spray(style,n,thin):
 new()
 # Several overlapping irregular racemes with a dense core and lacy outer edge.
 # The sub-branches terminate inside the crown, so the back faces work in silhouette.
 layer=[]
 for k in range(n):
  ang=(k*2.39996+.428)%6.283
  l=r.uniform(116,382)
  x=512+cos(ang)*l;y=519+sin(ang)*l*.96
  ax=512+r.gauss(0,86);ay=536+r.gauss(0,75)
  d.line([(ax,ay),((x+ax)*.5+r.gauss(0,24),(y+ay)*.5),(x,y)],fill=(102,90,68,255),width=r.randint(3,7))
  H=r.uniform(156,226)
  for q in range(r.randint(6,11)):
   a=ang+r.uniform(-2.14,2.14);lx=x+cos(a)*r.uniform(0,132);ly=y+sin(a)*r.uniform(0,111)
   h=r.uniform(52,110)*thin
   if min(lx,ly,D-lx,D-ly)<h*.834:continue
   C=H+r.uniform(-31,32)+(525-ly)*.043;t=r.uniform(-23,21)
   if style:t*=.54
   layer.append((lx,ly,a+1.57,h,[C+t,C+r.uniform(-20,17),C-t],style))
 for item in layer:leaf(*item)
for n,style,k,m in [(25,0,17,1.05),(26,0,15,1.04),(27,1,27,1.05),(30,1,33,1.12)]:
 spray(style,k,m);save(n,im)
def frond(palm):
 new()
 for b in range(1 if palm else 11):
  cx=512 if palm else r.uniform(328,688)
  cy=985 if palm else 878
  ex=512 if palm else r.uniform(110,914);ey=22 if palm else r.uniform(63,530)
  for i in range(165):
   t=i/165
   x=cx+(ex-cx)*t
   y=cy+(ey-cy)*t
   w=sin(t*pi)**.53*(337 if palm else 82)
   for j in [-1,1]:
    m=w*r.uniform(.61,1.21)
    px=x+j*m;py=y-m*r.uniform(.16,.73)
    c=r.randint(144,222)
    d.polygon([(x,y),(x+j*m*.4,y+(py-y)*.46-5),(px,py),(x+j*m*.46,y+(py-y)*.38+9),(x,y+7)],fill=add([c,c,c-11],0))
  d.line([cx,cy,ex,ey],fill=(195,178,131,255),width=11 if palm else 6)
frond(True);save(29,im)
# A redwood lateral in local branch coordinates, tapered to a raised tip.
new()
def branch(t):return 514+53*sin(5*t)-24*sin(3*t),1001-t*949
for i in range(13):
 t=i/13;d.line([branch(t),branch(t+1/13)],fill=add([144,130,104],r.gauss(0,9)),width=int(13-8*t))
for i in range(164):
 t=r.uniform(.07,.99)
 x,y=branch(t)
 side=1 if i%2 else -1
 w=sin(t*pi)**.64*(1.16-t*.71)*450*r.uniform(.26,1.14)
 angle=r.uniform(-.29,.96)
 ex=x+side*w*cos(angle);ey=y-w*sin(angle)-r.uniform(0,76)
 if min(ex,ey,1024-ex)<35:continue
 H=r.uniform(136,226)+t*14
 d.line([(x,y),(ex,ey)],fill=add([H,H,H],-26),width=5)
 for j in range(int(11+w/10)):
  u=r.random()
  x1=x+(ex-x)*u
  y1=y+(ey-y)*u
  k=r.choice([-1,1])
  l=r.uniform(25,126)*(1-.69*u)
  a=angle+k*1.071
  x2=x1+cos(a)*side*l;y2=y1-sin(a)*l
  color=add([H,H+4,H-6],r.uniform(-17,26)+u*20)
  d.line([(x1,y1),(x2,y2)],fill=color,width=r.randint(3,7))
  for q in range(7):
   j=q/7;X=x1+(x2-x1)*j;Y=y1+(y2-y1)*j
   for side1 in [-1,1]:
    a1=a+side1*r.uniform(.58,.94)
    L=r.uniform(9,29)
    d.line([(X,Y),(X+side*cos(a1)*L,Y-sin(a1)*L)],fill=color,width=r.randint(2,6))
save(28,im)
new()
for i in range(350):
 x=r.randint(64,960);y=r.randint(72,922);l=r.uniform(7,38)
 for j in range(6):
  a=j*2*pi/6;px=x+cos(a)*l*.7;py=y+sin(a)*l*.7
  d.ellipse((px-l*.6,py-l*.6,px+l*.6,py+l*.6),fill=add([206,197,191],r.uniform(-55,45)))
 d.ellipse((x-l*.4,y-l*.4,x+l*.4,y+l*.4),fill=(239,183,67,255))
save(31,im)
# The sedge mask is generated separately by node assets/sedges.mjs.
# Advance the original sampler so the leaf and litter patterns that
# follow are independent of revisions to the grass.
for _ in range(180):
 r.random();r.random();r.random()
 r.gauss(0,1);r.gauss(0,1)
for k in [33,34]:
 new();leaf(511,528,.08,648,[193,196,189],k-33);save(k,im)
new()
for _ in range(243):
 a=r.uniform(0,6.283)
 R=min(411,abs(r.gauss(70,192)))
 x=512+cos(a)*R;y=518+sin(a)*R*r.uniform(.49,.94);h=r.uniform(39,85)
 if min(x,y,D-x,D-y)<h*.92:continue
 c=r.choice([[226,167,46],[233,188,58],[169,93,45],[134,67,41],[209,120,42],[218,153,68],[184,77,34],[185,137,64]])
 leaf(x,y,r.uniform(0,6.283),h,c,r.randint(0,1),True)
save(35,im)
new()
for i in range(0,1024,128):
 d.rectangle((i,0,i+12,1024),fill='#d6d6d6')
 for j in range(0,1024,128):d.line([(i,j),(i+128,j+128)],fill='#979894',width=7);d.line([(i,j+128),(i+128,j)],fill='#BBBBBA',width=7)
save(47,im)
