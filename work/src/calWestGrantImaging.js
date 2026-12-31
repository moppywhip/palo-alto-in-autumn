// The single-storey imaging centre at 451 Sherman. The middle of the
// roof rises gently under four distinct banks of plant. The pale louvres
// along the west are visible across the approach to the Linkage court.
import {M,pi,rng,tint} from './palette.js'
import {cal} from './calBirchPlan.js'
import {site,panel,sash,serviceDoor,conduit} from './calBirchJoinery.js'
import {bush,tuft} from './garden.js'
import {flax} from './calBirchGardens.js'
import {glass} from './display.js'
import {sign} from './atlas.js'
import {yard} from './calGrantSouthPaving.js'

const body=0xccc2ac,steel=0x847e71,flashing=0xb6ad98,silver=0xb9b7ae
const sill=0x5b5750,iron=0x392f2a,pale=0xded6c8,paper=0xeee9e1
const concrete=0xa29782,walk=.158
const W=29.345,D=33.282,H=4.025
const entrance=f=>f.sub(-106.338,119.59,pi+.002627)
const paving=[
 [[-122.391,115.33,-91.139,115.381,-91.168,119.92,-122.394,120.704],.144,concrete,M.CONCRETE],
 [[-122.393,120.705,-91.168,120.034,-91.222,160.201,-122.216,160.207],.149,0x766041,M.SOIL],
 [[-127.933,115.225,-122.396,115.31,-122.399,119.73,-127.917,119.725],.142,0x725b41,M.SOIL],
 [[-106.331,115.347,-103.078,115.362,-103.079,120.52,-106.342,120.489],walk,0xac9f8a,M.CONCRETE],
 [[-119.384,115.354,-116.603,115.354,-116.622,121.181,-119.389,121.184],.155,0xada28c,M.CONCRETE],
 [[-122.438,126.464,-120.906,126.477,-120.91,128.409,-122.437,128.41],.153,0xa99b87,M.CONCRETE],
 [[-114.901,152.601,-97.637,152.722,-97.649,157.216,-100.174,157.216,-100.175,160.176,-112.013,160.172,
 -112.006,155.124,-114.916,155.103],.154,0x867864,M.CONCRETE]
]
function windows(q,l,width,n){
 const dx=width/n,glassY=.546,ceiling=3.211
 q.box(0,.292,-.072,width,.472,.403,sill,M.STONE,15)
 for(let j=0;j<n;j++){
  const x=dx*((j+.5)-n/2)
  q.front(x,1.824,-.184,dx,2.797,j%2?0x465354:0x485050,M.WINDOW)
  q.front(x,1.115,-.163,dx,1.202,j%3?0x838b84:0x8f9897,M.BLINDS)
  if(l){
   q.front(x,2.901,-.111,dx-.017,.648,j%2?0xb7b4a8:0xafac9d,M.BLINDS)
   glass(q,x,dx-.031,glassY,ceiling,.012,.524)
  }
 }
 for(let j=0;j<=n;j++)q.box(j*dx-width/2,1.893,.024,.051,2.826,.121,j===0||j===n?sill:silver,M.METAL,13)
 for(let h of [glassY,2.948,ceiling])q.box(0,h,.063,width,.063,.124,silver,M.METAL,51)
 q.box(0,.485,.129,width+.09,.083,.207,flashing,M.METAL)
}
function pair(q,l,w,main){
 const h=3.237
 q.front(0,1.621,-.323,w+.152,3.234,0x3a403e,M.WINDOW)
 for(let s of [-1,1]){
  q.box(s*w/2,1.635,-.203,.126,3.143,.933,body,M.STUCCO,15)
  q.box(s*.464,1.27,-.279,.836,1.478,.051,0x515d5a,M.METAL,3)
 }
 const p=q.sub(0,-.071)
 sash(p,l,[-w/2,-.941,0,.941,w/2],{doors:[1,2],head:h,base:main?walk:.155,
  sill:.309,frame:pale,fill:body,width:.077,transom:2.288,num:main?'451':'',coating:.451,clear:true})
 p.front(0,.782,.047,1.801,.108,0x8e9d9c,M.MATTE)
 if(l){
  p.front(.528,1.734,.073,.289,.358,paper,M.MATTE)
  p.front(.528,1.837,.075,.241,.067,0x8d1d28,M.MATTE)
  for(let k=0;k<4;k++)p.front(.518,1.748-.028*k,.079,.169,.007,sill,M.MATTE)
  p.flat(0,main?.162:.159,.713,1.94,.916,0x726958,M.FABRIC)
  for(let x of [-1.043,1.04])q.pole(x,.277,3.168,.038,.097,0xf4e8be,M.GLOW,.098,8)
 }
}
function facade(p,l){
 // Two white pairs sit in a continuous dark band of mirrored glass.
 panel(p,-W/2,W/2,3.211,H+.015,0,body)
 p.box(0,3.358,.211,W+.017,.135,.551,flashing,M.METAL,47)
 p.box(0,3.451,.223,W+.039,.073,.573,sill,M.METAL,47)
 p.box(0,H-.029,.022,W+.112,.079,.291,pale,M.METAL)
 windows(p.sub(-8.613,-.062),l,8.946,5)
 windows(p.sub(4.801,-.019),l,9.009,5)
 pair(p.sub(-1.619,.051),l,3.662,true)
 pair(p.sub(11.581,-.326),l,3.711,false)
 for(let [x,w]of [[-13.861,1.571],[-3.784,.729],[.267,.123],[9.497,.469],[14.031,1.267]])p.box(x,1.633,-.119,w,3.207,.439,body,M.STUCCO,15)
 const wood=p.sub(-12.332,1.217)
 wood.box(0,1.038,0,2.317,1.934,.191,0x594236,M.PLANK,15)
 for(let j=0;j<13;j++)wood.box(j*.178-1.065,1.026,.116,.168,1.98,.047,0x745541,M.PLANK,31)
 const face=p.sub(-6.028,.155)
 // A small maroon and ivory panel sits behind the first row of pears.
 face.box(0,1.719,.068,2.848,.902,.183,body,M.STONE)
 face.front(0,1.743,.167,2.801,.814,paper,M.MATTE)
 face.front(0,1.356,.171,2.76,.091,0x827a70,M.MATTE)
 sign(face,0,1.917,.174,2.363,.184,'Stanford Medicine',0x92192a,'Serif',690,1)
 sign(face,0,1.591,.182,1.957,.148,'IMAGING CENTER',0x4a4541,'Sans',601,3)
 if(l){
  for(let s of [-1,1])face.box(1.079*s,.983,.047,.054,1.706,.096,silver,M.METAL,15)
  for(let j=0;j<15;j++)p.front(-13.921+j*1.994,3.701,.012,.019,.47,flashing,M.MATTE)
 }
}

