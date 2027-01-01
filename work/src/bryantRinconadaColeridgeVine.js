// 300 Coleridge. The cross-gabled wings have different pitches
// despite sharing the same ridge height. The garage faces Bryant.
import {M,cos,sin,rng,tint} from './palette.js'
import {E,N,S,W,both,gableZ,gableX} from './bryantNeighborsRoof.js'
import {lights,entry,number,garage,porchLight,drain} from './bryantNeighborsTrim.js'
import {row,loam,strip,slab,ribbon,stoop} from './bryantNeighborsYard.js'
import {drive,verge} from './bryantRinconadaColeridge.js'
import {property} from './bryantRinconadaYard.js'
import {cluster} from './understory.js'
import {bush} from './garden.js'
import {cart} from './eastHomeParts.js'

const chalk=0xf0e4ce,trim=0xdacab1,tile=0xac6646,sand=0xb6a794,olive=0x596c31
const paint={color:chalk,trim,roof:tile,finish:M.TILE,gutter:0x977458}
const sideDoor=1592.51
const sideHouse=[184.128,1589.386,184.128,1595.753,193.426,1595.753,193.426,1590.933,
 190.557,1590.933,190.557,1589.386]
function curbside(f,l){
 // A few tied sacks leaning against the low green screen at
 // the right of the gate on the January collection day.
 const R=rng(310454)
 for(const [x,z,r]of [[180.764,1594.752,.318],[180.286,1594.947,.292],[179.793,1594.812,.297]]){
  const q=f.sub(x,z,R.b(-.353,.198))
  q.ball(0,.143+r,0,r,0x383634,M.MATTE,r*1.166,r*.927,l?8:5)
  q.pole(0,0,.146+r*1.617,r*.773,r*.732,0x41403a,M.MATTE,.036,7)
  if(!l)continue
  q.box(0,.147+2.314*r,0,.117,.037,.081,0x797261,M.FABRIC)
  q.pole(0,0,.152+2.347*r,.091,.039,0x343434,M.MATTE,.082,5,true)
  for(const s of both)q.pipe([0,.14+2.245*r,0],[s*.143,.14+1.487*r,-.176],.018,
   0x534d41,M.MATTE,.026,4,false)
 }
 cart(f.sub(182.317,1594.934,W+.136),l,0x3e6041,.974)
}
export const vineGarage=property({
 id:50817,extent:[178.854,1589.276,193.491,1596.431],plan:sideHouse,top:2.548,siding:paint,
 grounds:[
  strip(178.922,1589.429,193.439,1596.396,loam,M.SOIL,.115),
  drive(true,184.233,sideDoor,4.338,sand,M.AGGREGATE),
  slab([180.124,1590.371,181.568,1589.676,184.232,1589.676,184.232,1595.212,
   181.723,1595.239,180.221,1594.619],0xb2a28b,M.AGGREGATE,.147)
 ],
 posts:[[180.594,1594.847,.413],[179.809,1594.868,.317],[182.304,1594.934,.362]],
 build(f,l){
  gableX(f,l,{...paint,spring:2.471,inset:.179},183.831,1589.197,193.696,1595.853,
   2.476,3.841,184.128,193.426)
  const q=f.sub(184.122,sideDoor,W)
  garage(q,l,4.768,2.099,0xe8d8bf,trim,0,true)
  q.box(0,2.411,.172,5.406,.146,.317,0xc5a888,M.PLANK)
  drain(q,l,-2.906,2.424,trim)
  if(l)for(const x of [184.679,185.784,186.881,187.976,189.072,190.314])
   f.box(x,2.352,1589.301,.102,.124,.407,0xbd9e7a,M.PLANK)
  lights(f.sub(187.711,1589.381,N),l,0,1.549,1.898,1.088,2,3,trim)
  curbside(f,l)
 }
})

