// Median bearings in the same frame as the shopping district. Points are
// placed at the stop bars and changes in curvature, not every canopy edge.
import {mallDrives,mallWalks} from '../stanfordMall/plan.js'
import {angle,pos,local,perimeter,toWorld} from '../stanfordMall/axis.js'
import {campusEdge,orchardEdge} from '../campusBoundary.js'
import {cutRegion} from '../regionCuts.js'

export const roads={
 quarry:[[-484.57,347.2],[-437.83,325.6],[-411.13,313.85],[-397.11,307.29],[-327.12,274.022],[-269.84,246.73],[-254.72,239.37],[-233.79,231.01],[-212.3,227.49],[-177.67,226.37],[-135.19,225.96],[-75.765,225.58],[-30.49,225.05],[4,224.494],[97.677,222.861],[144.414,222.401]],
 arboretum:[[-512.864,15.124],[-507.4,30.412],[-498.71,58.01],[-479.17,113.273],[-467.91,146.47],[-458.313,174.68],[-442.375,222.77],[-425.61,270.732],[-410.867,313.02],[-391.6,362.3],[-381.42,384.57]],
 hill:[[-577.56,39.636],[-545.26,32.12],[-512.864,15.124],[-476.34,-4.845],[-452.613,-20.441],[-390.019,-64.518],[-352.401,-90.377],[-263.159,-151.047],[-216.051,-182.9],[-196.015,-194.87],[-178.709,-202.537],[-161.321,-209.501],[-143.51,-214.292],[-123.412,-217.863],[-103.208,-219.968],[-81.59,-220.554],[-59.311,-219.881],[-15.749,-216.343],[11.068,-214.05],[58.081,-211.341],[83.053,-210.352],[99.139,-209.849],[122.804,-209.49],[145.579,-209.444],[178.69,-209.078]],
 real:[[145.418,-274.492],[145.602,-239.477],[145.579,-209.444],[145.804,-193.843],[145.477,-157.063],[145.682,-110.781],[145.777,-30.126],[145.952,-.7],[146.46,79.128],[146.542,135.947],[146.794,191.996],[146.914,222.361],[147.371,247.48],[148.611,303.578],[148.774,320.601]]
}
// Close the outer kerb to the foot of the campus terrain. Keep the north
// side of Sand Hill in the town survey. East of the median, El Camino Park
// meets the public through path along the edge of the playing fields.
const upper=[[-558.578,-38.054],[-534.292,-35.102],[-480.501,-35.118],[-383.137,-95.677],[-284.47,-161.999],[-234.06,-192.371],[-206.52,-207.069],[-174.92,-221.256],[-135.21,-234.022],[-101.472,-239.775],[-52.645,-242.176],[44.872,-235.261],[110.166,-230.469],[122.709,-237.554],[126.707,-256.74],[165.456,-256.74],[166.094,-239.17],[167.782,-215.582],[167.571,-194.32],[167.839,-137.56],[172.51,-108.972],[173.87,-7.378],[181.781,21.465],[178.112,117.196],[174.806,190.273],[172.775,238.673],[166.638,309.813],[130.629,309.313]]
const south=campusEdge.slice(2,12).reverse().map(q=>local(...q))
export const boundary=[...upper,local(...campusEdge[12]),...south,local(...campusEdge[1])]
// Retain the kerbs along Arboretum as the extent of the public road
// survey, but include both sides in the area replaced on the city map.
const opposite=orchardEdge.map(p=>local(...p))
export const orchardParcel=[...opposite,local(...campusEdge[3])]
export const outline=toWorld([...upper,local(...campusEdge[12]),...south.slice(0,-2),
 ...opposite.slice().reverse(),local(...campusEdge[2]),local(...campusEdge[1])])
const preserve=new Set(['Palo Alto Avenue','Sand Hill Road','Quarry Road','Arboretum Road','El Camino Real'])
const {contains,trimOldSurvey,outsideLengths}=cutRegion(outline,preserve)
export const atAvenue=contains
export const oldPaint=outsideLengths
export function replaceRoads(data){
 if(!trimOldSurvey(data))return false
 // The previous center line bowed into the park by the ball fields. Its
 // two parts also feed the vehicle simulator and the district label.
 for(let r of data.r){
  if(!preserve.has(r[0]))continue
  const p=r[6],n=roads.real
  if(r[0]==='El Camino Real'){
   // Only splice a segment that actually crosses the park. The two
   // carriageways beside Cal Ave share this street name further south.
   if(p.at(-1)>0){
    let cut=p.findIndex((v,i)=>i%2===1&&v> -150)
    if(cut>1)r[6]=toWorld(n.slice(8,-1)).concat(p.slice(cut-1))
   }else{
    let cut=p.findIndex((v,i)=>i%2===1&&v< -752)
    if(cut>1)r[6]=toWorld(n.slice(1,9).reverse()).concat(p.slice(cut-1))
   }
  }else if(r[0]==='Sand Hill Road'&&p[0]> -324)r[6]=toWorld(roads.hill.slice(0,-1).reverse())
 }
 return true
}

export const junctions=[
 ['Quarry Road','El Camino Real',146.914,222.361,18.11,22.642],
 ['Quarry Road','Pear Lane',-30.92,225.21,14.34,15.8],
 ['Quarry Road','Sweet Olive Way',-254.72,239.37,15.6,15.76],
 ['Quarry Road','Arboretum Road',-410.95,313.42,18.958,19.514],
 ['Arboretum Road','Orchard Lane',-458.31,174.68,12.327,14.39],
 ['Sand Hill Road','Arboretum Road',-512.864,15.124,15.3,15.5],
 ['Sand Hill Road','Plum Lane',-352.401,-90.377,13.15,13.884],
 ['Sand Hill Road','London Plane Way',-203.87,-189.87,12.378,13.17],
 ['Sand Hill Road','El Camino Real',145.579,-209.444,20.544,22.168],
 ['El Camino Real','Shopping Center Way',145.952,-.7,13.311,15.428]
]
export const lightAxis=name=>name==='Quarry Road'||name==='Sand Hill Road'
export const trafficStops=junctions.map(([a,b,x,z,r,s])=>[a,b,...pos(x,z),r,s])
const pavement=([n,x,z,w,a])=>[n,...local(x,z),w,a-angle]
// Offline plate generation reads the exact same throats, survey border
// and street center lines as the live game.
export const exits={
 pear:[[-41.96,238.42],[-42.91,242.82],[-43.27,253.08],[-43.23,261.07]],
 sweet:[[-239.34,249.6],[-243.41,251.01],[-238.64,263.23],[-234.68,272.86]],
 quarry:[[-386.4,318.63],[-386.43,321.16],[-384.41,326.12],[-381.01,334.42]],
 orchard:[[-474.71,195.224],[-476.041,199.983],[-475.791,205.212],[-475.183,209.385]],
 real:[[127.42,238.83],[121.03,246.3],[111.62,256.9],[103.08,264.78]],
 north:[[-521.71,30.01],[-534.76,34.56],[-554.41,41.42],[-564.142,45.417],[-573.21,48.76]]
}
export const survey={perimeter,boundary,roads,junctions,exits,drives:mallDrives.map(pavement),walks:mallWalks.map(pavement)}