function equipment(f,l,x,z,w,d,y,n){
 const metal=0x9c9486,base=4.242
 f.box(x,(y+base)/2,z,w,y-base,d,metal,M.METAL,31)
 f.box(x,y-.132,z,w+.053,.103,d+.066,flashing,M.METAL,15)
 if(!l)return
 const along=w>d,run=along?w:d,r=Math.min(.642,.341*run/n)
 const q=f.sub(x,z,along?0:pi/2)
 for(let i=0;i<n;i++){
  const u=run*((i+.5)/n-.5)
  q.pole(u,0,y-.009,.067,r,sill,M.METAL,r,11)
  q.pole(u,0,y+.047,.039,.118,flashing,M.METAL,.108,7)
  q.box(u,y+.105,0,2*r+.041,.019,.025,steel,M.METAL,31)
  q.box(u,y+.116,0,.021,.021,2*r+.019,steel,M.METAL,31)
 }
}
function roof(f,l,p){
 // Grade changes at the parapet and the slight crown are from the
 // laser profile. A slatted screen surrounds the three highest banks.
 const a=W/2,b=D/2,cols=8,rows=9
 const top=(i,j)=>{
  const u=2*i/cols-1,v=2*j/rows-1
  const h=H-.059+.941*(1-u*u)*(1-v**4)
  return p.p(a*u,h+.014,b*v-b)
 }
 for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
  p.b.quad(top(i,j),top(i,j+1),top(i+1,j+1),top(i+1,j),gravel,M.ROOF)
 }
 equipment(f,l,-116.376,133.709,2.861,7.508,6.428,4)
 equipment(f,l,-95.969,133.606,2.625,7.576,6.322,4)
 equipment(f,l,-109.528,131.369,6.274,2.813,6.369,4)
 equipment(f,l,-107.314,136.349,7.563,1.713,6.765,8)
 equipment(f,l,-106.969,140.994,13.482,1.918,6.543,7)
 for(let [x,z,w,a]of [[-119.193,135.833,17.843,pi/2],[-106.132,126.831,26.114,pi],
   [-92.963,135.936,18.145,-pi/2],[-106.099,144.986,26.069,0]]){
  const q=f.sub(x,z,a)
  q.box(0,4.827,-.029,w,1.643,.103,flashing,M.FLUTED_METAL,31)
  if(!l)continue
  for(let j=0;j<7;j++)q.box(0,4.429+.174*j,.044,w-.109,.082,.111,body,M.METAL,51)
  const n=Math.ceil(w/2.61)
  for(let j=0;j<n;j++)q.box(w*((j+.5)/n-.5),4.792,.084,.076,1.631,.079,silver,M.METAL,15)
 }
 for(let a of [-119.184,-92.966])for(let b of [126.82,144.993]){
  f.box(a,4.881,b,.152,1.64,.224,pale,M.METAL,31)
 }
 if(l){
  for(let u of [-111.133,-106.618,-99.112])f.pipe([u,5.281,129.692],[u,5.249,141.648],.157,flashing,M.METAL,.157,7)
  for(let z of [130.512,132.008,140.327])f.pipe([-115.192,5.378,z],[-96.11,5.428,z],.219,body,M.METAL,.223,8)
 }
}
const gravel=0x999283
function outside(f,l,p){
 const q=p.sub(0,-D,pi)
 q.front(0,H/2,0,W,H+.043,body,M.STUCCO)
 q.box(0,H-.029,.016,W+.127,.123,.246,pale,M.METAL)
 for(let s of [-1,1]){
  const side=p.sub(s*W/2,-D*.5,-s*pi/2)
  side.front(0,H/2,0,D,H+.027,body,M.STUCCO)
  side.box(0,H-.042,.022,D+.033,.129,.206,flashing,M.METAL,63)
  if(s===1){
   serviceDoor(side,l,-8.771,.145,1.127,2.291,0x999381)
   conduit(side,l,11.223,1.413,3.952)
  }
  if(l){
   for(let j=0;j<9;j++)side.front(-14.724+j*3.74,2.06,.003,.024,3.815,flashing,M.MATTE)
   for(let u of [-14.589,4.231,13.748]){
    side.pole(u,.072,.142,3.812,.054,steel,M.METAL,.057,7)
    for(let y of [.559,2.628])side.box(u,y,.062,.158,.115,.172,flashing,M.METAL,47)
   }
  }
 }
 const shed=f.sub(-105.96,159.036)
 shed.box(0,1.386,-3.318,10.571,2.562,6.661,0xb2a997,M.STUCCO,15)
 shed.box(0,2.669,-3.289,10.699,.117,6.793,silver,M.METAL,31)
 for(let u of [-1.388,.128])serviceDoor(shed,l,u,.155,1.28,2.337,steel)
 for(let j of [-1,1]){
  const u=j*3.786
  shed.front(u,1.838,.029,1.346,.754,sill,M.FLUTED_METAL)
  if(l)for(let k=0;k<7;k++)shed.box(u,1.547+.093*k,.076,1.434,.047,.1,steel,M.METAL,51)
 }
}
function clipped(f,l,g,x,z,w,d,h){
 if(g){g.rect(f,x,z,w,d);return}
 const color=0x536333,r=rng(Math.floor((x+134)*121))
 // An inner mass keeps clipped foliage dense between sprays at street height.
 f.box(x,.154+h*.391,z,w-.134,h*.797,d-.137,tint(color,.784),M.MOSS,31)
 f.box(x,.126+h*.48,z,w,h,d,color,M.SHRUB,31)
 if(!l)return
 const n=Math.ceil(w/.357),m=Math.ceil(d/.372)
 for(let j=0;j<n;j++)for(let k=0;k<m;k++)if(j===0||j===n-1||k===0||k===m-1){
  const X=x+w*((j+.5)/n-.5),Z=z+d*((k+.5)/m-.5)
  f.ball(X,h+.085,Z,.213,r.pick([0x647736,0x526138,0x6e7831,0x526334]),M.LEAF,r.b(.093,.177),.219,6)
 }
}
function bins(f,l,g){
 const p=f.sub(-123.773,116.184,.016,.145)
 if(g){g.rect(p,0,0,2.46,.96);return}
 for(let [i,c]of [0x43534b,0x28513e,0x324c5e].entries()){
  const q=p.sub((i-1)*.738,[.042,.078,-.161][i],.058+i*.062)
  q.box(0,.542,0,.582,.906,.707,c,M.MATTE)
  q.box(0,1.031,.015,.63,.089,.733,tint(c,1.175),M.MATTE)
  q.box(0,.737,.357,.277,.148,.011,0xb0b2a1,M.MATTE,15)
  if(l){
   q.box(0,1.006,.373,.134,.033,.054,0x242f29,M.MATTE)
   for(let s of [-1,1]){
    q.pipe([s*.278,.101,-.251],[s*.358,.101,-.251],.102,iron,M.MATTE,.102,8)
    q.box(.216*s,.557,.359,.014,.689,.034,tint(c,.853),M.MATTE,15)
   }
  }
 }
}

