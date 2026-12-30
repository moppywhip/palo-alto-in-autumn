// Door locations and navigable parts of the Encina shops, measured along
// the face of each arcade. Local z is negative past the front window.
import {village,arcadeGrade,villageWalls,villagePolygon} from './villagePlan.js'
import {Frame,edge} from './mesh.js'
import {swing} from './doors.js'
import {stanfordShop,jamba,asianBox} from './villageCorners.js'
import {cornerSuites} from './villageCoastalPlan.js'
import {valleySuites,counter50,howie} from './villageValleyPlan.js'
import {boichik,manresa} from './bakeryPlan.js'
import {wildseed} from './wildPlan.js'
import {gotts,screenLine,bend,join,flank,face,middle,leftLimit} from './villageRoadsidePlan.js'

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
 name:'POKÉ HOUSE',tile:true,building:1,lo:34.7,hi:40.7,depth:7.84,offset:-1.452,opening:1.154,recess:.408,hinge:-1,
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
export const booksInc={
 name:'BOOKS INC.',building:2,wall:1,lo:99.1,hi:111.9,depth:23.862,carpet:true,offset:.576,opening:1.858,recess:.932,
 pieces:[
  ['display',-3.742,-.476,5.199,.906],['display',4.609,-.476,3.461,.906],
  ['sidelight',-.889,-.487,1.049,.946],['sidelight',2.135,-.487,1.246,.946],
  ['register',-4.656,-4.114,3.461,1.076],
  ['staff',-5.953,-3.518,.838,4.821],
  ['wall',-6.143,-10.436,.491,8.768],
  ['periodicals',5.939,-3.821,.867,5.633],
  ['wall',6.143,-10.882,.491,7.787],
  ['picks',-1.079,-3.855,1.909,1.197],
  ['spinner',2.132,-3.279,.888,.932],['spinner',3.836,-2.946,.926,.939],
  ['paper',3.113,-5.399,2.858,.811],
  ['new',-3.699,-7.985,1.693,2.264],
  ['picks',-1.256,-7.773,1.116,2.676],
  ['paperbacks',2.233,-7.863,1.342,2.209],
  ['cook',4.633,-8.061,.684,2.678],
  ['fiction',-4.244,-12.064,.725,3.683],
  ['fiction',-2.443,-12.064,.725,3.683],
  ['fiction',-.737,-12.064,.725,3.683],
  ['travel',2.248,-12.064,.915,3.683],
  ['nature',4.272,-12.064,.788,3.683],
  ['pass',-3.531,-15.342,5.738,.752],['pass',4.034,-15.342,4.732,.752],
  ['ya',-6.141,-19.72,.484,7.819],['young',6.141,-19.72,.484,7.819],
  ['kids',0,-23.618,11.746,.463],
  ['award',-3.534,-17.742,2.883,.993],
  ['graphic',-3.576,-19.697,2.719,.752],
  ['school',-3.576,-21.629,2.719,.743],
  ['animal',2.518,-18.263,1.419,2.161],
  ['gifts',4.582,-18.584,.756,3.004],
  ['table',1.879,-21.528,2.899,1.569],
  ['picture',4.582,-21.701,.749,1.939]
 ]
}
export const yoga={
 name:'COREPOWER',building:3,lo:196.47,hi:201.2,depth:26.61,step:[11.959,4.204,0],offset:0,opening:1.876,recess:.824,
 pieces:[
  ['practice',-2.054,-1.899,.578,2.927],
  ['display',1.734,-.649,1.122,.719],
  ['check',1.069,-3.303,2.517,1.276],
  ['towels',1.041,-4.296,2.578,.646],
  ['locker',-2.082,-6.686,.531,5.642],
  ['change',1.505,-7.645,1.662,5.644],
  ['seat',-2.091,-10.737,.491,2.017],
  ['a',-1.35,-11.969,1.944,.138],['b',1.723,-11.969,1.223,.138],
  ['props',-4.842,-12.221,2.928,.498],['blocks',-6.223,-13.567,.599,1.547],
  ['speaker',1.966,-26.206,.651,.698]
 ]
}
export const lagree={
 name:'LAGREE',building:4,lo:194.4,hi:202.5,depth:13.739,offset:-.652,opening:1.858,recess:.718,
 pieces:[
  ['shoes',-3.764,-1.932,.547,3.328],
  ['tonic',-2.385,-.455,1.307,.557],
  ['desk',2.238,-2.672,3.423,1.445],
  ['socks',3.759,-.676,.496,1.267],
  ['weights',-3.684,-13.098,.611,1.078],
  ['bands',3.681,-13.07,.611,1.082],
  ['left',-2.228,-8.722,3.185,7.078],['right',2.228,-8.722,3.185,7.078]
 ]
}
export const chase={
 name:'CHASE',tile:true,building:2,wall:1,lo:89.9,hi:99.1,depth:13.286,offset:0,opening:1.876,recess:.626,
 pieces:[
  ['cash',3.806,-2.376,1.592,4.792],['jamb',2.062,-.335,1.614,.654],
  ['screen',-2.883,-.333,3.296,.667],['planter',-4.112,-1.135,.807,.813],
  ['welcome',-2.479,-3.444,2.173,1.687],
  ['suite',3.069,-9.048,3.041,8.479],['planter',2.766,-4.218,.742,.878],
  ['lounge',-3.76,-7.616,1.702,4.718],
  ['partition',-1.52,-11.91,6.132,2.736],
  ['slips',.994,-7.538,1.109,2.219]
 ]
}
// The outer showroom on the Hummingbird Way corner. The public
// directory puts CVS behind this bay, nearly level with Lagree's return.
export const kohler={
 name:'KOHLER',building:4,lo:202.5,hi:223.82,depth:16.388,offset:-1.44976,
 opening:1.872,recess:.764,tile:true,terrazzo:true,pieces:[
  ['soak',-8.351,-1.272,4.141,1.775],
  ['powder',-4.425,-1.163,2.324,1.689],
  ['brass',1.547,-1.202,2.694,1.78],
  ['oval',5.138,-1.234,3.148,1.803],
  ['tile',8.84,-1.175,3.344,1.817],
  ['wall',-10.066,-8.676,1.192,12.221],
  ['wall',10.066,-8.676,1.192,12.221],
  ['sink',-6.962,-5.496,1.492,3.978],
  ['taps',-3.878,-5.674,1.237,4.122],
  ['oak',1.467,-5.71,2.571,4.369],
  ['bath',5.874,-5.111,3.696,3.054],
  ['mix',5.874,-8.394,3.635,1.452],
  ['table',-4.133,-11.079,5.749,2.663],
  ['kitchen',-3.738,-15.333,6.639,2.112],
  ['sample',2.268,-11.231,3.13,1.385],
  ['soak',6.594,-11.231,3.211,1.691],
  ['wet',5.079,-15.02,10.942,2.739],
  ['vanity',-8.954,-15.56,3.414,1.661],
  ['tile rack',-8.264,-9.131,2.407,1.019]
 ]
}
// Suite 57 runs along the diagonal Valley Way arcade. The gap between
// the two classroom windows lines up with the aisle between worktables.
export const sur={
 name:'Sur La Table',building:2,lo:counter50,hi:howie.lo,depth:20.938,offset:0,
 opening:1.847,recess:.771,tile:true,terrazzo:true,pieces:[
  ['pots',-7.341,-1.041,3.127,1.243],['spoons',-3.127,-1.107,2.577,1.279],
  ['oven',3.028,-1.152,2.819,1.43],['dinner',6.978,-1.051,3.818,1.253],
  ['cookware',-9.178,-6.883,.891,8.867],['copper',-5.983,-5.193,2.391,3.127],
  ['cutlery',-2.587,-5.448,1.747,3.496],
  ['bakers',-6.524,-9.62,3.213,1.466],['ceramics',-2.624,-9.608,1.919,1.461],
  ['supper',2.714,-5.371,1.836,3.946],['register',6.177,-5.366,1.223,4.678],
  ['wrap',9.19,-6.284,.86,7.843],['enamel',2.666,-9.783,2.234,1.511],
  ['herbs',6.245,-9.742,2.058,1.526],
  ['glass',-6.395,-12.127,6.41,.556],['glass',1.327,-12.127,5.165,.556],
  ['partition',3.326,-16.61,1.157,8.366],
  ['sink',-9.131,-16.43,.981,7.811],['oven wall',-2.849,-20.479,11.721,.977],
  ['lesson',-5.662,-16.322,3.311,1.556],['lesson',-.643,-16.322,3.311,1.556],
  ['china',9.181,-15.856,.857,9.797],
  ['machines',6.357,-15.071,1.626,4.889],['espresso',6.566,-20.364,5.932,1.327]
 ]
}
// B2009 sits between Howie’s and the side windows at Gott’s. The last
// two metres of the public room turn into the service bay.
export const paperSource={
 name:'PAPER SOURCE',building:2,lo:34.46,hi:47.83,depth:21.97,step:[19.524,.81,-2.07],
 offset:0,opening:1.91,recess:.774,pieces:[
  ['paper flowers',-3.929,-.812,4.486,1.175],['stars',3.91,-.844,4.331,1.204],
  ['stationery',-6.331,-5.82,.715,8.054],['wall cards',6.312,-6.714,.731,9.918],
  ['window books',-3.401,-4.178,1.337,2.625],
  ['feature',0,-4.336,2.098,1.975],
  ['counter',3.697,-4.401,1.009,3.893],
  ['register end',4.45,-5.949,1.386,.799],
  ['postcards',-3.26,-8.391,1.204,2.729],
  ['island',.031,-8.374,2.241,2.539],
  ['occasions',3.363,-8.575,1.283,2.758],
  ['fine paper',-6.295,-14.574,.768,8.927],
  ['ribbons',6.285,-15.596,.805,6.575],
  ['ribbons',-3.26,-13.361,1.158,3.415],
  ['gift wrap',.044,-13.271,1.126,3.215],
  ['desk sets',3.363,-13.348,1.327,3.343],
  ['returns',5.441,-19.127,1.847,.733],
  ['wrapping table',-2.881,-17.651,4.428,1.474],
  ['work',2.998,-17.558,1.409,2.216],
  ['paper',-6.89,-20.756,1.206,2.429],
  ['invites',-1.021,-21.651,10.267,.645],
  ['consult',-2.919,-19.965,1.124,.59],['consult',1.707,-19.945,1.184,.587]
 ]
}
export const suites=[poke,greenRow,cookie,frameShop,cardVault,rowan,briggs,parcel,booksInc,yoga,lagree,chase,kohler,sur,paperSource,gotts,wildseed,boichik,manresa,stanfordShop,jamba,asianBox,...cornerSuites,...valleySuites]
export const suiteByName=new Map(suites.map(s=>[s.name,s]))
// Horizontal shop rows use local eastings, including those running back
// toward El Camino. The other rows use distance from the corner. Traverse
// every cut in wall order, as seen in a clockwise walk around the block.
const frontage=s=>s.wall??(s.building===4?9:0)
export const suiteCenter=s=>(s.lo+s.hi)/2
export function onWall(k,i){
 const e=edge(villageWalls[k],i)
 return suites.filter(s=>s.building===k&&frontage(s)===i).map(s=>{
  const a=e.dz!==0?s.lo:e.dx>0?s.lo-e.x:e.x-s.hi
  return {s,a,b:a+s.hi-s.lo}
 }).sort((u,v)=>u.a-v.a)
}
const doorways=new Map()
for(const s of suites){
 const k=s.building,i=frontage(s),e=edge(villageWalls[k],i)
 const {a,b}=onWall(k,i).find(q=>q.s===s)
 doorways.set(s,village(null,showFloor).sub(e.x,e.z,e.a).sub((a+b)/2,-(s.setback||0)))
}
export function suiteFront(b,s){
 const f=doorways.get(s)
 return new Frame(b,f.x,f.z,f.a,f.y)
}
// Distances from the front glazing, followed by left and right bounds
// in the storefront frame. The yoga room turns behind Douce France.
export function suiteBands(s){
 const a=(s.hi-s.lo)/2
 if(!s.step)return [[0,s.depth,-a,a]]
 const [z,l,r]=s.step
 return [[0,z,-a,a],[z,s.depth,-a-l,a+r]]
}
function perimeter(s,mid){
 const bands=suiteBands(s)
 const left=[],right=[]
 for(const [z,d,a,b]of bands){
  left.push([mid+a+.01,-z],[mid+a+.01,-d])
  right.push([mid+b-.01,-z],[mid+b-.01,-d])
 }
 return left.concat(right.reverse())
}
export function suiteGrid(s){
 const f=doorways.get(s),{x,z}=f.sub(s.offset,1.499)
 const [_,l=0,r=0]=s.step||[],left=s===gotts?s.lo-bend:Math.max(0,l),right=Math.max(0,r)
 const h=(s.hi-s.lo+left+right)*.5,mid=f.sub((right-left)/2,(1.499-s.depth)/2)
 const size=(d,v)=>Math.ceil((Math.abs(d)*h+Math.abs(v)*(s.depth+1.499)/2)*8)+4
 const u=size(f.u,f.v),v=size(f.v,f.u)
 const col=u+Math.round((x-mid.x)*8),row=v+Math.round((z-mid.z)*8)
 return [x-col/8,z-row/8,2*u+1,2*v+1,col,row]
}
export function withinSuite(s,x,z){
 const f=doorways.get(s),u=x-f.x,v=z-f.z
 const t=u*f.v-v*f.u
 if(t<=0||t>=s.depth)return false
 const along=u*f.u+v*f.v,a=(s.hi-s.lo)/2
 if(s===gotts)return along+middle>leftLimit(face-t)&&along<a
 if(s.step&&t>=s.step[0])return along> -a-s.step[1]&&along<a+s.step[2]
 return Math.abs(along)<a
}
export function shopWalls(g,k){
 const outline=villageWalls[k],p=[]
 for(let i=0;i<outline.length/2;i++){
  const e=edge(outline,i),q=new Frame(null,e.x,e.z,e.a)
  if(k!==2||i!==1)p.push(e.x,e.z)
  // Leave a slim partition between adjoining suites. Coincident return
  // edges would cancel in a point-in-polygon test.
  for(const {s,a,b} of onWall(k,i)){
   if(s===gotts){
    // One room crosses the old corner. Walk from the last reveal at
    // Paper Source to its rear wall and return at the side of Chase.
    p.push(...screenLine)
    const side=village(null)
    const q=side.sub(bend,flank(bend),Math.atan2(face-flank(bend),join-bend))
    const length=Math.hypot(face-flank(bend),join-bend)
    g.rect(q,length/2,-.051,length+.086,.195,.052)
   }else for(const [u,t] of perimeter(s,(a+b)/2)){
    const [x,,z]=q.p(u,0,t)
    p.push(x,z)
   }
   const f=doorways.get(s),h=(b-a)/2
   // Both single leaves at Asian Box lead to the same room. A run
   // between two doors needs its own sill instead of a full-width bar.
   const doors=s.extraDoors?[s,...s.extraDoors].sort((a,b)=>a.offset-b.offset):[s]
   let start=s===gotts?join-middle:-h
   function wall(end){
    if(end>start)g.rect(f,(start+end)*.5,-.092,end-start,.318,.033)
   }
   for(const door of doors){
    const {offset:x,recess:d,opening:w,hinge}=door
    wall(x-w*.5)
    for(const side of [-1,1])g.rect(f,x+side*w*.5,-d*.5,.14,d+.054,.045)
    swing(f.sub(x,-d),0,g,w,0,0,0,hinge)
    start=x+w*.5
   }
   wall(h)
   for(let [,x,z,w,d]of s.pieces)g.rect(f,x,z,w,d,.047)
  }
 }
 g.poly(villagePolygon(p),.106)
}
