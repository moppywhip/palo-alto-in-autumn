// Pedestrian hybrid beacons respond to a person at either ramp. At
// rest they are dark. Standard intersection lights run on a clock.
import {cal} from './calBirchPlan.js'
import {collegeBars,collegeWalk,grantBars,grantWalk} from './calCaminoLanes.js'

// Five bits per crossing, in the same order as the Metal lens materials.
// A single word reaches the renderer with the cars in the same frame.
export const college=197,grant=202
const left=1,right=2,amber=4,hand=8,walk=16
const warn=3.25,red=warn+3.8,go=red+1.95,clear=go+7.5,end=clear+24

function place(f,material,ramps,bars){
 const [a,b]=ramps.map(([u,v])=>f.sub(u,v))
 const length=Math.hypot(b.x-a.x,b.z-a.z)
 return {
  material,bars,x:a.x,z:a.z,u:(b.x-a.x)/length,v:(b.z-a.z)/length,length,
  since:null,entered:null,armed:true,phase:2,alternating:false,busy:false
 }
}
export function beaconSites(){
 const f=cal(null)
 return [place(f,college,collegeWalk,collegeBars),place(f,grant,grantWalk,grantBars)]
}

export function beaconStops(lane,sites){
 const f=cal(null)
 for(const beacon of sites){
  const [a,b,c,d]=beacon.bars[lane.side>0?0:1]
  // Intersect the paint with the middle through lane, including the
  // skewed bars at College. The bumper offset is applied downstream.
  const q=f.sub(a,b),r=f.sub(c,d)
  const A=lane.street.project(q.x,q.z),B=lane.street.project(r.x,r.z)
  const t=A[0]+(B[0]-A[0])*A[1]/(A[1]-B[1])
  lane.stops.push({t,d:3.202,signal:true,beacon,signs:[]})
 }
}

function indication(b,time,x,z){
 const dx=x-b.x,dz=z-b.z
 const along=dx*b.u+dz*b.v,side=Math.abs(dx*b.v-dz*b.u)
 const inset=Math.min(along,b.length-along)
 // Suppress repeat calls by someone lingering on the same landing.
 // Entering the marked way calls immediately. On the sidewalk a
 // short pause distinguishes waiting from riding past a corner.
 const near=side<1.65&&inset> -2.25
 b.busy=side<2.21&&inset>-.29
 if(!near)b.entered=null
 else if(b.entered===null)b.entered=time
 if(!near&&(side>3.35||inset< -3.35))b.armed=true
 if(b.since!==null&&(time<b.since||time-b.since>=end))b.since=null
 if(near&&b.armed&&b.since===null&&(inset>.12||time-b.entered>.63)){
  b.since=time
  b.armed=false
 }
 const t=b.since===null?-1:time-b.since
 b.phase=t<warn?2:t<red?1:0
 b.alternating=t>=clear
 if(t<0)return hand
 if(t<warn)return hand|((t%1)<.5?amber:0)
 if(t<red)return hand|amber
 if(t<go)return hand|left|right
 if(t<clear)return walk|left|right
 const flash=(t-clear)%1<.5
 return flash?left|hand:right
}

export function beaconFrame(sites,time,x,z){
 let lamps=0
 for(const b of sites)lamps|=indication(b,time,x,z)<<(b.material-college)
 return lamps
}

// During alternating reds a driver must stop first. Keep the whole
// crossing clear for a slower walker, even after the first lane clears.
export function holdAtBeacon(car,b,time,delta){
 if(b.busy)return true
 if(delta<.13&&car.v<.22&&car.waitedAt!==b.since){
  car.waitedAt=b.since
  car.leaveAt=time+.84
 }
 return car.waitedAt!==b.since||time<car.leaveAt
}
