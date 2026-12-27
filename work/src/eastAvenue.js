// University Avenue from Waverley through the commercial frontage beyond Middlefield.
import {Frame} from './mesh.js'
import {northWaverley,northOutdoor,northGuests} from './eastWaverley.js'
import {bank,bankEast,bankNav,office428} from './eastBank.js'
import {kiplingPost} from './eastKipling.js'
import {westWing,eastWing} from './eastVarsity.js'
import {president,hotelWalls} from './eastPresident.js'
import {corner451,formerFootwear} from './eastKiplingEast.js'
import {rooh,roohWalls,terraceGuests} from './eastRooh.js'
import {boutiques} from './eastBoutiques.js'
import {solidcore} from './eastCowper.js'
import {tower525,towerWall} from './eastTower.js'
import {wings525,courtWalls,courtLife,courtStrolls} from './eastPlaza.js'
import {accel,accelWalls,juiceGuests} from './east500.js'
import {salon530,salonWall,eyes540} from './eastSalon.js'
import {tamarine,dinnerWalls,dinnerGuests} from './eastTamarine.js'
import {partners550,forbes,forbesWall,partnersWall} from './eastForbes.js'
import {compass,compassWall,venture,ventureWall,formerBranch,branchWall,westOffice,realtor,realtorWall} from './eastWebster.js'
import {websterHouse,websterWall,lytton,gardenWalls} from './eastSenior.js'
import {nolan,spanishOffice,narrowOffice,officeWalls} from './eastLaw.js'
import {stoneOffice,gambrelOffice,byronWalls} from './eastByron.js'
import {byronDental,dentalWalls,medical680,medicalWalls} from './eastMedical.js'
import {twins,twinWalls,venture720,hiveWalls,optometry,optometryWalls} from './eastMiddlefield.js'
export const eastAvenue={
 58032:twins,55921:venture720,58074:optometry,
 57868:byronDental,57883:medical680,
 57870:stoneOffice,57871:gambrelOffice,
 57885:nolan,57872:spanishOffice,57916:narrowOffice,
 57866:websterHouse,57923:lytton,
 57874:compass,59715:venture,59717:formerBranch,59716:westOffice,57884:realtor,
 57586:partners550,57875:forbes,
 59707:salon530,59718:eyes540,59719:tamarine,
 57592:accel,
 1019:wings525,1020:tower525,
 59482:solidcore,
 59481:boutiques,
 57583:corner451,59405:formerFootwear,59406:rooh,
 1018:president,
 1015:westWing,1016:eastWing,
 65774:kiplingPost,
 59695:bank,59696:bankEast,59697:office428,
 51737:northWaverley
}
// Some low returns in the lidar transcribe parked vehicles as shrubs.
// Retain the existing survey outside each paved approach. The visible
// instances and collision pass both read this same compact array.
function clearPaving(shrubs){
 if(!shrubs)return
 let keep=0
 for(let i=0;i<shrubs.length;i+=3){
  const x=shrubs[i]*.125,z=shrubs[i+1]*.125
  if(x>730.53&&x<736.673&&z>10.331&&z<21.775)continue
  if(x>752.72&&x<754.555&&z>10.415&&z<16.174)continue
  if(x>777.355&&x<791.611&&z>10.297&&z<15.411)continue
  if(x>708.168&&x<710.171&&z>13.981&&z<17.993)continue
  if(keep!==i){
   shrubs[keep]=shrubs[i]
   shrubs[keep+1]=shrubs[i+1]
   shrubs[keep+2]=shrubs[i+2]
  }
  keep+=3
 }
 shrubs.length=keep
}
export function eastWalls(g){
 clearPaving(g.city.shrub)
 northOutdoor(null,0,g)
 bankNav(g)
 hotelWalls(g)
 roohWalls(g)
 towerWall(g)
 courtWalls(g)
 accelWalls(g)
 salonWall(g)
 dinnerWalls(g)
 partnersWall(g)
 forbesWall(g)
 compassWall(g)
 ventureWall(g)
 branchWall(g)
 realtorWall(g)
 websterWall(g)
 gardenWalls(g)
 officeWalls(g)
 byronWalls(g)
 dentalWalls(g)
 medicalWalls(g)
 twinWalls(g)
 hiveWalls(g)
 optometryWalls(g)
}

export function eastSeats(dine,stand){
 northGuests(dine)
 terraceGuests(dine,stand)
 courtLife(dine,stand)
 juiceGuests(dine,stand)
 dinnerGuests(dine)
 dine(new Frame(null,781.659,-11.437,.055,.164),29)
 for(let [x,z,a,k] of [
  [481.312,8.415,.123,31],[483.113,8.603,-3.04,26],
  [411.711,11.143,.102,28],[412.687,11.241,-3.043,21],
  [425.987,11.397,.043,25],[426.886,11.381,-3.092,23],
  [776.914,-10.824,.177,32],[777.922,-10.826,2.989,27]
 ])stand(new Frame(null,x,z,a),k)
}
export function eastStrolls(add){
 courtStrolls(add)
}

export function eastInside(stand){
 const people=[
  // YAYOI, Bánh Mì, Caffè Venetia and Taste.
  [355.431,-16.963,1.516,26],[355.379,-15.338,-1.492,30],
  [363.447,-15.781,1.416,34],[363.677,-14.248,-1.459,25],
  [375.334,-16.576,1.797,27],[374.738,-14.793,-1.304,21],
  [385.734,-15.452,1.371,29],[386.225,-14.674,-2.063,32],
  // The service counters under the western Varsity wings.
  [409.37,15.137,-1.311,28],[410.035,13.749,1.853,24],
  [413.503,15.626,-1.557,31],[413.425,14.148,1.393,22],
  [414.496,13.681,2.003,33],[417.94,16.462,-1.461,26],
  [422.531,16.553,-1.803,25],[422.029,14.876,1.421,20],
  [427.412,16.228,-1.777,30],[427.084,14.219,1.339,35],
  [451.299,15.251,-1.629,25],[460.442,15.958,-1.598,31],
  // Lou & Herbert's and two positions behind the Joe & the Juice bar.
  [477.374,15.882,-1.51,27],[477.765,14.068,1.833,24],
  [553.658,17.346,-1.391,30],[549.686,17.343,-1.745,28],
  [554.007,15.362,1.744,21],[554.761,14.519,1.841,23],
  // Reception at the salon and the rear service pass at Tamarine.
  [574.476,16.202,-1.425,29],[574.777,14.508,1.684,25],
  [599.694,18.043,-1.281,28]
 ]
 for(let [x,z,a,k] of people)stand(new Frame(null,x,z,a,.158),k)
 // Lobby arrivals face the desk, one guest waiting by the doors.
 stand(new Frame(null,481.924,15.875,1.472,.157),24)
 stand(new Frame(null,482.631,15.379,.966,.157),30)
 stand(new Frame(null,481.874,17.791,-1.522,.158),27)
}
