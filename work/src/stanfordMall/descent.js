import {abs,ceil,hypot} from '../palette.js'
import {station,fraction,tread,walkDown,closeFlight} from './flight.js'

function findFlight(hall,x,z,{layer,y}){
 // A route may be requested while already partway up or down. The
 // floor index changes half-way, so also compare the incline height.
 for(const flight of hall.flights){
  const {from,to}=flight
  if(from!==layer&&to!==layer)continue
  const s=station(flight,x,z,.043)
  if(s===undefined)continue
  const h=hall.heights[from]+fraction(flight,s)*(hall.heights[to]-hall.heights[from])
  if(abs(h-y)<.086)return {flight,s}
 }
}
const top=f=>tread(f,f.run+(f.head??2.449))
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
export function landingPlanner(paths,hall,k,flight){
 const planners=paths.sales??=new Map()
 if(!planners.has(flight)){
  const floor=paths.g.above(k)
  // Closed rails still allow the regular motor to reach the next
  // storey. Close the mouths while searching on a single floor, then
  // traverse the chosen flight explicitly down the centre of its lane.
  const guard=Object.create(floor)
  guard.caps=new Map([...floor.caps].map(([key,v])=>[key,v.slice()]))
  guard.barriers=[]
  guard.footprints=[]
  guard.solids=new Map([...floor.solids].map(([key,v])=>[key,v.slice()]))
  for(let f of hall.flights)if(k===f.from||k===f.to)closeFlight(guard,f)
  for(let a of paths.g.standing||[]){
   if(abs(a.y-hall.heights[k])>.83||!hall.upper.contains(a.x,a.z))continue
   guard.wall(a.x,a.z,a.x,a.z,.306)
  }
  const step=.2,[x,z]=top(flight)
  const i=ceil((x-hall.x)/step)+1,j=ceil((z-hall.z)/step)+1
  const width=i+ceil((hall.X-x)/step)+3,height=j+ceil((hall.Z-z)/step)+3
  planners.set(flight,{plan:new paths.constructor(guard,paths.doors),grid:[x-i*step,z-j*step,width,height,j*width+i],step})
 }
 return planners.get(flight)
}
export function descend(paths,center,position){
 const {x,z,deck}=position,hall=center.halls.find(a=>(deck.layer?a.upper:a.room).contains(x,z))
 if(!hall)return null
 const line=[[x,z]]
 let k=deck.layer
 const on=findFlight(hall,x,z,deck)
 if(on){
  walkDown(line,on.flight,on.s)
  k=on.flight.from
 }
 // Prefer the nearer landing. Try the other end if a shelf or a
 // closed partition makes that landing unreachable from this aisle.
 while(k>0){
  const start=line.at(-1),options=hall.flights.filter(a=>a.to===k&&a.from<k)
  options.sort((a,b)=>dist(start,top(a))-dist(start,top(b)))
  let found=false
  for(let stair of options){
   const {plan,grid,step}=landingPlanner(paths,hall,k,stair)
   const p=plan.fromStore(start,0,grid,step)
   if(!p)continue
   line.push(...p.slice(1))
   walkDown(line,stair)
   found=true;k=stair.from
   break
  }
  if(!found)return null
 }
 return line
}
