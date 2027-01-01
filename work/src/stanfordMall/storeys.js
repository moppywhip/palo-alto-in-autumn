import {bounds} from '../mesh.js'
import {station,fraction,flightHeight,tread} from './flight.js'
import {abs,hypot,smooth,mix} from '../palette.js'

// The paper map, route finder and ground crowd all use the street level.
// Upstairs has its own solids, seat approaches and walls, but shares the
// visible geometry, rooms and lamp positions with the rest of the city.
export function galleries(plan,room,heights,flights,upper=room){
 const [x,z,X,Z]=bounds(upper===room?room.outline:[...room.outline,...upper.outline])
 plan.halls.push({x,z,X,Z,room,upper,heights,flights})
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
  if(x>=t.x&&x<=t.X&&z>=t.z&&z<=t.Z&&(t.room.contains(x,z)||t.upper.contains(x,z)))return t
 }
}
// Flanking handrails prevent entry through a side. As the walker moves
// off a landing, select the connected floor by height. Flights directly
// above one another are independent even over the same point on the map.
export function landing(plan,x,z,last){
 const hall=at(plan,x,z)
 if(!hall)return last?.layer?false:null
 const {heights,flights}=hall,layer=last?.layer||0
 const floor=hall.gradeAt?.(layer,x,z)??heights[layer]
 const from=last?.y??floor
 let next=null,delta=.268
 for(let flight of flights){
  const {from:i,to:j}=flight
  if(i!==layer&&j!==layer)continue
  const s=station(flight,x,z)
  if(s===undefined)continue
  const t=fraction(flight,s),y=flightHeight(hall,flight,t)
  if(abs(y-from)>=delta)continue
  delta=abs(y-from)
  next={y,layer:t<.5?i:j}
 }
 if(next)return next
 if(abs(floor-from)>.268)return false
 return layer?{layer,y:floor}:null
}
// On the tangent to a curved flight a full trailing arm swings across
// the outer handrail. Ease into a closer view on both approaches.
export function curvedApproach(plan,x,z,reach){
 const hall=at(plan,x,z)
 if(!hall)return reach
 let arm=reach
 for(let f of hall.flights)if(f.fork){
  const {leg,radius,turn}=f.fork
  const u=(x-f.q.x)*f.q.u+(z-f.q.z)*f.q.v
  const v=(z-f.q.z)*f.q.u-(x-f.q.x)*f.q.v
  const d=hypot(Math.max(0,-u,u-leg-radius*2),Math.max(0,abs(v)-turn-2*radius))
  const near=mix(1.68,1.087,smooth(leg-1.649,leg,u))
  arm=Math.min(arm,mix(near,reach,smooth(.164,2.924,d)))
 }else if(f.tee){
  const u=(x-f.q.x)*f.q.u+(z-f.q.z)*f.q.v
  const v=(z-f.q.z)*f.q.u-(x-f.q.x)*f.q.v
  const a=abs(u),b=abs(v),r=f.tee.edge,l=r+f.tee.leg
  const d=Math.min(hypot(Math.max(a-l,0),Math.max(b-r,0)),
                   hypot(Math.max(a-r,0),Math.max(v,-l-v,0)))
  const landing=smooth(r+1.95,r,Math.max(a,b))
  arm=Math.min(arm,mix(mix(1.839,1.283,landing),reach,smooth(.04,2.74,d)))
 }else if(f.fold){
  // On both sides of a dogleg the camera must stay in the current
  // aisle as the player turns back through a half circle.
  const v=(z-f.q.z)*f.q.u-(x-f.q.x)*f.q.v
  const u=(x-f.q.x)*f.q.u+(z-f.q.z)*f.q.v
  const {leg,depth,pitch}=f.fold
  const d=hypot(Math.max(0,abs(v)-pitch-f.width*.5),Math.max(0,-u,u-leg-depth))
  const landing=smooth(leg-2.077,leg-.135,u)
  const limit=mix(1.817,1.223,landing)
  arm=Math.min(arm,mix(limit,reach,smooth(.24,2.87,d)))
 }else if(f.turn){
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
  arm=Math.min(arm,mix(reach,1.817,(1-smooth(.46,2.11,u))*approach))
 }
 return arm
}
export function slabHeight(plan,x,z,layer,eye){
 const hall=at(plan,x,z)
 if(!hall)return
 const {heights,flights}=hall
 const floor=hall.gradeAt?.(layer,x,z)??heights[layer]
 if(!eye)return floor
 // A probe behind the player's shoulder can be several risers away.
 // It can also be on the preceding flight. Use the closest connected
 // tread, without the movement solver's per-step height limit.
 let y,best=hall.gradeAt?abs(floor-eye.y):Infinity
 for(let f of flights){
  if(f.from!==eye.layer&&f.to!==eye.layer)continue
  const s=station(f,x,z)
  if(s===undefined)continue
  const h=flightHeight(hall,f,fraction(f,s))
  const d=abs(h-eye.y)
  if(d<best){best=d;y=h}
 }
 return y??floor
}