// The forked plant has narrow burgundy swords clustered at the
// tips of the stems above the wall. Each crown has its own axis.
function swords(f,l){
 const R=rng(28401),wood=0x6e5241
 for(const [x,z,h,a]of [[180.72,1587.013,2.469,.516],[180.89,1585.33,2.717,-.286],[181.235,1583.456,3.468,.198]]){
  const foot=[x,.123,z],joint=[x-.169,h*.548,z+a*.324],end=[x-.029,h,z+a]
  f.pipe(foot,joint,.105,wood,M.BARK,.084,7,false)
  f.pipe(joint,end,.084,wood,M.BARK,.061,7,false)
  const n=l===2?47:l?24:13
  for(let i=0;i<n;i++){
   const angle=i*2.399,b=R.b(-.057,.093)+i/n
   const r=.333+.543*sin(b*2.483),y=1.117-1.839*b
   const w=R.b(.046,.078),c=R.pick([0x744838,0x6d3431,0x663a37,0x924b3a,0x664336])
   const q=f.sub(end[0],end[2],angle,h)
   const base=q.p(0,.014,0),peak=q.p(r,y,0),mid=q.p(r*.491,y*.61+.188,0)
   for(const s of both){
    const side=q.p(r*.496,y*.61+.14,s*w)
    f.b.quad(base,mid,peak,side,s>0?c:tint(c,.747),M.LEAF)
   }
  }
 }
}
const plan=[182.777,1562.463,182.777,1568.923,186.049,1568.923,186.049,1577.864,
 194.534,1577.864,194.534,1570.323,195.979,1570.323,195.979,1562.463]
const eave=3.777,ridge=5.024
function rooflines(f,l){
 gableX(f,l,{...paint,spring:3.728,inset:.284},182.531,1562.123,196.248,1569.223,
  eave,ridge,182.777,195.979)
 gableZ(f,l,{...paint,spring:3.086,inset:.271},185.78,1565.254,194.847,1578.176,
  3.083,4.997,null,1577.864)
 const q=f.sub(186.035,1573.197,W)
 for(const u of [-2.515,-.577,2.214]){
  lights(q,l,u,1.837,.961,1.344,2,2,trim)
  q.box(u,2.574,.048,1.117,.108,.135,0xdfd3bd,M.STUCCO)
 }
 for(const u of [-1.632,1.683]){
  lights(f.sub(194.542,1574.34,E),l,u,1.839,1.132,1.368,2,2,trim)
 }
 const rear=f.sub(190.315,1577.872)
 for(const u of [-2.827,2.796])lights(rear,l,u,1.784,1.212,1.341,2,2,trim)
 entry(rear,l,.251,0x704f3c,trim,.931,2.143,2)
 const west=f.sub(182.769,1565.699,W)
 lights(west,l,.39,1.821,1.591,2.049,2,4,trim)
 for(const s of both)west.box(.39+s*.548,1.101,.195,.049,1.007,.051,0xa4997c,M.IRON)
 for(const h of [.773,1.458])west.box(.39,h,.195,1.71,.047,.064,0x8f8266,M.IRON)
 for(let j=-4;j<=4;j++)west.box(.39+j*.185,1.105,.189,.021,.67,.023,0x85765b,M.IRON)
 lights(f.sub(184.329,1568.935),l,0,2.079,1.297,1.507,2,2,trim)
 for(const z of [1569.477,1575.698])drain(f.sub(186.04,z,W),l,0,3.054,0xa59484)
 if(l)for(let i=0;i<14;i++)q.box(i*.581-3.528,2.928,.15,.089,.119,.282,0xba966f,M.PLANK)
}
// Leafy swags over the cap thin out into reddish runners down
// the masonry where the older vine has lost its leaves.
function vineWall(f,l){
 const q=f.sub(179.749,1578.911,W),R=rng(51201)
 for(let i=0;i<39;i++){
  const u=-9.936+i*.521
  const h=R.b(1.161,1.648),c=R.pick([0x926033,0x996329,0x987027,0x75442c])
  const x=u+R.b(-.18,.189),X=u+R.b(-.276,.274)
  q.pipe([x,R.b(.231,.614),.194],[u,h,.183],.021,0x694028,M.BARK,.016,5,false)
  q.pipe([u,h,.184],[X,1.873,.151],.016,0x805132,M.BARK,.01,5,false)
  if(!l)continue
  for(let j=0;j<(l===2?7:4);j++){
   const y=1.694-j*R.b(.142,.182),s=R.b(.814,1.151)
   q.b.spray(q.p(X+R.b(-.194,.19),y,R.b(.214,.267)),q.a+R.b(-.307,.259),R.b(-.167,.14),
    .976*s,.735*s,R.b(-1.712,1.678),j>2?tint(c,.873):c,M.SHRUB,[-1,.047,0],.957,(i+j)%2)
  }
  q.b.spray(q.p(u,1.848,-.03),q.a,-1.502,.81,.676,.079,tint(c,1.15),M.SHRUB,[0,1,0],1,i%2)
 }
}