const pears=[[-120.94,115.79],[-114.85,115.79],[-108.45,115.8],[-100.84,115.84],[-94.44,115.85]]
function approach(f,l,g){
 const p=f.sub(-102.671,113.425,pi-.003)
 if(g){g.post(p,0,0,.061);return}
 const blue=0x2d5282
 p.pole(0,0,.117,2.473,.037,steel,M.METAL,.037,8)
 p.box(0,2.311,.047,.378,.616,.039,silver,M.METAL)
 p.front(0,2.311,.071,.374,.617,blue,M.METAL)
 p.front(0,2.307,.074,.346,.591,paper,M.METAL)
 p.front(0,2.438,.078,.311,.27,blue,M.METAL)
 sign(p,.004,2.426,.086,.156,.189,'P',paper,'Sans',700,1)
 sign(p,0,2.233,.089,.304,.052,'RESERVED',blue,'Sans',725,2)
 if(l){
  sign(p,0,2.139,.089,.309,.059,'PARKING',blue,'Sans',710,3)
  p.front(0,2.068,.094,.289,.015,blue,M.MATTE)
  for(let y of [2.033,2.579])p.disk(0,y,.097,.006,.007,steel,M.METAL,6)
 }
}
function features(f,l,g){
 const p=entrance(f)
 clipped(f,l,g,-111.441,116.832,9.669,1.561,.743)
 clipped(f,l,g,-98.444,116.941,8.896,1.811,.933)
 clipped(f,l,g,-121.169,117.909,2.916,3.09,.692)
 clipped(f,l,g,-125.864,119.112,3.871,1.146,1.269)
 clipped(f,l,g,-127.343,117.616,.852,1.837,1.411)
 bins(f,l,g)
 approach(f,l,g)
 if(g){
  g.rect(p,0,-D*.5,W,D)
  g.rect(f,-105.96,155.718,10.572,6.661)
  g.rect(p,-12.332,1.217,2.322,.228)
  return
 }
 roof(f,l,p)
 outside(f,l,p)
 facade(p,l)
 const r=rng(59748)
 for(let [x,z]of pears){
  const t=f.sub(x,z,0,.146)
  t.flat(0,.006,0,1.093,1.12,0x6f5a3d,M.SOIL)
  t.flat(0,.009,.029,1.022,1.031,0x856f53,M.GRAVEL)
  if(l)for(let i=0;i<4;i++)tuft(t,r.b(-.41,.412),.009,r.b(-.412,.416),.118,.128,0x706835,r)
 }
 for(let [x,z]of [[-92.87,117.024],[-101.63,118.329],[-108.381,118.308],[-123.17,118.21],[-126.852,116.684]]){
  flax(f.sub(0,0,0,.154),l,r,x,z,r.b(.659,1.069),true)
 }
 for(let j=0;j<20;j++){
  const z=121.533+j*1.502
  if(z>126&&z<129)continue
  bush(f,-121.985,.139,z,.486,r.b(.532,.921),r.pick([0x52612c,0x56532a,0x665c26]),r,l?1:0)
 }
}
const court=yard(paving,features)
export const imaging=site(59748,(b,r,l)=>court.draw(cal(b),l),court.block,court.grade,court.extent)
