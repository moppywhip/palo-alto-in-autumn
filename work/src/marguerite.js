// Marguerite stops and route directions from Stanford's public GTFS.
// The two runs are shortened for play. Both enter from Palm Drive,
// stop on University Circle and use the north arm on the return.
import {circleAxis} from './stationCircle.js'
import {stations} from './palmDrive.js'
import {asphalt,inset,rev,cut} from './macArthurPaving.js'
import {drawCoach} from './macArthurCoaches.js'
import {min,max,abs,atan2,sin,cos,hypot,mix,smooth,clamp,floor} from './palette.js'
import {Batch} from './mesh.js'

export const shuttleKeys=[86,87]
export const coachKey=k=>k===86||k===87
export function shuttleMesh(k,l){
 const b=new Batch()
 drawCoach(b,l,4+k-86)
 return b
}
const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
const lane=(k,d)=>inset(stations.map(row=>[row[0],row[k]]),d)
const crossing=lane(5,([x])=>-1.887+.129*smooth(-450,-462,x)).filter(([x])=>x< -354)
const depart=rev(lane(2,([x])=>1.946-.336*smooth(-416,-446,x))).filter(([x])=>x< -356).map(([x,z])=>[x,z+2.12*smooth(12,1,abs(x+417.2))])
const circle=inset(circleAxis,([x,z])=>{
 const southern=2.411+3.13*smooth(-313,-289,x)*smooth(-258,-284,x)
 return mix(southern,3.56-1.309*smooth(-16,-27,z),smooth(-263,-238,x))
})
const arc=[
 ...crossing,[-349.334,13.938],[-344.441,11.412],[-338.215,10.449],[-334.023,11.297],
 [-331.594,14.142],[-330.077,18.921],[-328.638,23.547],[-326.274,27.425],
 ...circle.filter(([x,z])=>x> -325).slice(0,-1),
 [-245.604,-29.977],[-248.061,-31.972],[-252.615,-33.463],[-258.011,-35.266],[-263.726,-36.442],
 [-269.77,-37.275],[-276.652,-38.357],[-290.109,-38.817],[-302.091,-38.114],[-310.698,-36.65],[-317.272,-33.462],
 [-322.642,-29.027],[-325.055,-24.17],[-327.068,-18.927],[-327.344,-13.614],
 [-328.883,-8.099],[-331.698,-4.266],[-335.191,-1.883],[-339.415,-.371],
 [-345.226,.513],[-350.397,2.219],[-354,3.144],
 ...depart
]
// Fit a rolling curve through the lane centres. Parameterize by metres,
// including through the two tight turns where raw GTFS skips a corner.
function table(points){
 const axis=[0]
 for(let i=1;i<points.length;i++)axis.push(axis[i-1]+dist(points[i-1],points[i]))
 const length=axis.at(-1)
 const at=s=>{
  let a=0,b=axis.length-1
  while(b-a>1){
   let j=(a+b)>>1
   if(axis[j]<=s)a=j;else b=j
  }
  return cut(points[a],points[b],(s-axis[a])/(axis[b]-axis[a]))
 }
 return {at,length}
}
function path(points){
 const shape=table(points)
 const p=[]
 for(let i=0;i<=shape.length;i+=.44){
  let x=0,z=0,w=0
  for(let j=-10;j<=10;j++){
   const m=11-abs(j),[u,v]=shape.at(i+.463*j)
   x+=u*m;z+=v*m;w+=m
  }
  p.push([x/w,z/w])
 }
 const {at,length}=table(p)
 const nearest=(x,z)=>{
  let d=Infinity,s=0
  for(let i=0;i<length;i+=.25){
   let [u,v]=at(i),a=(x-u)**2+(z-v)**2
   if(a<d){s=i;d=a}
  }
  const end=s+.26
  for(let u=s-.251;u<end;u+=.006){
   let [X,Z]=at(u),g=(x-X)**2+(z-Z)**2
   if(g<d){d=g;s=u}
  }
  return s
 }
 function pose(s){
  const [x,z]=at(s),[X,Z]=at(s+3.24),[Y,W]=at(s-2.89)
  const a=atan2(Z-W,X-Y)
  const steer=clamp(atan2((x-Y)*(Z-z)-(z-W)*(X-x),(x-Y)*(X-x)+(z-W)*(Z-z))*2,-.633,.633)
  return {x,z,a,steer,U:cos(a),V:sin(a)}
 }
 return {pose,at,length,nearest}
}
export const shuttlePath=path(arc)
export const shuttleStops=[shuttlePath.nearest(-237.497,-16.144),shuttlePath.nearest(-283.424,41.711)]


