// Forest, Cowper, Homer and adjoining residential blocks. Building keys
// retain their parcel type so trees and paths can follow the same survey.
import {survey427,garageGrade} from './eastForest427Front.js'
import {weatherly315} from './eastWeatherly.js'
import {installWeatherly,weatherlyGrade} from './eastWeatherlyDrive.js'
import {install535,grade535} from './eastEverett535Plan.js'
import {everett535} from './eastEverett535.js'
import {miaPavilion} from './eastEverett535Yard.js'
import {install360,grade360} from './eastEverett360Plan.js'
import {everett360} from './eastEverett360.js'
import {everett330} from './eastEverett330.js'
import {install330,grade330} from './eastEverettYard.js'
import {forest421} from './eastForest421.js'
import {forest411} from './eastForest411.js'
import {surveyForest411,forestGrade} from './eastForestGardens.js'
import {forest400,level400} from './eastForest400.js'
import {survey400} from './eastForest400Drive.js'
import {surveyCourt,gradeCourt,waverleyCourt} from './eastWaverleyCourt.js'
import {waverleyTown} from './eastWaverleyTown.js'
import {survey635,grade635,office635} from './eastWaverley635.js'
import {sullivan550,survey550,height550} from './eastHamilton550.js'
import {whiteGarage550,backyard550} from './eastHamilton550Parking.js'
import {height524,hayes524,survey524} from './eastHamilton524.js'
import {officeLevel,oldHamilton,surveyOffices} from './eastHamilton512.js'
import {cornerSurvey,cowperCornerOffices,height605} from './eastCowperCorner.js'
import {core611,office611,install611} from './eastCowper611.js'
import {cowperCorner} from './eastHomeEmma.js'
import {channingPorches,installEvergreens} from './eastHomePorches.js'
import {cowperTriplex,installTriplex} from './eastHomeTriplex.js'
import {addisonCourt} from './eastHomeAddison.js'
import {addisonBungalow} from './eastHome471.js'
import {cedarResidences,install939} from './eastHome939.js'
import {duetCowper} from './eastHome935.js'
import {birgeClark,installClark} from './eastHomeClark.js'
import {addison521} from './eastHome521.js'
import {channingCourt} from './eastHomeCourt909.js'
import {channingRow} from './eastHomeChanningRow.js'
import {lowHomer,installLow} from './eastHomeLow.js'
import {quietLane,install540} from './eastHome540.js'
import {homerPair,installHomerPair} from './eastHomeHomerNew.js'
import {forestFlats,installFlats} from './eastHomeForestFlats.js'
import {forestHomes} from './eastHomeForestHomes.js'
import {guestApts,installGuests} from './eastHomeGuest.js'
import {homerLane,installHomerLane} from './eastHomeHomerLane.js'
import {chapel980,caretaker637,addisonGarage,install980} from './eastHome980.js'
import {woodCarports,installWoodParking} from './eastHomeWoodParking.js'
import {registerWoodGrounds,installWoodGrounds} from './eastHomeWoodGrounds.js'
import {woodHeritage,installWoodHeritage} from './eastHomeWoodHeritage.js'
import {woodFlats,installWoodFlats} from './eastHomeWoodBuildings.js'
import {registerAprons} from './eastHomeAprons.js'
import {webster719,webster723,install719} from './eastHome719.js'
import {webster718,shed718,webster730,garage730,install718} from './eastHome718.js'
import {webster760,install760} from './eastHome760.js'
import {webster750,install750} from './eastHome750.js'
import {webster734,install734} from './eastHome734.js'
import {webster738,install738} from './eastHome738.js'
import {forest590,install706} from './eastHome706.js'
import {hodges803,cowper821,court821North,court821South,cowper825,cowper837} from './eastHomeCowperEast.js'
import {cowper838,cowper846,install846} from './eastHomeContemporary.js'
import {twinFlats} from './eastHomeTwins.js'
import {cowper800,cowper810} from './eastHomeEight.js'
import {channingEast} from './eastHomeRankin.js'
import {channingWest} from './eastHomeCharles.js'
import {southKipling,install831} from './eastHomeKiplingSouth.js'
import {kiplingHouses} from './eastHomeKipling.js'
import {lucy460,kipling801} from './eastHomeLucy.js'
import {craftsman469,homer505} from './eastHomeHomer.js'
import {womensClub} from './eastHomeClub.js'
import {channingHouse,healthWing} from './eastHomeChanning.js'
import {lutheran} from './eastHomeLutheran.js'
import {installMarc,marc} from './eastHomeMarc.js'
import {forestGarage,installForestGarage} from './eastHomeGarage.js'
import {forest427} from './eastHome427.js'
import {forest430,install430,town434} from './eastHome430.js'
import {forest446} from './eastHome446.js'
import {orthodontics,install454} from './eastHome454.js'
import {forest455} from './eastHome455.js'
import {court457,court473,courtCover,survey457} from './eastHome457.js'
import {pomeroy,pomeroyBack} from './eastHome545.js'
import {forest567,install567} from './eastHome567.js'
import {carriage642,webster642} from './eastHome642.js'
import {install678,webster678} from './eastHome678.js'
import {klay,install555} from './eastHome555.js'
import {forest483,install483} from './eastHome483.js'
import {bungalow744,bungalow759} from './eastHomeBungalows.js'
import {flats725,court735,awnings745} from './eastHomeCourt.js'
import {medical720,flats724,flats734} from './eastHomeCowper.js'
import {inn705,inn711} from './eastHomeInn.js'
import {downing} from './eastHomeDowning.js'

