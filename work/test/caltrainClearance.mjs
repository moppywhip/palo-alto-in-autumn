// Measure the physical render mesh, as well as the analytical walkable
// surface. A closed stair stringer or a cabinet intruding into the return
// flight must fail this even if the controls can walk straight through it.
import assert from 'node:assert/strict'
import {trainModel} from '../src/train.js'
import {setPrinter} from '../src/atlas.js'
import {aisle,walkingFloor} from '../src/caltrainWalk.js'
import {fleet,hasCab,carBay,carOffset,carModel,cabEnd,halfCar,coachLength,cabExtension} from '../src/caltrainLayout.js'
const {abs,min,max}=Math
setPrinter(()=>[0,0,1,1])

const origin=Math.ceil(10*(coachLength/2+cabExtension+1.6))
function geometry(key,l){
 const b=trainModel(key,l,{oldPaloAlto:true})
 const rows=Array.from({length:2*origin},()=>[])
 for(let i=0;i<b.ii;i+=3){
  const tri=[]
  for(let j=0;j<3;j++){
   const r=b.i[i+j]*5
   tri.push([b.v[r],b.v[r+1],b.v[r+2]])
  }
  const [[x,y,z],[X,Y,Z],[u,v,w]]=tri
  const top=max(y,Y,v),bot=min(y,Y,v)
  if(top<.447||bot>4.651)continue
  const low=min(x,X,u),high=max(x,X,u)
  const a=X-x,b0=Z-z,c=u-x,d=w-z,det=a*d-b0*c
  if(abs(det)<1e-10)continue
  const q={x,y,z,a,b:b0,c,d,det,dy:Y-y,dv:v-y,left:min(z,Z,w),right:max(z,Z,w),low,high}
  for(let k=Math.floor(low*10)+origin;k<=Math.floor(high*10)+origin;k++)rows[k].push(q)
 }
 return rows
}

function trace(rows,x,z,y){
 let floor=-9,roof=9
 for(const f of rows[Math.floor(x*10)+origin]){
  if(x<f.low||x>f.high||z<f.left||z>f.right)continue
  const dx=x-f.x,dz=z-f.z
  const a=(dx*f.d-dz*f.c)/f.det,b=(dz*f.a-dx*f.b)/f.det
  if(a<-.00001||b<-.00001||a+b>1.00001)continue
  const h=f.y+f.dy*a+f.dv*b
  if(h<=y+.184)floor=max(floor,h)
  else roof=min(roof,h)
 }
 return {floor,roof}
}

let measured=0,head=9,step=0
for(const key of fleet)for(const l of [1,2]){
 const {upperEnd}=carBay(key)
 const route=key===19?-1:1
 const j=Array.from({length:7},(_,j)=>j).find(i=>carModel(i,route)===key)
 assert.notEqual(j,undefined)
 const base=carOffset(j,route)
 const rows=geometry(key,l)
 for(const upper of [false,true])for(const d of [-1,1]){
  const end=upper?upperEnd:hasCab(key)&&d>0?cabEnd-.259:halfCar(key)
  for(let x=.013;x<end;x+=.039){
   const t=x*d
   const [lo,hi]=aisle(t,key,upper,false)
   assert(hi>lo)
   for(const frac of [.002,.23,.5,.77,.998]){
    const z=lo+frac*(hi-lo)
    const expected=walkingFloor({u:base+t,d:route,l:z,upper})
    const {floor,roof}=trace(rows,t,z,expected)
    head=min(head,roof-expected)
    step=max(step,abs(expected-floor))
    const error=JSON.stringify({key,l,t,z,upper,expected,floor,roof})
    assert(abs(expected-floor)<.16,'Missing step '+error)
    assert(roof-expected>1.756,'Obstacle in route '+error)
    measured++
   }
  }
 }
}
console.log('Train floor and passenger clearance',{measured,head,step})
