import {abs,min,max,sqrt} from './palette.js'

// At University Circle the painted crossing from Caltrain spans two
// traffic lanes and both turns of the shuttle. Reserve the whole width,
// so a guide never waits for the second lane in the middle of the road.
const rail={x:-341.24,z:4.82,curb:10.78,bit:1}
const loop={x:-327.93,z:-11.24,curb:4.572,bit:2}
export function circleTurns(track,lights){
 const turns=[]
 for(const [x,z,line,walk] of [[-340.68,10.8,1,rail],[loop.x,loop.z,2,loop],[-341.55,0,-1,rail]]){
  const at=track.nearest(x,z)
  turns.push({walk,stop:line<0?at-9.09:lights[line][0],clear:at+8.675})
 }
 return turns
}
export function railLane(street){
 return street.project(rail.x,rail.z)[0]
}
// Save the distance along a guide to each crossing. A route past the
// same corner on the sidewalk should never hold up the traffic.
function encounters(path){
 const list=[]
 for(const walk of [loop,rail]){
  for(let i=1;i<path.line.length;i++){
   const [x,z]=path.line[i-1],[X,Z]=path.line[i]
   if(min(x,X)>walk.x+3||max(x,X)<walk.x-3||min(z,Z)>walk.z+3||max(z,Z)<walk.z-3)continue
   const a=X-x,b=Z-z,l=a*a+b*b
   if(l<.0001)continue
   const k=min(1,max(0,((walk.x-x)*a+(walk.z-z)*b)/l))
   const gap=(x+k*a-walk.x)**2+(z+k*b-walk.z)**2
   if(gap>2.68**2)continue
   const at=path.ends[i-1]+k*sqrt(l)
   const prev=list.at(-1)
   if(prev&&prev.walk===walk&&at-prev.at<5){
    if(gap<prev.gap)Object.assign(prev,{at,gap})
   }else list.push({at,walk,gap})
  }
 }
 return list
}
const limit=5.768,tail=4.23
function occupied(walk,buses,lanes){
 for(const bus of buses){
  if(bus.hold>0)continue
  for(const turn of bus.run.turns)if(turn.walk===walk&&bus.s>turn.stop+.01&&bus.s<turn.clear)return true
 }
 if(walk===rail)for(const lane of lanes){
  if(lane.circle===undefined)continue
  for(const car of lane.tracks){
   const d=(lane.circle-car.at)*lane.side
   if(d<limit-.01&&d> -tail)return true
  }
 }
 return false
}
export function circlePace(path,p,buses,pace,lanes=[]){
 path.crossing=0
 if(!buses||p.x< -430||p.x> -242||p.z>82||p.z< -82)return pace
 if(!path.visits)path.visits=encounters(path)
 let speed=pace
 for(const {at,walk} of path.visits){
  const left=at-path.at
  if(left< -walk.curb-5||left>walk.curb+max(14,pace*4.81))continue
  path.crossing|=walk.bit
  if(left<0||!occupied(walk,buses,lanes))continue
  // Slow to the curb while a vehicle already past its limit line
  // clears the crossing. Leave the guide engaged while waiting.
  const d=max(0,left-walk.curb)
  speed=min(speed,d*2.97,sqrt(2*d*max(2.8,pace*.704)))
 }
 return speed
}
// Check the space beyond each turn before joining a queue. Never
// apply the pedestrian brake to the tail of a coach already turning.
export function circleSpace(turns,s,ahead,crossing,foot){
 if(s<turns[0].stop-51||s>turns[2].clear)return foot
 let cap=Infinity
 for(const mark of turns){
  const d=mark.stop-s
  if(d<-.01){
   if(s<mark.clear&&(crossing&mark.walk.bit))foot=Infinity
  }else if(d<51&&(ahead+s<mark.clear||(crossing&mark.walk.bit))){
   cap=min(cap,max(0,d))
  }
 }
 return min(foot,cap)
}
// A negative return value tells a car inside the crossing to clear
// the lane before the pedestrian starts. The normal signal and the
// distance to the next car still apply.
export function circleCar(d,space,crossing){
 const yieldToGuide=crossing&rail.bit
 if(d<limit-.01)return d> -tail&&yieldToGuide?-1:Infinity
 return space-d<tail||yieldToGuide?max(0,d-limit):Infinity
}
