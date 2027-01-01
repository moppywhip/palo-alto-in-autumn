// Measure support under a rectangular tray or platter in its own frame.
import {starSeats,odoriSeats} from '../src/dining.js'
import {handoff,serverPose} from '../src/tableService.js'
import {Stride,transform} from '../src/pose.js'
import {arm} from './servingArm.js'
import {mealMesh} from '../src/meals.js'
import assert from 'node:assert/strict'

const {max,min,hypot,cos,sin,abs,floor}=Math
const J=new Float32Array(Stride)
function underside(key){
 const mesh=mealMesh(key,2),{v,i,ii}=mesh
 const grid=new Map()
 const bin=x=>floor(x*100)
 // Index low triangles so a fingertip under the long side cannot
 // appear to hold a missing corner of a rectangular serving dish.
 for(let j=0;j<ii;j+=3){
  const a=i[j]*5,b=i[j+1]*5,c=i[j+2]*5
  const x=v[a],z=v[a+2],y=v[a+1]
  if(min(y,v[b+1],v[c+1])>.028)continue
  const u=v[b]-x,w=v[b+2]-z,U=v[c]-x,W=v[c+2]-z
  const det=u*W-U*w
  if(abs(det)<1e-10)continue
  const triangle={x,z,y,u,w,U,W,d:v[b+1]-y,D:v[c+1]-y,det}
  for(let r=bin(min(x,v[b],v[c]));r<=bin(max(x,v[b],v[c]));r++)
   for(let s=bin(min(z,v[b+2],v[c+2]));s<=bin(max(z,v[b+2],v[c+2]));s++){
    const cell=r*64+s
    if(!grid.has(cell))grid.set(cell,[])
    grid.get(cell).push(triangle)
   }
 }
 return (X,Z)=>{
  let out=Infinity
  const tris=grid.get(bin(X)*64+bin(Z))
  if(!tris)return out
  for(const t of tris){
   const a=X-t.x,c=Z-t.z
   const l=(a*t.W-c*t.U)/t.det,h=(t.u*c-t.w*a)/t.det
   if(l>=-1e-7&&h>=-1e-7&&l+h<=1.0000001)out=min(out,t.y+t.d*l+t.D*h)
  }
  return out
 }
}
const bases=[164,165,166,167].map(underside)
const fmt=x=>Math.round(1e5*x)/100
let frames=0,delivered=0,nearest=Infinity,widest=0
for(const q of [...starSeats,...odoriSeats])for(let choice=0;choice<2;choice++){
 const {plate:f,id}=q.table
 const item=(q.venue-1)*2+choice,under=bases[item-6]
 const C=cos(f.a),S=sin(f.a),teaSide=id==='odori-counter'?-1:1
 const label=id+' order '+(choice+1)
 let cup=1,soy=1,utensils=1,counter=1
 for(let j=0;j<280;j++){
  frames++
  const t=j/120,d=handoff(q,{t,item}),{position:p,root,k,yaw,scale,joint}=d
  serverPose(J,0,d,t)
  const [x,,z]=root
  const h=joint.d>0?14:8
  let gap=Infinity,hits=0
  const ca=cos(p[3]),sa=sin(p[3])
  for(const a of arm(k,h)){
   const {m,p:vertex,next,w}=a
   const U=transform(J,m,vertex)
   if(w){
    const V=transform(J,next,vertex)
    for(let i=0;i<3;i++)U[i]+=w*(V[i]-U[i])
   }
   const X=x+scale*(U[0]*cos(yaw)-U[2]*sin(yaw))
   const Y=q.base+scale*U[1]
   const Z=z+scale*(U[0]*sin(yaw)+U[2]*cos(yaw))
   const A=(X-f.x)*C+(Z-f.z)*S,B=(Z-f.z)*C-(X-f.x)*S,D=Y-f.y
   const tgap=item<8?max(D-.16,hypot(A+.20744,B+.184)-.036):max(D-.086,hypot(A-teaSide*.202,B+.088)-.035)
   cup=min(tgap,cup)
   if(item<8)utensils=min(utensils,max(abs(A-.203)-.04,abs(B+.168)-.107,D-.015))
   else{
    const sgap=max(D-.022,hypot(A-teaSide*.199,B-.025)-.0374)
    soy=min(sgap,soy)
    utensils=min(utensils,max(abs(A)-.12,abs(B-.132)-.021,D-.012))
   }
   if(m!==h||t<.03||t>2.143)continue
   if(t>=1.16&&t<=2.09)counter=min(counter,D)
   const u=(X-p[0])*ca+(Z-p[2])*sa,v=(Z-p[2])*ca-(X-p[0])*sa
   if(abs(u)>.152||abs(v)>.109)continue
   const dy=p[1]+under(u,v)-Y
   if(dy<.009)hits++
   gap=min(gap,dy)
  }
  nearest=min(nearest,gap)
  assert(gap>.0001,label+' fingers through the rim at '+t+' ('+fmt(gap)+' mm)')
  if(t>=.03&&t<1.803){
   assert(hits>=2&&gap<.003,label+' unsupported at '+t+' ('+fmt(gap)+' mm)')
   widest=max(widest,gap)
  }
 }
 assert(cup>.004&&soy>.004,label+' hand touched a cup or sauce dish')
 assert(utensils>.004,label+' hand touched the place setting')
 assert(counter>.012,label+' fingers below the table')
 delivered++
}
assert.equal(delivered,14)
console.log({delivered,frames,nearest,widest})
