// The bus loop on the northwest side of the station. Most of this
// island has a sawtooth edge. Survey it independently from the canopy
// line so each open passenger door faces the actual curb along the bay.
import {Frame,segment,up} from './mesh.js'
import {M,pi,sin,cos,abs,rng,clamp} from './palette.js'
import {poleLight,signboard,curbNotice} from './macArthurStreet.js'
import {lotMouth,busEnd} from './macArthurDrive.js'
import {arc,curve,cut,surf,curb,inset,rev,paint,slabJoints,grate,warning,
 walk,concrete,cream,top,paintY} from './macArthurPaving.js'
import {coaches} from './macArthurCoaches.js'
import {shelterGrounds} from './macArthurCanopy.js'
import {stopGrounds} from './macArthurStops.js'
const west=[
 ...curve(lotMouth[3],[-263.862,-130.934],[-267.694,-133.943],[-267.614,-143.232]),
 [-267.585,-145.032],[-267.573,-153.958],[-267.534,-175.723],
 [-267.569,-189.086],[-267.472,-195.125],[-268.068,-200.684],
 [-268.131,-208.301],[-268.16,-209.918],[-268.18,-214.294],[-268.212,-215.75],
 [-268.406,-226.14],[-268.264,-231.43],[-268.125,-236.851],[-267.968,-242.561],[-267.471,-248.84]
]
const turn=[
 ...curve(west.at(-1),[-265.848,-259.901],[-260.127,-264.122],[-250.531,-264.178],13),
 ...curve([-250.531,-264.178],[-238.088,-264.068],[-231.909,-256.951],[-231.628,-249.24],15).slice(1)
]
const east=[
 ...curve(busEnd,[-239.661,-128.935],[-236.263,-131.181],[-235.752,-136.234],9),
 [-235.631,-139.342],[-235.594,-141.541],[-235.59,-143.957],[-235.569,-145.49],
 ...curve([-235.53,-146.594],[-235.194,-151.517],[-231.654,-153.425],[-231.606,-158.998],7),
 [-231.59,-180.28],[-231.591,-201.242],[-231.579,-208.146],[-231.586,-209.461],[-231.606,-211.189],[-231.618,-211.964],
 [-231.651,-226.409],[-231.616,-243.294],turn.at(-1)
]
const road=[...west,...turn.slice(1),...rev(east).slice(1)]
// Looking down the island from the depot, bays 1-5 on the left,
// 6-10 on the right. Departures face in opposite directions.
const outbound=[
 [-257.212,-142.525],[-257.685,-144.771],[-258.823,-150.491],[-257.012,-163.254],
 [-258.788,-166.526],[-257.368,-187.338],
 [-258.881,-190.528],[-257.446,-210.868],
 [-258.697,-213.864],[-257.171,-230.101],[-258.931,-232.713],[-257.161,-247.056]
]
const inbound=[
 [-245.796,-142.635],[-245.693,-144.578],[-244.342,-160.801],
 [-246.189,-164.499],[-244.282,-184.576],
 [-246.101,-188.392],[-244.391,-208.164],[-244.537,-209.414],[-245.011,-211.376],
 [-246.033,-213.484],[-244.474,-226.906],
 [-246.022,-230.961],[-244.689,-245.056]
]
const head=curve(inbound[0],[-245.778,-134.481],[-257.216,-134.337],outbound[0],20)
const back=curve(outbound.at(-1),[-255.696,-255.447],[-243.722,-254.704],inbound.at(-1),18)
const island=[...outbound,...back.slice(1),...rev(inbound).slice(1),...head.slice(1,-1)]
const eastWalk=[...east,[-229.72,-249.24],[-229.824,-212.022],[-225.4,-211.98],
 [-225.4,-208.469],[-229.795,-208.448],[-229.752,-157.812],
 [-232.58,-147.074],[-225.4,-147.03],[-225.4,-144],[-235,-144],[-235,-126.821]]
