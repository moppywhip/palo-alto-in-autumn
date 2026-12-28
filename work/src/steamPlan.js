// 209 University. The 2,075 square foot bay occupies the west side
// of the 75 × 100 foot 219 parcel. The patio stays inside the piers.
import {Frame} from './mesh.js'
import {pi,abs} from './palette.js'
import {swing} from './doors.js'
import {seated,dining,talk,looking} from './pose.js'
export const steam={
 x:27.57,z:-11.47,y:.162,half:2.974,depth:30.42,pass:16.02,
 door:-2.013,recess:2.168,opening:1.21,bar:.608,
 grid:[24.375,-28,53,153,10,136]
}
export const steamFrame=b=>new Frame(b,steam.x,steam.z,0,steam.y)
export function inSteam(x,z){
 const d=steam.z-z
 return d>-.041&&d<steam.pass&&abs(x-steam.x)<steam.half
}
export const frontDoor=(b,l,g)=>swing(steamFrame(b).sub(steam.door,-steam.recess),
 l,g,steam.opening,2.451,0x533223,0xae906f,-1)
// +z at every chair points to its table. Negative IDs are guests
// between courses, positive ones reach for the centre of the basket.
const patio=[[-27,-31],[52,59],[0,0]]
const small=[[0,0],[61,54],[-32,-26],[56,53],[0,0],[57,55],[62,0],[-31,-29]]
const booths=[[-25,-29,0,0],[52,60,56,58],[0,-21,0,-26]]
const communal=[-27,63,-22,53,0,0,54,59,52,61,-30,0,0,0]
const pass=[0,-25,-35,0,0,-22,0]
export const top=.765
export function tables209(b,table,chair){
 const f=steamFrame(b)
 let n=0,id=0
 function group(q,places,pitch,deep=.76,bar=false){
  const N=bar?places.length:places.length/2
  const w=N*pitch
  table?.(q,w,deep,n,bar)
  n++
  for(let i=0;i<places.length;i++){
   const k=bar?i:i>>1,s=bar?1:i%2?1:-1
   const a=places[i]?0:.054*Math.sin(i*2.4+id)
   const frame=q.sub((k-(N-1)*.5)*pitch,s*(deep*.5+(places[i]?.268:.226)),s>0?pi+a:a)
   chair?.(frame,places[i],id++,bar,n-1)
  }
 }
 for(let i=0;i<patio.length;i++)group(f.sub(-.466+1.271*i,-1.097),patio[i],.71,.657)
 // Oak two-tops against vertical strips and freestanding four-tops opposite.
 for(let i=0;i<small.length;i++)group(f.sub(-1.901,-(4.087+i*1.274),pi/2),small[i],.824,.683)
 for(let i=0;i<booths.length;i++)group(f.sub(1.932,-(3.326+i*1.967)),booths[i],.714,.753)
 group(f.sub(1.6,-10.986,pi/2),communal,.754,.904)
 group(f.sub(.61,-15.558),pass,.636,.799,true)
}
export function guests209(at){
 tables209(null,null,(q,k,j)=>{
  if(k)at(q,0,0,pi/2,k>0?dining:seated,abs(k),k>0?1:.947+j%5*.013)
 })
 const f=steamFrame(null)
 // Cooks are on the kitchen side of the glass, clear of the counter.
 at(f,-.195,-16.883,1.614,looking,44,.975,0xedeeeb)
 at(f,1.429,-17.21,-1.538,talk,45,1.05,0xd6d8de)
 at(f,-.871,-19.332,-1.777,looking,44,1,0xf0ede9)
}
export function steamWalls(g){
 const f=steamFrame(null),rect=(x,d,w,h,p=.04)=>g.rect(f,x,-d,w,h,p)
 // 219's doors are recessed 1.24 m between the glass returns.
 rect(11.44,15.831,16.54,29.178)
 for(let s of [-1,1])rect(11.44+s*4.843,.621,6.854,1.242)
 for(let s of [-1,1]){
  rect(3.068*s,8.04,.203,16.08)
  rect(3.012*s,1.014,.306,2.372)
 }
 rect(0,(steam.pass+steam.depth)/2,6.34,steam.depth-steam.pass)
 rect(-2.758,steam.recess,.278,.164)
 rect(.749,steam.recess,4.278,.163)
 frontDoor(null,0,g)
 rect(-2.919,8.819,.113,10.597)
 rect(-2.569,15.485,.804,1.097)
 tables209(null,(q,w,d,i,bar)=>{
  // Clearances include the wooden backs. Share a single footprint
  // for close-set two-tops so the camera never enters a 6 cm gap.
  if(i>=3&&i<11){
   if(i===3)rect(-1.901,8.546,1.808,9.786)
  }else if(bar)rect(.611,15.177,4.558,1.791)
  else g.rect(q,0,0,w,d+.986,.04)
 })
}
