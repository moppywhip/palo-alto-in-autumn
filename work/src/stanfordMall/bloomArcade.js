import {M,pi,TAU,sin,cos,rng,ceil,floor,max,min,tint} from '../palette.js'
import {glazing,glass} from '../display.js'
import {pic,sign,textFit} from '../atlas.js'
import {point,local,range} from './axis.js'
import {chrome,brass,glow,milk,black,boards,openPair,soffitLamp} from './shopfront.js'
import {bw,bd,bloom,bb,face,doors} from './bloomPlan.js'
import {fixedBench} from './table.js'
const shell=0xeae4d9,paint=0xf4efe5,frame=0x424143,ink=0x252528,umber=0x695242,steel=0x999991,gray=0x827f76
const marbled=0xd3c3aa,gold=0xb88d58,paper=0xe8dfce
const walk=bw/2,cross=-bd/2
const escalatorX=21.826,escalatorZ=-19.478
const live=.162

function ceiling(b,k,l){
 const q=bloom(b)
 q.box(walk,-.094,cross,bw-.649,.188,bd-.647,0xc8baa5,M.TERRAZZO,31)
 const x=escalatorX,X=x+2.391,z=escalatorZ
 // The checker insets follow the four entrance sightlines. Dense black
 // borders on either side of the walk leave a quiet floor in each shop.
 function runway(f,start,end){
  f.flat(0,.003,(start+end)*.5,4.566,end-start,0x1f2023,M.BLACK_TERRAZZO)
  f.flat(0,.005,(start+end)*.5,4.236,end-start,0xe8e1d6,M.TERRAZZO)
  for(let s of [-1,1])f.flat(s*2.19,.008,(start+end)*.5,.026,end-start,0xccc1a6,M.METAL)
  if(!l)return
  const rows=Math.round((end-start)/.53),d=(end-start)/rows
  for(let j=0;j<rows;j++)for(let i=0;i<8;i++){
   if((j+i)%2)continue
   f.flat((i-3.5)*.53,.008,start+(j+.5)*d,.528,d-.004,ink,M.BLACK_TERRAZZO)
  }
 }
 const deck=q.sub(walk,cross)
 runway(deck,-bd*.5+.539,bd*.5-.54)
 runway(deck.sub(0,0,pi/2),-bw*.5+.545,-2.271)
 runway(deck.sub(0,0,pi/2),2.271,bw*.5-.545)
 function lid(x,z,X,Z){
  q.box((x+X)*.5,3.789,(z+Z)*.5,X-x,.239,Z-z,shell,M.MATTE)
 }
 lid(.646,.642-bd,bw-.664,z-13.277)
 lid(.646,z-13.277,x-2.383,z-3.862)
 lid(X,z-13.277,bw-.664,z-3.862)
 lid(.646,z-3.862,bw-.664,-.644)
 if(!l)return
 for(let [x,z,a,L]of [[walk,cross,0,bw],[walk,cross,pi/2,bd]]){
  const p=q.sub(x,z,a)
  for(let s of [-1,1]){
   p.box(0,3.531,2.714*s,L-1.113,.311,.173,0xd1c8b3,M.STUCCO)
   p.box(0,3.632,2.54*s,L-1.113,.049,.094,0xffe6b8,M.GLOW)
   p.box(0,3.411,2.711*s,L-1.113,.148,.22,paper,M.LIMESTONE)
   if(l===2)p.box(0,3.391,2.711*s,L-1.113,.021,.236,brass,M.METAL)
  }
 }
 for(let i=0;i<4;i++){
  const f=face(b,i)
  f.box(f.mid,3.127,-.741,f.len-.89,.829,.734,paint,M.STUCCO)
  f.box(f.mid,3.456,-.846,f.len-.858,.137,.977,shell,M.MATTE)
  f.box(f.mid,3.617,-.88,f.len-.92,.072,1.047,paint,M.MATTE)
  f.box(f.mid,2.792,-1.071,f.len-.809,.114,.35,paint,M.STONE)
  f.box(f.mid,2.781,-1.246,f.len-.79,.033,.057,brass,M.METAL)
 }
 // The inner edge has soffit lighting directed over display tables.
 for(let i=0;i<7;i++){
  let u=3.793+i*8.14
  for(let j=0;j<8;j++){
   let v=-4.995-j*8.372
   if(Math.abs(u-x)<2.67&&v<z-3.8&&v>z-13.3)continue
   let q0=q.sub(u,v)
   q0.box(0,3.566,0,4.395,.051,.046,frame,M.METAL)
   for(let x of [-1.522,0,1.522]){
    q0.box(x,3.498,0,.182,.096,.159,0x655f55,M.METAL)
    q0.box(x,3.437,0,.164,.034,.152,glow,M.GLOW,32)
   }
  }
 }
 for(let a of [0,pi,pi/2,-pi/2]){
  let s=deck.sub(0,0,a)
  for(let i=0;i<3;i++){
   const t=s.sub(.016,7.873+7.848*i)
   t.box(0,3.602,0,1.459,.067,1.459,brass,M.METAL)
   t.box(0,3.518,0,1.353,.126,1.358,0xfff0d0,M.GLOW)
   if(l===2)for(let j=0;j<4;j++){
    const p=t.sub(0,0,j*pi*.5)
    p.box(0,3.418,.686,1.421,.064,.057,0x735f44,M.METAL)
    p.box(-.684,3.514,.686,.046,.191,.044,brass,M.METAL)
   }
  }
 }
}
function posts(b,l,plan){
 const f=bloom(b)
 for(let i=0;i<6;i++)for(let j=0;j<8;j++){
  const x=6.201+8.813*i,z=-4.849-8.413*j
  if(i===2&&j>=2&&j<=3)continue
  let q=f.sub(x,z)
  if(plan){
   plan.nav.push(g=>g.rect(q,0,0,.694,.704))
   if(!(i%2===0&&j%2===1))plan.light(...bb(x,z),6.551,1.031)
   continue
  }
  q.box(0,1.837,0,.575,3.681,.57,paint,M.MATTE,15)
  q.box(0,.112,0,.707,.223,.709,ink,M.METAL,31)
  if(!l)continue
  q.box(0,.247,0,.658,.061,.656,marbled,M.STONE,31)
  q.box(0,3.198,0,.709,.132,.707,0xb6aba1,M.STONE)
  q.box(0,3.392,0,.794,.293,.796,shell,M.STUCCO,47)
  q.box(0,3.61,0,.889,.148,.893,marbled,M.STUCCO,47)
  if(l===2)for(let k=0;k<4;k++){
   const p=q.sub(0,0,k*pi/2)
   p.front(0,1.724,.287,.443,2.623,0xb8ad9b,M.PLANK)
   p.front(0,1.723,.289,.404,2.563,0xe1d6c6,M.PLANK)
   p.box(0,1.698,.297,.44,.031,.029,milk,M.MAPLE)
  }
 }
}
function riser(q,l,upper=false){
 const run=8.884,base=1.122,h=4.559,n=31
 const z=-(run+base)
 q.beam([0,-.192,-base],[0,h-.192,z],.421,1.51,steel,M.METAL)
 q.box(0,.037,-base*.5,1.51,.075,base+.021,0x787979,M.METAL)
 if(l)for(let i=0;i<n;i++){
  const y=h*(i+1)/n,Z=-base-(i+.5)*run/n
  q.box(0,y-.098,Z,1.03,.194,run/n+.002,0x565657,M.METAL,17)
  if(l===2){
   q.box(0,y+.009,Z+run/n*.469,1.024,.011,.021,0xe8c370,M.METAL)
   for(let s of [-1,1])q.box(s*.472,y+.009,Z,.017,.012,.288,0xe8c06a,M.METAL)
  }
 }
 for(let s of [-1,1]){
  const x=.621*s
  q.beam([x,-.068,-base],[x,h-.068,z],.552,.224,chrome,M.METAL)
  q.beam([x,.692,-base],[x,h+.692,z],.929,.059,0x82a8ae,M.GLASS)
  q.beam([x,.991,-base],[x,h+.991,z],.067,.116,0x242423,M.MATTE)
  q.box(x,.188,-.452,.227,.375,1.483,chrome,M.METAL)
  q.box(x,.549,-.603,.072,.831,base-.068,0x99b3b6,M.GLASS)
  q.box(x,.982,-.57,.108,.073,1.172,black,M.MATTE)
  q.box(x,.394,-.444,.061,.038,.991,glow,M.GLOW)
  if(l){
   let prev
   for(let j=0;j<=8;j++){
    let t=pi*j/8,a=[x,.678+.298*cos(t),.017+.298*sin(t)]
    if(prev)q.pipe(prev,a,.042,black,M.MATTE,.042,6,false)
    prev=a
   }
   q.box(x,.177,.291,.118,.202,.019,0x343434)
   q.disk(x,.21,.309,.031,.031,upper?0xa83f2b:0x80c45b,M.GLOW,7)
  }
 }
}
function atrium(b,l,plan){
 const q=bloom(b).sub(escalatorX,escalatorZ)
 if(plan){
  plan.nav.push(g=>g.rect(q,0,-5.044,3.482,10.861))
  return
 }
 q.box(0,8.178,-8.64,4.93,.142,10.404,0xe1d9c5,M.STUCCO)
 q.box(0,5.674,-13.211,4.843,4.998,.123,0xddcfbb,M.STUCCO)
 for(let s of [-1,1]){
  q.box(s*2.364,5.78,-8.582,.089,4.492,9.332,s>0?0x776756:0xddccb0,M.PLANK)
  q.box(s*2.164,7.691,-8.337,.167,.127,8.464,0xffe3aa,M.GLOW)
  q.box(s*2.223,5.32,-8.214,.098,1.226,8.271,0x95a8ad,M.GLASS)
  q.box(s*2.22,5.962,-8.241,.112,.084,8.359,metal,M.METAL)
  riser(q.sub(s*.869,0),l,s<0)
 }
 q.box(0,4.473,-11.577,4.761,.242,3.553,0xefe7d7,M.LIMESTONE)
 q.box(0,3.484,-3.927,4.782,.417,.097,paint,M.MATTE)
 if(l){
  q.front(0,3.509,-3.858,2.728,.354,ink,M.METAL)
  sign(q,0,3.528,-3.841,2.341,.166,'2    WOMEN    /    3    MEN  +  HOME',milk,'Sans',550,2,true)
  sign(q,0,6.271,-13.112,1.553,1.373,'2',ink,'Sans',300,3)
 }
}
const metal=0x988c7a
export function bloomHall(plan){
 const center=bb(walk,cross)
 plan.add(...center,45.22,ceiling,null)
 plan.add(...center,43.95,(b,k,l)=>posts(b,l,null))
 plan.add(...bb(escalatorX,escalatorZ-6.144),8.1,(b,k,l)=>atrium(b,l,null))
 posts(null,0,plan)
 atrium(null,0,plan)
 // A short waiting bench and a matching partner to the right of the up
 // run, clear of both the escalator landing and the cross-store walk.
 for(let z of [-22.118,-27.212]){
  const p=bloom(null).sub(24.448,z,-pi/2)
  fixedBench(p,0,plan,2.53)
  plan.add(...bb(24.448,z),1.76,(b,k,l)=>fixedBench(bloom(b).sub(24.448,z,-pi/2),l,null,2.53,0x735d46,0x413e38))
  if(z===-27.212)plan.seat(p.sub(.423,0),24)
 }
}
