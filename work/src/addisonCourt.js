// The low, flat walks between classrooms are visible as separate roof
// planes in the height survey. The last of these faces the ball field.
import {M,pi,rng,sin,cos,clamp} from './palette.js'
import {Frame,segment} from './mesh.js'
import {seatRow} from './benches.js'
import {bush,tuft} from './garden.js'
import {terrace} from './addisonWings.js'
import {cream,ivory,sand} from './addisonFacade.js'
import {flight} from './siteSteps.js'

const ash=0xb6af9d,sage=0x858578,iron=0x766f5f
export const patio=.166,play=.154
const shade=[
 // Ends of the centreline, span across it, top height, bays, pier side.
 [724.54,730.66,728.91,730.66,3.712,2.955,2,1],
 [741.251,731.04,748.978,731.04,4.669,2.924,3,1],
 [743.13,733.375,743.13,753.216,3.734,2.874,6,-1],
 [739.39,755.356,752.385,755.356,4.279,2.951,4,1],
 [752.133,735.395,784.02,735.395,3.822,3.063,9,1],
 [783.824,732.696,790.36,732.696,9.219,3.044,2,1],
 [750.223,737.073,750.223,753.21,3.824,2.923,5,1],
 [769.383,737.249,769.383,752.692,3.679,2.881,5,-1],
 [788.574,737.326,788.574,749.398,3.582,2.947,4,1],
 [771.181,750.891,811.667,750.891,3.053,2.894,12,-1],
 [783.878,725.97,791.02,725.97,4.202,2.969,2,-1],
 [769.502,767.298,805.771,767.298,4.272,3.818,11,1]
]

// Piers flank the three stairs, leaving each full stair width clear.
const colonnade=[769.157,772.526,775.624,778.651,781.397,784.655,787.907,791.137,794.378,797.988,801.331,804.596]
function cloister(b,l,g){
 for(const [x,z,X,Z,d,H,n,s]of shade){
  const p=segment(b,x,z,X,Z),W=p.len
  const raised=H>3.6,t=s*(d/2-.582),r=raised?.213:.136
  const base=raised?terrace:patio
  for(let j=0;j<=n;j++){
   const u=raised?colonnade[j]-p.x:(j/n-.5)*(W-.818)
   if(g){g.rect(p,u,t,.1,.1,r-.035);continue}
   p.pole(u,t,base,H-base-.16,r,cream,M.STUCCO,r,l?11:6)
   if(l){
    p.pole(u,t,H-.391,.103,r+.038,sand,M.STUCCO,r+.021,8)
    p.box(u,H-.236,0,.131,.166,d-.021,sage,M.METAL,47)
   }
  }
  if(g)continue
  p.box(0,H-.109,0,W,.218,d,ash,M.METAL,47)
  p.flat(0,H,0,W,d,0xd4cdbc,M.CONCRETE)
  p.box(0,H-.289,t,W,.181,.19,sage,M.METAL,47)
  if(l){
   p.box(0,H-.095,s*d/2,W+.133,.219,.113,sage,M.METAL,47)
   for(let j=0;j<n;j++){
    const u=((j+.5)/n-.5)*(W-.818)
    p.box(u,H-.26,-s*.316,raised?1.262:.792,.119,.223,ivory,M.GLOW,47)
   }
  }
  if(l===2)for(let u=-W/2+.097;u<W/2;u+=.23)
   p.box(u,H-.216,-.002,.045,.105,d-.115,0x908d71,M.METAL,47)
 }
}

