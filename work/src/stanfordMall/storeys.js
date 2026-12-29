import {bounds} from '../mesh.js'
import {abs,clamp} from '../palette.js'

// The paper map, route finder and ground crowd all use the street level.
// Upstairs has its own solids, seat approaches and walls, but shares the
// visible geometry, rooms and lamp positions with the rest of the city.
export function galleries(plan,room,heights,flights){
 const [x,z,X,Z]=bounds(room.outline)
 plan.halls.push({x,z,X,Z,room,heights,flights})
 return heights.map((y,index)=>{
  if(!index)return plan
  const deck=Object.create(plan)
  deck.cells=new Map()
  deck.plane=[]
  deck.nav=[]
  deck.layer=index
  plan.nav.push(g=>{
   const a=g.above(index)
   for(let build of deck.nav)build(a)
  })
  return deck
 })
}
function at(plan,x,z){
 for(let t of plan.halls){
  if(x>=t.x&&x<=t.X&&z>=t.z&&z<=t.Z&&t.room.contains(x,z))return t
 }
}
// Flanking handrails prevent entry through a side. As the walker moves
// off a landing, select the connected floor by height. Flights directly
// above one another are independent even over the same point on the map.
export function landing(plan,x,z,last){
 const hall=at(plan,x,z)
 if(!hall)return last?.layer?false:null
 const {heights,flights}=hall
 const from=last?.y??heights[0],layer=last?.layer||0
 let next=null,delta=.268
 for(let {q,from:i,to:j,width,run} of flights){
  if(i!==layer&&j!==layer)continue
  const u=(x-q.x)*q.u+(z-q.z)*q.v
  if(abs(u)>width/2)continue
  const v=(z-q.z)*q.u-(x-q.x)*q.v
  if(abs(v)>run/2)continue
  const t=clamp(.5-v/run),y=heights[i]+(heights[j]-heights[i])*t
  if(abs(y-from)>=delta)continue
  delta=abs(y-from)
  next={y,layer:t<.5?i:j}
 }
 if(next)return next
 const y=heights[layer]
 if(abs(y-from)>.268)return false
 return layer?{layer,y}:null
}
export function slabHeight(plan,x,z,layer){
 return at(plan,x,z)?.heights[layer]
}
