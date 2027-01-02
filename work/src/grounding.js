import {Obstacles,walker,index,hash} from './obstacles.js'
import {courtName} from './campusCourts.js'
import {libraryArea} from './greenLibrary.js'
import {onCastilleja} from './castilleja.js'
import {theatreWalls,theatreHeight,theatrePlace} from './uniTheatreWalkPlan.js'
import {trunkFootprint} from './avenueSurvey.js'
import {byGalvez} from './galvezTraffic.js'
import {atClaw} from './whitePlaza/fountain.js'
import {bookstoreFloor,onBookSite,bookName} from './whitePlaza/bookPlan.js'
import {prepareMall,mallWalls,mallHeight,mallSkin,mallHere,mallLanding,upperFloor} from './stanfordMall/index.js'
import {opticsWalls} from './flagshipPlan.js'
import {garageWalls} from './garagePlan.js'
import {ramonaGrade} from './ramona520Plan.js'
import {firstWalls} from './firstPresbyterian.js'
import {willowsWalls,marketGrade} from './willowsPlan.js'
import {byronGrade} from './byronGarage.js'
import {tassoCurb} from './universityCurb.js'
import {universityGrade} from './university530Plan.js'
import {courtHeight} from './hamiltonCourt.js'
import {websterGrade} from './websterPorches.js'
import {websterHomes,websterWalls} from './websterHomes.js'
import {byronWalls} from './byron555.js'
import {churchWalls,churchGrade} from './firstMethodist.js'
import {stationGaps} from './stationPlan.js'
import {pathLevel,installWalls} from './pathPaving.js'
import {bryantBikeWalls} from './bryantBike.js'
import {dartmouthPark} from './collegeTerracePlan.js'
import {terraceFittings} from './dartmouth.js'
import {atPeers,peers} from './peersPlan.js'
import {atBowden,bowden} from './bowdenPlan.js'
import {prepareCalUnder} from './calUnderPlan.js'
import {thompsonApproach} from './calThompsonPlan.js'
import {cambridgeApproach} from './calYaleGaragePlan.js'
import {grantDeckApproach} from './calYaleGrantPlan.js'
import {shermanApproach} from './calBirchGaragePlan.js'
import {coronetApproach} from './calWestGrantNorthPlan.js'
import {nearTrail,embPathName} from './trackWalk.js'
import {commerce,commerceWalls,commerceHeight} from './commerce.js'
import {eastHomes} from './eastHomes.js'
import {localSites,localGrade} from './localSites.js'
import {thaiWalls} from './thaiphoon.js'
import {roseWalls} from './rose.js'
import {schmidtWalls} from './sovereign.js'
import {skillsArea,serviceArea} from './skillsCenter.js'
import {eightHundred,mathGrade} from './eightHundred.js'
import {science,scienceGrade} from './science.js'
import {portables,classroom,portableGrade} from './portable.js'
import {peeryFootprint,peeryGrade} from './peery.js'
import {sportHeight} from './sport.js'
import {ovalPosition} from './oval.js'
import {hayWalls,hayHeight} from './haymarket.js'
import {pacWalls} from './palyArts.js'
import {mediaWalls} from './mediaArts.js'
import {oneHundred,academic,academics} from './palyClass.js'
import {campus,onCampus} from './schoolFrame.js'
import {wholeWalls} from './wholeFoodsPlan.js'
import {shopWalls} from './villageSuitePlan.js'
import {marketWalls} from './groceryPlan.js'
import {mallBuildings,prepareVillage,inVillage} from './villagePlan.js'
import {walls165} from './high165.js'
import {creameryWalls} from './fountain.js'
import {walls150} from './university150.js'
import {walls151,patioLevel} from './high.js'
import {walls170} from './yummy.js'
import {walls171} from './bicycles.js'
import {walls185} from './pho185.js'
import {walls180} from './fraser.js'
import {circleSouthWalls} from './universityCircle.js'
import {hallWalls} from './fraternal.js'
import {gatewayWalls} from './university100.js'
import {diningWalls} from './university473Plan.js'
import {roofNav} from './presidentRoofPlan.js'
import {carName,terraceName,upperY} from './graduateLift.js'
import {churchFloor} from './memorialChurch.js'
import {towerRoom} from './hooverLift.js'
import {hotelWalls} from './graduatePlan.js'
import {wallsShops} from './university468Plan.js'
import {wallsPair} from './university460Plan.js'
import {walls444} from './university444Plan.js'
import {valleyWalls} from './university452Plan.js'
import {sweetWalls} from './university436Plan.js'
import {indoorraWalls} from './university432Plan.js'
import {eastAvenue,eastWalls} from './eastAvenue.js'
import {lanes,laneWalls,laneHeight} from './lanes.js'
import {officeWalls} from './macArthurMitchell.js'
import {busRoof,transferShelter} from './macArthurCanopy.js'
import {stellatoWalls} from './stellatoPlan.js'
import {plazaWalls} from './ramonaPlan.js'
import {plazaHeight} from './ramonaSteps.js'
import {evviaWalls} from './evviaPlan.js'
import {onDeck,deckWalls} from './parkletPlan.js'
import {cinemaWalls,cinemaHeight} from './aquariusPlan.js'
import {noodleWalls} from './miishienPlan.js'
import {plazaBankWalls} from './ramonaSidePlan.js'
import {twinWalls} from './plazaTwinPlan.js'
import {bellWalls,bellHeight} from './bellsPlan.js'
import {macWalls,macHeight} from './macArthur.js'
import {eastHeight} from './eastHomes.js'
import {ramonaCornerGrade} from './ramonaCorner.js'
import {ramonaAddisonGrade} from './ramonaAddison.js'
import {westShops,westWalls,westFootprint,westHeight,westPaved} from './westShops.js'
import {nearTable,parkRise} from './calParkTable.js'
import {reserveDiagonal} from './diagonal.js'
import {aprons} from './aprons.js'
import {onRamp} from './crosswalk.js'
import {rooms,roomAt} from './rooms.js'
import {steamWalls} from './steamPlan.js'
import {walls201} from './university201.js'
import {clockWalls} from './eastSephora.js'
import {stepHeight,steps251} from './firstnational.js'
import {patioGround} from './terrace.js'
import {cafeBarriers} from './crepevine.js'
import {depotWalls} from './depot.js'
import {unionWalls} from './union271.js'
import {store281Walls} from './university281.js'
import {restaurantWalls} from './restaurants.js'
import {storeWalls} from './university340.js'
// Geometry and walking use the same local coordinate frame and geometry records.
import {Frame,inside,bounds,projectToSegment} from './mesh.js'
import {pi,floor,abs,hypot,clamp,min,max,cos,sin,smooth} from './palette.js'
import {churchillHold,churchillHeight} from './caltrainChurchill.js'
import {oregonGrade} from './caltrainOregon.js'
import {railZone,railWalls,platformGrade,clearRail,crossHeight,holdRail,gatePost,railRise} from './track.js'
import {circleFurniture,approachGrade,flatStart} from './almacircle.js'
import {subwayBarriers} from './subway.js'
import {portals,passageAt,pavementHeight,isOver} from './under.js'
import {prepareSchool} from './quadPlan.js'
import {emersonDisplayWalls} from './emersonMarket.js'
import {indoorWalls} from './towerStudyPlan.js'
import {towerFootprint,schoolFurniture,stairsAt} from './schoolFrame.js'
import {heights} from './land.js'
import {house} from './house.js'
import {homeFootprint} from './homeSurvey.js'
import {laneDGrade} from './laneDGround.js'
import {sharedFences} from './frontgarden.js'
import {Channel} from './creekPlan.js'
import {crossingWalls} from './creekBridges.js'
import {inCoho} from './cohoPlan.js'
import {atAsh} from './calAshPlan.js'
import {town,seneca,inSeneca,bryant,lowell,oxford,caminoEdge,stanfordAvenueEdge,westOfBryant,eastOfBryant,platforms,southSpur,inOldPaloAlto} from './oldPaloAltoBounds.js'
export const limits=town
const streetLeft=(z,data)=>z< -158?(z< -481||z> -272?-1112:limits[0]):
 data?.oldPaloAlto&&z>=1050?Math.min(-584,caminoEdge(z)):-584
