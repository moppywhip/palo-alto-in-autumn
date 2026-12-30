import assert from 'node:assert/strict'
import {d,w} from './eastWalks.js'
import {pose,Stride} from '../src/pose.js'
import {person,whenSeated,shoulders} from '../src/person.js'
import {meyGuests,kebab} from '../src/emersonMeyPlan.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {westShops} from '../src/westShops.js'

// Slice the detailed bar or shared table along the centreline of the
// occupied seat. A clear path to the door cannot detect knees inside the
// cabinet, or shoes below the actual top of the stool's brass foot rail.
const meshes=new Map()
function section(a){
 const id=kebab.contains(a.x,a.z)?59640:59641
 if(!meshes.has(id)){
  const b=new Batch()
  westShops[id](b,d.b.find(t=>t[0]===id),2)
  meshes.set(id,b)
 }
 const b=meshes.get(id),C=Math.cos(a.a),S=Math.sin(a.a)
 const p=i=>{
  const j=5*b.i[i],x=b.v[j]-a.x,z=b.v[j+2]-a.z
  return [x*C+z*S,b.v[j+1]-a.y,z*C-x*S]
 }
 let panel=2,slab=2,top=0,bottom=0,rail=0
 for(let i=0;i<b.ii;i+=3){
  const m=b.n[b.i[i]*4+3]
  if(m!==M.MAPLE&&m!==M.STONE&&m!==M.CHROME)continue
  const [x,y,z]=p(i)
  if(x<.116||x>.711)continue
  const [u,v,w]=p(i+1),[U,V,W]=p(i+2)
  if(Math.min(z,w,W)>0||Math.max(z,w,W)<0)continue
  // A low horizontal brass rail crosses the front legs at foot height.
  if(m===M.CHROME){
   if(Math.max(x,u,U)<.249&&y>.24&&y<.318)rail=Math.max(rail,y,v,V)
   continue
  }
  // The counter lip and lower face run perpendicular to the diner.
  if(Math.hypot(x-u,x-U)>.001)continue
  const lo=Math.min(y,v,V),hi=Math.max(y,v,V)
  if(lo<.231&&hi>.941)panel=Math.min(panel,x)
  if(hi>1.04&&lo>.961&&lo<1.033&&x<slab){top=hi;bottom=lo;slab=x}
 }
 return {slab,top,bottom,panel,rail}
}

const J=new Float32Array(Stride)
let samples=0,stools=0
// Animate the same two-joint blend used for the actual diner, including
// sleeve, watch, shoe and fingertip vertices. At least one foot and one
// hand should come within 5 mm of their respective support surfaces.
function contact(a){
 const {slab,top,bottom,panel,rail}=section(a)
 const {support,pair,index,phase,act,k}=a
 assert(Math.abs(support.tabletop-top)<.001&&Math.abs(support.edge-slab)<.001)
 assert(rail>0&&panel<1)
 const body=person(whenSeated(k),2),V=body.v,wide=shoulders(k)
 let hand=1.5,sole=1.5,knee=1.5,shirt=1.5
 for(let n=0;n<54;n++){
  pose(J,0,act,n*.235,0,0,0,index,phase,0,1.34,wide,null,support,pair,null,k)
  samples+=body.vi
  for(let j=0;j<body.vi;j++){
   const t=j*5,F=V[t+3]*12,u=V[t+4],S=(u|0)*12,f=u-(u|0)
   const x=V[t],y=V[t+1],z=V[t+2]
   const tr=i=>J[i]*x+J[i+1]*y+J[i+2]*z+J[i+3]
   const X=(1-f)*tr(F)+f*tr(S),Y=(1-f)*tr(F+4)+f*tr(S+4)
   if(Y<bottom)knee=Math.min(knee,panel-X)
   if(X>.168&&X<.207)sole=Math.min(sole,Y-rail)
   if(X>=slab&&Y>(top+bottom)/2)hand=Math.min(hand,Y-top)
   if(X>=slab&&Y<=(top+bottom)/2)shirt=Math.min(shirt,bottom-Y)
  }
 }
 const note=JSON.stringify({x:a.x,z:a.z,slab,top,bottom,panel,rail,hand,sole,knee,shirt})
 assert(hand>=-.001&&hand<.005,note)
 assert(sole>=-.001&&sole<.005,note)
 assert(knee>0&&shirt>0,note)
 stools++
}

meyGuests((q,k,h)=>{
 if(h)contact(w.life.crowd.patrons.find(o=>Math.hypot(q.x-o.x,q.z-o.z)<.001))
},()=>{})
assert(stools>=8&&meshes.size===2)
console.log({stools,samples})
