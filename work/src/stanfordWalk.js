// The north shared path runs through the arch, crosses Palo Road and
// Arboretum Road, then curves onto the walk on the north rim of the Oval.
// Shared coordinates in metres, drawn from the OpenStreetMap cycleways.
// Do not re-route this scenic approach through the traffic lanes.
import {atStanford} from './grounding.js'
export const inbound=[[-464.204,33.106],
 [-474.618,36.643],
 [-487,41.05],
 [-505,48.3],
 [-536,59.34],
 [-541.1,61.4],
 [-543.3,65],
 [-560.7,72.8],
 [-566.8,72.7],
 [-795.3,170.6],
 [-817.5,180.2],
 [-863.8,200.3],
 [-1160.1,328.6],
 [-1183.5,338.6],
 [-1185.6,340.5],
 [-1189.3,341.1],
 [-1374.4,421.1],
 [-1382.8,425],
 [-1487.7,469.9],
 [-1498.8,475],
 [-1517.8,483.6],
 [-1534.8,482.2]]
export const ovalWalk=[[-1540.4,488.8],[-1546.6,496.1],[-1652.8,542.1],[-1662.3,542.5],
 [-1668.9,545.4],[-1675.5,551.7],[-1739.4,579],[-1749.6,582.9],[-1754.5,599.8],
 [-1804,620],[-1840,636],[-1890,658],[-1939,680.9]]

const gate={id:'gates',x:inbound[0][0],z:inbound[0][1],a:2.848,b:.256}
const norm=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function join(a,b){
 if(!a||!b)return null
 return [...a,...b.slice(norm(a.at(-1),b[0])<.024?1:0)]
}
function link(a,b){
 if(norm(a,b)<.03)return [a]
 const path=globalThis.stanfordPath(...a,...b)
 return path?.length?path:null
}
// Join the shared path to the rest of the network at a logical junction.
// For other journeys (e.g., the museum to the library), use direct routing.
function gateTrip(end,returning){
 const [x,z]=end
 let n=4
 if(x< -1450&&z>420&&z<800)n=inbound.length-1
 else if(x< -1210&&z>180&&z<1040)n=12
 else if(x< -803&&z>112&&z<1170)n=10
 else if(x< -570&&z>81)n=7
 const outline=inbound.slice(0,n+1)
 if(n===inbound.length-1&&x< -1760&&z>535&&z<735)
  outline.push(...ovalWalk.slice(0,10))
 const last=outline.at(-1)
 const line=returning?join(link(end,last),outline.reverse()):join(outline,link(last,end))
 if(line)return line
 const entry=inbound.slice(0,5)
 return returning?join(link(end,entry[4]),entry.reverse()):join(entry,link(entry[4],end))
}
export function crossCampus(plan,position,to,scenic,Trail){
 const start=[position.x,position.z],end=[to.x,to.z]
 const here=atStanford(...start),there=atStanford(...end)
 if(!here&&!there)return undefined
 if(!globalThis.stanfordPath)return null
 let route=null
 if(here&&there){
  route=link(start,end)
 }else{
  const campus=gateTrip(here?start:end,here)
  if(!campus)return null
  let town
  if(norm(here?end:start,inbound[0])<.02)town={line:[inbound[0]]}
  else town=here?plan.build(gate,to,scenic):plan.build(position,gate)
  if(!town)return null
  route=here?join(campus,town.line):join(town.line,campus)
 }
 return route?new Trail(route.length>1?route:[start,end],to):null
}