const door=191.055,porch=1562.443,gate=191.449
function entrance(f,l){
 const q=f.sub(door,porch,N),clay=0x9d6244
 entry(q,l,.746,0x65412f,trim,1.056,2.154)
 // Slightly raised flattened arch in stucco above the darker door.
 for(const s of both){
  q.box(s*.713,1.776,.213,.236,2.291,.412,0xe8dac1,M.STUCCO)
  q.box(s*.736,2.956,.199,.323,.194,.467,0xefe2cd,M.STUCCO)
  q.box(s*1.041,1.052,.677,.051,.717,.053,0x423c31,M.IRON)
  q.box(s*1.041,.59,3.003,.051,.869,.053,0x423c31,M.IRON)
  q.beam([s*1.041,1.411,.677],[s*1.041,1.411,1.406],.061,.064,0x423c31,M.IRON)
  q.beam([s*1.041,1.411,1.406],[s*1.041,1.024,3.003],.061,.064,0x423c31,M.IRON)
 }
 const n=l?14:7
 for(let i=0;i<n;i++){
  const y=u=>2.986+.327*(1-u*u)
  const a=2*i/n-1,b=2*(i+1)/n-1
  const x=a*.883,X=b*.883
  q.b.quad(q.p(x,2.954,.386),q.p(X,2.954,.386),q.p(X,y(b),.386),q.p(x,y(a),.386),0xe9dfc8,M.STUCCO)
  q.b.quad(q.p(x,y(a),.386),q.p(X,y(b),.386),q.p(X,y(b),.021),q.p(x,y(a),.021),chalk,M.STUCCO)
 }
 porchLight(q.sub(0,.375),l,0,3.082)
 for(const [x,w,h,y]of [[193.998,1.17,1.742,1.898],[189.074,1.131,1.825,1.888],[184.09,1.483,2.007,1.806]]){
  const u=door-x
  lights(q,l,u,y,w,h,2,3,trim)
  q.box(u,y+h/2+.141,.084,w+.286,.205,.158,0xdfd2bb,M.STUCCO)
 }
 for(const u of [-1.326,1.264])drain(q,l,u,3.702,0x624632)
 // A broad off-centre chimney steps inward above the eaves.
 f.box(186.214,1.908,1562.028,1.702,3.631,.927,chalk,M.STUCCO,31)
 f.box(186.214,4.521,1562.008,1.374,1.631,.791,chalk,M.STUCCO,31)
 f.box(186.214,5.355,1562.006,1.459,.109,.865,0xe0ceb3,M.STUCCO)
 f.box(186.214,5.612,1562.006,1.217,.436,.611,0x917f70,M.METAL)
 f.box(186.214,5.838,1562.006,1.331,.073,.731,clay,M.TILE)
 for(const x of [186.048,186.377])f.pole(x,1562.008,5.871,.121,.143,0x825338,M.TILE,.115,6,true)
}
function pickets(f,l,x,z,a,w){
 const q=f.sub(x,z,a),cedar=0xa27352
 q.box(0,.286,0,w,.116,.075,0x926447,M.PLANK)
 q.box(0,1.195,0,w,.116,.105,0x966343,M.PLANK)
 const n=Math.round(w/(l?.168:.267))
 for(let j=0;j<n;j++){
  const u=w*((j+.5)/n-.5)
  q.box(u,.693,.066,l?.089:.131,.923,.041,cedar,M.PLANK,15)
 }
 const t=Math.ceil(w/2.769)
 for(let j=0;j<=t;j++){
  const u=(w-.087)*(j/t-.5)
  q.box(u,.706,.025,.104,1.218,.127,0x85583e,M.PLANK)
  q.box(u,1.334,.025,.137,.069,.161,0x9b7050,M.PLANK)
 }
}

