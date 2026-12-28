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
export const suites=[poke,greenRow,cookie,frameShop]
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