const front=765.11,lip=769.013,left=767.75,right=805.283
const rampWidth=3.238,rampStart=765.552,rampEnd=811.036
const steps=[770.855,783.007,799.711].map(x=>flight(x,lip,0,2.381,0,3,.342,play,terrace))
const garden=[
 [left,769.609],[772.044,781.816],[784.198,798.52],[800.902,right]
]
function alongRamp(x){return terrace+(play-terrace)*clamp((x-right)/(rampEnd-right))}
export function terraceGrade(x,z){
 if(x>=left&&x<=right&&z>=front&&z<lip)return terrace
 if(x>=right&&x<=rampEnd&&z>=rampStart&&z<rampStart+rampWidth)return alongRamp(x)
 if(x>=left&&x<=right&&z>=lip&&z<=lip+1.027){
  for(const t of steps){const y=t.grade(x,z);if(y!=null)return y}
 }
 return null
}
function platform(b,l,g){
 const f=new Frame(b)
 if(g){
  g.rect(f,left,(front+lip)/2,.094,lip-front)
  for(const z of [rampStart,rampStart+rampWidth])g.rect(f,(rampEnd+right)/2,z,rampEnd-right,.078)
 }else{
  f.box((left+right)*.5,(terrace+.035)/2,(front+lip)/2,right-left,terrace-.035,lip-front,0xc4bdad,M.CONCRETE,31)
  const Q=(x,z)=>[x,alongRamp(x),z]
  const B=rampStart+rampWidth
  b.quad(Q(right,B),Q(rampEnd,B),Q(rampEnd,rampStart),Q(right,rampStart),0xb9b5a4,M.AGGREGATE)
  // Low curb on each exposed side, with a steel grip rail on the slope.
  for(const z of [rampStart,B]){
   b.quad(Q(right,z),Q(rampEnd,z),[rampEnd,.106,z],[right,.106,z],ash,M.CONCRETE)
   f.beam([right,terrace+.047,z],[rampEnd,play+.047,z],.107,.131,ash,M.CONCRETE)
   f.pipe([right,terrace+.967,z],[rampEnd,play+.967,z],.035,iron,M.METAL,.036,7)
   for(let j=0;j<=3;j++){
    const u=right+(rampEnd-right)*j/3
    f.pole(u,z,alongRamp(u),.957,.032,iron,M.METAL,.032,7)
   }
  }
  if(l)for(let i=1;i<=16;i++)
   f.flat(left+(right-left)*i/17,terrace+.003,(lip+front)/2,.013,lip-front,0x756d5c,M.MATTE)
 }
 for(const t of steps){
  if(g){t.walls(g);continue}
  t.draw(b,l,0xbdb9ac,iron,false)
  for(let j=0;j<3;j++)f.flat(t.x,terrace-(terrace-play)*j/3+.007,t.z+.268+j*.342,t.w-.224,.087,0xeeb846,M.WHITELINE)
 }
 const rnd=rng(5481)
 for(const [a,A] of garden){
  const x=(a+A)*.5,w=A-a,z=lip+.432
  if(g){g.rect(f,x,z,w,.879,.026);continue}
  f.box(x,.349,z,w,.477,.868,sand,M.CONCRETE,31)
  f.flat(x,.594,z,w-.217,.65,0x725134,M.SOIL)
  for(let j=0;j<Math.floor(w*1.47);j++){
   const u=a+.46+j*.672
   if(j%2)bush(f,u,.59,z,.514,rnd.b(.504,.826),rnd.pick([0x63782b,0x56652f]),rnd,l,0x977c5f)
   else tuft(f,u,.52,z,.871,.832,0x768345,rnd)
  }
 }
}
const seats=[
 [775.548,746.802,pi],[782.546,746.802,pi],[775.165,737.968,0],[782.364,737.968,0]
]
function court(b,l,g){
 const f=new Frame(b)
 const cx=779.014,cz=742.188
 if(g)g.rect(f,cx,cz,2.24,2.24,.166)
 else{
  const r=rng(7211)
  const q=f.sub(cx,cz)
  q.pole(0,0,patio,.368,1.502,0xc0b49d,M.AGGREGATE,1.516,26)
  q.pole(0,0,patio+.369,.032,1.354,0x6e5441,M.SOIL,1.348,26)
  for(let j=0;j<12;j++){
   const t=j*pi/6,x=cos(t),z=sin(t)
   bush(q,x,.537,z,.365,r.b(.278,.421),r.pick([0x7a8235,0x546128]),r,l,j%3?0:0xbe7b52)
  }
  for(let s of [-1,1]){
   const p=f.sub(cx,cz+2.775*s)
   p.flat(0,patio+.008,0,14.446,.122,0xb78c6a,M.TILE)
   p.flat(s*3.796,patio+.009,-2.775*s,.126,5.427,0xbb8c70,M.TILE)
  }
 }
 for(const [x,z,a]of seats){
  const q=new Frame(b,x,z,a,patio)
  if(g){
   seatRow(g,q,'Addison Elementary School')
   g.rect(q,0,.001,2.12,.459,.032)
   continue
  }
  for(const s of [-1,1]){
   q.box(s*.817,.191,0,.199,.382,.417,sand,M.CONCRETE,13)
   if(l)q.box(s*.817,.382,0,.131,.063,.455,iron,M.METAL)
  }
  for(let t=-2;t<=2;t++)q.box(0,.436,t*.095,2.143,.058,.086,l&&t%2?0xa96f3e:0x975b32,M.PLANK,31)
 }
}
export function gardenWalks(b,r,l,g=null){
 cloister(b,l,g)
 platform(b,l,g)
 court(b,l,g)
}
export function gardenWalls(g){gardenWalks(null,null,0,g)}