const westWalk=inset(west,-1.706).map(([x,z],i)=>i?[x,z]:[-264.844,-127.167])
const busPalms=[
 [-253.613,-178.577,12.91,3.57],[-249.435,-178.553,12.725,3.487],
 [-253.61,-209.015,13.118,3.701],[-249.4,-209.01,12.871,3.522],
 [-251.433,-247.377,13.41,3.651],[-241.388,-266.493,12.875,3.476]
]
export function terminalSurvey(data){
 if(data.patc)return
 data.patc=true
 // One OSM point denotes the terminal as a whole. Its default stop
 // pole would cut the centre aisle. Use the individual boarding posts.
 data.features.bus_stop=data.features.bus_stop.filter(([x,z])=>x!==-251.6||z!==-197.9)
 for(let p of data.features.bicycle_parking)if(p[0]===-265.7&&p[1]===-216.1){
  p[0]=-269.349
  p[1]=-217.522
 }
 surf(data,6,road,island)
 surf(data,2,island)
 surf(data,2,eastWalk)
 surf(data,2,[...west,...rev(westWalk)])
 // Remove inaccurate broadleaf inferences at the two transverse aisles.
 // The northern fan palm is in the outer verge, beyond the turning pad.
 data.t=data.t.filter(([x,z])=>!(x> -256&&x< -247&&z< -176&&z> -249||x===-241.5&&z===-266.5))
 for(const t of data.t){
  const [x,z]=t
  if(x===-234&&z===-222)t[0]=-229.119
  if(x===-233&&z===-163.5)t[0]=-229.116
  if(x===-228.7&&z===-211.6)t[1]=-214.691
  if(x===-230.75&&z===-229.75)t[0]=-229.088
  if(x===-267.25&&z===-198.75)t[0]=-269.766
  if(x===-268&&(z===-153||z===-170))t[0]=-269.929
  if(x===-268.5&&z===-255)t[0]=-269.347
 }
 for(const [x,z,h,r] of busPalms)data.t.push([x,z,7,h,r,.428,3,0,[7,0,0,0,0,0,0],'Washingtonia robusta'])
}
function joints(b,t,r){
 for(let i=1;i<t.length;i++){
  const [x,z]=t[i-1],[X,Z]=t[i]
  let N=Math.round(abs(z-Z)/2.81)
  if(N<1)continue
  for(let j=1;j<=N;j++){
   const [a,c]=cut(t[i-1],t[i],j/N)
   paint(b,[[a+.099*r,c],[-251.521,c]],0x999283,.021,.143,M.MATTE)
  }
 }
}
const bars=[
 // Transverse concrete bands in the asphalt line up with the walkway.
 [[-252.403,-136.5],[-253.133,-125.428],3.141],
 [[-248.421,-137.368],[-241.483,-127.625],1.184],
 [[-246.813,-139.843],[-235.88,-135.559],1.219],
 [[-245.657,-144.141],[-235.71,-144.372],1.198],
 [[-257.649,-144.139],[-267.64,-144.382],1.253],
 [[-256.355,-138.899],[-265.762,-130.613],1.278]
]
function pavement(b,_,l){
 const q=new Frame(b)
 const low=([x,z])=>z> -146.081||abs(z+210.276)<2.06||abs(z+212.119)<2.6?.151:top
 curb(b,island,concrete,.183,low,.085,false)
 curb(b,road,concrete,.151,([x,z])=>abs(z+144.566)<2.36||abs(z+210.271)<2.319||z> -142?.152:top)
 for(let [a,c,d] of bars)paint(b,[a,c],0xc5b49a,d,.128,M.CONCRETE)
 paint(b,[[-253.31,-125.252],[-252.328,-136.264]],cream,.106,.133)
 // Paired tactile lines downstream of the existing platform ramps.
 paint(b,[[-251.546,-137.372],[-251.551,-145.593]],0xdcb451,.119,.149)
 paint(b,[[-251.563,-144.161],[-246.621,-144.161]],0xdcb451,.119,.15)
 for(let [x,z,a,w]of [[-251.49,-137.212,.02,2.16],[-246.364,-144.18,-1.466,1.799],
   [-235.109,-144.33,pi/2,1.839],[-244.997,-210.105,-1.33,1.74],[-231.045,-210.29,pi/2,1.611],
   [-258.123,-212.508,1.85,2.09],[-268.73,-212.073,-1.56,2.32]])warning(q.sub(x,z,a),l,w,.461)
 for(let z of [-209.759,-214.479]){
  paint(b,[[-268.063,z],[-258.77+(z+214.479)*.267,z+.127]],cream,.145)
 }
 for(let x=-244.034;x< -231.848;x+=.821)q.flat(x,.132,-210.285,.458,1.244,cream,M.WHITELINE)
 paint(b,[[-259.12,-233.088],[-268.169,-233.077]],0xddd5bc,.089)
 for(let [x,z,s]of [[-259.519,-245.099,1],[-244.281,-140.477,-1],[-245.586,-228.863,-1]]){
  paint(b,[[x,z-1.285],[x,z],[x+s*2.094,z]],cream,.212)
 }
 if(!l)return
 slabJoints(b,west,-1.644)
 slabJoints(b,east,1.639)
 joints(b,outbound,1)
 joints(b,inbound,-1)
 for(const x of [-254.788,-251.517,-248.151])paint(b,[[x,-145.008],[x,-246.721]],0x9a9387,.019,.144,M.MATTE)
 for(let side of [outbound,inbound]){
  const s=side===outbound?1:-1
  paint(b,inset(side,-s*.346),0x968b78,.027,.142,M.MATTE)
 }
 for(let [x,z] of [[-266.891,-140.711],[-267.724,-203.377],[-231.928,-183.291],[-231.956,-233.608]])grate(q.sub(x,z,pi/2),l)
}
const fixtures=[
 [poleLight,-269.257,-154.37,-pi/2],[poleLight,-269.411,-180.782,-pi/2],
 [poleLight,-268.914,-244.285,-pi/2],[poleLight,-229.537,-195.037,pi/2],
 [poleLight,-229.745,-234.618,pi/2],
 [curbNotice,-269.165,-177.629,.113],[curbNotice,-230.683,-179.306,-2.87],
 [curbNotice,-231.026,-225.031,-2.71]
]
export function terminalGrounds(world,insert){
 insert(-249.3,-195.5,pavement,null,74)
 signboard(world,insert,fixtures)
 shelterGrounds(world,insert)
 stopGrounds(world,insert)
 coaches(world,insert)
}

