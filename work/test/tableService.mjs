// Check skeleton endpoints in world space while walking, leaning in with
// a plate and withdrawing from each of the accessible chairs.
import assert from 'node:assert/strict'
import {diningSeats} from '../src/dining.js'
import {setDown,awayAt,serverPose,handoff} from '../src/tableService.js'
import {Stride,transform} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {counter,room,stools,tables,barDepth} from '../src/unionTables.js'
import {curbSeats,windowTables} from '../src/unionOutside.js'
import {unionGuests} from '../src/union271.js'
import {wildGuests} from '../src/wildTables.js'

const {hypot,abs,sin,cos}=Math
const seats=[],staff=[],J=new Float32Array(Stride)
unionGuests(seat=>seats.push(seat),(f,x,z)=>staff.push(f.sub(x,z)))
wildGuests((f,x,z)=>seats.push(f.sub(x,z)))
const aisle=room(null)
const chairs=stools.map((x,j)=>counter(null).sub(x,barDepth(j)))
tables(null,null,p=>chairs.push(p))
const street=[]
curbSeats(null,null,(f,i)=>{if(i>=5)street.push(f)})
windowTables(null,null,f=>street.push(f))
const digits=[[.033,.697],[.015,.691],[-.003,.697],[-.021,.715],[.045,.745]]
let frames=0
for(const q of diningSeats)for(let choice=0;choice<2;choice++){
 const {plate:f,id}=q.table
 const item=(q.venue-1)*2+choice
 const radius=[.156,.151,.145,.159][item]
 const water=f.p(.223,.092,-.136)
 let before
 for(let i=0;i<=Math.ceil(awayAt*90);i++){
  const t=i/90,d=handoff(q,{t,item}),{position:p,root,k,yaw,scale,joint}=d
  frames++
  if(t>=setDown)assert.deepEqual(p,[f.x,f.y,f.z,f.a])
  if(t>=awayAt){assert(!root);break}
  assert(d.fade>=0&&d.fade<=1&&Number.isFinite(yaw))
  serverPose(J,0,d,t)
  assert(J.every(Number.isFinite),id+' missing joint')
  const [x,,z]=root
  for(const a of seats.concat(q))assert(hypot(x-a.x,z-a.z)>.424,id+' occupied chair')
  if(q.table.outside){
   for(const f of street)assert(hypot(x-f.x,z-f.z)>.423,id+' server hit outdoor chair')
   assert(z> -10.64&&z< -7.082,id+' service outside the brick walk')
   if(id==='271-window')assert(x>134.933&&x<135.746)
   if(id==='271-curb')assert(x>134.617&&x<135.337)
  }else if(q.table.bar){
   // The service path stays on the work side, between two bartenders.
   assert(x>137.328&&x<137.5&&z> -23.037&&z< -21.944,'server left the bar')
   for(const a of staff)assert(hypot(x-a.x,z-a.z)>.485,'bartenders share a mark')
  }else if(q.venue===1){
   assert(abs(x-aisle.x)<.12,id+' server left the central aisle')
   for(const a of chairs)assert(hypot(x-a.x,z-a.z)>.78,id+' chair or stool in service path')
  }
  if(before)assert(hypot(x-before[0],z-before[2])<.013)
  before=root
  const point=(h,u,y,v)=>{
   const [a,b,c]=transform(J,h,[u,y,v])
   return [x+scale*(a*cos(yaw)-c*sin(yaw)),q.base+b*scale,z+scale*(a*sin(yaw)+c*cos(yaw))]
  }
  const side=joint.d,h=side>0?14:8,w=side*.194*shoulders(k)
  const wrist=point(h,0,.843,w),forearm=point(h-1,0,.843,w)
  assert(hypot(...wrist.map((n,j)=>n-forearm[j]))<.001,id+' separated wrist')
  const clear=(a,r)=>a[1]>water[1]+.005||hypot(a[0]-water[0],a[2]-water[2])>.036+r
  assert(clear(p,radius),id+' glass hit by plate')
  let contact=0
  for(const [u,y]of digits){
   const tip=point(h,u,y,w-.032*side)
   assert(clear(tip,.008),id+' glass hit by finger')
   const dist=hypot(tip[0]-p[0],tip[2]-p[2])
   if(dist>radius)continue
   // The pizza pan is above the wire stand. Measure the raised rim
   // that actually rests on the palm, with 8 mm fingertip pads.
   const dy=tip[1]-p[1]-(item===3?.094:0)
   assert(dy<.003,id+' fingers above plate')
   if(abs(dy)<.009)contact++
  }
  if(t<1.524)assert(contact>=2,id+' unsupported dish at '+t)
 }
}
console.log({settings:diningSeats.length,frames})
