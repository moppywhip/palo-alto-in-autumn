// Taste, 423 University. The first room faces the street, with a
// retracting gate and a pair of doors set at the back of the terrace.
import {Frame} from './mesh.js'
import {pi,sin} from './palette.js'
import {swingPair} from './doors.js'

export const taste={name:'Taste',x:384.978,z:-11.43,a:0,y:.162,half:3.782,depth:19.386,ceiling:4.601,lights:[]}
export const at423=b=>new Frame(b,taste.x,taste.z,0,taste.y)
export const half=3.606
export const terrace=4.616,entryX=1.447,entryW=2.119,entryH=2.472
export const doorway=q=>q.sub(entryX,-terrace)
export const tableH=.769,gap=.672
export const signstand=f=>f.sub(2.865,.412,-.246,-.021)
export const partition=f=>f.sub(-.142,-1.943)
export const pots=[[-.813,1.898],[.498,1.944]]
export const heaters=[[-1.273,1.894],[-3.224,3.863],[2.734,3.925]]
export const counter=15.616
export const rowD=[6.726,8.749,11.652,13.697]
export const shadeLine=[5.863,7.218,8.757,10.181,11.531,12.924,14.256]
export const tasteRoom={
 name:taste.name,grid:[taste.x+entryX-6,taste.z+1.5-21.25,80,172,48,170],
 contains:(u,v)=>Math.abs(taste.x-u)<3.691&&v<taste.z+.004&&v>taste.z-taste.depth
}

// Positive numbers eat with chopsticks. Negative numbers are waiting or
// in conversation. Each number also chooses a different guest model.
const porch=[
 [0,0,-30,-34,0,0],[0,0,0,0],[24,27,29,30],[-23,0,-21,0],[0,0]
]
const left=[
 [0,-44,0,-28],[30,22,24,29],[0,0,0,0],[-31,-21,-33,-30]
]
const middle=[
 [24,29,0,0],[21,23,30,28],[0,-25,-22,-31],[26,28,21,25]
]
const right=[
 [23,21,30,25],[-29,-22,0,0],[21,31,28,23],[0,0,0,0]
]
export function tasteTables(b,table,seat){
 const f=at423(b)
 function group(x,d,yaw,kind,key,party){
  const q=f.sub(x,-d,yaw),n=party.length/2
  table?.(q,n,kind,key,party)
  for(let j=0;j<n;j++)for(let [v,s]of [-1,1].entries()){
   const k=party[2*j+v]
   const twist=k?0:.116*sin(key*23+v+j*4)
   const p=q.sub((j-(n-1)*.5)*.712,(k?gap:.614)*s,(s>0?pi:0)+twist)
   seat?.(p,k,kind,key*7+j*3+v)
  }
 }
 group(-2.112,.864,pi/2,'wicker',0,porch[0])
 group(-.076,.613,pi/2,'wicker',1,porch[1])
 group(-2.315,3.226,pi/2,'wicker',2,porch[2])
 group(-.537,3.289,pi/2,'wicker',3,porch[3])
 group(2.981,2.36,0,'slat',4,porch[4])
 for(let [i,d]of rowD.entries()){
  group(-2.756,d,0,'round',5+i,left[i])
  group(.019,d+.059,pi/2,i===0?'slat':'round',9+i,middle[i])
  group(2.737,d-.033,0,'round',13+i,right[i])
 }
}
export function tasteGuests(at){
 tasteTables(null,null,(q,n)=>{
  if(!n)return
  at(q,0,0,pi/2,n>0?1:0,n>0?52+(n-20)%12:-n,n>0?1:.982)
 })
 const f=at423(null)
 for(let [x,d,a,p,k]of [
  [-2.263,16.391,1.217,2,46],[-1.429,16.515,1.784,4,44],
  [1.536,16.377,1.527,3,45],[2.247,17.945,-1.166,4,50]
 ])at(f,x,-d,a,p,k,.981)
}

export function tasteWalls(g){
 const f=at423(null)
 const rect=(x,d,w,h,r=.023)=>g.rect(f,x,-d,w,h,r)
 // Service area joins the alley. Keep the side walls solid along both
 // buildings and seal the narrow return at the historic parcel line.
 g.poly([381.076,-11.43,381.455,-11.43,381.455,-26.863,388.473,-26.863,
  388.473,-11.43,388.76,-11.43,389.12,-38.85,381.079,-38.991])
 for(let s of [-1,1])rect(s*3.387,.27,.797,.746)
 g.rect(signstand(f),0,0,.698,.542,.022)
 for(let [x,d]of pots)g.post(f,x,-d,.244)
 for(let [x,d]of heaters)g.post(f,x,-d,.246)
 g.rect(partition(f),0,0,.894,.312,.024)
 rect(3.45,1.952,.249,2.26)
 const a=entryX-entryW/2,b=entryX+entryW/2
 rect((a-half)*.5,terrace,a+half,.179)
 rect((b+half)*.5,terrace,half-b,.172)
 swingPair(doorway(f),0,g,entryW,entryH,0)
 tasteTables(null,(q,n,kind)=>{
  if(kind==='wicker')g.rect(q,0,0,.713*n+.053,1.755,.024)
  else g.rect(q,0,0,.718*n+.03,.863,.026)
 },(p,k,kind)=>g.post(p,0,0,kind==='wicker'?.322:.291))
}

function lamp(x,d,y,r,k,c=0xffcc89){
 taste.lights.push([taste.x+x,taste.y+y,taste.z-d,r,k,c])
}
for(let s of [-1,1]){
 lamp(s*2.662,.557,2.486,2.381,.399,0xff7044)
 for(let d of [1.54,3.393])lamp(s*2.108,d,2.833,3.366,.466,0xffe7bd)
 for(let d of rowD)lamp(s*2.738,d,2.512,2.696,.526,0xffca7e)
 lamp(s*3.211,10.118,1.991,1.853,.367)
 lamp(s*1.189,15.621,2.786,3.371,.593,0xffdeac)
 lamp(s*2.717,17.121,2.712,3.019,.437,0xffd999)
}
lamp(-.118,2.25,2.489,2.991,.466,0xffd69f)
lamp(1.519,4.393,2.582,2.178,.244,0xff826a)
lamp(.134,17.72,2.911,3.921,.627,0xfff8ec)
for(let [i,d]of shadeLine.entries()){
 const warm=i%3!==1
 lamp(.061,d,2.391,2.734,warm?.419:.382,warm?0xffb870:0x95e7da)
}