import {installForestCourt,eastHeight as forestHeight} from './eastHomeForestCourt.js'
import {office630,carriage630,survey630,cowperDepth} from './eastCowper630.js'
export function eastHeight(x,z){
 return weatherlyGrade(x,z)??grade330(x,z)??grade360(x,z)??grade535(x,z)??garageGrade(x,z)??forestGrade(x,z)??level400(x,z)??gradeCourt(x,z)??grade635(x,z)??height550(x,z)??height524(x,z)??officeLevel(x,z)??cowperDepth(x,z)??height605(x,z)??forestHeight(x,z)
}
export const eastHomes={
 ...oldHamilton,57626:hayes524,
 59633:weatherly315,
 59147:everett330,57596:everett360,65480:everett535,57839:miaPavilion,
 51748:forest400,...forest411,...forest421,
 51727:office635,51728:waverleyCourt,51729:waverleyTown,
 57594:sullivan550,57627:backyard550,900550:whiteGarage550,
 ...cowperCornerOffices,
 51720:office630,51723:carriage630,
 67080:office611,67081:core611,
 ...homerLane,
 ...guestApts,
 ...forestHomes,
 ...forestFlats,
 ...homerPair,
 ...quietLane,
 ...lowHomer,
 ...channingRow,
 ...channingCourt,
 ...addison521,
 ...birgeClark,
 ...duetCowper,
 ...cedarResidences,
 ...addisonBungalow,
 ...addisonCourt,
 ...cowperTriplex,
 ...channingPorches,
 ...cowperCorner,
 ...channingEast,...channingWest,...kiplingHouses,...southKipling,
 ...woodCarports,...woodFlats,...woodHeritage,
 56102:chapel980,56103:caretaker637,56176:addisonGarage,
 55839:inn705,55862:inn711,
 51746:medical720,55861:flats724,55857:flats734,
 55834:flats725,55835:court735,55836:awnings745,
 55859:bungalow744,55830:bungalow759,
 55821:hodges803,55820:cowper821,64560:court821North,55819:court821South,
 55818:cowper825,55913:cowper837,
 55845:cowper838,900846:cowper846,
 55812:twinFlats,55811:twinFlats,
 55814:cowper800,55813:cowper810,
 55847:kipling801,55815:lucy460,
 55837:womensClub,55860:craftsman469,55829:homer505,
 55910:channingHouse,64561:healthWing,55979:lutheran,
 66778:forest430,66779:town434,51752:forest446,51750:orthodontics,
 51734:forest427,59874:forest455,
 51725:court457,51726:court473,51724:courtCover,51722:courtCover,
 51721:forest483,
 51759:marc,900533:forestGarage,57630:klay,55841:pomeroy,55810:pomeroyBack,55809:forest567,55808:webster678,55892:webster642,55893:carriage642,
 55890:forest590,
 55807:webster719,63994:webster723,
 55889:webster718,67342:shed718,55888:webster730,63952:garage730,55868:webster734,55869:webster738,55907:webster750,55908:webster760,
 51745:downing
}
registerWoodGrounds(eastHomes)
registerAprons(eastHomes)
export function eastGardens(data){
 if(data.eastGardens)return
 data.eastGardens=true
 install330(data)
 install360(data)
 install535(data)
 installWeatherly(data)
 surveyForest411(data)
 surveyCourt(data)
 survey427(data)
 survey457(data)
 survey635(data)
 survey550(data)
 survey524(data)
 surveyOffices(data)
 install611(data)
 survey630(data)
 cornerSurvey(data)
 installHomerLane(data)
 installGuests(data)
 installForestCourt(data)
 installFlats(data)
 installHomerPair(data)
 install540(data)
 installLow(data)
 installClark(data)
 install939(data)
 installTriplex(data)
 installEvergreens(data)
 install846(data)
 installMarc(data)
 install430(data)
 survey400(data)
 install454(data)
 install483(data)
 install555(data)
 install567(data)
 install678(data)
 install706(data)
 install719(data)
 install718(data)
 install738(data)
 install734(data)
 install750(data)
 install760(data)
 install831(data)
 install980(data)
 installWoodParking(data)
 installWoodFlats(data)
 installWoodHeritage(data)
 installWoodGrounds(data)
 // The east carport has one more stall in 3DEP than the city trace.
 const carport=data.b.find(r=>r[0]===51722)
 if(carport&&carport[4].length===8){
  carport[4][1]=249.239
  carport[4][7]=249.214
 }
 installForestGarage(data)
 // A single crown in the 3DEP extraction straddles both tall redwoods
 // beside the Inn. A lower date palm stands in front of 725 Cowper.
 const redwood=data.t.find(t=>t[0]===524.25&&t[1]===313.25)
 if(redwood){
  redwood[2]=redwood[8][0]=4
  redwood[9]='Sequoia sempervirens'
 }
 const date=data.t.find(t=>t[0]===435.86&&t[1]===434.54)
 if(date){
  date[2]=date[8][0]=7
  date[4]=4.983
  date[5]=.854
  date[9]='Phoenix canariensis'
 }
 data.t.push(
  [524.053,319.44,4,33.24,6.264,.874,3,0,[4,28,-82,-31,-21,75,18],'Sequoia sempervirens'],
  [498.947,378.224,7,13.649,4.583,.887,3,0,[7,13,12,-13,-3,6,-11],'Phoenix canariensis'],
  [474.135,367.85,7,11.193,3.191,.654,3,0,[7,22,-12,-4,14,13,6],'Phoenix canariensis'],
  [522.018,350.296,7,14.314,4.482,1.048,3,0,[7,17,11,-11,-12,8,19],'Phoenix canariensis'],
  [524.343,327.694,7,14.751,4.643,1.033,3,0,[7,31,3,-15,-21,7,16],'Phoenix canariensis'])
 // The city ring includes the roof of the open portico at Homer.
 // Move only those two vertices to the wall behind its columns.
 const club=data.b.find(r=>r[0]===55837)
 if(club&&club[4][5]===413.94)club[4].splice(4,4,490.718,409.278,495.526,409.335)
 const drives={
  57623:null,57587:null,57624:null,57625:null,57626:null,
  55844:[3.66,-20.479],55865:[2.751,-23.717],
  55833:[6.849,-16.572],55842:[10.391,-18.242],
  55823:[-10.614,-11.671],55824:[6.389,-12.24],
  55828:[6.624,-24.299],55849:[1.691,-3.844],
  50758:[7.039,-6.772],
  50757:[-6.761,0.432],
  50754:[7.711,-23.911],56023:[-2.559,1.327],
  50756:[6.57,-26.652],
  50749:[-7.283,-3.982],
  50715:[-12.371,-0.826],
  50716:[5.014,27.238],50717:[-7.526,-0.568],
  50719:[-10.332,18.224],50720:[-8.242,5.782],
  50721:null,
  50675:[-6.124,-2.219],55909:[-7.209,.067],
  50690:[-7.013,18.334],50691:null,
  55843:[6.835,-3.052],50576:[-.227,-6.234],55870:[6.89,16.044],
  55809:null,55892:[-7.01,14.545],55841:[-10.168,20.291],51752:[-2.521,-1.137],55979:null,
  55821:null,55819:[-5.552,19.026],55913:[.033,-8.022],
  55845:[5.754,1.451],
  55812:[-7.531,20.566],55811:[-7.312,17.226],
  55814:null,55813:[-5.921,19.827],
  55837:null,55860:[-7.51,20.09],55829:[10.267,5.289],
  55862:null,51746:[15.611,18.019],55861:null,55857:[-6.925,24.65],
  55834:[-13.474,50.1],55835:[6.137,21.147],55836:null,55859:[-8.184,7.54],55830:[-5.215,13.866]
 }
 // These entrances use measured paths, gates and plantings. Keep the
 // driveway and setback used by traffic, remove the superseded garden.
 for(let r of data.b)if(eastHomes[r[0]]&&r[11]){
  if(Object.hasOwn(drives,r[0])&&r[11][2])r[11][2][3]=drives[r[0]]
  r[11].length=Math.min(3,r[11].length)
 }
 // Tall walls of new growth are modeled explicitly at these porches.
 const planted=[
 [257.113,-273.971,286.761,-215.176],
 [567.036,-352.68,612.61,-291.693],
 [536.831,151.46,562.58,182.5],[567.465,151.399,582.307,196.619],
 [518.04,182.434,559.984,212.521],[519.842,152.603,536.852,182.502],
 [439.347,334.942,457.729,413.769],[429.11,335.617,439.41,351.692],[437.056,401.829,440.842,413.73],
 [542.274,291.572,582.044,325.509],[568.014,325.5,582.101,329.629],[628.073,354.856,639.906,367.32],
 [612.68,291.68,643.021,352.81],
 [582.26,291.63,612.714,352.588],
 [627.93,368.135,643.044,413.82],
 [597.497,352.91,627.844,413.893],
 [551.754,383.301,566.935,413.881],[566.941,352.907,597.397,413.856],
 [521.017,521.885,597.28,554.11],[573.151,496.99,597.31,522.11],
 [521.113,572.365,565.076,616.739],
 [548.297,664.051,566.078,694.362],
 [521.052,663.312,547.765,694.415],
 [521.108,617.925,562.662,648.524],
 [521.089,648.563,562.341,663.723],
 [457.319,655.974,472.671,694.148],
 [473.081,648.718,503.102,694.041],[457.586,636.245,471.301,655.948],
 [469.101,618.089,502.814,648.473],
 [477.002,587.603,502.862,617.995],
 [473.014,572.31,502.806,587.54],
 [434.15,518.08,465.53,554.462],[465.538,530.317,502.696,554.464],
 [434.192,455.049,441.432,485.028],[434.238,485.429,460.065,515.93],[644.721,399.673,674.077,414.376],[651.821,380.048,674.105,398.539],[645.112,354.831,674.047,367.856],[650.104,326.19,674.212,351.739],[653.176,368.253,673.985,379.652],[691.666,323.163,697.979,336.716],[697.234,333.623,705.036,336.818],[648.074,292.18,673.674,299.034],[671.796,298.254,673.953,321.678],[637.332,265.919,648.64,273.854],[657.372,239.563,674.553,242.084],[650.653,246.113,674.282,273.952],[598.114,246.01,613.155,248.481],[600.055,263.956,613.21,274.106],[614.018,265.303,630.411,271.607],[498.027,229.884,501.651,266.724],[489.024,267.273,498.875,272.478],
 [588.123,239.211,596.113,253.821],[569.181,265.451,596.116,273.613],
 [522.394,212.561,541.897,273.593],
 [693.128,432.221,717.404,449.402],[692.569,449.452,695.361,464.902],[692.448,464.433,707.368,474.091],
 [570.498,431.85,602.824,436.433],[603.261,438.983,610.601,476.119],
 [691.831,599.565,728.741,620.099],[691.751,620.028,707.061,639.89],[764.215,572.048,778.906,602.132],
 [779.076,587.416,784.662,600.629],[800.182,593.182,842.845,613.277],[734.472,670.643,754.708,694.242],
 [756.261,634.011,798.642,694.15],[798.634,648.652,843.173,694.391],
 [647.41,436.224,673.801,503.546],[651.632,504.412,672.443,545.05],
 [478.68,293.418,502.191,297.935],[495.216,296.774,502.331,311.017],
 [520.714,292.318,528.624,323.387],
 [480.168,315.719,504.197,368.883],
 [520.373,324.746,530.584,397.91],
 [486.813,367.19,503.527,382.912],
 [521.141,450.519,528.609,474.178],[520.929,479.314,531.927,522.318],
 [493.401,494.719,503.129,522.211],
 [481.725,431.821,501.992,434.221],[494.467,433.24,503.151,491.413],
 [434.84,432.086,464.535,436.62],[434.592,435.16,436.69,451.97],
 [465.352,410.113,478.166,414.411],[524.101,409.591,546.871,414.375],
 [478.165,409.656,502.812,414.53],[500.614,392.726,503.147,410.973]]
 if(data.shrub){
  const rows=data.shrub
  let keep=0
  for(let i=0;i<rows.length;i+=3){
   const x=rows[i]/8,z=rows[i+1]/8
   if(planted.some(([x0,z0,x1,z1])=>x>=x0&&x<=x1&&z>=z0&&z<=z1))continue
   rows[keep++]=rows[i]
   rows[keep++]=rows[i+1]
   rows[keep++]=rows[i+2]
  }
  rows.length=keep
 }
}
