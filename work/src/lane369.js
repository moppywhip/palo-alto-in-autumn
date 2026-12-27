import {Frame} from './mesh.js'
import {pi,TAU,sin,abs,round,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper,door,tiles,blade} from './millwork.js'
import {glass} from './display.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lantern} from './laneDetails.js'

// A single 1931 restaurant building occupies the small recess between
// the two offices. The paved return goes behind the pitched front wall.
// The former wine bar closed in 2024. A new occupant is unconfirmed.
const cream=0xe9e2ce,tile=0x94442e,pale=0xf2ede2,matte=0x282821,
 cedar=0x705337,plum=0xb82c76,chalk=0xcec9bc

function vine(q,l){
 let R=rng(369)
 if(!l)return
 for(let j=0;j<4;j++){
  let p=[.088,.18,.166]
  for(let i=0;i<6;i++){
   let t=i/5,x=.101+.497*t+R.b(-.239,.233),y=.469+t*3.207
   if(j>1)x+=t*(i>3?1.452:.727)
   let v=[x,y,.183+R.b(.047,.37)]
   q.pipe(p,v,.035,0x524534,M.BARK,.033,5)
   if(j<3){
    bush(q,x,y-.31,v[2],R.b(.34,.673),R.b(.479,.88),R.pick([0x3c5226,0x365439,0x667035]),R,l,R.pick([plum,0xe52e79,0x993256]))
    if(l===2)for(let t=0;t<4;t++)q.b.spray(q.p(x+R.b(-.35,.38),y+R.b(-.17,.287),v[2]+R.b(.14,.35)),R.b(-1.073,1.146),-.261,.226,.239,R.b(-.817,.629),R.pick([plum,0x9e1d68,0xe064a5]),M.FLOWER,[0,.545,.816])
   }
   p=v
  }
 }
}
// Broad blade-like leaves growing from the narrow sidewalk bed.
function bird(q,l,R){
 if(!l)return
 for(let j=0;j<12;j++){
  const a=j*2.4,r=j%3?R.b(.394,.888):R.b(.291,.667),t=j%3?R.b(.968,1.857):R.b(2.267,3.327)
  const v=q.sub(0,0,a)
  v.pipe([0,.188,.04],[0,t,r],.023,0x434f24,M.BARK,.015,5)
  let c=R.pick([0x46612d,0x4a613a,0x607746,0x58682a]),len=R.b(.722,1.054)
  let p=(i,x=0)=>v.p(x*sin(pi*i),t+len*(i-.39*i*i)-abs(x)*.4,r+i*len*.579)
  for(let i=0;i<5;i++)for(let s of [-1,1]){
   let X=s*.169
   if(i===0)v.b.tri(p(0),p(1/5,X),p(1/5),c,M.FABRIC)
   else if(i===4)v.b.tri(p(i/5),p(i/5,X),p(1),c,M.FABRIC)
   else v.b.quad(p(i/5),p(i/5,X),p((i+1)/5,X),p((i+1)/5),tint(c,s===1?1:.784),M.FABRIC)
  }
 }
}
function casement(q,l,w,h,b,n){
 const y=b+h/2
 q.box(0,y,.012,w+.123,h+.133,.179,matte,M.PLANK)
 q.front(0,y,.108,w,h,0x736b60,M.BLINDS)
 glass(q,0,w,b,b+h,.136,.712)
 for(let j=0;j<=n;j++)q.box(w*(j/n-.5),y,.158,j===0||j===n?.057:.031,h+.042,.081,matte,M.PLANK)
 for(let j=0;j<5;j++)q.box(0,b+j*h/4,.172,w+.072,j===4||j===0?.061:.033,.06,matte,M.PLANK)
 q.box(0,b-.111,.104,w+.249,.148,.256,chalk,M.STUCCO)
}
function grate(q,l,w,h){
 for(let y of [.274,h])q.box(0,y,0,w,.045,.061,iron,M.METAL)
 let n=round(w/.157)
 for(let i=0;i<=n;i++){
  let x=w*(i/n-.5)
  q.box(x,h*.5+.133,0,.029,h-.141,.028,iron,M.METAL)
  if(l===2&&i%2)q.ring(x,h-.159,.002,.134,.104,.017,iron,M.METAL,9,0,TAU)
 }
 for(let s of [-1,1])q.box(w*.5*s,.638,0,.065,1.126,.067,iron,M.METAL)
}
function oldRestaurant(b,r,l){
 let q=new Frame(b,294.607,-154.446,-.019)
 q.box(.004,.098,.652,10.867,.106,2.701,0xc7beac,M.CONCRETE)
 q.box(-1.821,.103,.428,6.824,.133,.86,0x6e573a,M.SOIL)
 q.box(5.581,.079,-5.297,1.375,.137,13.779,0xa9a29c,M.CONCRETE)
 q.box(-5.829,.078,-5.424,1.642,.13,14.511,0xd2c9b6,M.CONCRETE)
 q.box(0,1.505,-7.159,9.888,2.942,9.027,cream,M.STUCCO)
 q.box(0,3.044,-7.161,9.999,.167,9.18,0xa5a19b,M.GRAVEL)
 q.box(2.099,1.426,-11.141,5.663,2.746,1.989,0xdcd8ce,M.STUCCO)
 q.box(2.102,2.964,-11.197,5.729,.216,2.036,0xa79178,M.GRAVEL)
 let f=q.sub(-1.989,0)
 let w=4.566,h=3.104,rise=.994
 f.box(0,1.548,-1.626,w,3.058,3.218,pale,M.STUCCO)
 b.tri(f.p(-w/2,h-.032,0),f.p(w/2,h-.032,0),f.p(0,h+rise-.033,0),pale,M.STUCCO)
 for(let s of [-1,1]){
  let a=f.sub(0,-1.602,-s*pi/2)
  tiles(a,0,h-.034,0,3.465,w*.5+.11,rise+.061,tile,l)
  f.pipe([s*(w*.5+.105),h-.024,.126],[0,h+rise+.059,.126],.106,tile,M.STUCCO,.113,7)
  if(l)for(let j=0;j<8;j++){
   let x=j*.291+.094,y=h+rise+.038-x*rise/(w*.5)
   f.pipe([x*s,y,.134],[(x+.275)*s,y-.132,.134],.119,j%2?tile:0xad582e,M.STUCCO,.106,8)
  }
 }
 f.pipe([0,h+rise+.041,.197],[0,h+rise+.053,-3.364],.096,0xaf5837,M.STUCCO,.081,8)
 casement(f,l,1.882,1.599,.752,5)
 f.box(0,2.956,.059,1.351,.437,.123,0x625148,M.PLANK)
 sign(f,0,2.971,.14,.984,.317,'369',paper,'Fraunces',594,8)
 grate(f.sub(0,.253),l,2.194,1.042)
 let v=q.sub(2.663,-.11)
 v.box(-1.443,1.32,-1.43,1.937,2.553,2.874,cream,M.STUCCO)
 casement(v.sub(-1.456,.031),l,1.038,1.469,.798,3)
 v.box(1.936,1.301,-1.425,.801,2.537,2.875,cream,M.STUCCO)
 let e=v.sub(.546,0)
 arcade(e,2.021,.124,1.905,.522,2.679,.356,l,cream,true)
 v.box(0,2.662,-1.388,4.919,.145,2.982,cream,M.STUCCO)
 tiles(v,0,2.762,-2.614,4.846,2.929,1.197,tile,l)
 v.box(0,2.895,-2.487,4.928,1.813,.251,0xd6c8aa,M.STUCCO)
 v.box(0,3.915,-2.615,4.962,.114,.115,0xa64c33,M.STUCCO)
 door(e,0,-2.232,1.419,2.184,matte,l,'',false,23,false,1.376)
 e.box(0,.171,-1.109,2.017,.121,2.531,0xab6946,M.BRICKWALK)
 if(l){
  lantern(e,0,2.002,-1.216,l,.541,iron)
  for(let s of [-1,1])grate(e.sub(.544*s,-.30),l,.933,1.136)
  let p=q.sub(5.024,-5.28,-pi/2)
  p.box(0,1.273,0,10.641,2.424,.18,0x82634a,M.PLANK)
  p.box(0,2.517,0,10.778,.143,.203,0x5c4834,M.PLANK)
  for(let j=0;j<6;j++)p.box((j-2.5)*2.068,1.323,.106,.094,2.577,.097,cedar,M.PLANK)
  let a=q.sub(-5.275,-3.417,pi/2)
  a.box(0,.981,0,6.861,1.708,.157,cream,M.STUCCO)
  a.box(0,1.854,.036,6.935,.169,.215,0xa79178,M.STUCCO)
  q.box(-4.754,.922,-.191,1.237,1.603,.416,cream,M.STUCCO)
  q.box(-4.714,1.708,-.161,1.283,.117,.507,0xa79178,M.STUCCO)
  q.box(-4.714,1.929,-5.096,1.053,2.209,4.527,cream,M.STUCCO)
  q.box(-4.626,2.85,-5.076,1.416,.388,4.608,0xc1ab89,M.PLANK)
  for(let i=0;i<3;i++)q.pole(.733+i*.249,-4.333-i*.674,3.07,.832,.116,0x908c87,M.METAL)
  let R=rng(14291)
  q.box(-1.65,.174,.377,6.417,.071,.692,0x685139,M.SOIL)
  bird(q.sub(-3.986,.456),l,R)
  for(let j=0;j<16;j++){
   let x=-4.359+j*.37
   tuft(q,x,.21,.565,.619,R.b(.404,.798),R.pick([0x516037,0x68762f,0x55694e]),R)
  }
  vine(q.sub(.207,.163),l)
  pots(q,4.416,.305,R,l,.965,0xb23157)
 }
}
export const formerBar={57604:oldRestaurant}
export function lytton369Barriers(g,r){
 if(r[0]!==57604)return false
 let q=new Frame(null,294.607,-154.446,-.019)
 g.rect(q,0,-5.823,10.651,11.725)
 g.rect(q,2.113,-11.75,5.728,.914)
 g.rect(q,-1.643,.388,6.608,.711)
 g.disc(299.015,-154.221,.34)
 return true
}
