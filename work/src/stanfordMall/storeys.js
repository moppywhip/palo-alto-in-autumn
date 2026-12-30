import {bounds} from '../mesh.js'
import {station,fraction,tread} from './flight.js'
import {abs,hypot,smooth} from '../palette.js'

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
 for(let flight of flights){
  const {from:i,to:j}=flight
  if(i!==layer&&j!==layer)continue
  const s=station(flight,x,z)
  if(s===undefined)continue
  const t=fraction(flight,s),y=heights[i]+(heights[j]-heights[i])*t
  if(abs(y-from)>=delta)continue
  delta=abs(y-from)
  next={y,layer:t<.5?i:j}
 }
 if(next)return next
 const y=heights[layer]
 if(abs(y-from)>.268)return false
 return layer?{layer,y}:null
}
// On the tangent to a curved flight a full trailing arm swings across
// the outer handrail. Ease into a closer view on both approaches.
export function curvedApproach(plan,x,z){
 const hall=at(plan,x,z)
 if(!hall)return 0
 let weight=0
 for(let f of hall.flights)if(f.turn){
  const radial=hypot(x-f.q.x,z-f.q.z)-f.turn.radius
  if(abs(radial)>2.11)continue
  const u=abs(radial)
  let approach=1
  if(station(f,x,z)===undefined){
   const distance=s=>{
    const [X,Z]=tread(f,s)
    return hypot(X-x,Z-z)
   }
   approach=1-smooth(.88,3.769,Math.min(distance(0),distance(f.run)))
  }
  weight=Math.max(weight,(1-smooth(.46,2.11,u))*approach)
 }
 return weight
}
export function slabHeight(plan,x,z,layer,eye){
 const hall=at(plan,x,z)
 if(!hall)return
 const {heights,flights}=hall
 if(!eye)return heights[layer]
 // A probe behind the player's shoulder can be several risers away.
 // It can also be on the preceding flight. Use the closest connected
 // tread, without the movement solver's per-step height limit.
 let y,best=Infinity
 for(let f of flights){
  if(f.from!==eye.layer&&f.to!==eye.layer)continue
  const s=station(f,x,z)
  if(s===undefined)continue
  const h=heights[f.from]+fraction(f,s)*(heights[f.to]-heights[f.from])
  const d=abs(h-eye.y)
  if(d<best){best=d;y=h}
 }
 return y??heights[layer]
}
