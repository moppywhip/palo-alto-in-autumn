import {cottageHome,backGarage} from './calOxfordNorthCottage.js'
import {offices} from './calOxfordNorthLane.js'
import {wingFlats} from './calOxfordNorthWing.js'
import {goodSalad} from './calOxfordNorthGarage.js'
import {gardenHouse} from './calOxfordNorthGardenHouse.js'
// El Camino's north Oxford group. Keep each surveyed footprint
// separate, including the two courts and their open passages.
import {site} from './calAshPlan.js'
import {houseByStone} from './calOxfordNorthGable.js'
import {palmDuplex} from './calOxfordNorthPalm.js'
import {gableGarden,palmGarden,gableCars,palmCars,gableYard,palmYard} from './calOxfordNorthGardens.js'
import {streetHouse} from './calOxfordNorthCorner.js'
import {apartmentCourt} from './calOxfordNorthCourts.js'
import {streetPave,courtPave,backPave,streetYard,commonWalk,streetCars} from './calOxfordNorthWalk.js'

function house(f,l,g){
 streetHouse(f,l,g)
 streetYard(f,l,g)
}
function row(f,l,g){
 apartmentCourt(f,l,g,true)
 commonWalk(f,l,g)
}
function rear(f,l,g){
 apartmentCourt(f,l,g,false)
}
function white(f,l,g){
 houseByStone(f,l,g)
 gableGarden(f,l,g)
}
function palm(f,l,g){
 palmDuplex(f,l,g)
 palmGarden(f,l,g)
}
const gable={...site(44468,white,(f,g)=>white(f,2,g),gableYard()),extra:gableCars}
const stoneRear=site(44425,gardenHouse,(f,g)=>gardenHouse(f,2,g))
const duplex={...site(44469,palm,(f,g)=>palm(f,2,g),palmYard()),extra:palmCars}
const street={...site(44454,house,(f,g)=>house(f,2,g),streetPave()),extra:streetCars}
const middle=site(44455,row,(f,g)=>row(f,2,g),courtPave())
const back=site(44456,rear,(f,g)=>rear(f,2,g),backPave())
export const northApartments=[street,middle,back,gable,stoneRear,duplex,goodSalad,offices,wingFlats,cottageHome,backGarage]
