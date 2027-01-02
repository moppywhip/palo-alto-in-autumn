// The app embeds this procedural scene compiler in JavaScriptCore. It has no DOM,
// network, scene-graph renderer or browser. Vertex data goes straight to Metal.
import {switchCoachView} from '../src/shuttleRide.js'
import {caltrainWait} from '../src/caltrainRide.js'
import {vehicleGrades,campusCrossings} from '../src/marguerite.js'
import {shrubModel,gardenModels} from '../src/understory.js'
import {World,prepareWorld} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {churchFloor} from '../src/memorialChurch.js'
import {observation,towerRoom} from '../src/hooverLift.js'
import {diningGain} from '../src/dining.js'
import {WalkBatch} from '../src/walkBatch.js'
import {Stride,Capacity} from '../src/pose.js'
import {setPrinter} from '../src/atlas.js'
import {clearancePlanes} from '../src/wallTrees.js'
import {railClearance} from '../src/track.js'
import {sprout,plantedModel} from '../src/forest.js'
import {panorama} from '../src/panorama.js'
import {mapLandmarks} from '../src/outings.js'
import {walkInsFor} from '../src/directory.js'
import {rng,TAU,floor,max,min,abs,hypot} from '../src/palette.js'
import {Batch,Frame} from '../src/mesh.js'
import {scenicStops} from '../src/places.js'
const zero=[0,0,0,0]
function record(b){return [b.vi,b.ii,b.v,b.c,b.n,b.i]}
function scene(json,marks,expandGarden=false,compiled=false,baking=false){
 const input=JSON.parse(json),atlas=JSON.parse(marks)
 const data=compiled?input[0]:input
 // The development build can precompile the survey and independent
 // models while the atlas is being printed. Defer anything that asks
 // for artwork, even a single license plate, to the normal compiler.
 const needsInk=new Error('Artwork requested before printing')
 setPrinter(atlas?id=>atlas[id]||zero:()=>{throw needsInk})
 let raw=null
 if(baking){
  prepareWorld(data)
  raw=JSON.stringify(data)
  data.pedestrianPaths=[]
 }else if(compiled)data.pedestrianPaths=input[1]
 const world=new World(data,compiled||baking)
 if(compiled)delete data.pedestrianPaths
 world.batch.growth=[]
 world.batch.looseLeaves=true
 world.batch.expandGarden=expandGarden
 const walker=new Walker(world)
 const {places,targets}=walker,walkIns=walkInsFor(data)
 const outings=targets.slice(places.length+walkIns.length)
 let cells=[...world.blocks.values()]
 // Grounds and storefront plans can move or remove trees after the
 // base survey is saved. Store clearances with that final order, like
 // the pedestrian paths, and recompute for older two-part surveys.
 const cached=compiled&&input[2]
 const limits=cached&&cached.length===data.t.length?cached:clearancePlanes(data)
 const trees=data.t.map((t,i)=>{
  const row=plantedModel(t,world.nav.height(t[0],t[1]))
  const walls=data.oldPaloAlto?railClearance(t,limits[i]):limits[i]
  if(walls)row.push(...walls)
  return row
 })
 const obj={
  surveyed(){return '['+raw+','+JSON.stringify(data.pedestrianPaths)+','+JSON.stringify(limits)+']'},
  info(){
   return JSON.stringify({oldPaloAlto:!!data.oldPaloAlto,places:mapLandmarks(places),walkIns,outings,trees,gardenModels,parked:world.life.list,catalog:world.life.catalog,cells:cells.map(c=>[c.x,c.z,c.extra]),lamps:world.light.lamps,route:scenicStops})
  },
  asset(id,lod){
   try{return record(world.life.model(id,lod))}
   catch(e){if(e===needsInk)return null;throw e}
  },
  streetGrid(w,h,grid,lower,find){return walker.planner.useStreets(w,h,grid,lower,find)},
  routesFromShops(data){walker.planner.doors=JSON.parse(data)},
  tabletops(data){world.life.crowd.tabletops(JSON.parse(data))},
  circulation(data){world.life.crowd.campus(JSON.parse(data));campusCrossings(world.life.crowd.school)},
  grades(data){vehicleGrades(JSON.parse(data))},
  actors(x,z,time,parallel){
   const crowd=world.life.crowd
   const blends=crowd.blends??={data:new Float32Array(Capacity*(Stride+2)),count:0}
   if(parallel)crowd.walkers??=new WalkBatch()
   else crowd.walkers=null
   const result=world.life.frame(x,z,time,walker.follow)
   result.push(blends.data,blends.count,world.life.crossingLamps)
   if(parallel)result.push(crowd.walkers.data,crowd.walkers.count)
   return result
  },
  make(index,lod){
   const b=world.emit(cells[index],lod)
   return [...record(b),b.growth.length/9,new Float32Array(b.growth)]
  },
  shrub(model,lod){return record(shrubModel(model,lod))},
  tree(kind,variant,lod){let b=sprout(kind,variant,lod);return [...record(b),b.terminals?.length||0,b.terminals||0]},
  panorama,
  go(idx){walker.go(idx)},guide(idx){return walker.guide(idx)},
  route(){return JSON.stringify(walker.trail?.line||[])},
  stop(){walker.stop()},sit(){return walker.sit()},
  order(item){return walker.service.order(walker.seat,item)},
  plate(){walker.service.frameDish(walker.seat)},
  coachView(){switchCoachView(walker)},
  caltrainWait(time){return caltrainWait(walker,time)},
  pianoKeys(code){if(walker.seat?.instrument)walker.seat.chord=code},
  pianoView(){
   const s=walker.seat
   if(!s?.instrument)return
   s.orbiting=!s.orbiting
   s.a=s.center+(s.orbiting?1.301:0)
   s.b=s.orbiting?-.162:-.62
   walker.follow.reset()
  },
  tableView(){
   const s=walker.seat
   if(!s?.table)return
   if(s.orbiting&&walker.service.served(s)){
    walker.service.frameDish(s)
   }else{
    s.orbiting=!s.orbiting;s.orbit=null;s.a=s.center;s.b=s.orbiting?-.131:-.12;s.focus=null
    s.view=59
   }
   walker.follow.reset()
  },
  view(x,z,a,b,lower){walker.go({x,z,a,b,lower})},
  tick(dt,x,z,da,db,flags,pace,fov){
   walker.follow.enabled=!!(flags&16)
   walker.bike=!!(flags&1)&&!walker.seat?.shuttle&&!towerRoom(walker.p)&&!churchFloor(walker.p);walker.steady=!!(flags&2);walker.p.fov=fov
   walker.aim(da,db);walker.stepFrame(dt,x,z,!!(flags&4),pace,!!(flags&8))
   const p=walker.p,T=walker.trail,L=walker.shot,q=walker.follow.camera
   const meal=walker.service,v=walker.seat,active=meal.placed(v),offer=walker.table,bench=walker.bench
   return [p.x,p.y,p.z,p.a,p.b,walker.velocity,walker.traveled,walker.place,walker.district,L?places.indexOf(L):-1,T?T.left:0,T?T.total:0,T?targets.indexOf(T.goal):-1,walker.guiding,targets.indexOf(walker.arrival),walker.notice,walker.footfall,!!p.cut,world.nav.skin(p.x,p.z),q.x,q.y,q.z,q.a,q.b,q.fov,walker.follow.active,walker.auditorium,!!walker.seat,!!bench,offer?.venue||0,active?meal.bill.choice:0,active&&meal.served(v),diningGain(v?.table?v:p),active&&meal.framed(v,q),offer?.location||'',walker.platform,walker.boarding,walker.riding,v?.shuttle?.stop?.platform||0,p.lift?.tower?2:observation(p)?3:towerRoom(p)?1:0,bench?.instrument?(v?2:1):0,churchFloor(p),world.life.railOffset||0,
    v?.walk?.car||0,v?.walk?.label||'',v?.walk?.chair?2:v?.walk?.canSit?1:0,!!v?.walk?.door]
  }
 }
 return obj
}
globalThis.makeScene=scene
