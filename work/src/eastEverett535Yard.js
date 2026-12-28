// The raised courtyard behind the slatted gate. The roof over the
// tall glazed pavilion carries two parallel rows of circular condensers.
import {Frame} from './mesh.js'
import {M,pi,rng,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {pair} from './eastHomeParts.js'
import {pots} from './garden.js'
import {slider,pool,bistro} from './eastEverettParts.js'
import {deck,cabana} from './eastEverett535Plan.js'
import {slats} from './eastEverett535Gate.js'
const h=pi*.5,m=M.METAL,black=0x403b38,club=0xe3d7bb,tile=0xc5b6a1
const off=0xe6e0cd,cyan=0x309da4,teal=0x1d8996,iron=0x5c5e59

export function miaPavilion(b,r,l,g){
 if(g)return
 const f=new Frame(b)
 const [x,X,z,Z]=cabana,w=X-x,d=Z-z,a=x+w*.5,v=z+d*.5
 f.box(a,3.133,v,w,3.251,d,club,M.STUCCO,15)
 f.box(a,4.679,v,w+.589,.208,d+.62,off,M.CONCRETE)
 f.box(x+.098,3.117,v,.23,3.618,d+.736,club,M.STUCCO,31)
 for(let s of pair){
  const q=f.sub(a,s===1?Z:z,s===1?0:pi)
  slider(q,l,3.045,deck+.046,4.311,4,1055+s,off,2.154,true)
  q.box(0,4.396,.245,3.462,.124,.693,off,M.STUCCO,61)
 }
 const p=f.sub(X,v,-h)
 for(let i of [-1,0,1]){
  const u=i*4.955
  slider(p.sub(u,0),l,3.221,deck+.343,4.302,3,784+i,off,1.735)
  p.box(u,4.413,.147,3.77,.126,.423,off,M.STUCCO,61)
  for(let s of pair)p.box(u+s*1.922,3.67,.1,.145,.451,.186,black,m)
 }
 for(let i=0;i<7;i++)for(let s of pair){
  const q=f.sub(a+s*.941,v+2.022*(i-3),0,4.791)
  q.pole(0,0,0,.755,.801,0x716e67,m,.805,l?14:8)
  q.pole(0,0,.751,.097,.816,black,m,.813,l?14:8)
  if(l===2){
   q.pole(0,0,.848,.052,.172,0xa29e91,m,.158)
   for(let j=0;j<6;j++)q.sub(0,0,j*pi/3).box(.409,.864,.039,.615,.032,.188,0x756f62,m)
  }
 }
}
function paving(f){
 const ext=(x,X,z,Z,b=deck)=>f.box((x+X)*.5,b*.5,(z+Z)*.5,X-x,b,Z-z,tile,M.TRAVERTINE,31)
 // Four strips around a real opening, so the water remains visible at
 // shallow angles from both the courtyard and the upper balconies.
 ext(568.317,569.764,-352.339,-299.785)
 ext(569.764,575.302,-352.322,-338.681)
 ext(569.774,575.296,-327.742,-299.79)
 ext(575.306,582.325,-352.332,-301.635)
 ext(582.333,605.527,-352.337,-344.145)
 ext(605.563,611.693,-352.317,-301.892,deck-.046)
 ext(582.266,589.265,-304.781,-301.847,deck+.007)
}
function parasol(f,l){
 f.pole(0,0,.014,.087,.327,black,m,.313,12)
 f.pole(0,0,.079,2.61,.027,0xd4cbbb,m)
 const n=8,A=f.p(0,2.672,0)
 for(let i=0;i<n;i++){
  const q=f.sub(0,0,i*pi/4)
  const x=1.397,s=.577,B=q.p(x,2.181,s),C=q.p(x,2.181,-s)
  f.b.tri(A,B,C,i%2?cyan:teal,M.FABRIC)
  if(!l)continue
  q.pipe([0,2.627,0],[x,2.16,s],.013,off,m)
  q.pipe([0,1.963,0],[.623,2.421,.258],.011,off,m)
 }
}
function chaise(q,l){
 q.box(0,.356,.278,.704,.113,1.434,cyan,M.FABRIC)
 q.beam([0,.361,-.435],[0,.907,-.941],.114,.709,teal,M.FABRIC)
 for(let s of pair){
  q.box(s*.347,.276,.011,.039,.063,1.983,black,m)
  q.box(s*.352,.488,-.172,.054,.063,.688,black,m)
  q.box(s*.347,.251,.183,.039,.502,.046,black,m,15)
  for(let v of [-.869,.791])q.box(s*.347,.158,v,.032,.316,.043,black,m,15)
  if(l)q.beam([s*.341,.319,-.486],[s*.341,.882,-.987],.046,.037,black,m)
 }
}
function wicker(q,l){
 q.box(0,.377,0,.833,.172,.769,teal,M.FABRIC)
 q.box(0,.671,-.356,.856,.479,.138,cyan,M.FABRIC)
 for(let s of pair){
  q.box(.421*s,.343,-.047,.092,.483,.761,iron,M.FABRIC)
  q.box(.413*s,.118,.235,.047,.236,.067,black,m)
 }
 if(l){
  const t=q.sub(.114,-.257,.203)
  t.box(0,.69,0,.431,.338,.144,0x5a9f94,M.FABRIC)
  for(let j=-3;j<=3;j++)t.front(j*.056,.69,.076,.014,.31,0xcce6d3,M.FABRIC)
 }
}
function barbecue(f,l){
 const p=f.sub(574.323,-349.137,0,deck),R=rng(334)
 p.box(0,.504,0,5.393,1.005,.929,0x816450,M.BRICK,15)
 p.box(0,1.051,0,5.548,.102,1.011,0xb8afa1,M.STONE,31)
 for(let s of pair){
  const q=p.sub(1.49*s,0)
  q.box(0,1.232,0,1.641,.366,.907,0xa3a29b,M.CHROME)
  q.beam([-0,.98,.363],[0,1.567,-.279],.238,1.628,0xb1b1ac,M.CHROME)
  q.box(0,1.237,.521,1.471,.043,.055,iron,m)
  for(let i of [-1,0,1])q.pole(i*.466,.526,.851,.103,.062,black,m)
  for(let t of pair){
   q.box(t*.409,.466,.472,.761,.732,.063,0xaca89d,M.CHROME,31)
   q.box(t*.412,.741,.546,.371,.056,.066,iron,m,31)
  }
 }
 if(l){
  sign(p,0,.652,.484,.481,.147,'mia',off,'Sans',448,1.035)
  sign(p,0,.469,.485,.774,.07,'BBQ GUIDELINES',off,'Sans',668,1.155)
  for(let j=0;j<6;j++)p.front(0,.373-j*.047,.483,R.b(.398,.726),.011,off,M.MATTE)
 }
}
export function poolCourt(f,l){
 paving(f)
 pool(f.sub(572.532,-333.208,h,deck),l,10.939,5.523,0x269eaa,0x2e696d,off)
 slats(f.sub(586.744,-352.32,0,deck),l,37.312,1.897,32)
 slats(f.sub(568.388,-325.976,-h,deck),l,52.436,1.893,48)
 slats(f.sub(611.571,-326.936,h,deck),l,50.812,1.969,32)
 slats(f.sub(608.327,-352.297,0,deck),l,6.438,1.854,655)
 slats(f.sub(608.654,-301.881,pi,deck),l,6.088,1.816,634)
 for(let [x,z]of [[578.722,-336.126],[578.627,-330.653],[573.966,-345.96],[580.267,-347.091],[577.66,-309.851]])parasol(f.sub(x,z,.233,deck),l)
 for(let i=0;i<7;i++)chaise(f.sub(578.082,-329.326-i*1.183,h+.022*i,deck),l)
 for(let i=0;i<4;i++)chaise(f.sub(570.451+i*1.141,-340.646,.037,deck),l)
 barbecue(f,l)
 const fire=f.sub(577.742,-312.707,0,deck)
 fire.box(0,.323,0,1.782,.632,1.675,iron,M.STUCCO,31)
 fire.flat(0,.648,0,1.479,1.399,black,M.PEBBLE)
 for(let i=0;i<4;i++){
  const a=i*h
  wicker(fire.sub(-sin(a)*1.918,cos(a)*1.918,a+pi),l)
 }
 if(!l)return
 for(let [x,z]of [[580.81,-325.083],[581.217,-343.562],[570.216,-343.482],[575.169,-305.901],[578.04,-305.503]])pots(f,x,z,rng(x*62),l,1.382,0xff9154,deck)
 for(let [x,z]of [[578.994,-346.549],[573.213,-345.352],[578.112,-309.72]]){
  bistro(f.sub(x,z,0,deck),l,0xb77745,iron,.762,.619)
  for(let s of pair)wicker(f.sub(x+s*.996,z,h*s,deck),l)
 }
}
