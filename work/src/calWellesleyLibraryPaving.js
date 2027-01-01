// The brick court starts at the parking apron. The path on its east
// continues past the children's Palladian window into the park.
import {M,abs} from './palette.js'
import {ash,apron,wall} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {cz,south,north,west,east,half,across,deckY,brickY,crossing,
        floor,doorX,terracePoint,doorWall,porchY} from './calWellesleyLibraryPlan.js'

const p=apron(),f=ash(null),q=crossing(f)
export const brick=0xbf8261
const walk=0xb17655
const landing=3.483,end=7.137,clear=.887
const rise=z=>deckY+(deckY-brickY)*(landing-z)/(end-landing)
const lawnStart=-92.5-cz,lim= -111.76-cz
export const court=p
// Behind the columns, most of the portico sits one tread above the
// forecourt. A stair at the library side is an alternative to the ramp.
p.put(q,[-24.842,lawnStart,-6.227,lawnStart,-5.824,10.805,11.212,10.805,11.212,9.401,
 -4.121,9.401,-4.121,3.223,west-.023,3.223,west-.023,7.937,-19.531,7.937,
 -19.531,8.516,-24.842,8.516],brickY,walk,M.HERRINGBONE,.059,3)
p.put(q,[west+.022,7.948,west+.022,3.063,-19.434,3.063,-19.434,7.948],porchY,brick,M.BRICKWALK)
p.put(q,[doorWall+.039,landing,doorWall+.039,.404,west+.006,.404,west+.006,landing],deckY,brick,M.BRICKWALK)
p.put(q,[doorX-clear-.018,landing+.309,doorX-clear-.018,landing,west-.037,landing,west-.037,landing+.309],.277,brick,M.BRICKWALK,.037,1)
p.put(q,[-19.974,lim,-19.974,-5.772,-11.099,-5.772,-11.099,-3.233,
 -3.633,-3.233,-3.633,-8.063,-8.188,-8.063,-8.188,lim],brickY,walk,M.HERRINGBONE,.048,7)
// The two long carpet planes abut at the ends of the main room.
p.put(q,[-half-.087,south+.057,half+.087,south+.057,half+.087,north-.107,-half-.087,north-.107],floor,0xaaa48e,M.FABRIC)
p.put(q,[doorWall-.018,across+.069,-half-.087,across+.069,-half-.087,-across-.088,west-.104,-across-.088,west-.104,.412,doorWall-.018,.412],floor,0x998a79,M.FABRIC,.038,1)
p.put(q,[half+.087,across+.087,east+.057,across+.087,east+.057,-across-.075,half+.087,-across-.075],floor,0xa59c88,M.FABRIC,.04,3)
export function courtGrade(x,z){
 const [u,v]=terracePoint(x,z)
 if(v>=landing&&v<end&&abs(u-doorX)<=clear+.041)return rise(v)
 return p.grade(x,z)
}
function rail(r,l,g,s){
 const x=clear*s,h=.904,metal=0x413832
 const high=landing-.153,low=end+.261
 if(g){
  wall(g,r,x,high,x,low,.046)
  return
 }
 function line(a,b,R=.022){
  r.pipe(a,b,R,metal,M.METAL,R,l===2?9:6,false)
 }
 for(let [z,y]of [[high,deckY],[landing,deckY],[end,brickY],[low,brickY]])
  line([x,y,z],[x,y+h,z])
 const top=deckY+h,bottom=brickY+h
 line([x,top,high],[x,top,landing])
 line([x,top,landing],[x,bottom,end])
 line([x,bottom,end],[x,bottom,low])
 if(l){
  line([x,top,high],[x,top,high-.144])
  line([x,top,high-.144],[x,top-.123,high-.144])
  line([x,top-.123,high-.144],[x,top-.123,high])
  line([x,bottom,low],[x,bottom,low+.133])
  line([x,bottom,low+.133],[x,bottom-.124,low+.133])
  line([x,bottom-.124,low+.133],[x,bottom-.124,low])
 }
}
export function ramp(q,l,g){
 const r=q.sub(doorX,0)
 for(let s of [-1,1]){
  rail(r,l,g,s)
  if(!g){
   const X=s*clear
   r.b.tri(r.p(X,brickY,landing),r.p(X,s===1?deckY:brickY,s===1?landing:end),
      r.p(X,s===1?brickY:deckY,s===1?end:landing),brick,M.BRICKWALK)
  }
 }
 if(g)return
 facet(r,[-clear,end,clear,end,clear,landing,-clear,landing],(x,z)=>rise(z),0xbe8669,M.BRICKWALK)
 if(!l)return
 for(let s of [-1,1]){
  const a=clear*s
  r.beam([a,rise(landing)+.034,landing],[a,rise(end)+.034,end],.097,.072,0xd9b89d,M.CONCRETE)
 }
 // Contrasting edges at the two treads and the small porch step.
 q.box((doorX-clear+west)/2,deckY-.025,landing+.008,doorX-clear-west+.032,.068,.069,0xf6ede1,M.CONCRETE,29)
 q.box((doorX-clear+west)/2,.26,landing+.322,doorX-clear-west+.032,.041,.054,0xf4d1ae,M.CONCRETE,29)
 q.box((west-19.434)/2,porchY-.024,7.962,west+19.426,.081,.089,0xfff1e2,M.CONCRETE,29)
 q.box(west+.018,porchY-.032,6.315,.084,.074,3.249,0xfff2e4,M.CONCRETE,29)
}
