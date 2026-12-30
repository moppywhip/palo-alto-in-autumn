// Public-facing buildings west of Ramona, organized by street in references/emerson.md.
import {forestFoot,forestGuests} from './emersonForestPlan.js'
import {meyFoot} from './emersonMeyPlan.js'
import {tavernFoot} from './tavernaPlan.js'
import {nobuGuests} from './eastNobuDining.js'
import {nobuGrade,nobuFoot} from './eastNobuSite.js'
import {nobu,gallery,meze,meyhouse,restaurantWalls,rowSeats} from './westEmerson.js'
import {eastTrio,houseWalls} from './westEast.js'
import {delfinaCorner,delfinaWalls,office644,courtSeats} from './westForest.js'
import {complex,complexWalls,plazaFoot} from './westApartments.js'
import {medicalCourts,spaWalls} from './westEmersonSouth.js'
import {homerMarkets,homerWalls,homerPatrons} from './westHomer.js'
import {highSouth,garageWalls,highPatrons} from './westHigh.js'
import {forestShops} from './westCross.js'
import {philzShop,philzWalls,philzPeople} from './westPhilz.js'
import {highCourts,courtWalls,highCourtSeats,highFoot} from './westHighCourt.js'
import {channingShops,channingSeats,channingWalls} from './westChanning.js'
import {hardware,hardwareGuests,hardwareWalls} from './westHardware.js'
import {almaHomes,almaWalls,apartmentWalls} from './westAlma.js'
import {southOffices,officeGuests,officeWalls} from './westOfficeAlma.js'
import {clinicRow,clinicGuests,clinicLine} from './westSewing.js'
import {serviceCourts,serviceWalls} from './westCreek.js'
import {emersonStudios,studioWalls,studioGuest} from './westAddison.js'
import {southHigh,southHighWalls} from './westSouthHigh.js'
import {homerHouses,homerHouseWalls} from './westHomes.js'
import {hamiltonFront,salonWalls,highCourtFoot} from './westHamilton.js'
import {bigBrick,canopyWalls,canopyGuest} from './west100.js'
import {mosher,hedges} from './westMosher.js'
import {machineFront,machineWalls} from './westMachine.js'
import {industrial,steelWalls,steelFoot} from './westSteel.js'
import {corner575,guests575,footprint575} from './west575.js'
import {high550,footprint550} from './west550.js'
import {vandervoort,almaGuests,footprintV} from './westAlmaNorth.js'
import {alongHamilton,patrons115,footprint115} from './westAlmaCorner.js'
import {garageR,Rwalls,carsR,Rgrade,guestsR} from './westLotR.js'
import {gateway101,gatewaySeats,gatewayFoot,gatewayGrade} from './westGateway.js'
import {lyttonNorth,lyttonTables,lyttonFoot,lyttonGrade} from './westLytton.js'
import {carsQ,heightQ} from './westLotQ.js'
import {south130,seats130,measure130} from './west130.js'
import {homesQ,measureQ,stairGrade} from './westAbitare.js'
import {highRow,highGuests,measureHigh} from './westHigh400.js'
import {civicAlma,stationFoot} from './westFire.js'
import {everett,everettFoot} from './westEverett.js'
import {washCorner,washFoot,washGuests,washCars,washGrade} from './westEncWash.js'
import {encinaOffices,officeFoot,officeGuests as guests805,officeCars,officeGrade} from './westEncOffices.js'
import {centerBlock,centerFoot,centerGuests,centerGrade} from './westEncCenter.js'
import {greerProperty,greerFoot,greerGrade} from './westEncGreer.js'
import {urbanFront,urbanFoot,urbanGuests,urbanCars,urbanGrade} from './westEncUrban.js'
import {studios81,studioFoot,studioGuests,studioGrade} from './westEncStudios.js'
import {levettBuilding,levettFoot,levettGuests,levettGrade} from './westEncLevett.js'
import {urbanDeck,urbanDeckFoot,urbanDeckGuests,urbanDeckCars,urbanDeckHeight} from './westEncGarage.js'
import {gaulke,gaulkeFoot,gaulkeGuests,gaulkeCars,gaulkeHeight} from './westEncClinic.js'
import {amesSite,amesFoot,amesGuests,amesHeight} from './westEncAmes.js'
import {drukerSite,drukerFoot,drukerGuests,drukerCars,drukerGrade} from './westEncDruker.js'
import {clarkSite,clarkFoot,clarkGuests,clarkHeight} from './westEncClark.js'
import {clementSite,clementFoot,clementGuests,clementCars,clementHeight} from './westEncClement.js'
import {westinSite,westinFoot,westinGuests,westinCars,westinHeight} from './westEncWestin.js'
import {sheratonSite,sheratonFoot,sheratonGuests,sheratonCars,sheratonHeight,sheratonPaved} from './westEncSheraton.js'
export const westShops={...sheratonSite,...westinSite,...clementSite,...clarkSite,...drukerSite,...amesSite,...gaulke,...urbanDeck,...levettBuilding,...studios81,...urbanFront,...greerProperty,...centerBlock,...encinaOffices,...washCorner,...everett,...civicAlma,...highRow,...homesQ,...south130,...lyttonNorth,...gateway101,...garageR,...alongHamilton,...vandervoort,...high550,...corner575,...industrial,...machineFront,...mosher,...bigBrick,...hamiltonFront,...homerHouses,...southHigh,...emersonStudios,...serviceCourts,...clinicRow,...southOffices,...almaHomes,...hardware,...channingShops,...highCourts,...philzShop,...forestShops,...highSouth,...homerMarkets,...medicalCourts,64480:complex,64481:complex,64482:complex,51680:delfinaCorner,59642:office644,51679:eastTrio,51647:nobu,59639:gallery,59640:meze,59641:meyhouse}
export function westWalls(g){
 steelWalls(g)
 machineWalls(g)
 hedges(g)
 canopyWalls(g)
 salonWalls(g)
 homerHouseWalls(g)
 southHighWalls(g)
 studioWalls(g)
 serviceWalls(g)
 almaWalls(g)
 courtWalls(g)
 philzWalls(g)
 garageWalls(g)
 homerWalls(g)
 spaWalls(g)
 complexWalls(g)
 delfinaWalls(g)
 houseWalls(g)
 restaurantWalls(g)
}

