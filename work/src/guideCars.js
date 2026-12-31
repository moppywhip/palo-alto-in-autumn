// The guide knows the next stretch of the trip. A driver can see a
// cyclist approaching before the cyclist reaches the first of several
// lanes. Reserve the crossing for the whole traverse. Cars already on it
// have to clear before we leave the curb.
import {abs,clamp,floor,max,min,sqrt} from './palette.js'
import {isOver,passageAt,pavementHeight} from './under.js'

const key=(x,z)=>floor(x/12)*4096+floor(z/12)
const streets=new WeakMap()
function laneIndex(lanes){
 if(streets.has(lanes))return streets.get(lanes)
 const index=new Map()
 for(const lane of lanes){
  const {point,len,valid}=lane
  for(let i=0;i<len;i+=4){
   const t=min(i+4,len)
   if(valid&&!valid[i]&&!valid[Math.round(t)]&&!valid[i+2])continue
   const [x,z]=point(i),[X,Z]=point(t)
   const u=X-x,v=Z-z,inv=1/(u*u+v*v||1)
   const span={lane,x,z,u,v,inv,i,d:t-i}
   for(let a=floor((min(x,X)-2)/12);a<=floor((max(x,X)+2)/12);a++){
    for(let b=floor((min(z,Z)-2)/12);b<=floor((max(z,Z)+2)/12);b++){
     const k=a*4096+b
     if(!index.has(k))index.set(k,[])
     index.get(k).push(span)
    }
   }
  }
 }
 streets.set(lanes,index)
 return index
}
// Intersect the whole width of the rider's path with each driven lane.
// Both the route and lane distances are required. A road can bend back
// on itself and the two carriageways may even share the same spline.
export function guideLanes(path,lanes){
 const index=laneIndex(lanes),last=new Map(),cuts=[]
 const count=Math.ceil(path.total/.81)
 for(let i=0;i<=count;i++){
  const at=path.total*i/(count||1),[x,z]=path.point(at)
  const spans=index.get(key(x,z))
  if(!spans)continue
  for(const s of spans){
   const {lane}=s,u=x-s.x,v=z-s.z
   const f=clamp((u*s.u+v*s.v)*s.inv)
   if((u-f*s.u)**2+(v-f*s.v)**2>1.677**2)continue
   const along=s.i+s.d*f
   if(lane.valid&&!lane.valid[Math.round(along)])continue
   // Keep overpasses independent. The University Circle coach and car
   // gates already share their own stop lines with the guide.
   if(lane.circle!==undefined&&x< -242&&x> -430&&abs(z)<82)continue
   const cut=passageAt(x,z)
   if(cut&&pavementHeight(cut,x,z)<-1&&(isOver(x,z)||cut.street!==lane.name))continue
   const a=along*lane.side
   let meet=last.get(lane)
   if(!meet||meet.end<at-1.82||a>meet.hi+6||a<meet.lo-6){
    meet={lane,start:at,end:at,lo:a,hi:a}
    cuts.push(meet)
    last.set(lane,meet)
   }
   meet.end=at
   meet.lo=min(meet.lo,a)
   meet.hi=max(meet.hi,a)
  }
 }
 // Keep a waiting rider on the sidewalk. Don't stop between two lanes
 // in the middle of the same crossing.
 let group=null
 const result=[]
 for(const q of cuts){
  if(!group||q.start>group.end+3.6){
   group={begin:q.start,end:q.end,lanes:[]}
   result.push(group)
  }
  group.lanes.push(q)
  group.end=max(group.end,q.end)
 }
 return result
}

export function crossingPace(path,lanes,pace,bike){
 if(!lanes?.length||!path.line)return pace
 const trips=path.roadCrossings??=guideLanes(path,lanes)
 const at=path.at
 const cars=path.crossingCars??=new Map()
 for(const [car,claim] of cars)if(at>claim.zone.end+6.5)cars.delete(car)
 const ahead=max(10,pace*3.48+2.15)
 let permit=pace
 for(const group of trips){
  if(at>group.end+6.5)continue
  const left=group.begin-at
  if(left>ahead)break
  for(const q of group.lanes){
   if(q.start-at>ahead+11||q.end+6.5<at)continue
   const {lane}=q
   for(const car of lane.tracks){
    const p=car.at*lane.side,d=q.lo-p
    if(p>q.hi+4.32||d>82)continue
    let claim=cars.get(car)
    if(claim?.zone!==q){
     // Committed traffic has priority. Braking distance includes the
     // car's nose. Only the following vehicle is asked to stop.
     claim={zone:q,through:d<3.87+car.v*car.v/8.912}
     cars.set(car,claim)
    }
    // A red light may stop a committed car well short of us.
    // Reconsider that car once it has actually yielded at the line.
    if(claim.through&&d>3.536+car.v*car.v/6.286)claim.through=false
    if(!claim.through)continue
    if(left<=0||p>=q.hi+3.476)continue
    const room=max(0,left-(bike?1.478:1.037))
    permit=min(permit,room*3.171,sqrt(room*max(6.2,pace*1.489)))
   }
  }
 }
 return permit
}

// Releasing or suspending a guide also releases all its reservations.
// Store these on the trip so queued vehicles never own a route or
// carry a stale stop request into a new trip.
export function atCrossing(path,car,lane){
 const claim=path?.crossingCars?.get(car)
 if(!claim)return null
 const p=car.at*lane.side,{zone}=claim
 if(p>zone.hi+4.32||p<zone.lo-82)return null
 return claim
}
