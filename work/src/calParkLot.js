// The market's driveway cuts across the pedestrian route to its west
// entrance. Two rows of oblique parking turn away from each other.
import {M,pi,cos,sin,rng} from './palette.js'
import {inside} from './mesh.js'
import {specs} from './motors.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {cal,local,floor,extent,west,point} from './calParkFrame.js'
const height=.147,paint=0xd9d4be,blue=0x39709b,stone=0xb2aa94
const curb=0xb6ac93,metal=0x686560,cream=0xf8f3df
const spaces=[]
for(const [j,k,c] of [[0,null],[1,1,0x8b2326],[2,8,0x23252b],[3,0,0xf4f0ed],[4,3,0x2e333a],[5,null],[6,4,0x777a7d],[7,null],[8,6,0x20354c],[9,0,0x9e9f9b]]){
 spaces.push([257.09,-18.535-j*3.271,-pi+.529,k,c,3.271])
}
for(const [j,k,c] of [[0,null],[1,null],[2,null],[3,2,0x2a3440],[4,null],[5,0,0x324b72]]){
 spaces.push([268.78,-16.891-j*3.147,-.521,k,c,3.147])
}
// The drive jogs at the projecting corner. Beyond it the stalls
// continue in two shorter rows all the way to the rear lane.
for(const [j,k,c] of [[0,null],[1,2,0xe0ded6],[2,3,0x292e30],[3,6,0x737472],[4,10,0x222228],[5,null],[6,1,0xdbe0e1]]){
 spaces.push([259.667,-62.311-j*3.121,-pi+.493,k,c,3.121])
}
for(const [j,k,c] of [[0,4,0x313531],[1,0,0xcccac5],[2,null],[3,2,0x191b21],[4,null],[5,null],[6,11,0x843732],[7,null]]){
 spaces.push([272.543,-65.419-j*2.919,-.476,k,c,2.919])
}
function lotCars(w){
 const f=cal(null)
 for(let [u,v,a,k,c]of spaces){
  if(k==null)continue
  const q=f.sub(u,v,a)
  w.lotCars.push([q.x,q.z,q.a,k,c,height])
 }
}
function accessible(f,l){
 const q=f.sub(267.395,-35.36,-.491)
 q.flat(.261,height+.007,0,5.013,2.643,blue,M.ROAD)
 q.flat(.26,height+.015,0,4.836,2.472,0x867e71,M.ROAD)
 for(let j=0;j<6;j++)q.flat((j-2.5)*.762+.362,height+.024,0,.088,2.444,paint,M.WHITELINE)
 const icon=f.sub(266.29,-37.047,.911)
 icon.flat(0,height+.009,0,.934,.945,blue,M.ROAD)
 icon.flat(0,height+.015,0,.773,.797,paint,M.WHITELINE)
 icon.flat(0,height+.025,0,.694,.731,blue,M.ROAD)
 // Small painted wheelchair symbol on the pavement.
 const wheel=[]
 for(let r of [.144,.189])for(let i=0;i<=14;i++){
  const a=(r>.167?14-i:i)*.363
  wheel.push(-.053+r*cos(a),.102+r*sin(a))
 }
 floor(icon,wheel,height+.034,cream,M.WHITELINE)
 icon.pole(-.066,-.215,height+.028,.009,.058,cream,M.WHITELINE,.058,10)
 floor(icon,[-.106,-.145,-.065,.047,.101,.047,.174,.199,.249,.151,.227,.113,
  .19,.137,.132,.003,-.027,.003,-.044,-.041,.072,-.041,.072,-.085,-.061,-.085,-.079,-.147],
  height+.036,cream,M.WHITELINE)
 if(!l)return
 const post=f.sub(271.357,-36.187,west)
 post.pole(0,0,.129,2.28,.029,metal,M.METAL,.029,6)
 post.box(0,2.178,0,.423,.566,.039,paint,M.METAL)
 post.front(0,2.178,.022,.39,.526,blue,M.METAL)
 sign(post,0,2.066,.027,.353,.072,'PARKING ONLY',cream,'Sans',560)
 post.disk(0,2.339,.026,.039,.039,cream,M.METAL,8)
 post.front(.018,2.251,.026,.018,.114,cream,M.METAL)
 post.front(.048,2.199,.027,.07,.024,cream,M.METAL)
 post.disk(-.011,2.179,.029,.066,.066,cream,M.METAL,12)
 post.disk(-.011,2.179,.034,.048,.048,blue,M.METAL,12)
}
function row(f,l,g){
 let prev=null
 for(let [u,v,a,k,c,step]of spaces){
  const q=f.sub(u,v,a)
  if(g){
   if(k!=null){
    const [w,d]=specs[k]
    g.rect(q,0,0,w-.122,d-.103,.072)
   }
   g.rect(q,2.574,0,.184,1.224,.027)
   continue
  }
  if(prev!==a)f.sub(u,v+step*.5,a).flat(0,height+.009,0,5.995,.098,paint,M.WHITELINE)
  prev=a
  f.sub(u,v-step*.5,a).flat(0,height+.009,0,5.995,.094,paint,M.WHITELINE)
  q.box(2.573,.212,0,.196,.153,1.492,k==null?stone:0xc5b37c,M.CONCRETE,31)
  if(l)for(let s of [-1,1])q.box(2.572,.286,.507*s,.205,.013,.236,0xe0b856,M.METAL)
 }
}