import {connected,campusOutline} from './campusBoundary.js'
export const atStanford=(x,z)=>connected&&x< -368&&inside(x,z,campusOutline)&&typeof globalThis.stanfordGrade==='function'
export const withinMap=(x,z,data)=>(x>=streetLeft(z,data)&&x<=limits[2]&&z>=limits[1]&&z<=limits[3])||
  data?.oldPaloAlto&&(inOldPaloAlto(x,z)||data.seneca&&inSeneca(x,z))||
  connected&&x< -368&&x>= -3184&&z>=-822&&z<=2406&&inside(x,z,campusOutline)
function stanfordSurface(x,z){
 const code=globalThis.stanfordFinish(x,z)
 return code===4?0:code===2?1:code===5?4:code===44?18:code===178?178:2
}
function campusArea(x,z,y){
 if(atClaw(x,z))return 'White Plaza'
 if(byGalvez(x,z))return 'Galvez Street'
 if(x> -1450&&abs(z-46.817+.423*(x+470.195))<30)return 'Palm Drive'
 if(x> -966&&x< -623&&z>655&&z<994)return 'Stanford Stadium'
 if(x< -1322&&x> -1465&&z>666&&z<807&&abs(.685*(x+1422.58)+.729*(z-771.03))<40)return 'Frost Amphitheater'
 if(x< -2118&&x> -2194&&z>417&&z<476)return 'Green Earth Sciences'
 if(x< -2413&&x> -2494&&z>878&&z<979)return 'Florence Moore Hall'
 if(x> -1605&&x< -1300&&z>121&&z<435){
  const u=.917716*(x+1443.273)-.39724*(z-273.151)
  const v=.39724*(x+1443.273)+.917716*(z-273.151)
  if(abs(u)<28&&v>26.6&&v<162)return 'Museum Way'
  if(u> -111&&u< -54&&v> -40&&v<15.4)return 'Rodin Sculpture Garden'
  if(u>55&&u<106&&v> -87&&(v<8||u>60&&u<83&&v<18.4))return 'Anderson Collection'
  if(u> -111&&u< -28&&v> -124&&v< -69)return 'McMurtry Building'
  if(abs(u)<56&&v> -76&&v<=26.6)return 'Cantor Arts Center'
 }
 if(x< -1242&&x> -1349&&z>546&&z<693)return 'Bing Concert Hall'
 if(x< -2003&&x> -2120&&z>899&&z<1021)return 'Stanford Bookstore'
 if(x< -2077&&x> -2101&&z>837&&z<890)return 'Old Union'
 if(inCoho(x,z,y))return 'CoHo'
 if(x< -2100&&x> -2280&&z>730&&z<942)return 'Old Union & Tresidder'
 if(x< -1028&&x> -1230&&z>1034&&z<1297)return 'Maples Pavilion'
 const room=libraryArea(x,z,y)??courtName(x,z,y)
 if(room)return room
 if(x< -542&&x> -685&&z> -237&&z< -115)return 'Hoover Pavilion'
 if(x< -1440&&x> -1850&&z< -71&&z> -451)return 'Stanford Medical Center'
 if(x< -1090&&x> -1296&&z< -147&&z> -306)return 'Stanford Barn'
 if(x> -1450&&z> -250&&z<510)return 'Stanford Arboretum'
 if(x> -1771&&x< -1580&&z>788&&z<955)return 'Hoover Tower'
 if(x> -1757&&x< -1460&&z>417&&z<663)return 'The Oval'
 if(x< -1837&&x> -2018&&z>555&&z<776)return 'Main Quad'
 if(x< -1750&&x> -1844&&z>545&&z<676)return 'Memorial Court'
 return 'Stanford University'
}
export {walker}
const empty=[]
export function prepareGround(data){
 clearRail(data)
 prepareSchool(data)
 prepareVillage(data)
 prepareMall(data)
}

