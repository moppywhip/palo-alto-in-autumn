// Independent of the street casting sequence. Fixed identities keep
// visitors and their paired gestures consistent on every approach.
import {coffee,phone,seated,talk} from './pose.js'
import {bowden} from './bowdenPlan.js'

export function bowdenVisitors(crowd){
 const g=crowd.nav
 const add=(id,k,c,s,p)=>crowd.static.push({
  index:54410+id,phase:id*2.613%6.28,delta:id*.358%1,k,c,s,...p
 })
 for(const row of g.seatRows||[]){
  if(row.site!==bowden||!row.visitor)continue
  const [id,k,c,s]=row.visitor
  const {x,z,center:a,base:y}=row,support={raise:(.465+row.raise)/s-.465,foot:0,bench:true,lap:'both'}
  if(row.aisle){
   support.lap=-1
   support.rests=[null,[.423/s,.795/s,.163/s]]
  }
  add(id,k,c,s,{x,y,z,a,act:seated,support})
 }
 // Stay off the cycle path, including the approach to the rack.
 for(const [id,x,z,a,act,k,c,s]of [
  [4,-144.77,2494.55,-1.023,phone,36,0x254f58,.982],
  [5,-116.09,2500.18,2.016,coffee,39,0xc48b46,.966],
  [6,-149.69,2526.36,.459,talk,30,0x963f37,.979],
  [7,-148.52,2526.86,-2.881,talk,25,0x355867,1.026]
 ]){
  if(!g.occupied(x,z,.39)&&!g.inside(x,z))add(id,k,c,s,{x,y:g.floor({x,z}),z,a,act})
 }
}
