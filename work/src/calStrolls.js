// The weekend promenade. The longer route is for individual shoppers,
// including the narrow sidewalk between the street tables and the shops.
// Pairs keep to the broader car-free blocks, clear of the access gates.
import {stationCircuit} from './caltrainStrolls.js'
import {campusGroup} from './campusLife.js'
import {ash} from './calAshPlan.js'
import {sin,cos,hypot,min,max,abs,smooth} from './palette.js'

const west=[
 // Wrap around the tapered end of the flower bed at the west entrance.
 [-138.42,2.93],[-134.72,2.49],[-125.47,2.24],[-117.43,2.43],
 // Kali occupies the south lane. Stay between its deck and Jin Sho.
 [-109.48,.592],[-105.29,.582],[-100.09,.591],[-97.228,.637],[-95.039,1.177],
 [-88.34,2.71],[-77.38,2.38],[-65.57,2.41],[-56.62,2.03],[-47.32,2.13],[-37.16,1.84],
 // Walk along the red pickets and the two lines of dining tables.
 [-32.96,.563],[-26.17,.54],[-17.38,.531],[-14.563,.303],[-13.487,-1.444],[-14.677,-3.116],[-19.81,-3.482],
 [-32.42,-3.68],[-45.49,-3.37],[-58.83,-3.69],[-68.17,-2.98],[-75.52,-3.24],[-90.226,-3.087],[-95.816,-3.153],[-97.56,-3.315],
 [-99.72,-3.412],[-108.37,-3.417],[-120.72,-3.55],[-132.24,-2.64],[-138.52,-2.38],
 [-141.23,-1.79],[-142.56,-.18],[-141.65,1.99]
]
const east=[
 [16.73,2.08],[24.76,2.53],[33.84,2.73],[37.31,1.89],[40.37,-.97],
 // Pass the long tent and cross back before the planted island.
 [42.77,-1.286],[56.87,-1.286],[59.13,-.55],[61.52,1.98],[67.37,2.36],
 [77.38,2.69],[90.23,2.02],[98.93,1.89],[101.35,.74],[101.91,-1.46],
 [101.14,-3.23],[98.25,-4.23],[90.87,-4.85],[79.31,-4.87],[68.43,-4.14],
 [64.31,-3.83],[60.78,-3.51],[58.07,-2.87],[54.57,-2.89],[47.83,-3.46],
 [38.35,-2.99],[27.45,-3.47],[18.48,-3.54],[15.43,-2.91],[13.66,-1.06],[14.17,.94]
]
const windows=[
 // North side, over the continuous walk at Ash and the north bar at Birch.
 [-54.075,-9.39],[-54.075,-11.31],[-51.72,-11.17],[-48.55,-11.08],[-44.55,-11.82],
 [-33.01,-12.81],[-30.18,-12.73],[-23.72,-11.82],
 [-16.47,-11.73],[-12.73,-10.13],[-7.54,-10.09],[-2.94,-11.48],[5.18,-12.03],[15.27,-12.19],
 [31.53,-12.34],[33.32,-12.62],[46.71,-12.29],[65.76,-11.89],[73.16,-12.17],[76.53,-11.66],
 [78.71,-12.33],[85.91,-12.32],[87.29,-11.78],[89.52,-12.15],[102.69,-12.32],
 [104.63,-12.07],[122.69,-12.07],[140.44,-12.37],[144.59,-12.45],[147.87,-12.16],[153,-12.33],[155.51,-11.85],
 [158.14,-11.84],[160.23,-10.56],[163.21,-10.94],[165,-11.51],[171.28,-11.3],
 // Meet the station walk at the Mayfield crossing.
 [175.62,-11.26],[177.68,-10.31],[177.84,-8.52],[177.84,8.97],[176.91,10.94],
 [174.12,10.24],[171.59,11.31],[163.02,10.62],[161.42,10.62],[159,11.44],[156.33,11.61],[153,12.11],[138,12.09],
 [125.24,11.82],[121.31,11.02],[101.11,11.02],[99.67,12.01],[96.36,12.69],[94.63,12.85],[93.22,13.67],[92.44,13.63],[91.47,12.83],
 [89.79,12.27],[79.93,12.19],[76.66,10.45],[71.39,10.44],[63.04,10.15],[61.34,12.32],
 // South bar at Ash. Follow the brick crossing at Mini Cat Town.
 [45.71,12.27],[22.34,12.11],[11.52,12.18],[8.74,10.72],[-9.51,10.72],
 [-14.39,9.72],[-18.53,10.67],[-24.19,10.75],[-25.96,10.77],[-31.22,11.24],
 [-32.65,11.77],[-37.54,11.4],[-44.66,11.53],[-46.87,11.27],[-49.76,11.32],[-52.51,11.79],
 [-54.075,11.22],[-54.075,8.81]
]