function curbStrip(f,l,g,x,z,X,Z,ring=false){
 const q=f.sub((x+X)*.5,(z+Z)*.5,Math.atan2(Z-z,X-x))
 const length=Math.hypot(X-x,Z-z)
 if(g){
  g.rect(q,0,0,length,.126,.03)
  return
 }
 q.box(0,.205,0,length+.069,.121,.146,curb,M.CONCRETE,ring?15:31)
 if(l)q.box(0,.274,0,length+.081,.042,.158,0xcac3b1,M.CONCRETE,ring?15:31)
}
const corner=[[266.762,-13.918],[269.884,-16.639],[271.475,-16.394],[272.142,-15.872],[271.613,-13.885]]
const ramp=[[266.812,-39.669],[269.917,-41.967],[270.334,-38.684],[268.488,-38.158]]
// Intersect the two offset lines at each corner, joining the curb
// without stacking a pair of top faces over each other.
function curbCap(f,ring,l){
 const edge=(i)=>{
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length],n=Math.hypot(X-x,Z-z)
  return [(Z-z)/n,(x-X)/n]
 }
 const offset=d=>ring.flatMap(([x,z],i)=>{
  const [u,v]=edge(i),[a,b]=edge((i+ring.length-1)%ring.length)
  const s=d/(1+u*a+v*b)
  return point(f,x+(u+a)*s,z+(v+b)*s)
 })
 const d=l?.079:.073
 f.b.poly([offset(d),offset(-d)],l?.295:.2655,l?0xcac3b1:curb,M.CONCRETE)
}
function ends(f,l,g){
 for(let ring of [corner,ramp]){
  for(let i=0;i<ring.length;i++)curbStrip(f,l,g,...ring[i],...ring[(i+1)%ring.length],true)
  if(!g)curbCap(f,ring,l)
  if(!g)floor(f,ring.flat(),.212,ring===corner?0x826f56:0xd0c9b7,ring===corner?M.SOIL:M.CONCRETE)
 }
 if(g){
  g.post(f,269.324,-14.498,.157)
  g.post(f,271.371,-36.122,.15)
  return
 }
 const r=rng(164)
 for(let i=0;i<13;i++)tuft(f,r.b(269.083,271.552),.186,r.b(-15.744,-14.224),.39,r.b(.373,.651),r.pick([0x999142,0x838331,0x77824d]),r)
 for(let j=0;j<4;j++)bush(f,269.21+j*.643,.177,-14.827,.384,.657,0x858b58,r,l)
 const q=f.sub(269.327,-14.496,.108)
 q.pole(0,0,.21,2.698,.041,metal,M.METAL,.041,7)
 q.box(0,2.572,.053,.566,.648,.044,cream,M.METAL)
 q.front(0,2.573,.08,.543,.624,blue,M.METAL)
 sign(q,0,2.707,.089,.437,.129,'PARKING',cream,'Sans',620)
 if(l)for(let i=0;i<5;i++)q.front(0,2.564-i*.057,.085,i===4?.217:.388,.018,paint)
 q.box(0,1.865,.052,.557,.637,.04,cream,M.METAL)
 sign(q,0,2.046,.08,.496,.108,'CUSTOMER',0x383a34,'Sans',720,1)
 sign(q,0,1.949,.081,.491,.107,'PARKING ONLY',0x383a34,'Sans',720,1)
 if(l)for(let i=0;i<5;i++)q.front(0,1.853-i*.057,.085,i===4?.316:.419,.019,metal)
}
const parking=[
 253.065,-50.602,253.061,-14.227,259.891,-13.771,260.342,-11.146,
 267.631,-11.146,268.22,-13.921,271.778,-16.34,271.551,-37.779,
 269.623,-39.197,269.921,-55.548,275.615,-61.53,276.215,-90.846,
 263.813,-90.842,256.839,-82.794,256.799,-55.414,256.145,-54.253
]
const frontWalk=[
 271.427,-39.707,271.427,-14.014,277.795,-14.008,280.198,-39.071,
 275.993,-39.967,270.366,-40.683,269.828,-39.105
]
const sideWalk=[269.626,-39.197,270.416,-40.418,284.041,-39.173,284.42,-56.004,269.781,-55.916]
const rearWalk=[275.365,-60.98,275.658,-90.742,282.047,-90.694,278.947,-55.317,269.792,-55.647]
function northLot(f,l,g){
 const r=rng(540)
 if(g){
  g.post(f,276.534,-63.271,.146)
  return
 }
 floor(f,sideWalk,.16,0xbdb2a1,M.CONCRETE)
 floor(f,rearWalk,.158,0xbbaf98,M.CONCRETE)
 for(let x=0;x<9;x++)f.flat(277.701,.163,-61.971-x*3.151,4.068,.026,0x908977,M.CONCRETE)
 for(let i=0;i<12;i++)bush(f,277.498+.035*i,.171,-72.955-i*1.342,.913,r.b(.56,1.28),r.pick([0x7a7d45,0x627344,0x6d834b]),r,l)
 let arrow=f.sub(265.671,-81.721,-pi/2)
 arrow.flat(0,height+.01,0,1.321,.198,paint,M.WHITELINE)
 arrow.b.tri(arrow.p(.6605,height+.01,-.412),arrow.p(.6605,height+.01,.412),arrow.p(1.419,height+.01,0),paint,M.WHITELINE)
 arrow=f.sub(260.948,-56.613,-.678)
 arrow.flat(0,height+.012,0,1.526,.19,paint,M.WHITELINE)
 arrow.b.tri(arrow.p(.763,height+.012,-.406),arrow.p(.763,height+.012,.406),arrow.p(1.477,height+.012,0),paint,M.WHITELINE)
}
export function parkingLot(f,l,g){
 row(f,l,g)
 ends(f,l,g)
 northLot(f,l,g)
 curbStrip(f,l,g,275.29,-63.872,275.928,-90.738)
 curbStrip(f,l,g,256.852,-61.815,256.847,-82.562)
 if(g)return
 floor(f,parking,height,0x797775,M.ROAD)
 accessible(f,l)
 accessible(f.sub(5.177,-27.084),l)
 const painted=f.sub(263.48,-23.859,-pi/2)
 for(const x of [-8.883,16.485]){
  painted.flat(x,height+.01,0,1.549,.143,paint,M.WHITELINE)
  painted.b.tri(painted.p(x+.7745,height+.01,-.414),painted.p(x+.7745,height+.01,.414),painted.p(x+1.485,height+.01,0),paint,M.WHITELINE)
 }
 floor(f,frontWalk,.158,0xc3b8a1,M.CONCRETE)
 for(let j=0;j<=7;j++)f.flat(274.427,.162,-15.223-j*3.312,5.961,.026,0x958974,M.CONCRETE)
}
function grade(x,z){
 const [u,v]=local(x,z)
 if(inside(u,v,sideWalk))return .16
 if(inside(u,v,frontWalk)||inside(u,v,rearWalk))return .158
 if(inside(u,v,parking))return height
 return null
}
export const lot={grade,extra:lotCars,extent:extent(252,-91,285,-9)}
