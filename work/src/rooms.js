import {teaRoom} from './calOxfordCambridgePlan.js'
import {marketRoom} from './calOxfordMarketPlan.js'
import {terraceRoom} from './calWellesleyLibraryPlan.js'
import {odoriRoom} from './calOxfordOdoriPlan.js'
import {starRoom} from './calWestGrantStarPlan.js'
import {catTown} from './calAshCatPlan.js'
import {jackRoom} from './calOxfordJackPlan.js'
import {theatreLobby} from './uniTheatreWalkPlan.js'
import {campusRooms} from './whitePlaza/bookPlan.js'
import {anchors} from './stanfordCenter/anchors.js'
import {mallRooms} from './stanfordMall/rooms.js'
import {Z} from './zolaPlan.js'
import {studio} from './university499Plan.js'
import {center,redwood} from './avenidasPlan.js'
import {pro} from './proPlan.js'
import {glasses} from './flagshipPlan.js'
import {garage} from './garagePlan.js'
import {ramona530} from './ramona530Plan.js'
import {wineRoom} from './ramona520Plan.js'
// Guided walks start on a finer grid inside the public interiors. A
// snapshot, street label, floor height and route all use the same test.
// Give each grid a margin outside the entrance. The last pair are the
// column and row of the point where we join the city sidewalk network.
import {osteria} from './osteriaPlan.js'
import {ramonaWing} from './cardinalRamonaPlan.js'
import {hamiltonWing} from './cardinalHamiltonPlan.js'
import {lobby235} from './cardinalPlan.js'
import {forestRooms} from './emersonForestPlan.js'
import {meyRooms} from './emersonMeyPlan.js'
import {tavPlan} from './tavernaPlan.js'
import {studyGrid,centerName,withinTower} from './towerStudyPlan.js'
import {doorsill} from './schoolFrame.js'
import {suites,withinSuite,suiteGrid,showFloor} from './villageSuitePlan.js'
import {inCassis,shopFloor,cashX} from './homerCassisPlan.js'
import {inThai} from './thaiphoon.js'
import {inRose} from './rose.js'
import {inSovereign} from './sovereign.js'
import {inStellato,cafeGrid} from './stellatoPlan.js'
import {plazaShops} from './ramonaPlan.js'
import {inWillows,marketGrid,threshold} from './willowsPlan.js'
import {room200} from './hamilton200Plan.js'
import {eyeRoom} from './hamilton220Plan.js'
import {salon,lobby} from './university530Plan.js'
import {juice} from './university508Plan.js'
import {barber} from './presidentRetailPlan.js'
import {graduate} from './graduatePlan.js'
import {shopRooms} from './university468Plan.js'
import {pairedRooms} from './university460Plan.js'
import {restaurantRooms} from './university444Plan.js'
import {valleyRoom} from './university452Plan.js'
import {sweetRooms} from './university436Plan.js'
import {indoorraRoom} from './university432Plan.js'
import {roohRoom} from './university473Plan.js'
import {tasteRoom} from './university423Plan.js'
import {opticianRoom} from './university415Plan.js'
import {mealRooms} from './university403Plan.js'
import {venetiaShops} from './venetiaPlan.js'
import {inPatio,patio} from './patioPlan.js'
import {inEvvia,evvia} from './evviaPlan.js'
import {inAquarius,aq} from './aquariusPlan.js'
import {inMiishien,miishien} from './miishienPlan.js'
import {inMarvel,marvel} from './ramonaSidePlan.js'
import {inTwin,vic,fox} from './plazaTwinPlan.js'
import {inBell,bookGrid} from './bellsPlan.js'
import {inMac,macGrid,macFloor} from './macArthurPlan.js'
import {inWhole,wholeGrid,wholeLevel} from './wholeFoodsPlan.js'
import {inMarket,shopLevel} from './groceryPlan.js'
import {atArya} from './banquet.js'
import {inDeli} from './deli125.js'
import {shops548} from './emerson548Plan.js'
import {inDiner} from './fountain.js'
import {inside151} from './rotunda.js'
import {inTea} from './tea165.js'
import {inVerve} from './verve.js'
import {in170} from './yummy.js'
import {at171} from './bicycles.js'
import {in185} from './pho185.js'
import {at180} from './fraser.js'
import {inSteam,steam} from './steamPlan.js'
import {at201,shops201} from './university201.js'
import {in271} from './union271.js'
import {in281} from './university281.js'
import {bevri,khazana} from './restaurants.js'
import {inStore} from './university340.js'
export const roomStep=.125
function room(name,contains,x,z,width,height,column,row,floor=.162){
 const endX=x+width*roomStep,endZ=z+height*roomStep
 const test=(X,Z)=>X>=x&&Z>=z&&X<=endX&&Z<=endZ&&contains(X,Z)
 return {name,test,floor,grid:[x,z,width,height,row*width+column]}
}
export const rooms=[
 room('340 University Avenue',inStore,250.5,10,105,316,52,1),
 room('Bevri',bevri,225.53,-22.25,65,99,16,96),
 room('Khazana',khazana,233.25,-26.75,132,135,60,132),
 room('MINISO',in281,138.545,-36.5,187,218,93,211),
 room('Local Union 271',in271,130.93,-31.25,66,173,32,169),
 room('Steam',inSteam,...steam.grid),
 room(shops201[0],(x,z)=>at201(x,z)===0,7.63,-24,79,113,23,95),
 room(shops201[1],(x,z)=>at201(x,z)===1,16.75,-24,31,113,8,109),
 room(shops201[2],(x,z)=>at201(x,z)===2,20.25,-24,35,113,8,108),
 room('NODE',at180,-30,9.875,180,445,151,8),
 room('Phở Hà Nội',in185,-24.5,-40.75,131,241,119,228),
 room('Palo Alto Bicycles',at171,-35.25,-33.25,92,187,45,182),
 room('Yummy Future',in170,-39.75,9.75,66,193,32,2),
 room('Starbucks',inside151,-74.375,-31.875,161,176,23,171,.389),
 room('T4',inTea,-44.625,-23.5,41,112,20,109),
 room('Verve Coffee Roasters',inVerve,-66,9.75,90,147,75,2),
 room('Palo Alto Creamery',inDiner,-24,118.25,129,132,122,124),
 ...shops548.map(t=>room(t.name,t.contains,...t.grid)),
 ...forestRooms.map(t=>room(t.name,t.contains,...t.grid)),
 ...meyRooms.map(t=>room(t.name,t.contains,...t.grid)),
 room(center.name,center.contains,...center.grid),
 room(redwood.name,redwood.contains,...redwood.grid),
 room(pro.name,pro.contains,...pro.grid),
 room(glasses.name,glasses.contains,...glasses.grid),
 room(garage.name,garage.contains,...garage.grid),
 room(wineRoom.name,wineRoom.contains,...wineRoom.grid),
 ...ramona530.map(t=>room(t.name,t.contains,...t.grid)),
 room(osteria.name,osteria.contains,...osteria.grid),
 ...ramonaWing.map(t=>room(t.name,t.contains,...t.grid)),
 ...hamiltonWing.map(t=>room(t.name,t.contains,...t.grid)),
 room(lobby235.name,lobby235.contains,...lobby235.grid),
 room(tavPlan.name,tavPlan.contains,...tavPlan.grid),
 room('Trader Joe’s',inMarket,-288,760,452,432,73,86,shopLevel),
 room('New York New York',inDeli,-115.625,-16.5,45,61,28,57),
 room('Arya Steakhouse',atArya,-108.5,11,139,88,134,27),
 room('Sovereign',inSovereign,7.625,87.25,130,37,1,18),
 room('The Rose & Crown',inRose,27.375,81.25,104,151,10,3),
 room('Thaiphoon',inThai,7.625,91.125,132,96,1,68),
 room('Cassis',inCassis,cashX-3.5,430,57,148,28,3,shopFloor),
 room('Whole Foods Market',inWhole,...wholeGrid,wholeLevel),
 room('MacArthur Park',inMac,...macGrid,macFloor),
 room('Caffè Stellato',inStellato,...cafeGrid),
 room(vic.name,(x,z)=>inTwin(vic,x,z),...vic.grid),
 room(fox.name,(x,z)=>inTwin(fox,x,z),...fox.grid),
 ...plazaShops.map(s=>room(s.name,s.contains,...s.grid)),
 room('Marvel Cake',inMarvel,...marvel.grid),
 room('575 Miishien',inMiishien,...miishien.grid),
 ...mealRooms.map(t=>room(t.name,t.contains,...t.grid)),
 room(opticianRoom.name,opticianRoom.contains,...opticianRoom.grid),
 ...venetiaShops.map(t=>room(t.name,t.contains,...t.grid)),
 room(tasteRoom.name,tasteRoom.contains,...tasteRoom.grid),
 room(indoorraRoom.name,indoorraRoom.contains,...indoorraRoom.grid),
 ...sweetRooms.map(t=>room(t.name,t.contains,...t.grid)),
 ...shopRooms.map(t=>room(t.name,t.contains,...t.grid)),
 room(graduate.name,graduate.contains,...graduate.grid),
 room(barber.name,barber.contains,...barber.grid),
 room(juice.name,juice.contains,...juice.grid),
 room(Z.name,Z.contains,...Z.grid),
 room(studio.name,studio.contains,...studio.grid),
 room(salon.name,salon.contains,...salon.grid),
 room(theatreLobby.name,theatreLobby.contains,...theatreLobby.grid),
 room(lobby.name,lobby.contains,...lobby.grid),
 room(room200.name,room200.contains,...room200.grid),
 room(eyeRoom.name,eyeRoom.contains,...eyeRoom.grid),
 ...pairedRooms.map(t=>room(t.name,t.contains,...t.grid)),
 ...restaurantRooms.map(t=>room(t.name,t.contains,...t.grid)),
 room(valleyRoom.name,valleyRoom.contains,...valleyRoom.grid),
 room(roohRoom.name,roohRoom.contains,...roohRoom.grid),
 room('The Patio',inPatio,...patio.grid),
 room('Evvia Estiatorio',inEvvia,...evvia.grid),
 room('Landmark Aquarius Theatre',inAquarius,...aq.grid),
 room('Bell’s Books',inBell,...bookGrid),
 room('The Willows Market',inWillows,...marketGrid,threshold),
 room(centerName,withinTower,...studyGrid,doorsill),
 ...suites.map(s=>room(s.name,(x,z)=>withinSuite(s,x,z),...suiteGrid(s),showFloor)),
 ...[...mallRooms,...anchors,...campusRooms].map(s=>({...room(s.name,s.contains,...s.grid),apron:s.arrival.slice(0,2)})),
 room(catTown.name,catTown.contains,...catTown.grid),
 room(jackRoom.name,jackRoom.contains,...jackRoom.grid),
 room(starRoom.name,starRoom.contains,...starRoom.grid),
 {...room(terraceRoom.name,terraceRoom.contains,...terraceRoom.grid,terraceRoom.y),approach:terraceRoom.approach},
 room(odoriRoom.name,odoriRoom.contains,...odoriRoom.grid),
 room(marketRoom.name,marketRoom.contains,...marketRoom.grid),
 room(teaRoom.name,teaRoom.contains,...teaRoom.grid)
]
// Some outdoor entrances also need the fine indoor routing grid.
const approaches=rooms.flatMap((r,id)=>r.approach?[{test:r.approach,id}]:[])
export function approachAt(x,z){
 for(const a of approaches)if(a.test(x,z))return a.id
 return -1
}
export function roomAt(x,z){
 for(let i=0;i<rooms.length;i++)if(rooms[i].test(x,z))return i
 return -1
}