// The two low silvery crowns turn the corner of the picket fence.
// Most of the mass is near one clipping plane, with open forks below.
function clippedTree(f,l,x,z,h,r,seed){
 const q=f.sub(x,z),R=rng(seed)
 const limb=(a,b,d,D)=>q.pipe(a,b,d,0x665444,M.BARK,D,l===2?7:4,false)
 const leaves=(a,w,H,c)=>{
  const p=q.p(...a)
  if(q.b.growth)cluster(q.b,...p,w,H,c,2)
  else bush(q,...a,w,H,c,R,l)
 }
 const fork=[.077,1.169,-.012]
 limb([0,.114,0],[.051,.637,.021],.153,.122)
 limb([.051,.637,.021],fork,.122,.118)
 const n=7
 for(let j=0;j<n;j++){
  const a=j*6.283/n+R.b(-.181,.181),k=R.b(.51,.698)
  const pos=(d,y,b=0)=>[fork[0]+r*d*cos(a+b),y,fork[2]+r*d*sin(a+b)]
  const h1=h-R.b(.927,1.309)
  const A=pos(.26,h1-.348,.183),B=pos(k,h1+.338)
  limb(j%3?fork:[.061,.854,.011],A,.077,.048)
  limb(A,B,.048,.021)
  if(l)limb(A,pos(k-.144,h1+.372,.537),.039,.016)
  leaves(pos(k,h1),r*.425,h-h1,R.pick([0x72824e,0x6e7f47,0x798957,0x748353]))
 }
 leaves([.027,h-1.137,.018],r*.636,1.178,0x819158)
}

function gardenFence(f,l){
 pickets(f,l,185.176,1553.432,N,11.087)
 pickets(f,l,195.052,1553.445,N,5.733)
 pickets(f,l,179.667,1561.048,W,15.262)
 const q=f.sub(gate,1553.432,N)
 for(const s of both){
  q.box(s*.683,.874,.02,.136,1.527,.167,0x8f5c3f,M.PLANK)
  q.box(s*.683,1.683,.02,.196,.094,.218,0x956849,M.PLANK)
 }
 for(let j=-4;j<=4;j++){
  const y=1.403-.0037*j*j
  q.box(j*.131,.201+y/2,0,.129,y,.076,j%2?0x916244:0xa3714d,M.PLANK)
 }
 q.box(0,1.478,.056,1.211,.102,.079,0x925d40,M.PLANK)
 q.box(-.427,1.105,.097,.079,.182,.073,0x474032,M.IRON)
 q.box(0,1.18,.082,.448,.21,.049,0x765138,M.PLANK)
 number(q,l,0,1.176,'300',0xf2e2c2)
}

