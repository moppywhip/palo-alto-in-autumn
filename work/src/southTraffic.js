// Through traffic follows the city RoadEdge survey, including the two
// separate carriageways of El Camino and the fork south of the station.
// Each row is southing and x in game metres. El Camino has a column for
// each middle through lane. The turn pockets change sides at California.
import {min,rng,mix,smooth} from './palette.js'
import {cal} from './calBirchPlan.js'
import {approach} from './calCaminoLanes.js'
import {hasParkPlaza} from './caltrainPark.js'

const alma=[
 [1965.26,-173.456],[2105.537,-173.713],[2245.649,-173.84],
 [2385.748,-173.353],[2453.2,-173.216],[2469,-173.021],
 [2479,-172.461],[2498,-171.074],[2556.4,-166.441],
 [2605.14,-162.666],[2639.85,-160.124],[2667.4,-158.112],
 [2688.04,-157.42],[2713.37,-155.78],[2733.85,-155.34],
 [2748.41,-156.07],[2810.3,-161.58],[2846,-165.411]
]
// Keep the existing campus road tangent to its southern lip. Blend
// to the measured carriageways before the bend at Stanford Avenue.
const camino=[]
for(const z of [1710,1730,1750,1770,1790,1810,1830,1850,1870,1884]){
 const a=smooth(1710,1884,z),x=-607-(z-1404)*56/386
 camino.push([z,mix(x-5.404,-701.138-(z-1884)*.1557,a),mix(x+5.404,-680.615-(z-1884)*.147,a)])
}
camino.push(
 [1996.45,-718.637,-700.111],[2066.68,-729.57,-712.337],
 [2108.1,-736.129,-719.55],[2141.12,-743.12,-725.359],
 [2215.13,-756.4,-738.378],[2270,-765.323,-747.904],
 [2326.45,-774.499,-757.688],[2384,-784.5,-767.743],
 [2426.15,-791.972,-775.119],[2434.21,-793.165,-776.611],
 [2442.36,-793.773,-776.951],[2450.55,-793.685,-776.247],
 // Caltrans PD-23. Hold the southbound lane past Grant and follow
 // the through lane around the northbound left-turn bay at California.
 [2458.75,-792.956,-775.657],[2473,-791.691,-775.181],
 [2489.51,-790.225,-774.867],[2513,-788.139,-773.712],
 [2527.54,-786.867,-772.447],[2541.28,-785.666,-771.19],
 [2565,-783.561,-769.144],[2628.02,-777.964,-763.548],
 [2659.23,-775.192,-760.776]
)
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
  for(const [v,south,north]of approach){
   const [x,,z]=f.p(side>0?south:north,0,v)
   tail.push([x,z])
   if(!page&&z>2846)break
  }
  if(page)for(const [z,south,north]of pepper)tail.push([side>0?south:north,z])
 }
 const run=curve(name,bends([[x,z],[x+u*5,z+v*5],...tail]))
 const project=(X,Z)=>{
  if((X-x)*u+(Z-z)*v<=0)return old.project(X,Z)
  const result=run.project(X,Z)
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
export function southTraffic(world,lanes,curve,bends,pickCar,choice){
 for(const [name,points,seed,count,pace]of [
  ['Alma Street',alma,87816,8,14.67],['El Camino Real',camino,80953,11,15.029]
 ]){
  // Keep small test worlds and the original district independent.
  if(!world.data.r.some(r=>r[0]===name&&r[6].some((v,i)=>i%2&&v>2600)))continue
  const pair=lanes.filter(l=>l.name===name)
  const original=pair[0].street,r=rng(seed),divided=points===camino
  const page=divided&&hasParkPlaza(world.data)
  const begin=divided?original.project(-651.395,1710)[0]:original.len
  for(const l of pair){
   const end=continueLane(l,points,curve,bends,begin,page)
   const {street}=l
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
  }
 }
}
