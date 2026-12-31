// The north shared path runs through the arch, crosses Palo Road and
// Arboretum Road, then curves onto the walk on the north rim of the Oval.
// Shared coordinates in metres, drawn from the OpenStreetMap cycleways.
// Do not re-route this scenic approach through the traffic lanes.
import {northWalk,platformWalk,bridgeWalk} from './palmJunction.js'
import {southWalks} from './galvezPlan.js'
import {inboundTraffic} from './galvezTraffic.js'
import {exits} from './stanfordCenter/avenues.js'
import {pos} from './stanfordMall/axis.js'
import {isOver} from './under.js'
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
 [-1534.8,483.54]]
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
 // Approaching the stadium, turn before crossing Arboretum. Going
 // across first sends the guide back to the same corner a few metres
 // later. This also keeps the forward view on the path through the turn.
 else if(x< -803&&z>112&&z<1170)n=z>375?9:10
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
// Each approach starts on the side of the road opposite the shopping
// district and finishes inside the terrain grid. Both ends must be usable
// in reverse: walking back to the same door is as important as arriving.
export const northWalks=Object.fromEntries(Object.entries(exits).map(([k,p])=>[k,p.map(q=>pos(...q))]))
function townTrip(plan,position,to,scenic,here,entry){
 const a=here?[to.x,to.z]:[position.x,position.z]
 if(norm(a,[entry.x,entry.z])<.02)return {line:[a]}
 return here?plan.build(entry,to,scenic):plan.build(position,entry)
}
// A visitor already on the block between the underpass and the gate
// shouldn't ride back to the beginning of the approach to join a tour.
// Snap only to the shared side of the street, with a clear line to the
// next bend. The crossing itself remains part of the authored route.
function approachFrom(plan,town,shared,returning){
 if(town[0]>=gate.x||town[0]<inbound[4][0]||town[1]<23||town[1]>66)return null
 const path=returning?[...shared].reverse():shared
 if(path.length<5||norm(path[0],inbound[0])>.01)return null
 for(let i=4;i>0;i--){
  const a=path[i-1],b=path[i],u=b[0]-a[0],v=b[1]-a[1]
  const t=((town[0]-a[0])*u+(town[1]-a[1])*v)/(u*u+v*v)
  if(t<-.004||t>1.004)continue
  const foot=[a[0]+t*u,a[1]+t*v]
  if(norm(foot,town)>3.61||!plan.clear(town,b,.306))continue
  const route=join([town],path.slice(i))
  return returning?route.reverse():route
 }
 return null
}
// The shortest line from town to the gates used to bisect a turning
// lane. Join the nearest sidewalk and take the striped crossings. A
// visitor on the highway below cannot join the bridge above them.
function overBridge(plan,position,to,scenic,returning,town){
 const [x,z]=town,origin=returning?to:position
 if(x<gate.x-.1||z< -180||x< -318&&(origin.cut||origin.under))return null
 const sidewalk=[...bridgeWalk,inbound[0]]
 const fromPlatform=z>26&&(x< -209||z>258)
 const downtown=x>=-116&&z>=-92
 const approach=fromPlatform?platformWalk:downtown?northWalk:northWalk.slice(5)
 // A guide can be restarted partway through either crossing. Match the
 // exact segment instead of routing back to a platform or a corner.
 if(x<=-134&&z>=-18&&z<=51){
  const start=town.slice()
  if(origin.cut||origin.under)start.under=true
  let best=1.986,match=null
  for(const route of [sidewalk,platformWalk,northWalk]){
   for(let j=1;j<route.length;j++){
    const a=route[j-1],b=route[j]
    if(a===northWalk[0]&&!origin.cut&&!origin.under&&isOver(x,z))continue
    const u=b[0]-a[0],v=b[1]-a[1]
    const t=((x-a[0])*u+(z-a[1])*v)/(u*u+v*v)
    if(t<-.001||t>1.001)continue
    const d=Math.hypot(x-a[0]-t*u,z-a[1]-t*v)
    if(d>=best||!plan.clear(start,b,.306))continue
    best=d
    match=join([town],route.slice(j))
    if(route!==sidewalk)match=join(match,sidewalk)
   }
  }
  if(match)return returning?match.reverse():match
 }
 if(x< -337)return null
 const [u,v]=approach[0]
 const streets=townTrip(plan,position,to,scenic,returning,{x:u,z:v})
 if(!streets)return null
 const stretch=join(approach,sidewalk)
 return returning?join(stretch.reverse(),streets.line):join(streets.line,stretch)
}
// The campus path planner can see the opposite sidewalk through
// the asphalt. Keep a crossing near the El Camino junction on its
// two painted legs even when the clear diagonal is shorter.
function cutsGalvez(walk,returning){
 // Only consider the approach to the junction. Further up Galvez
 // the campus planner has other ways to cross.
 const side=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
 const point=i=>walk[returning?walk.length-1-i:i]
 for(let j=1;j<walk.length;j++){
  const a=point(j-1),b=point(j)
  for(let i=1;i<=4;i++){
   const c=inboundTraffic[i-1],d=inboundTraffic[i]
   if(side(a,b,c)*side(a,b,d)<0&&side(c,d,a)*side(c,d,b)<0)return true
  }
  if(b[0]<inboundTraffic[4][0]||b[0]>inboundTraffic[0][0]||b[1]<615)return false
 }
 return false
}
function enter(plan,position,to,scenic,here,start,end){
 const town=here?end:start,campus=here?start:end
 // Leaving University on the shared path stays scenic. From the creek,
 // the shopping district and the hospital select the nearer crossing.
 const north=town[1]< -179||town[0]< -722
 if(north||Math.max(town[1],campus[1])>510){
  const onSchoolSide=town[1]>701.9+.6226*(town[0]+489)
  const south=onSchoolSide?southWalks.school:southWalks.market
  const metric=p=>norm(town,p[0])+norm(campus,p.at(-1))+norm(p[0],p.at(-1))
  const viaGate=norm(town,inbound[0])+norm(campus,inbound[0])
  const choices=north?Object.values(northWalks).filter(p=>metric(p)<viaGate+18):[]
  if(town[1]>224&&metric(south)<viaGate-12)choices.push(south)
  choices.sort((a,b)=>metric(a)-metric(b))
  for(let p of choices){
   const [x,z]=p[0],last=p.at(-1)
   let walk=here?link(campus,last):link(last,campus)
   if(!walk)continue
   if(p===southWalks.market&&cutsGalvez(walk,here)){
    const detour=southWalks.arboretum
    const end=detour.at(-1)
    const safe=here?link(campus,end):link(end,campus)
    if(safe){p=detour;walk=safe}
   }
   if(p===south||p===southWalks.arboretum){
    // Pick up an interrupted crossing at the next bend with clear
    // pavement. Avoid sending a walker back across a turn island.
    for(let j=p.length-2;j>0;j--){
     const a=p[j-1],b=p[j]
     if(norm(a,town)+norm(town,b)>norm(a,b)+.85||!plan.clear(town,b,.306))continue
     const partial=[town,...p.slice(j)]
     return here?join(walk,partial.reverse()):join(partial,walk)
    }
   }
   const streets=townTrip(plan,position,to,scenic,here,{x,z})
   if(streets)return here?join(walk,join([...p].reverse(),streets.line)):join(streets.line,join(p,walk))
  }
 }
 const shared=gateTrip(campus,here)
 if(!shared)return null
 const direct=approachFrom(plan,town,shared,here)
 if(direct)return direct
 const deck=overBridge(plan,position,to,scenic,here,town)
 if(deck)return here?join(shared,deck):join(deck,shared)
 const streets=townTrip(plan,position,to,scenic,here,gate)
 return streets?(here?join(shared,streets.line):join(streets.line,shared)):null
}
export function crossCampus(plan,position,to,scenic,Trail){
 const start=[position.x,position.z],end=[to.x,to.z]
 const here=atStanford(...start),there=atStanford(...end)
 if(!here&&!there){
  // The map pin for the gates sits on the town side of the survey.
  const back=norm(start,inbound[0])<.02
  if(back===(norm(end,inbound[0])<.02))return undefined
  const line=overBridge(plan,position,to,scenic,back,back?end:start)
  return line?.length>1?new Trail(line,to):undefined
 }
 if(!globalThis.stanfordPath)return null
 let route=null
 if(here&&there){
  route=link(start,end)
 }else{
  route=enter(plan,position,to,scenic,here,start,end)
 }
 return route?new Trail(route.length>1?route:[start,end],to):null
}