const grounds=[
 strip(178.942,1553.203,197.986,1589.338,loam,M.SOIL,.117),
 strip(179.994,1553.757,197.641,1566.668,0x7b8645,M.GRASS,.125),
 strip(179.115,1568.722,185.875,1589.311,0xa99475,M.GRAVEL,.126),
 strip(184.351,1577.823,197.799,1589.637,0x889042,M.GRASS,.127),
 strip(193.512,1589.511,198.088,1596.363,loam,M.SOIL,.118),
 strip(179.991,1561.459,181.884,1567.285,loam,M.SOIL,.129),
 strip(188.146,1588.228,189.062,1589.459,sand,M.STONE,.145),
 ribbon(1.466,[gate,1553.079,gate,1555.348,door,1559.258,door,1561.116],0xa28468,M.BRICKWALK,.15),
 ...stoop(door,porch,N,2.106,1.419,.746,2.016,.319,0xbe9c7f,M.BRICKWALK,.15),
 ...stoop(190.315,1577.872,S,1.586,.965,.251,1.249,.334,0xc7b199,M.STONE,.143),
 verge(true,1554.433,1589.917),
 verge(true,1595.114,1596.618),
 strip(179.898,1550.683,197.925,1551.673,loam,M.SOIL,.12),
 strip(189.763,1550.574,192.443,1551.712,0x937960,M.BRICKWALK,.144),
 strip(184.768,1550.654,186.036,1551.72,0xc3aa86,M.AGGREGATE,.145)
]
const beds=[
 ...row(176.525,1554.842,176.602,1563.462,14,.421,.366,0x536732),
 ...row(176.512,1563.818,176.729,1571.812,14,.404,.323,0x495725),
 ...row(176.753,1572.752,176.776,1589.328,29,.465,.342,0x4f542c),
 ...row(180.102,1551.103,184.506,1551.132,8,.398,.33,0x49592c),
 ...row(186.391,1551.137,189.313,1551.112,6,.333,.293,0x535832),
 ...row(179.716,1554.362,179.912,1563.755,14,.618,1.19,olive),
 ...row(179.987,1564.068,180.024,1568.6,7,.667,1.561,0x3a4f22),
 ...row(180.551,1553.654,190.212,1553.719,14,.495,.848,0x667334),
 ...row(192.733,1553.741,197.539,1553.691,8,.467,.642,0x4f6735),
 ...row(196.763,1561.685,197.213,1572.891,8,.618,1.619,0x47622b),
 ...row(184.033,1561.734,187.871,1561.587,6,.574,.736,0x617234),
 ...row(184.81,1571.267,184.985,1577.602,9,.591,.872,0x405a31),
 ...row(181.149,1570.724,181.009,1577.693,8,.459,.658,0x5c7037),
 ...row(190.367,1586.264,197.416,1587.113,6,.867,1.153,0x3d542d),
 [181.83,1567.669,.91,1.663,0x394815],[182.103,1563.235,.604,1.039,0x5d6337]
]
const fences=[
 [179.733,1568.683,179.759,1589.312,1.626,M.STUCCO,0xc4b494,.353],
 [179.758,1589.294,184.127,1589.271,1.664,M.STUCCO,0xc8b596,.282],
 [197.918,1561.782,197.89,1596.312,1.766,'cedar',0x805a43,.101],
 [193.467,1595.763,197.94,1595.762,1.763,'cedar',0x7d533b,.084],
 [179.647,1561.624,179.65,1569.176,1.259,'clipped',0x4b6129,.698]
]
export const vineHouse=property({
 id:51201,plan,extent:[178.797,1553.211,198.048,1589.335],siding:paint,grounds,beds,fences,
 top:[3.719,3.724,3.01,3.052,3.061,2.998,3.704,3.739],
 posts:[[181.994,1555.51,.155],[181.823,1560.271,.155],[180.721,1587.011,.197],[180.888,1585.331,.169],[181.233,1583.456,.178]],
 barriers(g){
  g.wall(179.649,1553.432,197.812,1553.432,.088)
  g.wall(179.667,1553.433,179.667,1568.672,.086)
 },
 build(f,l){
  rooflines(f,l)
  entrance(f,l)
  gardenFence(f,l)
  clippedTree(f,l,181.994,1555.51,3.227,2.242,1087)
  clippedTree(f,l,181.823,1560.271,3.297,1.892,2691)
  vineWall(f,l)
  swords(f,l)
 }
})
