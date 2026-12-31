// Plan at 350 Sherman. North of the central wall the slabs form a long
// ramp. South of it they stay flat, with a turnaround at either end.
import {M,mix} from './palette.js'
import {facet,ring} from './willowApproachCraft.js'
import {guard} from './calBirchJoinery.js'
import {decks,slab,slopeL as A,slopeR as B,aisle,aisleN,aisleS} from './calBirchGaragePlan.js'
import {stairWalls,stairL as R,steps,steel} from './calBirchGarageSteps.js'

export const west=9.391,southWest=14.106,north=58.037,split=76.843,south=95.826
export const east=R,gate=82.279,exit=93.286
const cast=0xada99f,ground=0x908f8d,deck=0x9c9a96,nose=0xb8b3a6
const posts=[15.037,20.942,26.765,32.572,38.373,44.137,49.929,55.734,61.488,67.314,73.033,78.783,84.431,90.277,96.024]
const overhangs=posts.filter((_,i)=>i%2===1)
const landings=[[95.749,64.416,99.291,68.478],[94.928,85.912,99.189,90.094],
 [10.108,58.56,15.014,62.119],[10.314,63.724,13.77,71.251]]
export const elevators=landings.slice(0,3)
// Leave the tactile pads and corner ramps on Ash and Birch free of the garage paving.
const outline=[5.987,59.137,8.893,55.651,76.123,56.035,98.612,55.501,105.207,55.545,
 105.463,95.136,102.327,98.273,98.174,99.044,10.571,98.876,7.417,96.519,
 7.417,93.684,6.084,93.412]
