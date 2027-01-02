import {firstSite} from './firstPresbyterian.js'
import {calUnder} from './calUnder.js'
import {homerTunnel} from './homerTunnel.js'
import {galvez} from './galvez.js'
import {caminoMedian,plantMedian} from './caminoMedian.js'
import {replaceGalvez,streetPaint} from './galvezPlan.js'
import {terraceFittings} from './dartmouth.js'
import {oldPaint} from './stanfordCenter/avenues.js'
import {ovalStop} from './ovalStop.js'
import {mallWorld,plan as center} from './stanfordMall/index.js'
import {stationCircle} from './stationCircle.js'
import {stationAccess} from './stationRamp.js'
import {bikePath} from './bikePath.js'
import {pave} from './pathPaving.js'
import {willowsStock} from './willowsStock.js'
import {middlefieldSite} from './willowsSite.js'
import {marketSite} from './willowsPlan.js'
import {creekScenery} from './channel.js'
import {caminoSurvey,caminoBuildings,elCaminoPark} from './elCamino.js'
import {diamondEvents} from './diamonds.js'
import {athletics} from './sport.js'
import {schoolLife} from './courts.js'
import {schoolParking} from './towerDrive.js'
import {quadDeck} from './quadDeck.js'
import {towerLawn} from './towerLawn.js'
import {mallBuildings} from './villagePlan.js'
import {villageStructure} from './villageRoofs.js'
import {roadside} from './villageCorner.js'
import {encinaWalk} from './villagePassage.js'
import {villageLots} from './villageLots.js'
import {mitchellSurvey,mitchellGrounds} from './macArthurMitchellLane.js'
import {terminalSurvey,terminalGrounds} from './macArthurTransit.js'
import {macSurvey,macGrounds} from './macArthur.js'
import {prepareWhole} from './wholeFoodsPlan.js'
import {wholeStock,wholeCars} from './wholeFoodsStock.js'
import {hamiltonParking} from './hamiltonSite.js'
import {websterParking} from './websterBlock.js'
import {websterSite} from './websterHomes.js'
import {byronSite} from './byron555.js'
import {methodistSite} from './firstMethodist.js'
import {marketStock} from './groceries.js'
import {marketApproach} from './marketPorch.js'
import {marketLife} from './villageLife.js'
import {villageWindows} from './villageWindows.js'
import {separatePanels} from './panels.js'
import {diagonal} from './diagonal.js'
import {apron} from './aprons.js'
import {landing} from './crosswalk.js'
import {patioWalls,patios271} from './patios271.js'
import {diningWalls} from "./aquarius.js"
import {avenue} from './avenue.js'
import {courtyardWalls} from "./ramona.js"
import {ettanWalls} from "./ettan.js"
import {laneCars} from './laneCars.js'
import {westCars} from './westShops.js'
import {eastCars} from './eastHomeParking.js'
import {parking} from './parking.js'
import {station} from './depot.js'
import {forecourt} from './depotCourt.js'
import {parks,heritageTrees} from './parks.js'
import {scottPark,scottGround} from './scottPark.js'
import {furniturePlan} from './furnish.js'
import {eastPaint} from './calAvenuePaint.js'
import {avenueBeds} from './calAvenueBeds.js'
import {midblockLights} from './calStreetLights.js'
import {stationPlaza} from './calPlaza.js'
import {plazaGardens} from './calPlazaGardens.js'
import {parkOnCalifornia} from './calStreetParking.js'
import {bryantBikeBoulevard} from './bryantBike.js'
import {junctions} from './junctions.js'
import {StreetLife} from './traffic.js'
import {hawthorneCourt,hawthorneParking} from './hawthorneCourt.js'
import {wellSite,towerPark} from './well.js'
import {openSeats} from './benches.js'
import {Batch,bounds} from './mesh.js'
import {landmarks} from './landmarks.js'
import {neighborhoodLines} from './lines.js'
import {hawthorneFronts} from './hawthorneFronts.js'
import {bryantFronts} from './bryantNorth.js'
import {studioSite,studioCar} from './bryant215.js'
import {cowperCourt,cowperParking} from './cowperCourt.js'
import {prepareHomes} from './homeSurvey.js'
import {ramonaCornerYards} from './ramonaCorner.js'
import {ramonaAddisonYards} from './ramonaAddison.js'
import {laneDWest} from './laneDWest.js'
import {lincolnBlock} from './lincoln.js'
import {waverleyCorner} from './waverley.js'
import {Grounds,prepareGround} from './grounding.js'
import {understory} from './understory.js'
import {plantSouthernTrees} from './southHorizon.js'
import {registerCrowns,registerSideStreets} from './avenueSurvey.js'
import {evergreenJunctions} from './evergreenJunctions.js'
import {parkCircle} from './parkCircle.js'
import {caminoJunctions} from './calCamino.js'
import {yaleCircles} from './calYaleCircles.js'
import {promenade} from './calPromenade.js'
import {ground,curb,treeBase,markings,junction} from './land.js'
import {addPassages} from './under.js'
import {building} from './block.js'
import {prepareLocalSites,addLocalSites,localSites} from './localSites.js'
import {hypot,floor,max} from './palette.js'
import {connected,campusOutline} from './campusBoundary.js'
import {cutRegion} from './regionCuts.js'
const park=connected?cutRegion(campusOutline,new Set(['El Camino Real','University Avenue','Palm Drive','Quarry Road','Embarcadero Road','Sand Hill Road'])):null
const cellSize=45
// This stage applies survey corrections to plain data, before the spatial
// index, bookings, lights and interactive scene objects are constructed.
export function prepareSites(data){
  caminoSurvey(data)
  heritageTrees(data)
  scottGround(data)
  bryantFronts(data)
  hawthorneFronts(data)
  studioSite(data)
  waverleyCorner(data)
  lincolnBlock(data)
  prepareHomes(data)
  ramonaCornerYards(data)
  ramonaAddisonYards(data)
  firstSite(data)
  cowperCourt(data)
  prepareWhole(data)
  wellSite(data)
  hawthorneCourt(data)
  macSurvey(data)
  terminalSurvey(data)
  mitchellSurvey(data)
  methodistSite(data)
  prepareLocalSites(data)
  byronSite(data)
  websterSite(data)
  marketSite(data)
  park?.trimOldSurvey(data)
  replaceGalvez(data)
  plantMedian(data)
  plantSouthernTrees(data)
  registerCrowns(data)
}
export function prepareWorld(data){
  prepareSites(data)
  registerSideStreets(data)
  prepareGround(data)
}
export class World{
 constructor(data,prepared=false){
  this.data=data;this.blocks=new Map()
  if(!prepared)prepareWorld(data)
  this.nav=new Grounds(data,true)
  patioWalls(this.nav)
  diningWalls(this.nav)
  courtyardWalls(this.nav)
  ettanWalls(this.nav)
  this.light={lamps:[],add(x,z,r=5,k=.86){this.lamps.push([x,z,r,k])}}
  const insert=(x,z,make,obj,rad=0)=>{
   let i=floor(x/cellSize),j=floor(z/cellSize),k=i*1000+j
   if(!this.blocks.has(k))this.blocks.set(k,{k,i,j,x:(i+.5)*cellSize,z:(j+.5)*cellSize,list:[],extra:0})
   let node=this.blocks.get(k)
   node.list.push([make,obj]);node.extra=max(node.extra,rad-29)
  }
  const byLine=(p,fn,ob,radius=0)=>{
   let [x,z,X,Z]=bounds(p)
   insert((x+X)/2,(z+Z)/2,fn,ob,max(radius,hypot(X-x,Z-z)/2))
  }
  neighborhoodLines(this.nav,insert,this.light)
  insert(129,-6.372,patios271,null,18)
  data.s.forEach((p,i)=>{
   const cuts=this.nav.groundCuts[i]
   if(cuts){for(let piece of cuts)byLine(piece[1],ground,piece)}
   else byLine(p[1],ground,p)
  })
  data.k.forEach((p,i)=>{
   const cuts=this.nav.curbCuts[i]
   if(cuts){for(let piece of cuts)byLine(piece,curb,piece)}
   else byLine(p,curb,p)
  })
  for(let rings of data.porch201||[])insert(11,-12,(b,v)=>b.poly(v,.151,0xb27a5c,86),rings,18)
  for(let r of data.diagonal||[])insert(r[0],r[1],diagonal,r)
  for(let k of this.nav.aprons)insert(k[0],k[1],apron,k,max(5,k[4]+k[5]))
  for(let r of data.ramps||[])insert(r[0],r[1],landing,r)
  const base=(b,p,level)=>treeBase(b,p,level,this.nav)
  for(let p of data.t)insert(p[0],p[1],base,p)
  // A surveyed site can also draw the walls of an adjoining court.
  // Keep the camera sweep and streaming range wide enough for both.
  for(let p of data.b)if(!mallBuildings.has(p[0])&&!caminoBuildings.has(p[0]))
   byLine(p[4],building,p,localSites[p[0]]?.radius)
  for(let p of data.i)insert(p[0],p[1],junction,p)
  const paint=(b,p,l)=>markings(b,p,l,data.edgeGuides,data.i)
  for(let p of data.r){
   if(p[4]===4)continue
   let pts=p[6]
   for(let i=0;i<pts.length-2;i+=2){
    let x=pts[i],z=pts[i+1],dx=pts[i+2]-x,dz=pts[i+3]-z,n=Math.ceil(hypot(dx,dz)/158)
    for(let j=0;j<n;j++){
     let v=[x+dx*j/n,z+dz*j/n,x+dx*(j+1)/n,z+dz*(j+1)/n]
     for(const visible of oldPaint(v).flatMap(streetPaint))byLine(visible,paint,[...p.slice(0,6),visible])
    }
   }
  }
  if(this.nav.stream)creekScenery(this,insert)
  addPassages(insert,data,this)
  pave(insert)
  homerTunnel(this,insert)
  if(data.oldPaloAlto)calUnder(this,insert)
  bikePath(this,insert)
  landmarks(this,insert)
  parks(this,insert)
  if(data.collegeTerrace)terraceFittings(null,insert)
  scottPark(this,insert)
  towerPark(this,insert)
  station(this,insert)
  stationAccess(this,insert)
  stationCircle(this,insert)
  avenue(this,insert)
  junctions(this,insert)
  bryantBikeBoulevard(this,insert)
  galvez(this,insert)
  caminoMedian(insert)
  furniturePlan(this,insert)
  this.lotCars=parking(this,insert)
  parkOnCalifornia(this,insert)
  if(data.oldPaloAlto){
   avenueBeds(this,insert)
   midblockLights(this,insert)
   eastPaint(this,insert)
   promenade(this,insert)
   caminoJunctions(this,insert)
   evergreenJunctions(this,insert)
   if(data.parkCircle)parkCircle(this,insert)
   yaleCircles(this,insert)
   stationPlaza(this,insert)
   plazaGardens(this,insert)
  }
  laneDWest(this,insert)
  addLocalSites(this,insert)
  hawthorneParking(this,insert)
  cowperParking(this,insert)
  if(data.bryant215)this.lotCars.push(studioCar)
  this.lotCars.push(...(data.surveyHomeCars??[]),...laneCars(),...eastCars(),...westCars(),...wholeCars(),...websterParking,...hamiltonParking)
  middlefieldSite(this,insert)
  willowsStock(this,insert)
  forecourt(this,insert)
  macGrounds(this,insert)
  terminalGrounds(this,insert)
  mitchellGrounds(this,insert)
  elCaminoPark(this,insert)
  athletics(this,insert)
  diamondEvents(this,insert)
  schoolLife(this,insert)
  schoolParking(this,insert)
  towerLawn(this,insert)
  quadDeck(this,insert)
  villageStructure(this,insert)
  roadside(this,insert)
  encinaWalk(this,insert)
  villageLots(this,insert)
  villageWindows(this,insert)
  marketLife(this,insert)
  marketApproach(this,insert)
  marketStock(this,insert)
  wholeStock(this,insert)
  mallWorld(this,insert)
  ovalStop(this,insert)
  this.lotCars.push(...center.deckCars)
  this.life=new StreetLife(this)
  this.benches=openSeats(this)
  // Benches, bicycle racks and other surveyed fixtures are installed
  // after the plant obstacles. Leave their footprints free of low
  // (non-blocking) shrubs even where a patch of soil continues beneath.
  this.nav.clearFurnitureBeds(data)
  understory(data,insert)
  this.batch=new Batch(12000)
  this.batch.fenceParts=this.nav.fenceParts
 }
 emit(cell,level){
  const b=this.batch;b.vi=b.ii=0
  if(b.growth){b.growth.length=0;b.surveyed=!!this.data.shrub}
  for(let [fn,p] of cell.list)fn(b,p,level)
  separatePanels(b)
  return b
 }
}
