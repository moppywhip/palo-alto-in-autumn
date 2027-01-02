// Through traffic follows the city RoadEdge survey, including the two
// separate carriageways of El Camino and the fork south of the station.
// Each row is southing and x in game metres. El Camino has a column for
// each middle through lane. The turn pockets change sides at California.
import {min,rng} from './palette.js'
import {cal} from './calBirchPlan.js'
import {beaconStops} from './calBeaconCycle.js'
import {approach,through} from './calCaminoLanes.js'
import {crossings,hasEvergreen,camino} from './evergreenPlan.js'
import {hasParkPlaza} from './caltrainPark.js'

const alma=[
 [1965.26,-173.456],[2105.537,-173.713],[2245.649,-173.84],
 [2385.748,-173.353],[2453.2,-173.216],[2469,-173.021],
 [2479,-172.461],[2498,-171.074],[2556.4,-166.441],
 [2605.14,-162.666],[2639.85,-160.124],[2667.4,-158.112],
 [2688.04,-157.42],[2713.37,-155.78],[2733.85,-155.34],
 [2748.41,-156.07],[2810.3,-161.58],[2846,-165.411]
]
const signs=[
 // Surveyed approach bars, southbound first.
 [[-790.01,2417.99],[-777.45,2438.31]],
 [[-790.36,2514.58],[-771.19,2541.28]]
]

// Limit lines at Page Mill and the middle through lanes south to Pepper.
// The two extra left-turn lanes close at different points on each side.
const pageBars=[[-755.611,2906.62],[-736.895,2953.388]]
const pepper=[
 [2913,-755.078,-737.221],[2956.66,-752.29,-736.866],
 [3012.58,-747.391,-731.968],[3035.31,-745.399,-729.937],
 [3050.87,-744.143,-726.673],[3075.19,-742.232,-724.279],
 [3105.62,-739.824,-721.532]
]

// Parameterise each lane by its own distance around the bend. Working
// from the common median here changes the bumper gap in the inner lane.
function continueLane(l,points,curve,bends,begin,page){
 const {name,street:old,center,side}=l
 const [x,z]=l.point(begin),{u,v}=old.from(begin)
 const tail=points.slice(points===camino?1:0).map(([Z,a,b])=>
  [points===alma?a-l.hw*side:side>0?a:b,Z])
 // Beyond the bus stops both lanes shift. A single z for a pair of
 // points would displace the turn by up to 1.6 m on the opposite side.
 if(points===camino){
  const f=cal(null)
  for(const [v,south,north]of [...through,...approach]){
   const [x,,z]=f.p(side>0?south:north,0,v)
   tail.push([x,z])
   if(!page&&z>2846)break
  }
  if(page)for(const [z,south,north]of pepper)tail.push([side>0?south:north,z])
 }
 const run=curve(name,bends([[x,z],[x+u*5,z+v*5],...tail]))
 const project=(X,Z,limit)=>{
  if((X-x)*u+(Z-z)*v<=0)return old.project(X,Z,limit)
  const result=run.project(X,Z,limit)
  result[0]+=begin
  return result
 }
 const from=t=>t<begin?old.from(t):run.from(t-begin)
 const pos=(t,s)=>t<begin?old.pos(t,s):run.pos(t-begin,s)
 const len=begin+run.len
 l.street={name,len,project,from,pos}
 l.len=len
 l.center=t=>t<begin?center(t):0
 l.point=t=>pos(t,l.center(t))
 // Preserve the original spacing and fleet seed up to Sheridan.
 return page?project(...tail.find(p=>p[1]>2846))[0]:len
}
function addCars(lane,r,count,pace,prior,end,pickCar,choice){
 const spacing=(end-prior)/count
 for(let j=0;j<count;j++){
  const model=pickCar(r),color=choice(r,model)
  let at=prior+spacing*(j+r.b(.24,.782))
  // Do not initialise a vehicle in a crosswalk or beyond a red bar.
  for(const s of lane.stops){
   const line=s.t-s.d*lane.side,delta=(at-line)*lane.side
   if(s.signal&&delta>0&&delta<(s.clearance||34))at=line-lane.side*1.81
  }
  lane.tracks.push({at,model,color,v:pace*.644,pace:r.b(.811,1.03)*pace})
 }
}
export function southTraffic(world,lanes,curve,bends,pickCar,choice,beacons){
 for(const [name,points,seed,count,pace]of [
  ['Alma Street',alma,87816,8,14.67],['El Camino Real',camino,80953,11,15.029]
 ]){
  // Keep small test worlds and the original district independent.
  if(!world.data.r.some(r=>r[0]===name&&r[6].some((v,i)=>i%2&&v>2600)))continue
  const pair=lanes.filter(l=>l.name===name)
  const original=pair[0].street,r=rng(seed),divided=points===camino
  const page=divided&&hasParkPlaza(world.data)
  const begin=divided?original.project(-619.76,camino[0][0])[0]:original.len
  for(const l of pair){
   const end=continueLane(l,points,curve,bends,begin,page)
   const {street}=l
   if(divided&&hasEvergreen(world.data))for(const {bars} of crossings){
    // Stop the bumper before the actual limit line. The projection
    // of the bar centre onto a skewed lane can be metres off.
    const [A,B,C,D]=bars[l.side>0?0:1]
    let [t]=street.project((A+C)*.5,(B+D)*.5)
    for(let i=0;i<5;i++){
     const [x,z]=l.point(t)
     t+=B+(x-A)*(D-B)/(C-A)-z
    }
    l.stops.push({t,d:3.202,signal:true,arterial:true,signs:[],gates:{clear:0},clearance:42})
   }
   if(divided)for(const bars of page?[...signs,pageBars]:signs){
    const t=street.project(...bars[l.side>0?0:1])[0]
    l.stops.push({t,d:3.202,signal:true,arterial:true,signs:[],gates:{clear:0},clearance:bars===pageBars?54:34})
   }
   const valid=new Uint8Array(Math.ceil(street.len)+1)
   valid.set(l.valid)
   for(let i=Math.floor(begin);i<valid.length;i++){
    const [x,z]=l.point(min(i,street.len))
    // Beyond the surveyed walking surface the drawn roadway is in
    // southHorizonPlan. Its complete width is checked by southTraffic.
    valid[i]=page&&z>=2929||world.nav.skin(x,z)===1?1:0
   }
   l.valid=valid
   addCars(l,r,count,pace,original.len,end,pickCar,choice)
   if(page)addCars(l,rng(seed+l.side),2,pace,end,l.len,pickCar,choice)
   // The beacons start dark, with no red approach to seed a queue.
   if(divided)beaconStops(l,beacons)
  }
 }
}