export const plaza=f=>ring(f,outline)
function boxes(g,f,i){
 for(let [a,b,c,d]of landings)g.rect(f,(a+c)/2,(b+d)/2,c-a,d-b,.046)
 for(let x of [west+.147,...posts,R-.28]){
  const z=x<12||x>96?89.029:south-.224
  if(i||x<gate||x>exit)g.rect(f,x,z,.433,.481,.021)
  if(x<R-1)g.rect(f,x,north+.195,.421,.476,.021)
  if(x<A||x>B)g.rect(f,x,split,.398,.528,.033)
 }
}
export function deckWalls(g,f,i){
 const line=(x,z,X,Z,r=.071)=>guard(g,f,x,z,X,Z,r)
 boxes(g,f,i)
 stairWalls(g,f,i)
 if(i)line(west,north,west,89.361)
 else{
  line(west,north,west,62.163)
  line(west,63.694,west,89.361)
 }
 line(west,89.361,southWest,89.361)
 line(southWest,89.361,southWest,south)
 line(southWest,south,i?R:gate,south)
 line(west,north,i?R:B,north)
 if(!i){
  line(exit,south,R,south)
  line(R,71.821,R,85.227)
  // Stops at the below-grade vehicle ramp. This leaves the open pay
  // station aisle, elevator landing and pedestrian entrance connected.
  line(B+.043,aisleN,B+.043,aisleS)
 }else if(i===3)line(A-.021,aisleN,A-.021,aisleS)
 for(let v of [aisleN,aisleS])line(A,v,B,v,.053)
 for(let x of [A,B]){
  line(x,north,x,aisleN)
  line(x,aisleS,x,split)
 }
 line(A,split,B,split)
}
function ramps(f,l){
 const d=B-A
 for(let i=0;i<3;i++){
  const low=decks[i],high=decks[i+1],grade=x=>mix(low,high,(x-A)/d)
  const sloping=(z,Z,y,c,m=M.CONCRETE,t=0)=>facet(f,[A,z,A,Z,B,Z,B,z],x=>grade(x)+y,c,m,t,0x9d958b)
  sloping(north,split,0,deck,M.CONCRETE,.229)
  // Raised wheel stops and the low collision rail at the front edge.
  for(let z of [north+.098,split-.127]){
   f.beam([A,low+.48,z],[B,high+.48,z],.985,.152,nose,M.CONCRETE)
   f.beam([A,low-.157,z],[B,high-.157,z],.312,.249,0x9b978e,M.CONCRETE)
  }
  for(let z of [aisleN-.074,aisleS+.074]){
   f.beam([A,low+.044,z],[B,high+.044,z],.108,.128,0xbcb8af,M.CONCRETE)
   if(!l)continue
   for(let x of [A+1.737,A+13.211,A+24.813,A+36.363,A+47.799])
    f.box(x,grade(x)+.311,z,.087,.632,.109,0xd2aa51,M.METAL,31)
  }
  if(!l)continue
  for(let k=0;k<=22;k++){
   const x=mix(A+.126,B-.127,k/22)
   for(let z of [north+.677,aisleS+.257]){
    const Z=z+4.819
    facet(f,[x-.033,z,x-.033,Z,x+.033,Z,x+.033,z],u=>grade(u)+.007,0xe2dccc,M.WHITELINE)
    if(k>=22)continue
    const u=x+1.253,v=z<aisle?z+.694:Z-.731
    f.beam([u-.831,grade(u-.831)+.058,v],[u+.831,grade(u+.831)+.058,v],.133,.172,cast,M.CONCRETE)
   }
  }
  for(let j=0;j<12;j++){
   const x=A+1.734+j*4.615
   facet(f,[x,aisle-.037,x,aisle+.037,x+1.621,aisle+.037,x+1.621,aisle-.037],
    u=>grade(u)+.006,0xdbc99c,M.WHITELINE)
  }
 }
 // The recessed lower entrance and cap on the upper parking row keep
 // the model's reachable levels contiguous without a drop to a basement.
 for(let [x,y,s]of [[B,decks[0],1],[A,decks[3],-1]]){
  f.box(x+s*.031,y+.412,aisle,.124,.821,aisleS-aisleN,nose,M.CONCRETE,28)
  f.box(x+s*.031,y+1.072,aisle,.097,.079,aisleS-aisleN,steel,M.METAL)
  for(let k=-2;k<=2;k++)f.box(x+s*.031,y+.952,aisle+1.744*k,.053,.274,.053,steel,M.METAL,15)
 }
}
function floors(f){
 const under=(a,b,z,Z,y)=>f.box((a+b)/2,y-.119,(z+Z)/2,b-a,.238,Z-z,deck,M.CONCRETE,48)
 f.b.poly([plaza(f)],slab,ground,M.CONCRETE)
 for(let i=1;i<4;i++){
  const h=decks[i]
  for(let [x,X]of [[west,southWest],[southWest,A],[A,B],[B,R]]){
   if(x!==A)under(x,X,north,split,h)
   under(x,X,split,89.361,h)
   if(x!==west)under(x,X,89.361,south,h)
  }
  f.box((A+B)/2,h-.115,split+.126,B-A,.232,.226,nose,M.CONCRETE,7)
 }
 for(let [x,y]of [[B,slab],[A,decks[3]]]){
  const s=x===B?1:-1
  f.box(x+s*.058,y+.358,(north+aisleN)/2,.109,.718,aisleN-north,nose,M.CONCRETE,29)
  f.box(x+s*.058,y+.361,(aisleS+split)/2,.119,.723,split-aisleS,nose,M.CONCRETE,30)
 }
}
function spine(f,l){
 for(let x of [west+.147,...posts,R-.28]){
  const z=x<12||x>96?89.029:south-.224
  const pier=(v,w,d,at=slab,H=decks[3]+1.069)=>{
   f.box(x,(at+H)/2,v,w,H-at,d,cast,M.CONCRETE,31)
   if(l)for(let a of decks)if(a+.526>at)f.box(x,a+.247,v,w+.057,.491,d+.047,0x908a80,M.CONCRETE,31)
  }
  pier(z,.433,.481,x>gate&&x<exit?decks[1]-.194:slab)
  if(x<R-1)pier(north+.195,.421,.476)
  pier(split,.398,.528)
 }
 for(let i=1;i<4;i++){
  const h=decks[i]-.374
  for(let x of overhangs){
   const a=x<A||x>B?north+.219:split+.041
   f.box(x,h,(a+south)*.5,.407,.294,south-a,0x968e82,M.CONCRETE,47)
  }
 }
}
export function drawDecks(f,l){
 floors(f)
 ramps(f,l)
 spine(f,l)
 steps(f,l)
}
