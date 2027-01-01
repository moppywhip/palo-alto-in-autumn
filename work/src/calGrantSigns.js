// Direction boards as seen from opposite approaches to the fields.
// The median board is lower and has two dark posts. The smaller
// courthouse sign stands on the east verge facing northbound drivers.
import {M,pi} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {pic,textFit} from './atlas.js'

const galvanised=0xb7bab3,dull=0x8f9491,white='#f5f7e6',green=0x167258
function face(court){
 return pic(court?'Grant court turn':'Grant paired guide',court?160:344,court?212:318,(c,w,h)=>{
  c.fillStyle='#126a51'
  c.fillRect(0,0,w,h)
  c.strokeStyle=c.fillStyle=white
  c.lineJoin='round'
  c.lineWidth=court?3:5
  c.strokeRect(5,5,w-10,h-10)
  const arrow=(x,y,k)=>{
   c.beginPath()
   c.moveTo(x-23*k,y-6)
   for(const [u,v]of [[4,-6],[4,-15],[26,0],[4,15],[4,6],[-23,6]])c.lineTo(x+u*k,y+v*Math.abs(k))
   c.closePath()
   c.fill()
  }
  const line=(name,x,y,width,height)=>textFit(c,name,x,y,width,height,'Sans',610,white)
  if(court){
   line('SUPERIOR',80,47,140,35)
   line('COURT',80,104,112,37)
   arrow(80,160,2.18)
  }else{
   c.fillRect(6,157,w-12,5)
   line('Oregon',203,49,187,48)
   line('Expwy',204,113,166,48)
   arrow(52,78,-1.12)
   line('Page Mill',169,206,259,48)
   line('Road',104,270,145,48)
   arrow(246,268,1.23)
  }
 })
}
const sites=[
 [-200.08,243.832,pi+.013,0,2.038,1.879,2.226],
 [-181.219,226.581,.048,1,.867,1.135,2.612]
]
function board(b,[i,y],l){
 const [x,z,a,court,w,h,mid]=sites[i],q=ash(b).sub(x,z,a,y)
 for(const x of court?[0]:[-.718,.718]){
  const height=mid+h*.395
  const c=court?galvanised:0x58554c
  q.box(x,height*.5,-.073,.097,height,.115,c,M.METAL)
  if(l){
   q.box(x,.097,-.073,.128,.197,.136,dull,M.METAL)
   for(let s of [-1,1])q.box(x,mid+h*s*.31,-.147,.151,.066,.037,galvanised,M.METAL)
  }
 }
 q.box(0,mid,0,w,h,.026,dull,M.METAL,62)
 q.front(0,mid,.013,w,h,green,M.METAL)
 if(!l)return
 q.front(0,mid,.017,w,h,0xffffff,M.SIGN,face(court))
 for(let s of [-1,1])q.box(0,mid+h*s*.31,-.038,w*.978,.082,.044,galvanised,M.METAL)
}
export function grantSigns(g,insert){
 const f=ash(null)
 for(const [i,[x,z,a,court]]of sites.entries()){
  const q=f.sub(x,z,a)
  for(const off of court?[0]:[-.718,.718])bollard(g,q,off,-.073,.093)
  insert(q.x,q.z,board,[i,g.height(q.x,q.z)],1.307)
 }
}