const {length,at,pose,nearest}=shuttlePath
// Limit lines refer to the front bumper, including its folded rack.
export const shuttleLights=[
 [nearest(-420.79,36.12)-6.088,true],
 [nearest(-343.837,11.57)-6.546,true],
 [nearest(-327.509,-13.913)-6.209,false],
 [nearest(-405.625,14.66)-6.5,true]
]
// Limit lateral acceleration through turns. The backwards pass starts
// braking ahead of a bend, so there is no speed discontinuity on entry.
const limit=new Float32Array(Math.ceil(length)+1)
for(let i=limit.length-1;i>=0;i--){
 const angle=abs(pose(i).steer)
 const zone=i<278||i>849?10.63:i<401||i>=734?8.37:5.114
 const corner=Math.sqrt(1.362*6.13/max(.001,angle))
 limit[i]=min(zone,corner,Math.sqrt(2.655+(limit[i+1]||11)**2))
}
function trip(route,s,delay=0){
 return {route,s,v:s===shuttleStops[route]||delay?0:limit[floor(s)],hold:delay,
  atStop:s===shuttleStops[route],done:s>=shuttleStops[route],odometer:0,door:0,tilt:0}
}
export function shuttleFleet(){
 const first=trip(0,shuttleStops[0])
 first.standing=4;first.door=1
 return [first,trip(1,278),trip(0,834),trip(1,8,42)]
}
// Predict where a person is crossing relative to the swept body.
// A person standing on the loading platform can watch the bus leave.
function distanceToCrossing(bus,x,z,vx,vz){
 const {s,v}=bus
 const [X,Z]=at(s)
 if(abs(X-x)>55||abs(Z-z)>55)return Infinity
 const {U,V}=pose(s),dx=x-X,dz=z-Z
 const near=dx*U+dz*V,offset=dz*U-dx*V
 if(near< -6.3||near<6.13&&abs(offset)<1.38)return Infinity
 const reach=max(14,v*v*.38+10)
 let gap=Infinity
 for(let d=0;d<reach;d+=1.24){
  const p=pose(s+d)
  const ahead=(x-p.x)*p.U+(z-p.z)*p.V
  const r=(z-p.z)*p.U-(x-p.x)*p.V
  if(ahead>7.92||ahead< -4.98)continue
  const t=clamp(d/max(2.3,v),.19,1.775)
  let crossed=r+t*(vz*p.U-vx*p.V)
  if(abs(r)<1.668||(abs(crossed)<1.868||crossed*r<0)&&abs(r)<2.7+t*6.82&&r*(vz*p.U-vx*p.V)<-.09){
   gap=min(gap,max(0,d+ahead-7.81+min(0,t*(vx*p.U+vz*p.V))))
  }
 }
 return gap
}
export function driveShuttles(vehicles,signal,dt,time,x,z,vx,vz){
 for(let bus of vehicles){
  if(bus.hold>0){bus.hold-=dt;continue}
  const {s,v,route}=bus
  const stop=shuttleStops[route]
  let space=bus.done?Infinity:stop-s
  if(bus.atStop){
   bus.standing+=dt
   const dwell=route?14.83:18.77
   bus.door=smooth(.56,1.49,bus.standing)*smooth(dwell-.48,dwell-1.628,bus.standing)
   if(bus.standing<dwell)space=0
   else bus.atStop=false
  }
  for(let [mark,along]of shuttleLights){
   const ahead=mark-s
   if(ahead<-.031||ahead>56)continue
   const phase=signal(time,along)
   if(!phase||phase===1&&ahead>v*1.14)space=min(space,ahead)
  }
  for(let other of vehicles)if(other!==bus){
   const ahead=(other.s-s+length)%length
   if(ahead<59)space=min(space,ahead-15.36)
  }
  space=max(0,min(space,distanceToCrossing(bus,x,z,vx,vz)))
  const i=floor(s)
  const target=min(mix(limit[i],limit[i+1],s-i),Math.sqrt(2.816*space))
  bus.v=clamp(target,v-3.294*dt,v+1.148*dt)
  const move=min(space,dt*(bus.v+v)*.5)
  bus.s+=move
  bus.odometer+=move
  if(space<.005)bus.v=0
  if(!bus.done&&bus.s>=stop-.015){
   bus.atStop=true;bus.standing=0;bus.done=true;bus.s=stop;bus.v=0
  }
  const acc=dt?clamp((bus.v-v)/dt,-3.226,1.31):0
  bus.tilt=mix(bus.tilt,.0033*acc,1-Math.exp(-dt*5.39))
  bus.braking=acc<-.3||bus.v<.36
  if(bus.s>length-7)Object.assign(bus,trip(route,8,route?36.62:32.17))
 }
}
export function drawShuttles(life,px,pz,below){
 for(const bus of life.shuttles){
  if(bus.hold>0)continue
  const {x,z,a,U,V,steer}=pose(bus.s)
  const dx=px-x,dz=pz-z
  if(abs(dx)>213||abs(dz)>213)continue
  const pad=bus.overlap?.442:.188
  bus.overlap=!below&&abs(dx*U+dz*V)<5.852+pad&&abs(dz*U-dx*V)<1.41+pad
  if(bus.overlap)continue
  if(abs(dx)<12&&abs(dz)<12)life.nearby.push({x,z,y:asphalt,U,V,L:6.178,W:1.675,lower:false})
  const bank=clamp(steer*bus.v*bus.v*.00131,-.017,.017)
  life.push(shuttleKeys[bus.route],x,asphalt,z,a,0xffffff,1,2,0,bus.braking?1+bus.door:0,
    bus.v,bus.odometer,steer,1.038,bus.tilt,bank)
 }
}
