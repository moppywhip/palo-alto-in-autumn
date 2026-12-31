// The drive beside 444 Grant serves a long shelter behind 445 Sherman.
// The line of cars ends well back from the brick seat and amber hydrant.
import {M,rng,pi} from './palette.js'
import {specs} from './motors.js'
import {bush,tuft} from './garden.js'
import {cal} from './calBirchPlan.js'
import {site,guard} from './calBirchJoinery.js'
import {facet,skirt} from './willowApproachCraft.js'
import {globe} from './calBirchAshCorners.js'
import {seatRow} from './benches.js'
import {yard} from './calGrantSouthPaving.js'

export function fleet(spots){
 const f=cal(null),cars=[]
 for(let [x,z,a,k,c,y]of spots){
  const q=f.sub(x,z,a)
  cars.push([q.x,q.z,q.a,k,c,y])
 }
 return {
  park(w){w.lotCars.push(...cars)},
  occupy(g){
   for(let [x,z,a,k]of spots){
    const [length,width]=specs[k]
    g.rect(f.sub(x,z,a),0,0,length-.097,width-.074,.059)
   }
  }
 }
}

const road=.136,mulch=.151,brick=.155,spacing=2.763
const iron=0x48483e,old=0x81786c,white=0xcac8b9
const apron=[
 [[-83.559,152.497,-60.138,152.42,-60.135,149.517,-57.982,149.536,-57.949,165.082,-59.168,165.081,-59.168,193.536,-76.431,193.504,-76.399,164.71,-83.581,164.706],road,0x766f64,M.ROAD],
 [[-69.851,191.736,-63.448,191.737,-62.979,194.354,-70.061,194.341],.144,0xad9e86,M.CONCRETE],
 [[-76.453,182.121,-73.307,182.116,-70.58,183.597,-69.381,186.352,-69.38,191.465,-70.498,193.542,-76.414,193.53],mulch,0x72553d,M.SOIL],
 [[-62.889,177.384,-59.131,177.384,-59.124,193.392,-61.698,193.408,-63.648,191.148,-63.981,182.082],.149,0x715541,M.SOIL],
 [[-76.653,191.773,-70.981,191.77,-70.949,193.613,-76.666,193.594],brick,0xb58159,M.BRICKWALK]
]
function carport(f,l,g){
 const q=f.sub(-72.07,167.717,-.00713)
 const roof=(x,z)=>2.596+.031*x+.0027*z
 // The north pair is inset behind the roof edge where the walk turns
 // toward the rear doors of 445. Keep the crossbeam over both posts.
 const support=i=>i*spacing+(i===-5?.226:0)
 const frame=[-3.064,-14.166,-3.064,14.166,3.064,14.166,3.064,-14.166]
 for(let s of [-1,1]){
  const x=2.676*s
  for(let i=-5;i<=5;i++){
   if(i%2===0&&s===1)continue
   const z=support(i)
   if(g){g.post(q,x,z,.105);continue}
   const h=roof(x,z)-.088
   q.box(x,h/2,z,.116,h,.112,iron,M.METAL,15)
   q.pole(x,z,.123,.231,.137,old,M.CONCRETE,.119,7)
   if(l)for(let j of [-1,1]){
    if(Math.abs(i+j)>5)continue
    q.beam([x,h-.459,z+j*.054],[x,h-.121,z+j*.435],.062,.098,iron,M.METAL)
   }
  }
  if(g)continue
  const e=z=>[x,roof(x,z)-.168,z]
  q.beam(e(-14.067),e(14.067),.144,.175,iron,M.METAL)
 }
 if(g)return
 facet(q,frame,roof,0xd1caba,M.TIN,.089,0x817263)
 skirt(q,frame,roof,.113,0x897e6c,M.METAL)
 for(let i=-5;i<=5;i++){
  const z=support(i)
  q.beam([-3,roof(-3,z)-.117,z],[3,roof(3,z)-.117,z],.087,.116,0x777469,M.METAL)
 }
 if(l)for(let i=-59;i<=59;i++){
  const z=.237*i
  q.beam([-3.058,roof(-3.058,z)+.009,z],[3.051,roof(3.051,z)+.009,z],.026,.027,0xe7dcc2,M.METAL)
 }
}
const bays=[]
for(let [x,start,n,step,occupied]of [
 [-72.003,153.922,10,spacing,[0,1,3,6,7,9]],
 [-61.962,159.621,6,2.815,[0,2,3,4,5]]
])for(let i of occupied){
 const dark=x< -70
 const colors=[0x36393b,0x9ea4ab,0x596971,0xe9e8e0,0x8e877f,0x8b3632]
 bays.push([x,start+step*(i+.5),dark?pi:0,[0,2,8,10,7,0,4,2,10,5][i],colors[(i+Number(dark))%6],road])
}
const cars=fleet(bays)
function stripes(f,l,g){
 for(let [x,z,n,step,side]of [[-72.003,153.922,10,spacing,-1],[-61.962,159.621,6,2.815,1]]){
  for(let i=0;i<n;i++){
   const Z=z+step*(i+.5)
   if(g)g.rect(f,x+side*2.419,Z,.179,1.592)
   else{
    f.box(x+side*2.419,.196,Z,.178,.123,1.586,0xbfb396,M.CONCRETE,31)
    if(l===2)for(let j of [-1,1])f.pole(x+side*2.417,Z+.591*j,.253,.012,.025,iron,M.METAL,.026,6)
   }
  }
  if(!g&&l)for(let i=0;i<=n;i++)f.flat(x,.142,z+step*i,5.56,.073,white,M.WHITELINE)
 }
 if(g)return
 for(let i=0;i<5;i++)f.sub(-80.918+i*.911,155.091,-.728).flat(0,.144,0,.069,1.684,white,M.WHITELINE)
}

