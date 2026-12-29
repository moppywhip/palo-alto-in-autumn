// Check skeleton endpoints in world space while walking, leaning in with
// a plate and withdrawing from each of the accessible chairs.
import assert from 'node:assert/strict'
import {Z,chairPositions} from '../src/zolaPlan.js'
import {diningSeats} from '../src/dining.js'
import {setDown,awayAt,serverPose,handoff} from '../src/tableService.js'
import {Stride,transform} from '../src/pose.js'
import {mealMesh} from '../src/meals.js'
import {person,shoulders} from '../src/person.js'
import {counter,room,stools,tables,barDepth,tableCandle,tableBottle} from '../src/unionTables.js'
import {curbSeats,windowTables,patioBottle,patioCandle} from '../src/unionOutside.js'
import {unionGuests} from '../src/union271.js'
import {wildGuests} from '../src/wildTables.js'

const {hypot,abs,sin,cos,min,max}=Math
const seats=[],staff=[],J=new Float32Array(Stride)
unionGuests(seat=>seats.push(seat),(f,x,z)=>staff.push(f.sub(x,z)))
wildGuests((f,x,z)=>seats.push(f.sub(x,z)))
const aisle=room(null)
const chairs=stools.map((x,j)=>counter(null).sub(x,barDepth(j)))
tables(null,null,p=>chairs.push(p))
const zolaChairs=[]
chairPositions(null,q=>zolaChairs.push(q))
const street=[]
curbSeats(null,null,(f,i)=>{if(i>=5)street.push(f)})
windowTables(null,null,f=>street.push(f))

// Include the water bottle's full diameter even though the neck and
// the shoulder narrow at the height of the serving arm.
const objects=[]
function obstacle(q,r,h,label){
 objects.push({x:q.x,y:q.y+h,z:q.z,r,label})
}
tables(null,(p,j,h)=>{
 const f=p.sub(0,0,0,h),c=tableCandle(f,j),v=tableBottle(f,j)
 if(c)obstacle(c,.036,.071,'candle')
 if(v)obstacle(v,.046,.265,'bottle')
})
curbSeats(null,(q,i)=>{
 const t=patioCandle(q,i)
 if(t)obstacle(t,.036,.071,'candle')
 obstacle(patioBottle(q,i),.046,.265,'bottle')
})
assert.equal(objects.length,33)

// Underside of the porcelain plate and aluminium pan, from the model.
function underside(b,pizza){
 const target=pizza?.094:.0027
 const cur=[],used=new Set()
 for(let i=0;i<b.vi;i++){
  const [x,y,z]=b.v.subarray(i*5,i*5+3)
  if(Math.abs(z)>1e-7||x<=0)continue
  if(!cur.length&&(Math.abs(y-target)>.00002||x>.001))continue
  if(used.has(x))continue
  used.add(x)
  if(cur.length&&x<cur.at(-1)[0])break
  cur.push([x,y])
 }
 const R=cur.at(-1)[0]
 assert(cur.length>=5&&R>.144&&R<.160)
 const height=distance=>{
  let i=cur.length-1
  while(i>1&&distance<cur[i-1][0])i--
  const [x,y]=cur[i],[a,b]=cur[i-1]
  return b+(y-b)*(Math.min(distance,x)-a)/(x-a)
 }
 return {R,height}
}
const serving=[0,1,2,3,4,5].map(i=>underside(mealMesh(150+i,2),i===3))
const limbs=new Map()
function arm(k,h){
 const key=100*k+h
 if(!limbs.has(key)){
  const b=person(k,2),list=[]
  for(let i=0;i<b.vi;i++){
   const j=i*5,m=b.v[j+3],s=b.v[j+4]
   if(m!==h&&m!==h-1)continue
   list.push({m,p:b.v.slice(j,j+3),next:s|0,w:s%1})
  }
  limbs.set(key,list)
 }
 return limbs.get(key)
}
let frames=0,nearest=Infinity,highest=0,utensil=Infinity,countertop=Infinity,props=Infinity
for(const q of diningSeats)for(let choice=0;choice<2;choice++){
 const {plate:f,id}=q.table
 const item=(q.venue-1)*2+choice
 const {R,height}=serving[item]
 const water=f.p(.223,.092,-.136)
 const close=objects.filter(v=>hypot(v.x-f.x,v.z-f.z)<1.26)
 close.push({x:water[0],y:water[1]+.005,z:water[2],r:.036,label:'glass'})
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
  }else if(q.venue===3){
   assert(Z.contains(x,z),'server left the room')
   for(let chair of zolaChairs)assert(hypot(x-chair.x,z-chair.z)>.48,id+' chair in service path')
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
  for(const v of close){
   const diff=max(p[1]-v.y,hypot(p[0]-v.x,p[2]-v.z)-R-v.r)
   assert(diff>0,id+' plate touched '+v.label)
   props=min(props,diff)
  }

  let contact=0,gap=Infinity
  const C=cos(f.a),S=sin(f.a)
  for(const a of arm(k,h)){
   const {m,p:vertex,next,w}=a
   const U=transform(J,m,vertex)
   if(w){
    const V=transform(J,next,vertex)
    for(let j=0;j<3;j++)U[j]+=w*(V[j]-U[j])
   }
   const X=x+scale*(U[0]*cos(yaw)-U[2]*sin(yaw))
   const Y=q.base+scale*U[1]
   const Z=z+scale*(U[0]*sin(yaw)+U[2]*cos(yaw))
   for(const v of close){
    if(Y>v.y+.04||abs(X-v.x)>.14||abs(Z-v.z)>.14)continue
    props=min(props,max(Y-v.y,hypot(X-v.x,Z-v.z)-v.r))
   }
   const A=(X-f.x)*C+(Z-f.z)*S,B=(Z-f.z)*C-(X-f.x)*S,D=Y-f.y
   // Bound the fork and knife, including the height of the cloth.
   utensil=min(utensil,max(abs(A+.203)-.015,abs(B-.018)-.105,D-.019),
    max(abs(A-.193)-.01,abs(B-.019)-.114,D-.01))
   if(m!==h||t<.03||t>2.143)continue
   if(t>=1.16&&t<=2.09)countertop=min(countertop,D)
   const dist=hypot(p[0]-X,p[2]-Z)
   if(dist>R+.017)continue
   const dy=p[1]+height(dist)-Y
   const sep=max(dist-R,dy)
   gap=min(gap,sep)
   if(dist<=R&&dy>=0&&dy<.009)contact++
  }
  nearest=min(nearest,gap)
  if(t>=.03&&t<1.812){
   highest=max(highest,gap)
   assert(contact>=2&&gap<.003,id+' unsupported dish at '+t+' ('+contact+', '+gap+')')
  }
 }
}
assert(nearest>.0001,'fingers in the plate '+nearest)
assert(props>.002,'collision with glass or candle '+props)
assert(utensil>.0005,'hand in the cutlery '+utensil)
assert(countertop>.012,'fingers below the table '+countertop)
console.log({settings:diningSeats.length,frames,nearest,highest,utensil,countertop,props})
