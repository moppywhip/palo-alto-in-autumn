// Marguerite stops and route directions from Stanford's public GTFS.
// Campus runs share the Caltrain turning circle with the short station
// service in the portable map.
import {circleTurns,circleSpace} from './circleTraffic.js'
import {crosswalks,giveWay} from './shuttleCrossings.js'
import {connected} from './campusBoundary.js'
import {palmLoop,palmPoint} from './palmLine.js'
import {circleAxis} from './stationCircle.js'
import {stations} from './palmDrive.js'
import {asphalt,inset,rev,cut} from './macArthurPaving.js'
import {drawCoach} from './macArthurCoaches.js'
import {min,max,abs,atan2,sin,cos,hypot,mix,smooth,clamp,floor} from './palette.js'
import {Batch} from './mesh.js'

const returnSign=198
export const shuttleKeys=connected?[86,87,returnSign]:[86,87]
export const coachKey=k=>k===86||k===87||k===returnSign
export function shuttleMesh(k,l){
 const b=new Batch()
 if(k===returnSign)drawCoach(b,l,5,'P   CALTRAIN')
 else drawCoach(b,l,4+k-86)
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
function path(points,loop=false){
 const shape=table(loop?[...points,points[0]]:points)
 const along=(line,s)=>line.at(loop?s-line.length*floor(s/line.length):s)
 const p=[]
 for(let i=0;i<=shape.length;i+=.44){
  let x=0,z=0,w=0
  for(let j=-10;j<=10;j++){
   const m=11-abs(j),[u,v]=along(shape,i+.463*j)
   x+=u*m;z+=v*m;w+=m
  }
  p.push([x/w,z/w])
 }
 if(loop)p.push(p[0])
 const curve=table(p),length=curve.length
 const at=s=>along(curve,s)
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
export const palmLine=path([...arc,...palmLoop],true)
export const platformSouth=palmLine.nearest(-283.424,41.711)
export const campusOval=palmLine.nearest(...palmPoint(291.25,57.91))
export const shuttleStops=[shuttlePath.nearest(-237.497,-16.144),shuttlePath.nearest(-283.424,41.711)]


const {nearest}=shuttlePath
// Limit lines refer to the front bumper, including its folded rack.
export const shuttleLights=[
 [nearest(-420.79,36.12)-6.088,true],
 [nearest(-343.837,11.57)-6.546,true],
 [nearest(-327.509,-13.913)-6.209,false],
 [nearest(-405.625,14.66)-6.5,true]
]
const turns=circleTurns(shuttlePath,shuttleLights)
// The cap follows the front axle through curves. Work backwards from
// each bend for braking, wrapping through the survey seam on a loop.
function cruise(line,speed,loop){
 const n=Math.ceil(line.length),pace=new Float32Array(n+1)
 for(let i=0;i<=n;i++){
  const angle=abs(line.pose(i).steer)
  pace[i]=min(speed(i),Math.sqrt(1.362*6.13/max(.001,angle)))
 }
 for(let j=0;j<(loop?2:1);j++){
  if(loop)pace[n]=pace[0]
  for(let i=n-1;i>=0;i--)pace[i]=min(pace[i],Math.sqrt(2.655+pace[i+1]**2))
 }
 return pace
}
const stationSpeed=i=>i<278||i>849?10.63:i<401||i>=734?8.37:5.114
const local={line:shuttlePath,turns,pace:cruise(shuttlePath,stationSpeed,false),lights:shuttleLights}
function through(line,speed,marks,lights){
 return {line,turns,pace:cruise(line,speed,true),marks:marks.sort((a,b)=>a.at-b.at),lights}
}
const holdAt=(x,z,delay=1.486)=>({at:palmLine.nearest(...palmPoint(x,z))-6.218,delay})
const signalAt=(x,z,shift)=>[palmLine.nearest(...palmPoint(x,z))-6.371,true,shift]
const stationOffset=platformSouth-shuttleStops[1]
export const ovalRun=through(palmLine,i=>{
 if(i<1050)return stationSpeed(i)
 if(i<1934||i>2627)return 10.94
 if(i<2040||i>2502)return 6.376
 return i<2315||i>2418?5.143:4.25
},[
 {at:platformSouth,platform:1,delay:19.7},
 holdAt(532,-3.02),holdAt(482.3,-13.03,.83),holdAt(253,-19.7,1.14),
 {at:campusOval,platform:2,delay:19.7},
 holdAt(465.53,24.636,.92),holdAt(516.036,1.8)
],[
 ...shuttleLights.map(([s,a])=>[s+stationOffset,a]),
 signalAt(1289.54,-4.8,15.16),signalAt(890,-3.54,11.55),
 signalAt(858.4,2.37,11.55),signalAt(1259.2,3.34,15.16)
])

export function campusCrossings(lanes){
 ovalRun.crossings=crosswalks(palmLine,[
  [1195.4,'Palm Drive'],[2007.85,'Palm Drive'],
  [2264.42,'The Oval'],[2289.05,'The Oval'],
  [2550.32,'Palm Drive'],[3360.49,'Palm Drive']
 ],lanes)
}

// Profile samples are signed millimetres and cross slope in 1/10000.
// There is no road query on the rendering thread during a ride.
export function vehicleGrades(data){
 for(const [key,run] of [['P',ovalRun]]){
  const road=data[key]
  if(!road||abs(road.length-run.line.length)>.025||!road.profile?.length||road.profile.length%2)throw Error('Invalid shuttle profile '+key)
  run.profile=Int32Array.from(road.profile)
 }
}
function sample(run,s,field){
 const {profile:p,line:{length}}=run,n=p.length/2
 const t=(s-length*floor(s/length))*n/length,j=floor(t)
 return mix(p[j*2+field],p[(j+1)%n*2+field],t-j)
}
export function coachPose({run,s,v}){
 const pos=run.line.pose(s)
 let y=asphalt,pitch=0,roll=0
 if(run.profile){
  const tail=sample(run,s-2.89,0)*.001,nose=sample(run,s+3.24,0)*.001
  pitch=(nose-tail)/6.13
  y=tail+pitch*2.89
  roll=(sample(run,s-2.89,1)+sample(run,s+3.24,1))*.00005
 }
 return {...pos,y,pitch,bank:roll+clamp(pos.steer*v*v*.00131,-.017,.017)}
}
function trip(route,s,delay=0,run=local){
 const here=s===shuttleStops[route]
 return {route,run,s,v:here||delay?0:run.pace[floor(s)],hold:delay,atStop:here,
  done:s>=shuttleStops[route],odometer:0,door:0,tilt:0}
}
function service(route,run,s,elapsed=0){
 const b=trip(route,s,0,run)
 const stop=run.marks.find(mark=>mark.at===s)
 const next=run.marks.findIndex(mark=>mark.at>s)
 b.next=next<0?0:next
 b.stop=stop||null;b.atStop=!!(stop?.platform)
 if(stop){
  b.standing=elapsed;b.door=elapsed>1.594?1:0;b.v=0;b.braking=true
 }
 return b
}
export function shuttleFleet(){
 const first=trip(0,shuttleStops[0])
 first.standing=4;first.door=1
 if(!connected)return [first,trip(1,278),trip(0,834),trip(1,8,42)]
 return [first,trip(0,858),...[
  platformSouth,1015,1452,1850,campusOval,2800,3185,105
 ].map(s=>service(1,ovalRun,s,1.912))]
}
// Predict where a person is crossing relative to the swept body.
// A person standing on the loading platform can watch the bus leave.
function distanceToCrossing(bus,x,z,vx,vz){
 if(bus.passenger)return Infinity
 const {s,v,run:{line:{at,pose}}}=bus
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
// Runs share the same station lanes. Only use a shortcut across the
// end of a route when the other bus is actually on the common leg.
function leading(b,c){
 if(c.hold>0)return Infinity
 const {line:{length}}=b.run
 if(c.run===b.run)return (c.s-b.s+length)%length
 const common=shuttlePath.length
 if(b.s>common&&length-b.s>64)return Infinity
 if(c.s>common+64)return Infinity
 return c.s>=b.s?c.s-b.s:c.s+(length-b.s)
}
function platform(bus,dt,dwell){
 bus.standing+=dt
 bus.door=smooth(.56,1.49,bus.standing)*smooth(dwell-.48,dwell-1.628,bus.standing)
 if(bus.standing<dwell)return true
 bus.atStop=false
 return false
}
export function driveShuttles(vehicles,signal,dt,time,x,z,vx,vz,crossing=0){
 for(let bus of vehicles){
  if(bus.hold>0){
   // The short station service rejoins Palm Drive at the east end of
   // its hidden stretch. Wait for a gap on the through service, including
   // an oncoming vehicle just before the loop's distance wraps to zero.
   if(bus.hold<=dt&&connected&&vehicles.some(c=>c!==bus&&c.hold<=0&&
    (abs(c.s-bus.s)<19||c.run===ovalRun&&c.run.line.length-c.s+bus.s<58)))continue
   bus.hold-=dt;continue
  }
  const {s,v,route,run}=bus,{line:{length},pace:limit,marks}=run
  const stop=shuttleStops[route]
  let space=bus.done?Infinity:stop-s
  let remaining=Infinity
  if(marks){
   const next=marks[bus.next]
   remaining=next.at-s
   if(remaining<0)remaining+=length
   space=min(remaining,giveWay(bus,time))
   if(bus.stop){
    if(bus.atStop?platform(bus,dt,bus.stop.delay):(bus.standing+=dt)<bus.stop.delay)space=0
    else bus.stop=null
   }
  }else if(bus.atStop&&platform(bus,dt,route?14.83:18.77))space=0
  for(let [mark,along,offset=0]of run.lights){
   const ahead=mark-s
   if(ahead<-.031||ahead>56)continue
   const phase=signal(time+offset,along)
   if(!phase||phase===1&&ahead>v*1.14)space=min(space,ahead)
  }
  let gap=Infinity
  for(let other of vehicles)if(other!==bus)gap=min(gap,leading(bus,other)-15.36)
  const foot=distanceToCrossing(bus,x,z,vx,vz)
  space=max(0,min(space,gap,circleSpace(run.turns,s,gap,crossing,foot)))
  const i=floor(s)
  const target=min(mix(limit[i],limit[i+1],s-i),Math.sqrt(2.816*space))
  bus.v=clamp(target,v-3.294*dt,v+1.148*dt)
  const move=min(space,dt*(bus.v+v)*.5)
  bus.s+=move
  bus.odometer+=move
  if(space<.005)bus.v=0
  if(marks){
   if(remaining-move<.015){
    bus.stop=marks[bus.next];bus.next=(bus.next+1)%marks.length
    bus.atStop=!!bus.stop.platform;bus.s=bus.stop.at;bus.standing=0;bus.v=0;bus.door=0
   }
   if(bus.s>=length)bus.s-=length
  }else if(!bus.done&&bus.s>=stop-.015){
   bus.atStop=true;bus.standing=0;bus.done=true;bus.s=stop;bus.v=0
  }
  const acc=dt?clamp((bus.v-v)/dt,-3.226,1.31):0
  bus.tilt=mix(bus.tilt,.0033*acc,1-Math.exp(-dt*5.39))
  bus.braking=acc<-.3||bus.v<.36
  if(!marks&&bus.s>length-7)Object.assign(bus,trip(route,8,route?36.62:32.17))
 }
}
export function drawShuttles(life,px,pz,below){
 for(const bus of life.shuttles){
  bus.cabin=null
  if(bus.hold>0)continue
  const {x,y,z,a,U,V,steer,bank,pitch}=bus.passenger||coachPose(bus)
  const dx=px-x,dz=pz-z
  if(abs(dx)>213||abs(dz)>213)continue
  const pad=bus.overlap?.442:.188
  bus.overlap=!bus.passenger&&!below&&abs(dx*U+dz*V)<5.852+pad&&abs(dz*U-dx*V)<1.41+pad
  if(bus.overlap)continue
  const d=hypot(dx,dz)
  if(d<35)bus.cabin={x,y,z,U,V,a,pitch:pitch+bus.tilt,bank,fade:1-smooth(24,35,d)}
  if(!bus.passenger&&abs(dx)<12&&abs(dz)<12)life.nearby.push({x,z,y,U,V,L:6.178,W:1.675,lower:false,speed:bus.v})
  const back=bus.run===ovalRun&&(bus.s>=campusOval||bus.s<platformSouth)
  life.push(back?returnSign:shuttleKeys[bus.route],x,y,z,a,0xffffff,1,2,pitch,bus.braking?1+bus.door:0,
    bus.v,bus.odometer,steer,1.038,bus.tilt,bank)
 }
}
