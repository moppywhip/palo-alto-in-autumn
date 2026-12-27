import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {paint,specs} from './motors.js'
// The low deck of High / Alma North sits below the brick belt at the
// corner. Its dog-legged approach runs around to High beside 432.
const x=-123.443,X=-93.147,z=-131.169,Z=-87.831,H=2.966,L=.148
const upper=0xada79a,plaster=0xd5c9b5,plum=0x7338a1,red=0x964f3d,oak=0x626757,ironQ=0x545650
const end=-99.951,ramp=-117.437,top=-115.843
const outlines=[[x,z],[-98.482,z],[X,-125.575],[X,Z],[x,Z]]
const bays=[
 // Bay centre, spacing and levels. Reuse occupied ground stalls on
 // the roof terrace so that both decks share the pedestrian footprint.
 [-96.856,-122.693,2.598,11,0],
 [-106.05,-121.653,2.619,10,0],
 [-111.869,-121.657,2.62,10,pi]
]
const cars=[]
function stalls(fn){
 for(let [i,[cx,cz,s,n,a]] of bays.entries()){
  for(let j=0;j<n;j++){
   const q=new Frame(null,cx,cz+j*s,a)
   fn(q,i,j,s)
  }
 }
}
stalls((q,i,j,s)=>{
 const R=rng(872+37.549*j+15.219*i)
 if(R()>(i===0?.763:.611))return
 for(let y of [L,H]){
  if(y===H&&(R()>.431||i===0&&j===0))continue
  let a=q.sub(R.b(-.111,.107),R.b(-.081,.079),(R()>.583?pi:0)+R.b(-.031,.031))
  cars.push([a.x,a.z,a.a,R.pick([0,0,1,2,2,3,4,5,6,8,10,11]),R.pick(paint),y+.004])
 }
})
export const carsQ=()=>cars
function lower(q,l){
 q.b.poly([outlines.flat()],L,0x948779,M.CONCRETE)
 const V=(x,y,z)=>q.p(x,y,z)
 for(let j=0;j<4;j++){
  const m=outlines[j],n=outlines[j+1],a=segment(q.b,...m,...n)
  if(j===3)continue
  a.box(0,2.607,.004,a.len+.024,.685,.645,plaster,M.CONCRETE)
  a.box(0,3.368,0,a.len+.031,.946,.397,red,M.BRICK)
  a.box(0,3.905,0,a.len+.156,.193,.599,0xb6ab98,M.CONCRETE)
  const count=j===0?4:j===1?1:6
  for(let i=0;i<count;i++){
   let v=a.sub((i/count-.5)*a.len,-.108)
   v.box(0,1.232,0,.373,2.23,.387,plaster,M.CONCRETE)
   v.box(0,2.497,0,.998,1.021,.548,plaster,M.CONCRETE)
  }
  if(!l)continue
  const R=rng(147.815+j)
  if(j===2){
   for(let u of [-9.498,-5.124,2.089,10.683,13.332]){
    let p=a.sub(u,.053)
    p.box(0,.357,0,3.658,.491,.519,upper,M.CONCRETE)
    for(let i=-1;i<=1;i++)bush(p,1.136*i,.56,-.179,.684,R.b(.64,1.248),0x455c33,R,l,i===1?0xc95a36:0)
   }
  }else{
   a.box(0,.292,-.272,a.len-.113,.417,.772,upper,M.STONE)
   for(let k=0;k<a.len-1;k++)bush(a,k-(a.len-1)*.5,.416,-.677,.683,R.b(.845,1.792),0x658044,R,l)
  }
 }
 // Right ramp to upper deck. Both soffit and highway ramp carry a
 // threshold, with a reserved envelope beneath the inclined portion.
 for(let side of [-1,1]){
  const y=side>0?0:-.212
  q.b.quad(V(x,H+y,top),V(ramp,H+y,top),V(ramp,L+y,end),V(x,L+y,end),0x887f71,M.CONCRETE)
  let a=side>0?x:ramp
  q.beam([a,H+.469,top],[a,L+.469,end],.994,.138,upper,M.CONCRETE)
  q.beam([a,H+1.151,top],[a,L+1.151,end],.069,.076,ironQ,M.METAL)
  q.box(a,1.516,(top+end)/2,.095,2.824,end-top,0x79766e,M.CONCRETE)
 }
 q.box((x+ramp)/2,.329,end,ramp-x,.347,.345,upper,M.CONCRETE)
 for(let k=0;k<5;k++){
  const u=new Frame(q.b,-100.282,-123.86+k*6.889)
  u.box(-8.593,1.375,0,.358,2.724,.388,upper,M.CONCRETE)
  u.box(-16.066,2.486,0,1.191,.611,.451,upper,M.CONCRETE)
  u.box(-7.805,2.546,0,19.549,.474,.419,upper,M.CONCRETE)
  if(l)for(let x of [-15.541,-1.891]){
   u.box(x,2.467,.014,.394,.226,1.052,ironQ,M.METAL)
   u.box(x,2.337,.014,.353,.055,1.096,0xf8deae,M.GLOW)
  }
 }
}
function deck(b,l){
 const q=new Frame(b)
 const poly=[...outlines.flat(),x,end,ramp,end,ramp,top,x,top]
 b.poly([poly],H,0xb2aba2,M.CONCRETE)
 b.poly([poly],H-.253,0x8b8479,M.CONCRETE)
 q.box((x+ramp)/2,3.371,Z,ramp-x,.924,.367,0x9c917e,M.CONCRETE)
 q.box((ramp+X)/2,3.371,Z,X-ramp,.924,.367,0xa79e8f,M.CONCRETE)
 q.box((x+X)/2,2.727,Z,X-x,.469,.311,upper,M.CONCRETE)
 for(let side of [x,ramp]){
  q.box(side,3.433,(top+end)*.5,.155,1.09,end-top,0x867f71,M.CONCRETE)
  q.box(side,3.969,(top+end)*.5,.221,.061,end-top,plaster,M.CONCRETE)
 }
 if(!l)return
 stalls((p,i,j,s)=>{
  p.b=b
  for(let h of [H,L]){
   for(let sign of [-1,1])p.flat(0,h+.006,sign*s*.5,4.923,.061,paper,M.WHITELINE)
   p.box(2.021,h+.064,0,.181,.127,1.295,0xb1a392,M.CONCRETE)
  }
 })
 for(let x of [-107.14,-117.922]){
  for(let h of [H,L])q.flat(x,h+.008,-126.529,.057,5.73,paper,M.WHITELINE)
 }
 for(let j=0;j<5;j++){
  let a=q.sub((j-2)*3.773-108.931,-90.539)
  a.flat(0,L+.006,0,1.614,.051,gold,M.WHITELINE)
 }
}
function doorQ(q,l){
 q.box(-.028,3.087,-.952,6.613,1.113,2.376,plaster,M.STUCCO)
 q.box(-.003,2.526,-.019,6.601,.091,.188,0x443c38,M.METAL)
 q.box(-.102,2.454,.089,6.413,.071,.083,silver,M.METAL)
 q.box(0,2.789,.248,1.187,.28,.047,paper,M.METAL)
 sign(q,0,2.788,.28,1.114,.212,'CLEARANCE',iron,'Narrow',700,2)
 for(let s of [-1,1]){
  q.box(s*3.199,1.729,-2.19,.312,3.456,4.824,plaster,M.CONCRETE)
  let f=q.sub(s*2.984,-3.93,s*pi/2)
  f.box(0,1.348,0,5.076,2.536,.254,plaster,M.CONCRETE)
  if(l){
   f.box(.273,1.53,.211,.563,.567,.139,0x7f2f2b,M.METAL)
   f.pipe([-.231,1.848,.234],[-2.394,1.848,.234],.039,silver,M.METAL)
   f.box(2.18,1.018,.129,.115,1.098,.077,0xb58521,M.METAL)
  }
 }
 q.box(0,2.731,-1.459,6.131,.311,4.223,0x887966,M.CONCRETE)
 if(l)for(let x of [-1.908,1.908]){
  q.box(x,2.42,-1.289,.391,.214,.497,0x515049,M.METAL)
  q.pole(x,-1.289,2.241,.071,.146,0xf9d68f,M.GLOW,.16)
  q.flat(x,L+.011,-1.852,.075,.221,0xd3b257,M.WHITELINE)
 }
}
const entryZ=-88.485
function signQ(p,l){
 const back=0xede6bf
 for(let s of [-1,1])p.pole(s*.743,-.059,.123,1.73,.03,silver,M.CHROME)
 p.box(0,1.343,0,1.888,.795,.068,back,M.METAL)
 p.front(0,1.093,.044,1.891,.326,plum,M.METAL)
 const uv=pic('west/Q',329,144,(c,w,h)=>{
  textFit(c,'Permit Parking',w/2,28,241,31,'Serif',530,'#3b3934',3)
  textFit(c,'High / Alma North Garage Q',w/2,74,300,24,'Serif',420,'#3b3934',2)
  textFit(c,'Purple Zone',w/2,120,229,24,'Serif',600,'#f5efe2',3)
 })
 sign(p,0,1.329,.054,1.864,.795,uv,paper)
 if(l)for(let s of [-1,1])p.disk(s*.754,1.679,.046,.018,.018,silver,M.CHROME,7)
}
export function garageQ(b,l){
 const q=new Frame(b)
 lower(q,l)
 deck(b,l)
 const p=new Frame(b,-93.544,entryZ,-pi/2)
 doorQ(p,l)
 signQ(p.sub(-4.557,.781),l)
 q.box(-99.663,.084,-86.593,14.327,.128,4.116,0x9d9485,M.CONCRETE)
 // Parking entry canopy carries into the residential podium.
 q.box(-99.767,2.797,-86.197,12.231,.422,3.682,0xb0a490,M.CONCRETE)
 q.box(-108.92,1.407,-86.791,6.19,2.919,2.344,0x9c958a,M.STONE)
 q.box(-127.183,1.343,-113.213,7.492,2.636,16.574,red,M.BRICK)
}
export function garageQWall(g){
 const q=new Frame(null)
 g.rect(q,-106.281,z,20.591,.832)
 g.rect(q,-107.786,-86.624,4.384,2.502)
 g.rect(q,-110.122,Z,8.792,.283)
 g.rect(q,(x+ramp)/2,(top+end)/2,ramp-x+.242,end-top+.152)
 g.rect(q,x,-95.135,.444,10.138)
 g.rect(q,x,-121.681,.35,11.776)
 g.rect(q,-124.788,-117.639,2.862,20.261)
 g.wall(-98.482,z,X,-125.575,.314)
 g.wall(X,-125.575,X,-91.572,.254)
 const p=new Frame(null,-93.544,entryZ,-pi/2)
 for(let s of [-1,1])g.rect(p,s*3.127,-2.146,.44,4.971)
 g.rect(p,-4.557,.781,1.89,.102)
 for(let k=0;k<5;k++)g.rect(q,-108.875,-123.86+k*6.889,.385,.412)
 for(let [x,z,a,t,,h]of cars){
  if(h>1)continue
  const [w,d]=specs[t]
  g.rect(new Frame(null,x,z,a),0,0,w-.157,d-.116,.096)
 }
 // Misidentified returns on the concrete deck. Keep the named crepe
 // myrtles in the sidewalk cut-outs and the tree past the south wall.
 g.city.t=g.city.t.filter(([a,c,,,,,k])=>k!==3||a<=x||a>=X||c<=z||c>=Z)
 const s=g.city.shrub
 if(s)for(let j=s.length-3;j>=0;j-=3){
  if(s[j]/8>x&&s[j]/8<X&&s[j+1]/8>z&&s[j+1]/8<Z)s.splice(j,3)
 }
}
export function heightQ(a,c){
 if(a>x&&a<=X&&c>z&&c< -85.101)return L
 return null
}

