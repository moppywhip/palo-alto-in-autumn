// Footways measured in the California Avenue frame. Follow one circuit
// from the platform through the plaza to Mayfield and another along
// the frontage of Palo Alto Central, turning around Park Boulevard.
import {ash} from './calAshPlan.js'
import {campusGroup} from './campusLife.js'
import {hypot,min,max,mix,smooth,cos,sin} from './palette.js'

const outbound=[
 // Leave the depot, take the zebra to the plaza and pass on the
 // south side of the tunnel rail. Turn between the ramp and fountain.
 [379.47,43.91],[379.74,41.07],[381.16,38.96],[381.21,36.93],[380.28,35.82],[377.37,35.53],
 [375.41,34.87],[373.47,32.64],[369.24,20.61],[367.49,18.94],[364.65,18.53],[357.22,18.56],[352.68,18.52],
 [349.06,17.89],[347.77,17.31],[347.62,15.38],[346.82,12.67],[344.72,10.56],[341.11,10.23],
 [338.22,10.02],[333.17,9.79],[330.51,10.71],[326.84,9.52],
 [323.33,7.39],[317.48,7.31],[316.92,9.99],[316.34,11.25],[315.29,11.61],
 [312.43,11.30],[307.37,9.58],[306.47,9.50],
 // Rara, the arcade and Park Boulevard. Cross at the south bar.
 [304.41,11.39],[300.22,12.41],[272.86,12.62],[267.87,12.66],[256.54,12.99],
 [253.06,10.76],[251.53,8.67],[250.64,8.73],[238.73,9.34],[236.62,9.64],[235.38,11.72],[233.97,12.42],
 [190.87,12.69],[188.48,11.28],[187.62,10.81],[185.39,10.73],[183.96,11.46],[179.22,11.56],
 // Mayfield crossing. The return passes the north-side shops.
 [178.37,8.94],[178.37,-8.46],[179.61,-11.45],[184.54,-12.67],
 [199.41,-12.54],[227.77,-12.55],[239.64,-10.78],[256.84,-11.19],
 [269.85,-12.12],[284.73,-12.28],[287.96,-11.392],[292.35,-11.401],[297.84,-11.43],[304.45,-11.38],[306.12,-10.28],[306.16,-7.61],
 // Return through the slim gap in the planting at the end of the
 // avenue. Round the island rather than crossing the turn lane.
 [306.21,6.68],[306.43,9.18],[307.57,10.04],[313.12,12.29],[316.76,12.31],[317.69,10.78],
 [317.64,7.21],[317.62,6.27],[323.91,6.25],[327.39,4.62],[331.08,3.07],
 [336.77,2.89],[340.25,3.67],[343.42,5.26],[343.93,8.32],[344.57,13.67],
 [346.98,16.03],[347.04,17.82],[349.67,18.97],[351.33,19.22],[354.82,19.64],[364.84,19.56],[366.98,19.87],
 [367.89,20.97],[371.97,33.07],[371.13,36.78],
 // Continue right through the central arch to the platform.
 [370.77,42.63],[371.24,44.06],[372.61,44.18],[378.28,44.70]
]
const local=[
 // The home-side walk from the end of the station loop to Park.
 [371.84,-11.19],[340.91,-11.28],[329.48,-11.12],[325.16,-10.57],
 [308.69,-10.78],[305.42,-10.53],[295.77,-10.59],[290.2,-10.876],[287.55,-10.931],
 [284.14,-10.622],[279.51,-10.746],[273.184,-10.657],
 [272.429,-10.775],[271.86,-11.698],[271.33,-11.803],[268.8,-11.612],
 [257.79,-10.71],[240.17,-9.92],[237.02,-8.46],[236.88,8.82],
 [238.13,10.19],[247.96,10.12],[250.51,8.53],[250.42,-9.28],
 [252.82,-12.19],[255.07,-12.56],[267.92,-12.91],[282.86,-12.94],[285.37,-12.73],[286.63,-11.978],[289.77,-12.062],[292.64,-12.25],[305.38,-12.09],
 [307.81,-11.79],[324.07,-11.42],[330.22,-11.68],[333.64,-12.24],[370.43,-12.36],[372.77,-12.54],[373.32,-11.84]
]
const dist=([x,z],[X,Z])=>hypot(X-x,Z-z)
const between=([x,z],[X,Z],f)=>[mix(x,X,f),mix(z,Z,f)]
// Cut only the corners, retaining long straight runs. Measure the curved
// trace again before resampling at uniform distances for foot timing.
function roundCorners(points,radius){
 const out=[]
 for(const [i,p]of points.entries()){
  const prev=points.at(i-1),next=points[(i+1)%points.length]
  out.push(between(p,prev,min(.36,radius/dist(p,prev))),between(p,next,min(.36,radius/dist(p,next))))
 }
 return out
}
export function stationCircuit(g,points,n,speed,name){
 const f=ash(null),path=roundCorners(roundCorners(points,1.442),.633)
 path.push(path[0])
 const lengths=[0]
 for(let i=1;i<path.length;i++)lengths.push(lengths.at(-1)+dist(path[i-1],path[i]))
 const length=lengths.at(-1),count=Math.ceil(length/.196),xyz=[]
 let j=1
 for(let i=0;i<count;i++){
  const d=i*length/count
  while(lengths[j]<d)j++
  const [u,v]=between(path[j-1],path[j],(d-lengths[j-1])/(lengths[j]-lengths[j-1]))
  const [x,,z]=f.p(u,0,v),y=g.floor({x,z})
  xyz.push(x*1000,y*1000,z*1000)
 }
 return {name,length,n,speed,xyz}
}
export function stationWalks(crowd){
 const g=crowd.nav
 if(!g.city.oldPaloAlto||!g.city.r?.some(r=>r[0]==='California Avenue'))return
 const routes=[
  stationCircuit(g,outbound,15,1.414,'Station and Mayfield'),
  stationCircuit(g,local,8,1.276,'Palo Alto Central and Park')
 ]
 // The ring compiler supplies independent pacing and stable clothing.
 // Give it its own identity range to leave the street sequence intact.
 const lanes=campusGroup({sequence:54510,design:crowd.design},routes)
 const [a,b]=lanes
 return {
  lanes,
  near(x,z){
   return x>=a.left&&x<=a.right&&z>=b.top&&z<=a.bottom
  },
  // The approach and platform stand above the lot under the depot.
  // When passing a neighbour use the same layer as the player's feet.
  height(x,z){
   return x> -213&&x< -197&&z>2504&&z<2525?g.floor({x,z}):g.height(x,z)
  },
  occupied:(x,z,r)=>g.occupied(x,z,max(.314,r)),
  // A tree and the shop wall can leave room for only one person.
  // Pause this walker’s stride and route clock when the visitor
  // blocks that gap, so the next target stays within one step.
  wait(t,dx,dz,dt){
   const lag=dx*cos(t.yaw)+dz*sin(t.yaw)
   const hold=smooth(.52,.84,lag)
   if(!hold)return
   t.a.off-=dt*hold
   t.dist-=dt*hold*t.speed
   t.speed*=1-hold
   t.run*=1-hold
  }
 }
}
