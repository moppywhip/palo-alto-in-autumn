import {connected} from '../campusBoundary.js'
import {bookstore} from '../whitePlaza/bookstore.js'
import {landing,slabHeight,curvedApproach} from './storeys.js'
import {fitCenter} from '../stanfordCenter/index.js'
import {barrys} from './barrys.js'
import {juice} from './juice.js'
import {sweet} from './sweet.js'
import {charms} from './charms.js'
import {shirt} from './shirt.js'
import {studios} from './studios.js'
import {arches} from './arches.js'
import {goFish} from './wrapps.js'
import {ladyEllen} from './ladyEllen.js'
import {aisleShell} from './aisle.js'
import {patisserie} from './patisserie.js'
import {traveller} from './traveller.js'
import {atelierRow} from './atelierRow.js'
import {orchard} from './orchard.js'
import {ell} from './ell.js'
import {westGarden} from './westGarden.js'
import {courtShell} from './court.js'
import {tailorShops} from './tailor.js'
import {jewellers} from './jewellers.js'
import {shelves} from './shelves.js'
import {palantine} from './palantine.js'
import {nursery,mattress} from './nursery.js'
import {pavilion} from './pavilion.js'
import {delarosa} from './delarosa.js'
import {azmoor} from './azmoor.js'
import {ergonomics} from './ergonomics.js'
import {sandCoffee} from './sandCoffee.js'
import {sandHill} from './sandHill.js'
import {cornerShell} from './cornerShell.js'
import {cornerTrack} from './cornerTrack.js'
import {cornerBoutique} from './cornerBoutique.js'
import {cornerUrban} from './cornerUrban.js'
import {cornerSport} from './cornerSport.js'
import {cornerTaste} from './cornerTaste.js'
import {cornerWalk} from './cornerWalk.js'
import {varley} from './varley.js'
import {skims} from './skims.js'
import {aaChange} from './aaChange.js'
import {denim} from './denim.js'
import {tommy} from './tommy.js'
import {tenderGreens} from './greens.js'
import {jcrew} from './jcrew.js'
import {electioneer} from './electioneer.js'
import {ladyShell} from './ladyShell.js'
import {ccShell} from './ccShell.js'
import {victoria} from './victoria.js'
import {aaShell} from './aaShell.js'
import {aritzia} from './aritzia.js'
import {pearWalk} from './pearWalk.js'
import {cedar} from './cedar.js'
import {ddFloor} from './ddFloor.js'
import {terrainShop} from './terrainShop.js'
import {ddHome} from './ddHome.js'
import {ddStair} from './ddStair.js'
import {ddShell} from './ddShell.js'
import {windows} from './ddWindows.js'
import {portico} from './portico.js'
import {trueFood} from './trueFood.js'
import {gardenGate} from './gardenGate.js'
import {markers} from './markers.js'
import {gardenShell} from './gardenShell.js'
import {alo} from './alo.js'
import {activewear} from './activewear.js'
import {elCamino} from './elCamino.js'
import {bloomCourt} from './bloomCourt.js'
import {bloomDepartments} from './bloomDepartments.js'
import {bloomFacade} from './bloomExterior.js'
import {bloomHall} from './bloomArcade.js'
import {pearLot} from './pearLot.js'
import {quarry} from './quarry.js'
import {bistroW} from './bistro.js'
import {footprintW} from './buildingWPlan.js'
import {shake} from './shake.js'
import {Parcel} from './parcel.js'
import {trimOldSurvey,inMall} from './trim.js'
import {local} from './axis.js'

export const plan=new Parcel()
fitCenter(plan)
plan.envelope(footprintW)
shake(plan)
bistroW(plan)
quarry(plan)
pearLot(plan)
bloomFacade(plan)
bloomHall(plan)
bloomDepartments(plan)
bloomCourt(plan)
elCamino(plan)
gardenShell(plan)
markers(plan)
gardenGate(plan)
alo(plan)
activewear(plan)
trueFood(plan)
portico(plan)
ddShell(plan)
windows(plan)
ddStair(plan)
ddHome(plan)
terrainShop(plan)
ddFloor(plan)
cedar(plan)
pearWalk(plan)
aaShell(plan)
aaChange(plan)
aritzia(plan)
varley(plan)
skims(plan)
denim(plan)
tommy(plan)
tenderGreens(plan)
ccShell(plan)
victoria(plan)
jcrew(plan)
electioneer(plan)
ladyShell(plan)
barrys(plan)
juice(plan)
sweet(plan)
charms(plan)
shirt(plan)
studios(plan)
arches(plan)
goFish(plan)
ladyEllen(plan)
aisleShell(plan)
patisserie(plan)
traveller(plan)
atelierRow(plan)
orchard(plan)
ell(plan)
westGarden(plan)
courtShell(plan)
tailorShops(plan)
jewellers(plan)
shelves(plan)
palantine(plan)
nursery(plan)
mattress(plan)
pavilion(plan)
delarosa(plan)
azmoor(plan)
ergonomics(plan)
sandCoffee(plan)
sandHill(plan)
cornerShell(plan)
cornerTrack(plan)
cornerBoutique(plan)
cornerUrban(plan)
cornerSport(plan)
cornerTaste(plan)
cornerWalk(plan)
if(connected)bookstore(plan)
export function prepareMall(data){
 if(!trimOldSurvey(data))return
 for(const t of plan.trees)data.t.push(t.slice())
}
export function mallWalls(g){for(const fn of plan.nav)fn(g)}
export function mallWorld(world,insert){
 for(let item of plan.blocks)insert(...item)
 for(let lamp of plan.lights)world.light.add(...lamp)
 world.lotCars.push(...plan.cars)
}
export const mallLanding=(x,z,last)=>landing(plan,x,z,last)
export const byTurn=(x,z,reach)=>curvedApproach(plan,x,z,reach)
export const upperFloor=(x,z,layer,eye)=>slabHeight(plan,x,z,layer,eye)
export function mallHeight(x,z){return plan.level(x,z)?.y??null}
export function mallSkin(x,z){return plan.level(x,z)?.skin??null}
export function mallHere(x,z){
 if(!inMall(x,z))return null
 const [u,v]=local(x,z)
 if(u<3&&u> -199&&v> -8&&v<8)return 'Garden Walk'
 return 'Stanford Shopping Center'
}
export function mallMap(ctx){plan.fill(ctx)}
export function mallPeople(dine,stand){
 for(let [sit,q,k,c,station,layer]of plan.guests)if(sit)dine(q,k,c);else stand(q,k,c,station,layer)
}
export function mallStrolls(add){for(let row of plan.walks)add(...row)}