export function westSeats(dine,stand){
 sheratonGuests(dine,stand)
 westinGuests(dine,stand)
 clementGuests(dine,stand)
 clarkGuests(dine,stand)
 drukerGuests(dine,stand)
 amesGuests(dine,stand)
 gaulkeGuests(dine,stand)
 urbanDeckGuests(dine,stand)
 levettGuests(dine,stand)
 studioGuests(dine,stand)
 urbanGuests(dine,stand)
 centerGuests(dine,stand)
 guests805(dine,stand)
 washGuests(dine,stand)
 highGuests(dine,stand)
 seats130(dine,stand)
 lyttonTables(dine,stand)
 gatewaySeats(dine,stand)
 guestsR(dine,stand)
 patrons115(dine,stand)
 almaGuests(dine,stand)
 guests575(dine,stand)
 canopyGuest(dine,stand)
 studioGuest(dine,stand)
 clinicGuests(dine,stand)
 officeGuests(dine,stand)
 hardwareGuests(dine,stand)
 channingSeats(dine,stand)
 highCourtSeats(dine,stand)
 philzPeople(dine,stand)
 highPatrons(dine,stand)
 homerPatrons(dine,stand)
 rowSeats(dine)
 courtSeats(dine,stand)
 forestGuests(dine,stand)
 nobuGuests(dine)
}

// The county outline here includes the restaurant's fabric awning.
// Keep the full sidewalk passable under it.
export function westFootprint(g,r){
 if(r[0]===59640||r[0]===59641){meyFoot(g,r[0]);return true}
 if(r[0]===51680){forestFoot(g,r);return true}
 if(r[0]===51675){tavernFoot(g);return true}
 if(nobuFoot(g,r))return true
 if(sheratonFoot(g,r))return true
 if(westinFoot(g,r))return true
 if(clementFoot(g,r))return true
 if(clarkFoot(g,r))return true
 if(drukerFoot(g,r))return true
 if(amesFoot(g,r))return true
 if(gaulkeFoot(g,r))return true
 if(urbanDeckFoot(g,r))return true
 if(levettFoot(g,r))return true
 if(studioFoot(g,r))return true
 if(urbanFoot(g,r))return true
 if(greerFoot(g,r))return true
 if(centerFoot(g,r))return true
 if(officeFoot(g,r))return true
 if(washFoot(g,r))return true
 if(everettFoot(g,r)||stationFoot(g,r)||measureHigh(g,r)||measureQ(g,r)||measure130(g,r)||lyttonFoot(g,r)||gatewayFoot(g,r)||Rwalls(g,r)||footprint115(g,r)||footprintV(g,r)||footprint550(g,r)||footprint575(g,r)||steelFoot(g,r)||plazaFoot(g,r)||highCourtFoot(g,r)||clinicLine(g,r)||hardwareWalls(g,r)||officeWalls(g,r)||apartmentWalls(g,r))return true
 if(r[0]!==65484&&r[0]!==65483)return channingWalls(g,r)
 g.poly(highFoot(r),.14)
 return true
}


// Parked level vehicles are already enclosed by the garage footprint.
export function westCars(){
 return carsR().concat(sheratonCars,westinCars,clementCars,drukerCars,gaulkeCars,urbanDeckCars,urbanCars,officeCars,washCars,carsQ())
}


export function westHeight(x,z){
 return nobuGrade(x,z)??Rgrade(x,z)??sheratonHeight(x,z)??westinHeight(x,z)??clementHeight(x,z)??clarkHeight(x,z)??drukerGrade(x,z)??amesHeight(x,z)??gaulkeHeight(x,z)??urbanDeckHeight(x,z)??levettGrade(x,z)??studioGrade(x,z)??urbanGrade(x,z)??greerGrade(x,z)??centerGrade(x,z)??officeGrade(x,z)??washGrade(x,z)??gatewayGrade(x,z)??lyttonGrade(x,z)??heightQ(x,z)??stairGrade(x,z)
}


import {encinaPaved} from './westEncPlan.js'
export function westPaved(x,z){return sheratonPaved(x,z)||encinaPaved(x,z)}
