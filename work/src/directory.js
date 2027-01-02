import {teaRoom,teaArrival} from './calOxfordCambridgePlan.js'
import {marketRoom,marketArrival} from './calOxfordMarketPlan.js'
import {terraceRoom,terraceArrival} from './calWellesleyLibraryPlan.js'
import {odoriRoom,odoriArrival} from './calOxfordOdoriPlan.js'
import {starRoom,starArrival} from './calWestGrantStarPlan.js'
import {theatreLobby} from './uniTheatreWalkPlan.js'
import {Z} from './zolaPlan.js'
import {center,redwood} from './avenidasPlan.js'
import {pro} from './proPlan.js'
import {glasses} from './flagshipPlan.js'
import {garage} from './garagePlan.js'
import {mansoor,forestSpa} from './ramona530Plan.js'
import {wineRoom} from './ramona520Plan.js'
// The photo journal uses permanent place IDs. Walk-in businesses share the
// walking planner but can change without renumbering someone's photographs.
// Each pose is a sidewalk approach. Walking forward leads through the door.
import {anchors} from './stanfordCenter/anchors.js'
import {mallRooms} from './stanfordMall/rooms.js'
import {osteria} from './osteriaPlan.js'
import {ramonaWing} from './cardinalRamonaPlan.js'
import {hamiltonWing} from './cardinalHamiltonPlan.js'
import {bucaPlan,pizzaPlan} from './emersonForestPlan.js'
import {kebab,mey} from './emersonMeyPlan.js'
import {lobby235} from './cardinalPlan.js'
import {tavPlan,tavVisit} from './tavernaPlan.js'
import {entrance473 as rooh} from './university473Plan.js'
import {willowsDoor} from './willowsPlan.js'
import {centerName,towerArrival} from './towerStudyPlan.js'
import {catTown,catArrival} from './calAshCatPlan.js'
import {jackRoom,jackArrival} from './calOxfordJackPlan.js'
import {outings,southernOutings,senecaOutings,terraceOutings,southgateOutings} from './outings.js'
import {places,placesFor} from './places.js'
import {suites,suiteFront} from './villageSuitePlan.js'
import {shops548} from './emerson548Plan.js'
import {units} from './villageDirectory.js'
const N=-Math.PI/2,S=-N,W=Math.PI,corner=-3*W/4
const stop=(room,street,x,z,a,name=room,village=false)=>({
 id:'entry:'+room,room,name,short:name,street,x,z,a,b:-.032,village
})
const university=(room,no,x,z,a,name)=>stop(room,no+' University Avenue',x,z,a,name)
const emerson=(room,no,x,z,a=0)=>stop(room,no+' Emerson Street',x,z,a)
const labels={
 BOICHIK:'Boichik Bagels','MANRESA BREAD':'Manresa Bread',
 'POKÉ HOUSE':'Poké House','Antoine’s':'Antoine’s Cookie Shop',FRAMEBRIDGE:'Framebridge',
 CARDVAULT:'CardVault','BRIGGS & RILEY':'Briggs & Riley','BOOKS INC.':'Books Inc.',
 MAMAHUHU:'Mamahuhu','Peet’s':'Peet’s Coffee','FOR EYES':'For Eyes',
 'ASIAN BOX':'Asian Box',jamba:'Jamba',WILDSEED:'Wildseed','GOTT’S':'Gott’s Roadside','PAPER SOURCE':'Paper Source',KOHLER:'Kohler Signature Store',CHASE:'Chase Bank',COREPOWER:'CorePower Yoga',LAGREE:'Lagree Fitness Club'
}
// Approach 585 on the bias so the camera clears the tree in front
// of the bar. Keep the journal and business finder on the same path.
const salon=places.find(p=>p.id==='zola')
export const walkIns=[
 university('MacArthur Park',27,-293.105,-65.411,N),
 university('New York New York',125,-111.345,-10.275,N,'New York New York Deli'),
 university('Arya Steakhouse',140,-90.85,14.375,W),
 university('Starbucks',151,-72.176,-18.978,N),
 university('Verve Coffee Roasters',162,-56.625,10.3,S),
 university('T4','165D',-42.125,-9.425,N),
 university('Yummy Future',170,-35.75,9.55,S),
 university('Palo Alto Bicycles',171,-29.625,-9.75,N),
 university('NODE',180,-12.035,11.325,S),
 // Pull up beside the drum, clear of the people on the diagonal
 // from the crossing, looking squarely through the centre door.
 university('Phở Hà Nội',185,-9.626,-11.885,corner),
 university('Araki Sushi',201,10.635,-10.325,N),
 university('Scoop Microcreamery',203,17.75,-9.175,N),
 university('Oklava Café',205,21.25,-10.584,N),
 university('Steam',209,25.557,-10.337,N),
 university(theatreLobby.name,221,48.625,-11.625,N),
 university('Verizon',222,54.125,9.7,S),
 university('Fjällräven',230,62.5,10,S),
 stop('Maruwu Seicha','250 University Avenue #101',97.304,10.019,1.436),
 stop('The Shade Store','250 University Avenue #109',110.687,9.375,S),
 stop('Marvel Cake','250 University Avenue #107',96.75,51.074,S),
 stop('Salt & Straw','250 University Avenue #110',116.935,9.188,S),
 university('Local Union 271',271,134.93,-9.225,N),
 university(glasses.name,270,glasses.stop.x,glasses.stop.z,S),
 university(garage.name,278,garage.stop.x,garage.stop.z,S),
 university('MINISO',281,150.17,-10.224,N),
 university('575 Miishien',326,236.1375,10.28,S),
 university('Bevri',335,227.53,-9.2,N),
 university('Khazana',339,240.75,-9.2,N),
 university('340 University Avenue',340,257,9.225,S,'Apple Palo Alto'),
 university('YAYOI',403,351.479,-9.734,-.751516),
 university('Phở Bánh Mì',405,360.566,-10.266,-1.2708),
 university('Peninsula Optical',415,368.267,-9.71,N),
 university('Café Venetia',417,373.499,-10.072,N),
 university('Enoteca Venetia',419,379.054,-10.072,N),
 university('Taste',423,386.425,-9.737,N),
 university('Indoorra',432,399.257,9.85,S),
 university('Mr. Sun Tea',436,408.581,10.264,S),
 university('SomiSomi',440,412.728,9.917,S),
 university('Simmer & Steamer',444,417.779,9.917,S),
 university('Urban Momo',448,424.378,10.573,S),
 university('O2 Valley',452,426.733,10.211,S),
 university('Site for Sore Eyes',460,443.283,9.937,S),
 university('Beautiful Moon Salon',464,447.913,10.481,S),
 university('Elite Cleaners & Tailors',468,451.091,9.916,S),
 university('G.V.',472,456.780,9.939,S),
 university('CaliPhonia',476,460.605,10.008,S),
 university('ROOH',473,rooh.x,rooh.z,N+rooh.a),
 university('Graduate Palo Alto',488,482.14,9.891,S),
 university('President Barber Shop',490,484.897,9.858,S),
 university('[solidcore]',499,495.848,-10.398,N),
 university('JOE & THE JUICE',508,545.4785,9.998,S),
 university('Le Salon Doré','530A',574.682,9.961,S),
 university('University Court',540,589.885,13.217,S),
 emerson('The Patio',412,-7.859,-108.767,W),
 emerson('Evvia Estiatorio',420,-8.146,-101.672,W),
 emerson('Landmark Aquarius Theatre',430,-7.792,-80.704,W),
 emerson('Caffè Stellato',435,7.695,-68.725),
 emerson('Bell’s Books',536,-7.275,83.375,W),
 emerson('Sovereign',541,7.6,89.5),
 emerson('Thaiphoon',543,7.3,99.625),
 emerson('The Rose & Crown',547,28.45,88.805),
 ...shops548.map((t,i)=>emerson(t.name,i?552:548,i?-8.375:-7.625,t.z-t.door,W)),
 stop('Palo Alto Creamery','566 Emerson Street',-9.542,132.958,corner),
 emerson(kebab.name,632,-7.875,kebab.z-kebab.door,W),
 emerson(mey.name,640,-8.25,mey.z-mey.door,W),
 emerson(bucaPlan.name,643,7.85,235.381),
 emerson(pizzaPlan.name,651,7.77,254.974),
 stop('Sephora','200 Hamilton Avenue',11.714,154.676,W/4),
 stop('Palo Alto Eyes Optometry','220 Hamilton Avenue',38.842,150.456,S),
 stop(wineRoom.name,'520 Ramona Street',77.761,wineRoom.stop.z,W),
 stop(mansoor.name,'530 Ramona Street',mansoor.stop.x,mansoor.stop.z,N),
 {...stop(Z.name,salon.street,salon.x,salon.z,salon.a),b:salon.b},
 stop(center.name,'450 Bryant Street',161.2,center.stop.z,W,'Avenidas · former City Hall'),
 stop(redwood.name,'450 Bryant Street',161.2,redwood.stop.z,W,'The Redwood by Chef Julien'),
 stop(pro.name,'541 Ramona Street',pro.stop.x,pro.stop.z,0),
 stop(forestSpa.name,'530 Ramona Street',forestSpa.stop.x,forestSpa.stop.z,S),
 stop(osteria.name,'247 Hamilton Avenue',osteria.stop.x,134.625,N),
 ...ramonaWing.map((t,i)=>stop(t.name,(i?'552':'548')+' Ramona Street',77.704,t.stop.z,W)),
 ...hamiltonWing.map((t,j)=>stop(t.name,(j?'231':'229')+' Hamilton Avenue',t.stop.x,134.625,N)),
 stop(lobby235.name,'235 Hamilton Avenue',lobby235.x,134.623,N),
 stop('Cassis','206–210 Homer Avenue',19.9615,430.375,S),
 emerson('Whole Foods Market',774,-28.625,415.825,N),
 emerson(tavPlan.name,800,...tavVisit),
 stop('The Willows Market','60 Middlefield Road, Menlo Park',...willowsDoor),
 stop(centerName,'Palo Alto High School',towerArrival.x,towerArrival.z,towerArrival.a,'Paly Tower & old library'),
 stop('Trader Joe’s','Town & Country Village',-278.875,770.75,W/4,undefined,true),
 ...suites.map(s=>{
  // Avoid the arcade posts behind the third-person camera.
  const [side,reach]=({
   BOICHIK:[0,1.647],WILDSEED:[.408,3.032],'GOTT’S':[0,2.726],'PAPER SOURCE':[0,2.021],KOHLER:[.192,2.249],'POKÉ HOUSE':[.128,2.135],FRAMEBRIDGE:[0,2.829],GreenRow:[-.064,2.249],
   'Antoine’s':[0,1.679],'BRIGGS & RILEY':[0,1.679],'The Stanford Shop':[0,1.637],jamba:[0,1.852],'ASIAN BOX':[0,1.173],MAMAHUHU:[0,1.658],
   'LuLu’s':[0,1.549],'Kara’s Cupcakes':[0,1.566],'Howie’s Artisan Pizza':[0,1.601],'Sur La Table':[0,1.682]
  })[s.name]||[0,2.249]
  const f=suiteFront(null,s).sub(s.offset+side,reach)
  const unit=units.find(u=>u.text===s.name)?.unit
  return stop(s.name,'Town & Country  ·  Suite '+unit,f.x,f.z,f.a+N,labels[s.name],true)
 }),
 ...[...mallRooms,...anchors].map(s=>stop(s.name,s.address,...s.arrival))
]
export const targets=places.concat(walkIns,outings)
const southDoors=walkIns.concat(
 stop(catTown.name,'429 California Avenue',...catArrival),
 stop(jackRoom.name,'2280 El Camino Real',...jackArrival),
 stop(starRoom.name,'2515 El Camino Real, Suite 102',...starArrival),
 stop(terraceRoom.name,'2300 Wellesley St',...terraceArrival),
 stop(odoriRoom.name,'2111 El Camino Real',...odoriArrival),
 stop(marketRoom.name,'501 Oxford Avenue',...marketArrival),
 stop(teaRoom.name,'456 Cambridge Avenue',...teaArrival)
)
export const walkInsFor=data=>data?.oldPaloAlto?southDoors:walkIns
const landmarks=placesFor({oldPaloAlto:true})
const south=landmarks.concat(southDoors,outings,southernOutings.filter(t=>!landmarks.includes(t)))
const east=south.concat(senecaOutings)
const terrace=east.concat(terraceOutings)
export function targetsFor(data){
 if(!data?.oldPaloAlto)return targets
 const base=data.seneca?east:south
 const list=data.collegeTerrace?(data.seneca?terrace:base.concat(terraceOutings)):base
 return data.southgate?list.concat(southgateOutings):list
}
