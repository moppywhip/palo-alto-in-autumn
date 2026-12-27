import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng} from './palette.js'
import {sign} from './atlas.js'
import {pots} from './garden.js'
import {village} from './villagePlan.js'
import {surface,drive,driverFoot,visit,curb} from './westEncPlan.js'
import {milk,white,ivory,linen,bronzeS,roomWings,roomSolids,roofTower} from './westEncRooms.js'
import {lobby,lobbyFoot,lobbyGuests,topiary} from './westEncLobby.js'
import {hallFoot,eventRooms} from './westEncEvents.js'
import {poolGardens,poolGuests,poolFoot} from './westEncPond.js'
import {paint} from './motors.js'

// Origin is a fixed survey point on the axis of the two bedroom buildings.
// Angle cancels the Village rotation. This aligns the stepped room bays
// with the city grid and the front drive with the county ortho.
const x0=-120,z0=-410,A=-.586
const site=b=>village(b).sub(x0,z0,A)
function survey(points){
 let p=[],q=new Frame(null,x0,z0,A)
 for(let j=0;j<points.length;j+=2){let [x,,z]=q.p(points[j],0,points[j+1]);p.push(x,z)}
 return p
}
const slab=(loop,y,c,m)=>surface(survey(loop),y,c,m)
const asphalt=0x585959
const stone=0xbdb3a2,crete=0xcebba3
const buildingWalk=slab([-32.81,-10.409,-33.39,2.665,-37.217,2.839,-37.194,12.623,-35.779,14.11,-32.621,15.372,-27.58,16.373,-27.595,48.924,-30.516,50.268,-34.723,52.988,-36.277,56.176,-36.13,60.153,-34.389,63.229,-30.854,65.167,-27.591,66.053,-27.46,67.31,-5.051,67.41,-3.458,65.653,16.897,65.367,31.792,65.647,39.189,64.118,42.738,45.858,43.277,31.096,45.847,29.881,45.999,21.216,52.546,21.064,52.507,9.875,46.463,9.811,45.611,-9.702,43.556,-29.533,41.585,-39.618,41.394,-53.961,37.766,-59.745,36.853,-61.047,22.536,-61.072,14.317,-60.268,-1.928,-59.049,-4.042,-72.758,-14.933,-70.663,-20.753,-44.646,-27.822,-42.52,-27.816,-23.728,-31.336,-23.209,-31.314,-13.17,-22.316,-12.122,-15.769,-12.442,-14.851,-10.186],.164,stone,M.CONCRETE)
const turf=slab([-1.542,-38.947,-1.811,-29.33,7.166,-26.996,7.792,-10.216,4.361,-8.107,4.722,12.142,11.583,12.079,19.822,12.521,23.912,6.98,24.862,-6.844,22.813,-21.516,20.82,-40.785,11.973,-39.942],.171,0x687444,M.GRASS)
const gardenPath=slab([4.896,15.077,5.263,2.98,6.109,.612,8.954,-5.447,8.937,-9.609,15.999,-16.199,18.96,-20.822,17.749,-26.94,16.722,-28.112,2.861,-28.124,-1.732,-30.808,-1.556,-40.717,19.948,-40.303,19.748,-31.096,21.256,-27.144,21.719,-22.201,20.184,-17.628,17.934,-14.752,12.592,-9.773,11.04,-8.382,11.039,-5.017,7.732,.769,7.565,15.524],.18,0xb09e87,M.PEBBLE)
const stanfordApron=slab([4.245,-7.416,7.419,-7.434,8.977,-8.402,9.371,-5.682,8.626,-4.398,6.019,-3.057,4.253,-3.074],.175,0xb8a487,M.PEBBLE)
const southernGarden=slab([11.676,41.332,16.334,40.278,16.309,60.335,16.387,63.515,5.284,63.227,5.217,57.776,11.48,57.548],.17,0x6a8247,M.GRASS)
const deck=slab([-4.296,17.423,-4.255,42.225,11.509,42.223,15.595,38.132,15.513,18.271,13.364,17.512],.192,0xb78063,M.HERRINGBONE)
const hall=slab([-27.857,13.632,-27.961,66.86,-3.789,66.887,-3.713,17.424,45.978,17.433,45.978,13.736],.196,0xb8ab97,M.AGGREGATE)
const inlay=slab([-33.611,26.698,-33.614,39.192,-27.587,39.261,-27.573,38.933,-8.163,38.911,-8.144,26.86,-27.636,26.839],.204,0xe4d6be,M.TRAVERTINE)
const patio=slab([-27.605,49.961,-31.482,50.457,-34.453,52.112,-36.249,55.317,-36.452,59.227,-34.722,62.768,-32.032,64.736,-27.779,65.877],.178,0xb58970,M.BRICKWALK)
// From the low guest drive by the meeting rooms to the El Camino merge
// by the arrival monument. The main through lanes remain unchanged.
const sideLane=slab([-64.921,-11.143,-66.597,-3.871,-69.036,6.684,-71.481,17.226,-74.574,32.391,-76.674,46.208,-77.447,59.162,-72.789,59.197,-71.021,49.021,-67.271,35.827,-61.094,15.892,-56.495,.662,-53.073,-11.104],.151,asphalt,M.ROAD)
// The little island cuts off just past the mast beside the north drive.
const divider=[-64.903,-11.115,-66.945,-1.887,-69.43,13.089,-69.739,15.408,-69.657,15.921,-69.403,16.206,-68.949,16.265,-68.547,15.988,-68.329,15.528,-64.186,.538,-61.735,-11.092]
const island=slab(divider,.173,0x848451,M.GRASS)
const arrivalLoop=[-57.937,-6.664,-55.284,-6.187,-51.684,-3.562,-47.212,-2.749,-43.379,-3.263,-40.821,-6.234,-38.129,-12.388,-32.475,-11.355,-32.39,-.761,-35.215,.379,-37.717,2.083,-38.174,9.624,-37.381,12.191,-35.247,14.031,-30.814,14.939,-27.292,16.044,-27.215,49.324,-30.817,49.78,-34.326,52.163,-36.566,55.986,-36.617,59.416,-35.566,62.432,-32.595,64.822,-25.311,65.93,-24.678,66.616,-35.775,67.395,-40.855,64.421,-41.945,61.955,-42.684,55.289,-52.586,54.291,-61.463,54.62,-66.086,56.049,-72.806,59.083,-71.864,50.407,-68.262,50.281,-63.31,50.768,-58.756,50.134,-50.384,44.603,-53.065,41.643,-54.375,38.193,-54.686,34.247,-54.224,30.291,-52.715,26.554,-47.615,18.801,-43.536,12.638,-42.181,10.132,-42.515,6.411,-44.698,4.387,-48.906,3.427,-53.278,3.673,-60.873,3.156]
const driveLane=slab(arrivalLoop,.157,0x77665d,M.ROAD)
const brickLoop=[-50.442,23.327,-53.082,27.553,-54.334,30.837,-54.774,34.202,-54.222,38.289,-52.857,41.772,-50.514,44.679,-42.992,49.305,-33.137,49.072,-27.42,47.389,-27.312,18.741,-38.749,18.736,-44.633,19.791]
const court=slab(brickLoop,.172,0x9e6f56,M.HERRINGBONE)
const crossing=slab([-57.484,6.749,-57.679,8.177,-48.571,9.824,-37.285,9.11,-37.312,7.641,-48.024,8.215],.181,crete,M.CONCRETE)
const paved=[inlay,hall,deck,crossing,gardenPath,stanfordApron,patio,court,turf,southernGarden,buildingWalk,driveLane,island,sideLane]
const curbLine=[-54.471,23.672,-56.89,27.377,-58.218,31.017,-58.861,34.782,-58.521,38.378,-57.067,42.157,-54.818,45.522]
const clipped=[[-53.657,25.271,.932],[-55.038,27.63,.937],[-56.087,30.235,.946],[-56.567,32.882,1.011],[-56.65,35.501,.975],[-56.128,38.131,.968],[-55.056,40.715,.963],[-53.481,43.051,.987],[-59.707,48.391,.902],[-61.459,48.716,.982]]
const porchPots=[[-40.935,-6.595],[-39.829,-8.853],[-37.885,13.883],[-29.864,15.956],[-31.937,48.862],[-37.121,49.492]]
const monument=f=>f.sub(-63.573,45.643,-.418)
const cars=[[-33.998,22.8,pi*.5,8,paint[3],court.y],[-41.073,44.295,2.374,3,paint[5],court.y],[-36.004,-6.468,-1.52,2,paint[12],driveLane.y]]
export const sheratonCars=drive(cars.map(([x,z,a,...args])=>[...survey([x,z]),a+A,...args]))
export function sheratonHeight(x,z){
 // Keep these bounds cheap for calls on other streets.
 if(x< -399||x> -268||z<85||z>227)return null
 for(let b of paved){let h=b.at(x,z);if(h!==null)return h}
 return null
}
export function sheratonPaved(x,z){
 if(x< -399||x> -268||z<85||z>227)return false
 for(let b of [hall,inlay,gardenPath,stanfordApron,driveLane,sideLane,deck,court,crossing])if(b.at(x,z)!==null)return true
 return false
}
export function sheratonFoot(g,r){
 if(r[0]===59788)return true // Roof service room over the east bedrooms.
 if(r[0]!==51475)return false
 const f=site(null)
 roomSolids(g,f)
 lobbyFoot(g,f)
 hallFoot(g,f)
 poolFoot(g,f)
 driverFoot(g,sheratonCars)
 g.rect(monument(f),0,0,3.104,.696)
 for(let [x,z]of clipped)g.post(f,x,z,.641)
 for(let [x,z]of porchPots)g.post(f,x,z,.416)
 return true
}
export function sheratonGuests(dine,stand){
 let f=site(null)
 lobbyGuests(f,dine,stand)
 poolGuests(f,dine,stand)
 for(let [x,z,a,k]of [[-41.554,17.838,.462,31],[-32.128,29.487,1.773,27],[-31.773,33.737,2.017,22],[-29.033,44.87,-1.564,25],[-40.379,8.026,2.177,23],[-56.907,10.872,1.852,32],[-25.941,15.691,1.546,21],[-5.814,42.721,1.483,34],[39.167,15.588,-2.819,26],[-5.947,61.827,-1.528,24]])stand(f.sub(x,z,a),k)
}
function pedestal(f,l){
 let q=monument(f)
 q.box(0,.361,0,3.117,.516,.721,0x65615b,M.SPLITFACE)
 q.box(0,2.182,0,2.898,3.217,.542,0x626570,M.LIMESTONE)
 for(let a of [0,pi]){
  let p=q.sub(0,0,a)
  sign(p,0,1.662,.304,2.161,.382,'Sheraton',white,'Georgia',650,0,false,true)
  sign(p,0,1.248,.311,1.792,.147,'PALO ALTO HOTEL',linen,'Sans',490,9)
  p.ring(0,2.818,.292,.382,.384,.023,white,M.METAL,23,0,2*pi)
  sign(p,0,2.806,.321,.521,.586,'S',white,'Georgia',604,1,false,true)
  if(l)for(let i=0;i<22;i++){
   let t=pi*(.235+i/21*1.484),x=.462*sin(t),y=2.818+.467*cos(t),a=t+(i>10?-.566:.566)
   p.beam([x-.053*sin(a),y-.054*cos(a),.301],[x+.054*sin(a),y+.055*cos(a),.301],.029,.016,ivory,M.METAL)
  }
 }
 if(l)for(let x of [-.973,.973]){
  q.pole(x,.663,.132,.071,.115,bronzeS,M.METAL,.116)
  q.pole(x,.663,.201,.017,.083,0xffedc2,M.GLOW,.081)
 }
}
function approach(f,l){
 pedestal(f,l)
 for(let [x,z,k]of clipped)topiary(f.sub(x,z,0,.123),l,k)
 curb(f,curbLine,.209,0xb3a089,M.STONE,.168,true)
 curb(f,divider,.198,0xbbb5a9,M.CONCRETE,.137,true)
 for(let [x,z]of porchPots)pots(f,x,z,rng(x+z),l,1.104,0xf0ab81,.163)
 curb(f,[-53.066,-11.084,-55.949,-2.883],.207,0xb6ab9c,M.CONCRETE,.133,true)
 curb(f,[-58.566,5.253,-63.491,22.997,-68.633,40.107,-71.193,49.241],.208,0xb8ab99,M.CONCRETE,.151,true)
 if(l){
  visit(f,[-69.452,16.999,-70.631,21.318,-73.333,31.639,-75.828,44.956,-76.661,58.834],(q,w)=>q.flat(0,.161,0,w+.027,.104,0xdddad2,M.WHITELINE),true)
  let p=f.sub(-40.468,8.533,-.063)
  for(let j=0;j<6;j++)p.sub((j-2.5)*.737,0,-.597).flat(0,.192,0,.178,1.419,0xe8e6de,M.WHITELINE)
  for(let d of [-1,1])p.flat(0,.192,d*.664,4.948,.084,milk,M.WHITELINE)
  let q=f.sub(49.928,15.378)
  for(let j=0;j<7;j++)q.flat((j-3)*.685,.181,0,.33,2.441,0xe8e4d8,M.WHITELINE)
 }
}
function sheraton(b,r,l){
 let f=site(b)
 for(let q of paved)q.draw(b)
 approach(f,l)
 roomWings(f,l)
 eventRooms(f,l)
 poolGardens(f,l)
 lobby(f,l)
}
export const sheratonSite={51475:sheraton,59788:(b,r,l)=>roofTower(site(b),l)}