// Use a centred tangent to keep the outer walker moving smoothly
// through a turn. Record the distance along this side of the curve.
function beside({count,pos:line},side){
 const pos=new Float32Array(line.length),meter=new Float64Array(count+1)
 for(let i=0;i<count;i++){
  const k=3*i,b=3*((i+count-3)%count),d=3*((i+3)%count)
  const u=line[d]-line[b],v=line[d+2]-line[b+2],s=side/hypot(u,v)
  pos[k]=line[k]-s*v;pos[k+1]=line[k+1];pos[k+2]=line[k+2]+s*u
 }
 for(let i=0;i<count;i++){
  const k=3*i,d=(k+3)%pos.length
  meter[i+1]=meter[i]+hypot(pos[d]-pos[k],pos[d+2]-pos[k+2])
 }
 return {pos,meter}
}
function companions(lane,stops,width){
 const inner=width&&beside(lane,-width),outer=width&&beside(lane,width)
 let i=0
 // Negative fractions mark pairs. Offset partners by part of a stride
 // so they can turn to each other without walking in lockstep.
 for(const p of stops){
  const a=lane.people[i++]
  a.stroll=true
  a.off=Math.abs(p)*lane.period
  if(p>=0)continue
  const b=lane.people[i++],offset=.713*a.phase+.42*b.phase
  b.stroll=true
  b.off=a.off+.174*sin(offset)
  a.walkline=inner;b.walkline=outer
  const rate=1/(8.65+1.84*cos(offset)),split=.498+.113*sin(a.phase)
  const pitch=.87*(b.s-a.s)
  a.pair={other:b.index,angle:.469,pitch,offset,rate,split,reply:false}
  b.pair={other:a.index,angle:-.417,pitch:-pitch,offset,rate,split,reply:true}
 }
}
export function avenueWalks(crowd){
 const g=crowd.nav
 const routes=[
  stationCircuit(g,west,18,1.248,'El Camino to Ash'),
  stationCircuit(g,east,12,1.184,'Ash to Birch'),
  stationCircuit(g,windows,15,1.371,'Shops and Mayfield')
 ]
 const lanes=campusGroup({sequence:54600,design:crowd.design},routes,348551)
 companions(lanes[0],[-.047,.112,.158,-.249,.348,-.412,-.533,.682,-.751,.789,.882,-.937],.464)
 companions(lanes[1],[.017,-.128,.318,-.411,.553,-.669,.748,-.914],.408)
 companions(lanes[2],[.018,.089,.139,.199,.283,.329,.407,.479,.55,.601,.663,.757,.814,.895,.957])
 // Discard roads only if they cannot reach any viewpoint in the
 // district. Match the regular crowd's half-span and crossing radius.
 const [a,,b]=lanes
 const near=(x,z,r=0)=>x>=a.left-r&&x<=b.right+r&&z>=b.top-r&&z<=a.bottom+r
 const ways=crowd.ways.filter(({path:{f}})=>near(f.x,f.z,116+f.len*.5))
 const crossings=crowd.crossings.filter(p=>near(p.x,p.z,129))
 // Side-by-side and opposing lanes are separated by construction.
 // Solve distant interactions where two different circuits can meet.
 const f=ash(null)
 function junction(x,z){
  const u=(x-f.x)*f.u+(z-f.z)*f.v
  return Math.abs(u+54.075)<6.7||Math.abs(u-178.34)<7.8
 }
 return {lanes,near,ways,crossings,junction}
}

// Keep left/right order when a visitor stands in the path of a pair.
// Both pass on the open side at a table edge. Out in the promenade
// they can also part around the visitor and rejoin on the other side.
export function passTogether(nav,nearby,px,pz,time,frame){
 for(let i=1;i<nearby.length;i++){
  const a=nearby[i-1],b=nearby[i]
  if(!a.a.walkline||a.a.pair.other!==b.a.index)continue
  const dx=(a.x+b.x)*.5-px,dz=(a.z+b.z)*.5-pz
  if(abs(dx)>4.6||abs(dz)>4.6)continue
  const x=cos(a.yaw)+cos(b.yaw),z=sin(a.yaw)+sin(b.yaw),h=hypot(x,z)
  if(h<1.6)continue
  const u=x/h,v=z/h,d=abs(dx*u+dz*v),gap=dz*u-dx*v
  if(d>3.9||abs(gap)>1.54)continue
  const left=(a.z-pz)*u-(a.x-px)*v,right=(b.z-pz)*u-(b.x-px)*v
  const actor=a.a,same=actor.routeFrame===frame-1&&time>=actor.priorTime&&time-actor.priorTime<.18
  let side=actor.routeSide
  if(!same){
   const blocked=s=>nav.occupied(px-v*s,pz+u*s,.362)||nav.inside(px-v*s,pz+u*s)
   side=left>.17?1:right<-.17?-1:0
   if(blocked(-.81))side=1
   else if(blocked(.81))side=-1
  }
  actor.routeSide=side;actor.routeFrame=frame
  const f=smooth(3.9,.93,d)
  a.sidestep=f*(side===1?max(0,.79-left):min(0,(side===-1?-1.544:-.79)-left))
  b.sidestep=f*(side===-1?min(0,-.79-right):max(0,(side===1?1.544:.79)-right))
 }
}
