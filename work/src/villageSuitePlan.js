// Door locations and navigable parts of the Encina shops, measured along
// the face of each arcade. Local z is negative past the front window.
import {village,arcadeGrade,villageLocal,villageWalls,villagePolygon} from './villagePlan.js'
import {swing} from './doors.js'

export const showFloor=arcadeGrade+.012
export const greenRow={
 name:'GreenRow',building:1,lo:40.7,hi:53.4,depth:13.62,offset:0,opening:1.862,recess:.865,
 pieces:[
  // The front sitting room looks along the windows, toward the central aisle.
  ['swatches',-5.997,-2.879,.674,5.304],
  ['berry',-4.668,-2.83,1.931,3.085],
  ['coffee',-3.077,-2.302,.738,1.206],
  ['side',-3.318,-3.548,.439,.441],
  ['corner',-5.079,-.681,1.067,1.01],
  ['floral',-3.561,-.704,1.917,1.031],
  ['slipper',-2.084,-4.291,1.191,1.17],
  ['china',-6.024,-7.075,.63,3.111],
  ['oak',-4.045,-6.941,2.376,2.251],
  ['wall',-6.009,-11.016,.657,4.857],
  ['lamps',-3.639,-10.988,2.826,1.537],
  ['desk',-3.055,-13.193,4.463,.793],
  ['cabinet',5.982,-3.495,.705,6.602],
  ['vine',3.517,-.807,3.531,1.143],
  ['daybed',3.112,-3.657,2.632,1.292],
  ['vase',3.159,-6.691,2.527,1.211],
  ['pantry',5.984,-10.113,.7,6.177],
  ['linens',3.571,-10.654,3.142,2.584],
  ['weave',2.809,-13.24,4.934,.657],
  ['mats',-.335,-8.342,.99,2.676]
 ]
}
export const poke={
 name:'POKÉ HOUSE',building:1,lo:34.7,hi:40.7,depth:7.84,offset:-1.452,opening:1.154,recess:.408,hinge:-1,
 pieces:[
  ['left',-2.558,-.678,.814,1.243],
  ['bar',1.235,-.578,3.392,1.137],
  ['drinks',2.621,-2.036,.768,1.547],
  ['pickup',-2.743,-2.862,.522,2.401],
  ['toppings',-.986,-4.721,3.924,.999],
  ['register',1.962,-4.657,2.036,.876],
  ['line',0,-6.564,6,2.551]
 ]
}
export const cookie={
 name:'Antoine’s',building:1,lo:66.2,hi:70.4,depth:6.97,offset:1.24,opening:1.116,recess:.358,hinge:1,
 pieces:[
  ['cooling',-1.465,-.858,1.113,1.247],
  ['wrap',-1.777,-2.291,.617,1.607],
  ['case',.956,-3.633,2.288,.902],
  ['till',-1.143,-3.588,1.963,.819],
  ['prep',0,-5.537,4.2,2.022]
 ]
}
export const frameShop={
 name:'FRAMEBRIDGE',building:3,lo:165.6,hi:169.8,depth:11.847,offset:1.056,opening:1.122,recess:.442,hinge:1,
 pieces:[
  ['gift',-1.415,-.564,1.271,.591],
  ['sample',1.915,-5.36,.363,7.884],
  ['counter',-.165,-3.191,1.543,1.512],
  ['table',-.165,-5.411,1.543,2.648],
  ['console',-1.864,-9.657,.469,1.894],
  ['studio',.633,-11.601,2.921,.504]
 ]
}
export const cardVault={
 name:'CARDVAULT',building:4,lo:185.1,hi:194.4,depth:16.943,offset:0,opening:1.951,recess:.255,
 pieces:[
  ['intro',-2.665,-.944,3.281,.978],
  ['glass',-4.258,-4.583,.779,5.923],
  ['counter',-2.185,-5.338,1.042,3.302],
  ['packs',4.319,-3.388,.634,5.72],
  ['feature',2.173,-2.419,1.286,1.179],
  ['west',-2.685,-8.43,3.949,.738],
  ['east',2.685,-8.43,3.949,.738],
  ['wheel',2.509,-7.685,2.993,.821],
  ['locker',-4.287,-12.938,.691,7.901],
  ['jerseys',-1.456,-10.954,.406,4.287],
  ['cases',4.201,-10.947,.902,4.292],
  ['display',1.286,-11.362,1.204,2.927],
  ['seat',-.682,-16.451,3.2,.972],
  ['coffee',-.697,-14.531,2.035,.615],
  ['pay',3.532,-15.578,1.073,2.706]
 ]
}
export const rowan={
 name:'Rowan',building:1,lo:90.9,hi:96.5,depth:10.644,offset:-1.1368,opening:1.132,recess:.294,hinge:-1,
 pieces:[
  ['letter',1.046,-.417,2.329,.529],
  ['left',-2.494,-3.716,.587,1.646],['right',2.47,-2.394,.644,4.073],
  ['studs',.249,-2.501,1.229,1.291],
  ['desk',.071,-4.51,2.072,.861],
  ['mirror',-2.699,-7.272,.185,5.104],
  ['chair',-1.103,-7.035,1.233,1.353],['tray',-1.431,-8.32,.751,.686],
  ['chair',1.704,-8.988,1.239,1.344],['tray',1.907,-7.826,.718,.712],
  ['wash',-.068,-10.291,5.313,.698]
 ]
}
export const briggs={
 name:'BRIGGS & RILEY',building:3,lo:205.6,hi:210.3,depth:16.832,offset:1.034,opening:1.17,recess:.412,hinge:1,
 pieces:[
  ['window',-.927,-.736,2.283,.954],
  ['flight',-2,-4.226,.686,5.787],
  ['flight',2,-3.145,.684,5.594],
  ['carry',-.313,-5.286,.791,1.413],
  ['fig',-1.807,-7.642,.982,.993],
  ['flight',-1.997,-12.323,.696,8.105],
  ['flight',1.991,-7.371,.706,2.751],
  ['register',1.457,-10.223,1.76,2.876],
  ['flight',1.988,-14.073,.694,4.748],
  ['carry',-.431,-13.014,.68,1.244],
  ['repair',0,-16.456,3.259,.721]
 ]
}
export const parcel={
 name:'The UPS Store',building:1,lo:53.4,hi:57.8,depth:9.496,offset:-1.0032,opening:1.146,recess:.365,hinge:-1,
 pieces:[
  ['window',.98,-.443,1.979,.39],
  ['mail',-1.98,-2.794,.427,4.591],
  ['supplies',1.956,-1.558,.481,1.736],
  ['copy',1.792,-3.142,.821,1.307],
  ['service',.468,-5.203,3.409,1.327],
  ['bins',0,-7.636,4.384,3.701]
 ]
}
export const suites=[poke,greenRow,cookie,frameShop,cardVault,rowan,briggs,parcel]
export const suiteByName=new Map(suites.map(s=>[s.name,s]))
// Frontages parallel to El Palo Alto. The Kohler end faces the other way.
const orientation=k=>k===4?-1:1
const base=k=>villageWalls[k][1]
export function onWall(k,i){
 return i===(k===4?9:0)?suites.filter(s=>s.building===k).sort((a,b)=>a.lo-b.lo):[]
}
export const suiteCenter=s=>(s.lo+s.hi)*.5
export const suiteFront=(b,s)=>village(b,showFloor).sub(suiteCenter(s),base(s.building),s.building===4?Math.PI:0)
export function suiteGrid(s){
 const f=suiteFront(null,s)
 const {x,z}=f.sub(s.offset,1.499)
 const n=Math.ceil(Math.hypot((s.hi-s.lo)/2+Math.abs(s.offset),s.depth+1.499)*8)+4
 return [x-n/8,z-n/8,2*n+1,2*n+1,n,n]
}
export function withinSuite(s,x,z){
 const [u,v]=villageLocal(x,z)
 const t=(base(s.building)-v)*orientation(s.building)
 return u>s.lo&&u<s.hi&&t>0&&t<s.depth
}
export function shopWalls(g,k){
 const outline=villageWalls[k],i=k===4?9:0,z=base(k),sign=orientation(k)
 const p=outline.slice(0,i*2+2),fronts=onWall(k,i)
 // Going around the footprint keep a slim partition between adjoining
 // suites. Coincident return edges would cancel in a point-in-polygon test.
 if(sign<0)fronts.reverse()
 for(const s of fronts){
  const a=sign===1?s.lo+.01:s.hi-.01,b=sign===1?s.hi-.01:s.lo+.01
  p.push(a,z,a,z-sign*s.depth,b,z-sign*s.depth,b,z)
  const f=suiteFront(null,s),r=s.opening/2,h=(s.hi-s.lo)/2
  for(const k of [-1,1]){
   const edge=s.offset+k*r
   g.rect(f,(k*h+edge)*.5,-.092,h-k*edge,.318,.033)
   g.rect(f,edge,-s.recess*.5,.14,s.recess+.054,.045)
  }
  swing(f.sub(s.offset,-s.recess),0,g,s.opening,0,0,0,s.hinge)
  for(let [,a,b,w,d]of s.pieces)g.rect(f,a,b,w,d,.047)
 }
 g.poly(villagePolygon([...p,...outline.slice(i*2+2)]),.106)
}