export class Grounds extends Obstacles{
 constructor(data,prepared=false){
  super()
  prepareCalUnder(data)
  this.terrace=roofNav(Grounds.prototype)
  this.stream=data.channel?new Channel(data.channel):null
  if(!prepared)prepareGround(data)
  this.layers=new Map();this.paths=new Map();this.city=data
  this.landings=new Map();this.drives=[]
  this.stoops=new Map()
  for(let [x,z,a,w] of data.ramps||[])index(this.landings,x-2,z-2,x+2,z+2,[x,z,cos(a),sin(a),w])
  reserveDiagonal(this,(x,z,k)=>index(this.landings,x-3.9,z-3.9,x+3.9,z+3.9,k))
  for(let pair of data.s){
   const [kind,...rings]=pair
   let [x,z,X,Z]=bounds(rings[0])
   index(this.layers,x,z,X,Z,{kind,x,z,X,Z,rings,h:heights[kind]})
  }
  for(let [name,hw,,sw,kind,,line] of data.r){
   for(let i=0;i<line.length-2;i+=2){
    let x=line[i],z=line[i+1],a=line[i+2],b=line[i+3]
    index(this.paths,min(x,a)-25,min(z,b)-25,max(x,a)+25,max(z,b)+25,{name,hw,x,z,a,b,kind,sw})
   }
  }
  for(let rec of data.b){
   // Parcel usage lags conversions. Never run a porch barrier, yard or
   // driveway over a measured commercial frontage in a former house.
   if((rec[1]===0||rec[1]===1||rec[1]===5)&&(commerce[rec[0]]||westShops[rec[0]]||lanes[rec[0]]||eastAvenue[rec[0]])){
    rec[1]=2
    if(rec[11])rec[11]=null
   }
   const [id,k,,,foot,,,,tag]=rec
   if(id===900001||id===65282)continue
   const site=localSites[id]
   if(site?.walls){site.walls(this,rec);continue}
   if(websterHomes[id]){websterWalls(this,id);continue}
   if(id===62553){byronWalls(this);continue}
   if(id===51065){firstWalls(this);continue}
   if(id===57628){churchWalls(this);continue}
   if(id===58082){willowsWalls(this);continue}
   if(id===2200633)continue
   if(id===51476){officeWalls(this);continue}
   if(busRoof[id]){transferShelter(id,null,0,this);continue}
   if(id===51468){macWalls(this);continue}
   if(id===59393){wholeWalls(this);continue}
   if(id===51748&&eastHomes[id]){house(null,rec,0,this);continue} // Parking below the surgery center.
   if(id===51709)continue // Covered tables in the same site plan.
   if(id===59404){garageWalls(this);continue}
   if(id===59401){opticsWalls(this);continue}
   if(commerceWalls(this,rec))continue
   if(laneWalls(this,rec))continue
   if(westFootprint(this,rec))continue
   if((id===51737||id===1019||id===1020||id===57592||id===59707||id===59718||id===58032)&&eastAvenue[id])continue
   if(skillsArea(id)){serviceArea(id,null,0,this);continue}
   if(id===63583){eightHundred(null,0,this);continue}
   if(id===59276){science(null,0,this);continue}
   if(portables.has(id)){classroom(id,null,0,this);continue}
   if(id===65380){peeryFootprint(this);continue}
   if(id===63582){mediaWalls(this);continue}
   if(academic.has(id)){academics(id,null,0,this);continue}
   if(id===59415){hayWalls(this);continue}
   if(id===65284){pacWalls(this);oneHundred(campus(null),0,this);continue}
   if(id===63581){marketWalls(this);continue}
   if(mallBuildings.has(id)){shopWalls(this,mallBuildings.get(id));continue}
   if(id===51635){roseWalls(this);continue}
   if(id===59403){schmidtWalls(this);thaiWalls(this);continue}
   if(id===59624){walls165(this);continue}
   if(id===59677){creameryWalls(this);continue}
   if(id===59270){clockWalls(this);continue}
   if(id===51644){walls150(this);continue}
   if(id===62649)hallWalls(this)
   if(id===62649||id===67642||id===67643){circleSouthWalls(this,id);continue}
   if(id===67646){gatewayWalls(this);continue}
   if(id===59623){walls151(this);continue}
   if(id===59685){walls170(this);continue}
   if(id===59626){walls171(this);continue}
   if(id===59625){walls185(this);continue}
   if(id===1006){stellatoWalls(this);continue}
   if(id===59635){twinWalls(this);continue}
   if(id===1012){plazaWalls(this);continue}
   if(id===1013){plazaBankWalls(this);continue}
   if(id===59628){evviaWalls(this,rec);deckWalls(this);continue}
   if(id===59627){cinemaWalls(this,rec);continue}
   if(id===59697){indoorraWalls(this);continue}
   if(id===1016){wallsPair(this);wallsShops(this);continue}
   if(id===1018){hotelWalls(this);continue}
   if(id===1015){sweetWalls(this);walls444(this);valleyWalls(this);continue}
   if(id===59482)continue // Cowper and studio partitions are installed together by eastWalls
   if(id===59406){diningWalls(this);continue}
   if(id===59385){noodleWalls(this,rec);continue}
   if(id===59680){bellWalls(this);continue}
   if(id===59681){walls180(this);continue}
   if(id===1001){walls201(this);continue}
   if(id===1002){steamWalls(this);continue}
   if(id===1011)steps251(this)
   if(id===66862){patioGround(this);restaurantWalls(this);continue}
   if(id===59674)cafeBarriers(this)
   if(id===900451){
    this.rect(new Frame(null,263.72,-58.824,pi/2),6.261,-13.713,.421,27.431,.094)
    this.wall(263.72,-58.674,264.246,-58.674,.157)
    this.wall(263.72,-45.484,264.246,-45.484,.211)
    for(let z of [-50.886,-46.122])this.disc(266.543,z,.259)
    for(let j=0;j<3;j++)this.wall(267.417,-47.21-j*1.241,269.451,-47.21-j*1.241,.294)
    this.wall(266.739,-45.708,269.444,-45.708,.326)
    this.poly([270.896,-52.061,270.896,-45.28,291.17,-45.28,291.17,-52.061],.073)
   }
   if(id===59389)this.wall(311.854,10.96,314.324,10.96,.351)
   if(id===51474){depotWalls(this);continue}
   if(id===900004)continue
   if(tag==='tower'){towerFootprint(this);schoolFurniture(this);indoorWalls(this);continue}
   if(id===59643){unionWalls(this);continue}
   if(id===51643){store281Walls(this);continue}
   if(tag==='glass'){storeWalls(this);continue}
   if(tag==='theatre'){theatreWalls(this);continue}
   if(id===1004||id===1005)continue // The gallery and taproom share the lobby's recessed street wall.
   // Office door at 380 and the white arches at 384 and 394 clear
   // 1.05–1.07 m. Use jamb depth rather than the usual retail trim.
   this.poly(k===0||k===1?homeFootprint(this,rec):foot,(id===59390||id===59389||id===66861)?.136:k===2?.245:.14)
   if(k===0||k===1||eastHomes[id])house(null,rec,0,this)
  }
  this.fenceParts=sharedFences(this)
  emersonDisplayWalls(this)
  eastWalls(this)
  westWalls(this)
  mallWalls(this)
  for(const tree of data.t){
   if(tree[10]){
    this.disc(...trunkFootprint(tree[10]),0,true)
    continue
   }
   const [x,z,t,,r,d]=tree
   this.disc(x,z,max(.127,d*.53,r*(t===3||t===5?.058:t===4?.069:.049)),0,true)
  }
  // Low groundcover is soft. Keep the walker outside woody hedge cores
  // only where the crown can reach chest height.
  if(data.collegeTerrace)terraceFittings(this,null)
  this.clearFurnitureBeds(data,true)
  for(let portal of portals){
   for(let d of [-1,1]){
    let t=d*10.44
    const l=portal.at(portal.west,t),r=portal.at(portal.east,t)
    const point=u=>portal.pos(u,t)
    this.wall(...point(1.8),...point(l),.183)
    let u=l
    if(portal.z===0)for(let [a,b] of stationGaps()){
     this.wall(...point(u),...point(portal.at(a,t)),.159,-1)
     u=portal.at(b,t)
    }
    this.wall(...point(u),...point(r),.159,-1)
    this.wall(...point(r),...point(portal.wallEnd),.183)
   }
   for(let x of [portal.west,portal.east])this.wall(...portal.pos(portal.at(x,-10.7),-10.7),...portal.pos(portal.at(x,10.7),10.7),.234,1)
  }
  bryantBikeWalls(this)
  if(this.stream)crossingWalls(this)
  // The track fence opens at the Palo Alto Avenue and Churchill crossings.
  circleFurniture(this)
  subwayBarriers(this)
  railWalls(this)
  installWalls(this)
  if(this.stream)for(let d of [-1,1])this.disc(...gatePost(d),.25,1)
  aprons(this,(x,z,r,k)=>index(this.landings,x-r,z-r,x+r,z+r,k))
 }
 clearFurnitureBeds(data,register=false){
  const s=data.shrub
  if(!s)return
  let n=0
  for(let i=0;i<s.length;i+=3){
   const X=s[i],Z=s[i+1],v=s[i+2],x=X*.125,z=Z*.125
   if(this.inside(x,z)||westPaved(x,z))continue
   // Newer paving, including the Homer crossing and grocery bays, cuts
   // through some old beds. Reject before adding any stem obstacles.
   if(register){
    const kind=this.skin(x,z)
    if(kind!==0&&kind!==7)continue
   }
   if(n!==i){s[n]=X;s[n+1]=Z;s[n+2]=v}
   n+=3
   const h=v%1000,radius=floor(v/1000)*.01
   if(register&&h>=119)this.disc(x,z,max(.088,radius*(h>=157?.786:.476)-.136))
  }
  s.length=n
 }
 // A separate collision grid on each upper sales floor keeps stacked
 // railings, aisles and furniture out of the street navigation graph.
 above(layer){
  if(!layer)return this
  const levels=this.decks??=new Map()
  if(!levels.has(layer)){
   const q=Object.create(Grounds.prototype)
   q.layer=layer
   q.caps=new Map()
   q.solids=new Map()
   q.barriers=[]
   q.footprints=[]
   q.seatRows=this.seatRows??=[]
   levels.set(layer,q)
  }
  return levels.get(layer)
 }
 skin(x,z){
  if(z>=2580&&x< -105&&x> -181&&oregonGrade(this.city?.oregon,x,z)!=null)return 1
  if(x>33&&x<54.2&&z>724&&z<818){const k=laneDGrade(x,z,true);if(k!==null)return k}
  if(onBookSite(x,z))return 2
  if(atStanford(x,z))return stanfordSurface(x,z)
  if(x< -234&&z< -100){const a=mallSkin(x,z);if(a!==null)return a}
  if(z>5.62&&z<7.638&&tassoCurb(x,z))return 2
  if(x> -777&&(x< -165||z>2400&&x< -88&&this.city?.oldPaloAlto)){const v=pathLevel(x,z);if(v)return v.q.skin??2}
  let best=0,h=-1
  const group=this.layers.get(hash(x,z))||empty
  for(let i=group.length-1;i>=0;i--){
   const a=group[i]
   if(a.h<=h||x<a.x||z<a.z||x>a.X||z>a.Z||!inside(x,z,a.rings[0]))continue
   let okay=true
   for(let j=1;j<a.rings.length;j++)if(inside(x,z,a.rings[j])){okay=false;break}
   if(okay){h=a.h;best=a.kind;if(h>=.154)break}
  }
  return best
 }
 acrossLanding(x,z,pad=.062){
  let cuts=this.landings.get(hash(x,z))
  if(!cuts)return false
  return cuts.some(([X,Z,u,v,w,d])=>{
   const dx=x-X,dz=z-Z
   if(d)return abs(dx*u+dz*v)<w+pad&&abs(dz*u-dx*v-d*.5)<d*.5+.117+pad
   return abs(dx*u+dz*v)<w+pad&&abs(dz*u-dx*v-.839)<.919+pad
  })
 }
 height(x,z){
  if(z>=2580&&x< -105&&x> -181){const h=oregonGrade(this.city?.oregon,x,z);if(h!=null)return h}
  if(onBookSite(x,z))return bookstoreFloor(x,z)
  if(atStanford(x,z)){
   const grade=globalThis.stanfordGrade(x,z,-1000)
   return grade> -100?grade:.105
  }
  if(x< -234&&z< -100){const a=mallHeight(x,z);if(a!==null)return a}
  if(x>flatStart&&x< -96&&abs(z)<10.56)return approachGrade(x,z)
  if(x> -777&&(x< -165||z>2400&&x< -88&&this.city?.oldPaloAlto)){const v=pathLevel(x,z);if(v)return v.y}
  if(z< -456&&this.stream){
   const d=this.stream.depth(x,z)
   if(d>0)return .105-d
  }
  const shop=(z< -640?marketGrade(x,z):null)??onDeck(x,z)??cinemaHeight(x,z)??theatreHeight(x,z)??bellHeight(x,z)??plazaHeight(x,z)
  if(shop!==null)return shop
  const terrace=macHeight(x,z)
  if(terrace!==null)return terrace
  const court=laneDGrade(x,z)??ramonaGrade(x,z)??ramonaCornerGrade(x,z)??ramonaAddisonGrade(x,z)??universityGrade(x,z)??courtHeight(x,z)??websterGrade(x,z)??byronGrade(x,z)??churchGrade(x,z)??eastHeight(x,z)??localGrade(x,z)
  if(court!==null)return court
  const key=hash(x,z)
  const stoops=this.stoops?.get(key)
  if(stoops)for(const floor of stoops){
   const h=floor(x,z)
   if(h!==null)return h
  }
  let cuts=this.landings.get(key)
  if(cuts)for(let p of cuts){
   let grade=onRamp(p,x,z)
   if(grade!==null)return grade
  }
  if(nearTable(x,z))return parkRise(x,z)??heights[this.skin(x,z)]
  return heights[this.skin(x,z)]
 }
 floor(p){
  if(p.deck)return mallLanding(p.x,p.z,p.deck)?.y??p.deck.y
  if(this.layer)return upperFloor(p.x,p.z,this.layer)??0
  if(p.lift)return p.lift.y
  if(atStanford(p.x,p.z))return p.campusGround??this.height(p.x,p.z)
  if(p.terrace)return upperY
  if(p.z< -456&&this.stream){
   const a=p.bridge
   if(a){
    if(!a.road)return a.grade(a.along(p.x,p.z))
    const skin=this.skin(p.x,p.z)
    return skin===0?.123:heights[skin]
   }
   const d=this.stream.depth(p.x,p.z)
   if(d>0)return .105-d
   const cross=crossHeight(p.x,p.z)
   if(cross!=null)return cross
  }
  if(p.cut)return pavementHeight(p.cut,p.x,p.z)
  if(this.city?.oldPaloAlto&&p.z>1393&&p.z<1414){
   const h=churchillHeight(p.x,p.z)
   if(h!=null)return h
  }
  if(p.x> -777&&(p.x< -165||p.z>2400&&p.x< -88&&this.city?.oldPaloAlto)){const v=pathLevel(p.x,p.z);if(v)return v.y}
  const stairs=stairsAt(p.x,p.z)??hayHeight(p.x,p.z)??sportHeight(p.x,p.z)??peeryGrade(p.x,p.z)??portableGrade(p.x,p.z)??scienceGrade(p.x,p.z)??mathGrade(p.x,p.z)??westHeight(p.x,p.z)??commerceHeight(p.x,p.z)??laneHeight(p.x,p.z)
  if(stairs!==null)return stairs
  const patio=patioLevel(p.x,p.z)
  if(patio!==null)return patio
  const landing=stepHeight(p.x,p.z)
  if(landing!==null)return landing
  if(p.x< -260&&p.z< -100){
   const y=mallHeight(p.x,p.z)
   if(y!==null&&y>.162)return y
  }
  const interior=roomAt(p.x,p.z)
  if(interior>=0)return cinemaHeight(p.x,p.z)??theatreHeight(p.x,p.z)??bellHeight(p.x,p.z)??macHeight(p.x,p.z)??rooms[interior].floor
  if(p.x<-182&&p.x>-249){
   if(p.x<-231.636&&p.x>-248.799&&p.z<-53.068&&p.z>-122.187)return .455
   const platform=platformGrade(p.x,p.z,this.city)
   if(platform)return platform
   if(railZone(p.x,p.z,0,this.city)){
    if(this.city?.oldPaloAlto&&p.z>1414)return .137+railRise(p.z,true)
    return abs(p.z-1404)<6.21?.307:.137
   }
  }
  return this.height(p.x,p.z)
 }
 here(p){
  if(onBookSite(p.x,p.z))return bookName
  if(atStanford(p.x,p.z))return churchFloor(p)?'Memorial Church':towerRoom(p)??campusArea(p.x,p.z,p.y)
  if(p.lift)return carName
  if(p.terrace)return terraceName
  const {x,z}=p
  if(z< -456&&this.stream){
   let title=this.stream.here(p)
   if(title)return title
  }
  if(z< -269&&z> -593&&x> -317&&x< -217&&(z< -298||x< -223))return 'El Camino Park'
  if(onCastilleja(x,z))return 'Castilleja School'
  if(x>691.63&&x<842.933&&z>712.278&&z<834.811)return 'Addison Elementary School'
  if(p.cut)return p.cut.street
  if(this.city?.collegeTerrace){
   const park=dartmouthPark(x,z)
   if(park)return park
  }
  if(this.city?.oldPaloAlto&&atPeers(x,z))return peers
  if(this.city?.oldPaloAlto&&atBowden(x,z))return bowden
  if(this.city?.oldPaloAlto&&z>2488&&z<2703&&x> -211.5&&x< -182.7)return 'California Avenue Station'
  if(nearTrail(x,z,.22))return embPathName
  const room=roomAt(x,z)
  if(room>=0)return theatrePlace(x,z)??rooms[room].name
  if(x< -260&&z< -100){const a=mallHere(x,z);if(a)return a}
  if(x>777.76&&x<786.11&&z>73.17&&z<116.141)return 'The Hamilton'
  if(x>710.86&&x<737.38&&z>106.12&&z<133.86)return 'First United Methodist Church'
  if(x>559.95&&x<621.32&&z>48.726&&z<95.411)return 'Webster & Cowper Garage'
  if(x>27.151&&x<39.496&&z>82.951&&z<90.159)return 'The Rose & Crown'
  if(x>9.36&&x<39.602&&z>41.86&&z<87.579)return 'Emerson & Ramona · Lot N'
  if(x>182.9&&x<248.1&&z> -87.6&&z< -46.95||x>191.1&&x<210.2&&z> -121.8&&z<=-87.6)return 'Bryant & Lytton Garage'
  if(x>94.6&&x<159.5&&z>151.6&&z<272)return 'City Hall Plaza'
  if(x>274&&x<321&&z>149&&z<183)return 'Main Post Office'
  if(x>94.36&&x<159.84&&z>41.36&&z<46.73)return 'Centennial Walk'
  if(x< -199&&x>-584&&z>max(778,1049+x*.664)&&z<1394){
   const [u,v]=onCampus(x,z)
   if(u>298&&u<423&&v> -23&&v<52)return 'District Office'
   if(u>89&&u<134&&v< -82&&v> -192)return u>125&&v< -130?'Wood Shop':'Auto Shop'
   if(u>=134&&u<157&&v> -163&&v<= -133)return 'Wood Shop'
   if(u>=-16&&u<=55&&v>= -176&&v<= -105)return 'Paly Library'
   if(u>=28&&u<=64&&v> -67&&v< -35)return 'Student Center'
   if(u>168&&u<408&&v< -148){
    const [along,across]=ovalPosition(x,z)
    if(along<98&&along> -117&&across<70&&across> -58)return 'Viking Stadium'
   }
   if(u>224&&u<424&&v< -19&&v> -140)return u>356?'Paly Softball':'Paly Baseball'
   if(u>71&&u<154&&v> -64&&v< -18)return 'Science Building'
   if(u>44&&u<102&&v< -169&&v> -230)return 'Math & Social Science'
   if(u>154&&v< -3&&v>-141&&u<236)return v> -86&&v< -48&&u>171&&u<224?'Paly Pool':'Peery Family Center'
   if(u>161&&u<288&&v> -4&&v<54)return u>235||v>37?'Paly Tennis':'Paly Courts'
   if(u>39&&u<153&&v>-13&&v<52)return 'Paly Soccer Field'
   if(u> -45&&u<20&&v< -38&&v> -101)return u> -9?'Paly Quad':'Haymarket Theatre'
   if(u> -153&&u< -90&&v< -28&&v> -99)return 'Performing Arts Center'
   if(u> -105&&u< -60&&v< -105&&v> -163)return 'Media Arts Center'
   return 'Palo Alto High School'
  }
  if(x> -163.32&&x< -126.427&&z> -414.272&&z< -390.672)return 'Fred Eyerly Tower Well Park'
  if(x>182&&x<335&&z>428&&z<496)return 'Heritage Park'
  // The bocce court occupies only the back of the lots east of the path.
  if(x>248.366&&z>571.6&&z<617.104&&(x<267.738||x<295.702&&z>604.59))return 'Scott Park'
  if(x>8.201&&x<34.914&&z>11.23&&z<41.86)return 'Lytton Plaza'
  if(x>431.37&&x<440.62&&z>11.83&&z<38.27)return 'Varsity Courtyard'
  if(x>91&&x<159&&z<-88&&z>-138)return 'Cogswell Plaza'
  if(x> -316&&x< -269.5&&z< -131&&z> -211)return 'Mitchell Lane'
  if(x> -269.5&&x< -230&&z< -132&&z> -264.2)return 'Palo Alto Transit Center'
  if(x> -316&&x< -271&&z> -108&&z< -53.91)return 'MacArthur Park'
  if(x> -336&&x<= -249.35&&z> -53.91&&z<48.25)return 'University Circle'
  if(x< -186.2&&x> -249.35&&z> -145.16&&z<84.3)return 'Palo Alto Station'
  let best=20,t=''
  for(let a of this.paths.get(hash(x,z))||empty){
   const [px,pz]=projectToSegment(x,z,a.x,a.z,a.a,a.b)
   let d=hypot(x-px,z-pz)+(a.kind===4?4.45:0)-(a.hw-5)*.37
   if(d<best){t=a.name;best=d}
  }
  return t||district(x,z,this.city)
 }
 // Preview the next step on the pavement. Only steer around small
 // fixtures and trunks. A door, patio, rail gate or a ledge must still
 // stop the player. The final step goes through normal collision checks.
 deflection(p,ux,uz,speed){
  if(p.cut||p.below||p.terrace||p.deck||speed<.32)return 0
  const horizon=clamp(1.507+speed*.231,1.826,3.675)
  const mid=horizon*.5
  let first=horizon,angle=0
  for(let a of this.caps.get(hash(p.x+ux*mid,p.z+uz*mid))||empty){
   if(!a.skirt)continue
   const x=a.x-p.x,z=a.z-p.z
   const along=x*ux+z*uz,across=z*ux-x*uz
   const R=a.r+walker+.115
   if(along<.014||along>=first||abs(across)>=R)continue
   const y=this.height(p.x,p.z)
   const side=across>.00001?-1:1
   for(let sign of [side,-side]){
    // Keep the step on the same level. When both the kerb and a
    // shopfront are close, let the player choose how to squeeze through.
    if(side!==sign&&abs(across)>.173)break
    const gap=R*sign
    const X=a.x-uz*gap,Z=a.z+ux*gap
    if(this.occupied(X,Z,walker+.027)||abs(this.height(X,Z)-y)>.064)continue
    if(abs(this.height(X-.258*sign*uz,Z+.258*sign*ux)-y)>.064)continue
    const ex=X+ux*.37,ez=Z+uz*.37
    if(this.occupied(ex,ez,walker)||abs(this.height(ex,ez)-y)>.083)continue
    if(abs(this.height(ex-.21*sign*uz,ez+.21*sign*ux)-y)>.079)continue
    const span=along/horizon
    const ramp=smooth(1,.586,span)
    // Tangent to the clearance circle, eased in well before contact.
    const tangent=Math.asin(min(.998,R/hypot(along,across)))
    const bend=sign*tangent+Math.atan2(across,along)
    angle=clamp(bend,-.832,.832)*ramp*smooth(.012,.21,along)
    first=along;break
   }
  }
  return angle
 }
 /** @param {number} x @param {number} z @returns {boolean} */
 occupied(x,z,pad=walker,lower=false){
  if(!onBookSite(x,z)&&atStanford(x,z))return globalThis.stanfordBlocked(x,z,this.height(x,z),pad)
  return super.occupied(x,z,pad,lower)
 }
 shift(p,dx,dz,radius=walker){
  if(p.terrace&&this.terrace)return this.terrace.shift(p,dx,dz,radius)
  let x=p.x+dx,z=p.z+dz
  // In surveyed campus interiors, the shop's floor and rails replace
  // the terrain under its foundation. Resume the outdoor survey on exit.
  const books=onBookSite(x,z)
  if(!books&&atStanford(x,z)){
   // A stop under a bridge must not send the player up to the deck.
   // Walker.go clears the saved level when arriving from the map.
   if(!dx&&!dz){p.campusGround??=this.height(x,z);return}
   const grade=p.campusGround??this.height(p.x,p.z)
   const walk=(X,Z)=>{
    if(!withinMap(X,Z,this.city)||!atStanford(X,Z))return false
    const y=globalThis.stanfordGrade(X,Z,grade)
    if(y< -100||y>grade+.304||y<grade-.47||globalThis.stanfordBlocked(X,Z,y,radius))return false
    p.x=X;p.z=Z;p.campusGround=y;p.cut=null
    return true
   }
   if(!walk(x,z)&&(!dx||!walk(x,p.z))&&dz)walk(p.x,z)
   return
  }
  if(connected&&p.campusGround!=null){
   if(!withinMap(x,z,this.city)||Math.abs(p.campusGround-this.height(x,z))>.34)return
   p.campusGround=null
  }
  const [,top,right,bottom]=limits
  if(this.city?.oldPaloAlto&&z>bottom){
   // Slide along inset corners instead of jumping onto a narrower
   // street or the end of a station platform outside the main blocks.
   if(p.z<=lowell[3]&&z>lowell[3]&&x>bryant[2])z=lowell[3]
   else if(p.z>=oxford[1]&&x<caminoEdge(Math.min(z,oxford[1]))){
    // Clamp the shallow angle in z, avoiding a large sideways jump
    // while riding parallel to the edge with the campus unloaded.
    z=max(z,stanfordAvenueEdge(x))
   }
   if(z>platforms[1]){
    // The Grant walk branches to Sheridan and Park. Use
    // the shallower row to move across the join in either direction.
    const spur=southSpur(p.z>platforms[1]?p.x:x,min(p.z,z))
    if(spur){
     x=clamp(x,spur[0],spur[2])
     z=min(z,southSpur(x,z)[3])
    }else z=platforms[1]
   }
   if(z>bottom&&z<=platforms[1])x=clamp(x,westOfBryant(z),eastOfBryant(z))
  }else{
   if(!books){
    // Slide along the two east corners without snapping back to
    // Middlefield when leaving the last block at an angle.
    if(this.city?.seneca&&p.x>right&&x>right)z=clamp(z,seneca[1],seneca[3])
    const east=this.city?.seneca&&z>=seneca[1]&&z<=seneca[3]
    x=clamp(x,streetLeft(z,this.city),east?seneca[2]:right)
   }
   z=clamp(z,top,bottom)
  }
  const lower=!!p.cut||!!p.below||(!isOver(x,z)&&!!passageAt(x,z))
  const scope=p.deck?.layer?this.above(p.deck.layer):this
  for(let k=0;k<4;k++){
   let pushed=false
   for(let a of scope.caps.get(hash(x,z))||empty){
    if(a.level===(lower?1:-1))continue
    const u=clamp(((x-a.x)*a.dx+(z-a.z)*a.dz)*a.inv)
    const X=x-(a.x+u*a.dx),Z=z-(a.z+u*a.dz),d=X*X+Z*Z,r=radius+a.r
    if(d<r*r-.0000001){
     if(d<.0000001){x=p.x;z=p.z;continue}
     const k=r/Math.sqrt(d)-1
     x+=k*X;z+=k*Z;pushed=true
    }
   }
   if(!pushed)break
  }
  if(hypot(x-p.x,z-p.z)>.7)return
  if(this.city?.oldPaloAlto&&z>bottom&&!inOldPaloAlto(x,z))return
  if(this.city?.seneca&&x>right&&!inSeneca(x,z))return
  if(this.gatesDown&&holdRail(p,x,z))return
  if(this.churchillDown&&churchillHold(p,x,z))return
  if(p.deck||books||x< -260&&z< -100||shermanApproach(x,z)||cambridgeApproach(x,z)||thompsonApproach(x,z)||grantDeckApproach(x,z)||coronetApproach(x,z)){
   const next=mallLanding(x,z,p.deck)
   if(next===false)return
   p.deck=next
  }
  if(this.stream&&(z< -456||p.below||p.bridge)&&!this.stream.move(p,x,z))return
  p.cut=lower&&!p.below?passageAt(x,z):null
  p.x=x;p.z=z
 }
 move(p,dx,dz){
  const n=max(1,Math.ceil(hypot(dx,dz)/.197))
  for(let j=0;j<n;j++)this.shift(p,dx/n,dz/n)
 }
}
export function district(x,z,data){
 if(atStanford(x,z))return 'Stanford'
 if(data?.oldPaloAlto&&z>2236&&x< -750){
  const [u,v]=atAsh(x,z)
  if(u< -308&&u> -417.99&&v> -107&&v< -97)return 'Cambridge Avenue'
  if(v> -125.36&&v< -61.78&&u> -498.1&&u< -460.88&&
     (u> -479.85||v> -92.39||v< -114.04))return 'Mayfield Park'
  if(u> -511.58&&u<=-479.85&&v> -114.04&&v<=-92.39)return 'College Terrace Library'
  if(u< -307&&v> -313&&v< -13)return 'College Terrace'
  if(u>=-353&&u< -216.49&&v>210.86&&v<385.1+Math.max(0,u+281)*.079)return 'Mayfield Soccer Complex'
 }
 if(data?.collegeTerrace&&x< -916&&z>=oxford[1]&&inOldPaloAlto(x,z))return 'College Terrace'
 if(data?.oldPaloAlto&&z>=oxford[1]&&x< -182.7)return x> -215&&z>=2488?'Caltrain':'California Avenue'
 // Neighborhood names are wayfinding cues. Follow the cross streets
 // rather than cutting straight through the shopping center and its lots.
 const embarcadero=x<-302?1019+.627*x:x<-78?1023+.64*x:x<10?1008.5+.454*x:1006.8+.623*x
 if(z< -530){
  if(z< -781||x>332&&z< -738||x>586&&z< -655||z< -705&&x>-158&&x<120)return 'Menlo Park'
  if(x> -173&&x< -134&&z< -687&&z>= -705||x>76&&x<787&&z< -603)return 'San Francisquito Creek'
  if(x< -176&&x> -282)return 'Palo Alto Avenue'
  if(x> -186&&x< -125&&z< -610)return 'El Palo Alto Park'
 }
 if(x<-173){
  const camino=-387.7-.1538*z
  if(inVillage(x,z)||x< -204&&x>camino&&z>embarcadero-29&&z<embarcadero)
   return 'Town & Country'
  if(x<camino)return z<-130?'Stanford Shopping Center':'Stanford'
  if(z>=embarcadero&&x< -198&&z<1404)return 'Paly'
  if(atPeers(x,z))return peers
  if(z>1404&&x< -198)return z>1917&&x< -314?'Evergreen Park':'Southgate'
  if(x> -244&&z> -191&&z<167||railZone(x,z,3.614,data))return 'Caltrain'
  if(x> -337&&x< -244&&z> -144&&z<56)return 'University Circle'
  if(x> -203&&Math.abs(z-embarcadero)>18)return 'Alma Street'
  return 'El Camino Real'
 }
 if(x>854.55)return z<563.2?'Crescent Park':'Community Center'
 if(z>=embarcadero)return 'Old Palo Alto'
 if(z>=700&&x>=0&&x<=512.2)return 'Professorville'
 if(x<85.4&&z>282.56&&z<703.29)return 'South of Forest'
 if(z< -149)return 'Downtown North'
 if(z>282.56)return 'University South'
 return 'Downtown Palo Alto'
}