export function fireplug(q,l){
 const cap=0xffd25d,barrel=0xdba83e,brass=0x957232
 q.pole(0,0,-.011,.69,.141,barrel,M.METAL,.133,9)
 q.pole(0,0,.037,.072,.17,brass,M.METAL,.168,9)
 q.pole(0,0,.62,.074,.157,cap,M.METAL,.151,9)
 q.ball(0,.69,0,.135,cap,M.METAL,.113,.135,l?10:7)
 q.pole(0,0,.781,.055,.037,brass,M.METAL,.038,5)
 for(let i=-1;i<=1;i++){
  const p=q.sub(0,0,i*pi/2),y=i?.507:.371,r=i?.063:.103
  p.pipe([0,y,.077],[0,y,.235],r,barrel,M.METAL,r,8)
  p.pipe([0,y,.221],[0,y,.272],r+.019,cap,M.METAL,r+.012,8)
  if(l)p.pipe([0,y,.259],[0,y,.306],.036,brass,M.METAL,.037,5)
 }
 if(l===2)for(let i=0;i<13;i++){
  const v=t=>[.257*t,.357+.147*t-.143*Math.sin(pi*t),.27*(1-t)]
  q.pipe(v(i/13),v((i+1)/13),.009,brass,M.METAL,.009,5)
 }
}
function seat(f,l,g){
 const q=f.sub(-73.769,193.026,.013,brick)
 if(g){
  g.rect(q,0,0,1.72,.468)
  seatRow(g,q,'Grant Avenue',2,.766,.46)
  return
 }
 for(let i of [-.674,.674]){
  q.box(i,.207,0,.083,.423,.431,0x805131,M.PLANK,47)
  q.box(i,.315,0,.129,.132,.511,0x734b2f,M.PLANK,47)
  if(l)for(let s of [-1,1])q.sub(i,s*.269,s<0?pi:0).disk(0,.321,0,.026,.027,0xafa895,M.METAL,7)
 }
 for(let i=-2;i<=2;i++){
  q.box(0,.421,i*.092,1.722,.078,.082,i%2?0x9e6635:0xa67043,M.PLANK,31)
  if(l===2)for(let x of [-.672,.672])q.pole(x,i*.092,.458,.007,.013,iron,M.METAL,.014,6)
 }
}
function garden(f,l,g){
 if(g){
  cars.occupy(g)
  g.post(f,-76.031,193.016,.18)
  g.post(f,-74.976,192.946,.179)
  guard(g,f,-76.046,157.865,-76.084,180.648,.246)
  guard(g,f,-75.13,184.692,-73.739,186.618,.364)
  guard(g,f,-59.373,177.631,-62.297,177.636,.19)
 }else{
  fireplug(f.sub(-76.031,193.016,.018,brick),l)
  globe(f.sub(-74.976,192.946,.01),l)
  const r=rng(43206)
  for(let i=0;i<32;i++)bush(f,-76.035,.142,157.688+i*.743,.503,r.b(1.164,1.519),r.pick([0x5b672f,0x3f5c29,0x506529]),r,l?1:0)
  for(let [x,z,w,h]of [[-74.608,185.648,.817,.766],[-73.733,186.625,.621,.872],[-75.109,184.753,.72,.591],
    [-70.895,188.412,.62,.84],[-62.109,177.602,.707,.518],[-61.32,177.512,.714,.634],[-60.357,177.562,.737,.514]]){
   bush(f,x,.143,z,w,h,0x647436,r,l?1:0)
  }
  for(let i=0;i<(l?15:6);i++){
   const x=r.b(-75.984,-70.495),z=r.b(185.2,191.634)
   tuft(f,x,mulch,z,r.b(.156,.303),.288,0x8b854a,r)
  }
 }
 stripes(f,l,g)
 carport(f,l,g)
 seat(f,l,g)
}
const lot=yard(apron,garden)
export const depot=site(43206,(b,r,l)=>lot.draw(cal(b),l),lot.block,lot.grade,lot.extent)
depot.extra=cars.park
