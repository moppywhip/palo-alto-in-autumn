// @ts-check
/** @import {Detail} from '../types/geometry.js' */
/** @import {RailScene,Run,Survey} from '../types/caltrain.js' */
import {Frame,Batch} from './mesh.js'
import {trackX,servicePeriod,railRise} from './track.js'
import {calStop} from './caltrainPlan.js'
import {passengerCabin} from './caltrainCoach.js'
import {cab} from './caltrainCab.js'
import {screenRow,numberRow} from './caltrainDisplay.js'
import {carLetters} from './caltrainDecals.js'
import {coachCar,bodyEnd,cabStation,truckAt,cabTruck,fleet,bikeCar,carModel,carOffset,carBay,
 hasCab,cabExtension,bayTable,bayWidth,coachWindows} from './caltrainLayout.js'
import {coachWalls,glassBand} from './caltrainWindows.js'
import {pi,abs,sin,cos,atan2,mix,hypot,clamp,round,smooth,M,max,min} from './palette.js'
// Seven individual rigid bodies carried by pairs of bogies. A unit in the
// middle of a bend follows the chord joining its wheelsets, not the tangent.
const body=0xf0f1ef,red=0xc42225,trim=0x2f363d,black=0x181e23,silver=0x93989b
export {fleet}
/** @param {Frame} q @param {Detail} l @param {boolean} extended */
function pantograph(q,l,extended){
 if(extended){
  // The transverse shoe bridges the twin arms at contact-wire height.
  q.box(-7.404,5.978,0,.144,.058,1.663,trim,M.METAL)
  if(l)for(const s of [-1,1])q.box(-7.404+s*.067,6.01,0,.035,.019,1.727,black,M.METAL)
 }
 for(let s of [-1,1]){
  const z=s*.385
  if(l){
   q.box(-7.93,4.778,z,1.826,.08,.281,black,M.METAL)
   for(const x of [-7.31,-8.51]){
    q.pole(x,z,4.797,.149,.072,trim,M.METAL,.071,8)
    for(let j=0;j<4;j++)q.pole(x,z,4.823+.033*j,.013,.12,0x7a4a39,M.MATTE,.12,8)
   }
  }
  q.beam([-7.74,4.787,z],[-9.268,5.427,z],.092,.079,trim,M.METAL)
  q.beam([-9.268,5.427,z],[-7.406,6.008,z],.073,.083,red,M.METAL)
  q.beam([-7.73,4.812,-z],[-9.12,5.376,z],.043,.062,trim,M.METAL)
  q.pipe([-7.404,5.995,z],[-7.404,5.995,s*.96],.045,trim,M.METAL)
  q.pipe([-7.404,5.995,s*.96],[-7.404,5.844,s*1.226],.034,trim,M.METAL)
 }
}
// Solid far-field shell. Window sills, carriage spacing and sliding
// leaves stay registered as a train crosses the detail boundary.
/** @param {Frame} q @param {number} key @param {number} lo @param {number} hi */
function distant(q,key,lo,hi){
 const {doorAt,highDoor}=carBay(key)
 const w=hi-lo,c=(hi+lo)/2,glass=0x384955
 q.box(c,2.464,0,w,4.02,2.997,body,M.VEHICLE_PAINT)
 q.box(c,4.547,0,w,.338,2.773,silver,M.METAL)
 for(const s of [-1,1]){
  const f=q.sub(0,0,s>0?0:pi)
  f.front(c*s,.742,1.502,w,.573,0x51575c,M.VEHICLE_PAINT)
  f.front(c*s,1.097,1.502,w,.142,red,M.VEHICLE_PAINT)
  f.front(c*s,4.133,1.502,w,.681,red,M.VEHICLE_PAINT)
  for(const upper of [true,false]){
   const y=upper?3.82:1.667
   const band=coachWindows(key,s,upper)
   glassBand(f,band,y,.922)
   for(const [x,w] of band){
    f.front(x,y,1.504,w,.922,black)
    f.front(x,y,1.509,w-.11,.81,glass,M.VEHICLE_GLASS)
   }
  }
  for(const d of [-1,1]){
   const x=d*doorAt
   f.front(x,1.611,1.514,1.614,2.129,black)
   f.front(x,1.606,1.517,1.51,2,0x313943)
   f.front(x,.561,1.524,1.575,.041,0xd5952c)
   for(const v of [-1,1]){
    const j=x+.397*v
    f.front(j,1.606,1.547,.776,2.094,body,M.VEHICLE_PAINT)
    f.front(j,1.846,1.552,.52,1.13,black)
    f.front(j,1.846,1.557,.431,1.009,glass,M.VEHICLE_GLASS)
   }
   const end=d*highDoor
   if(key===bikeCar){
    f.front(bayTable*d,2.334,1.507,bayWidth,.92,black)
    f.front(bayTable*d,2.334,1.512,bayWidth-.087,.821,glass,M.VEHICLE_GLASS)
   }
   f.front(end,2.334,1.507,.887,.92,black)
   f.front(end,2.334,1.512,.779,.821,glass,M.VEHICLE_GLASS)
  }
 }
}
/** @param {Frame} q @param {number} key @param {Detail} l @param {boolean} extended */
function carriage(q,key,l,extended){
 const open=extended&&l>0,head=hasCab(key),lo=-bodyEnd(key),hi=head?10.2+cabExtension:-lo
 const w=hi-lo,c=(hi+lo)/2
 if(open){
  coachWalls(q,l,key,head)
  passengerCabin(q,l,key,lo,hi)
 }else distant(q,key,lo,hi)
 q.box(c,.409,0,w,.144,2.764,silver,M.METAL)
 q.box(c,.347,0,w-.35,.155,2.558,trim,M.METAL)
 q.box(-2,4.785,0,6.517,.092,2.003,silver,M.METAL)
 if(l){
  for(const x of [-4.432,.412])for(const s of [-1,1]){
   q.box(x,4.83,s*.501,1.394,.019,.798,trim,M.METAL)
   if(l===2)for(let i=0;i<18;i++)
    q.box(x-.657+i*.0773,4.851,s*.501,.032,.036,.795,silver,M.METAL)
  }
  for(const x of [-2.735,-1.268]){
   q.box(x,4.84,0,1.41,.038,1.781,0xb3b7ba,M.METAL)
   q.pole(x,0,4.859,.018,.527,trim,M.METAL,.527,16)
   if(l===2)for(let k=0;k<11;k++){
    const t=k*pi/11,a=.49*cos(t),b=.49*sin(t)
    q.beam([x-a,4.892,-b],[x+a,4.892,b],.016,.011,silver,M.METAL)
   }
   q.pole(x,0,4.874,.032,.162,silver,M.METAL,.161,10)
  }
 }
 carLetters(q,key,l)
 for(let s of [-1,1]){
  const x=head&&s>0?cabTruck:s*truckAt(key)
  q.box(x,.499,0,3.491,.471,2.231,trim,M.METAL)
  for(let t of [-1,1]){
   for(let k of [-1,1]){
    const y=x+k*1.151
    q.pipe([y,.403,.42*t],[y,.403,.924*t],.407,black,M.METAL,.418,l===2?18:9)
    q.pipe([y,.403,.931*t],[y,.403,1.139*t],.277,silver,M.METAL,.265,11)
   }
   if(l)q.box(x,.381,1.183*t,2.854,.162,.146,trim,M.METAL)
  }
  if(!open&&(!head||s<0)){
   q.box(s*(-lo+.175),2.63,0,.433,3.264,2.083,black)
   if(l)for(let k=0;k<4;k++)q.box(s*(-lo+.027+k*.086),2.637,0,.04,3.293,2.138,trim,M.METAL)
  }
 }
 if(head)cab(q.sub(cabExtension,0),key,l)
 if(key===bikeCar)pantograph(q,l,extended)
}
/** @param {number} key @param {Detail} l @param {Survey} [data] */
export function trainModel(key,l,data){
 const b=new Batch()
 carriage(new Frame(b),key,l,!!data?.oldPaloAlto)
 return b
}
// Shortened service interval. The arrival profile matches the acceleration
// profile so there is no discontinuity in velocity at the start of a dwell.
const interval=servicePeriod,hold=15,start=22,accel=.939
export const paloStop=-32.21
// One cruise section joins a pair of symmetric acceleration curves.
// Both moving portions lose start/2 seconds relative to cruising. The
// dwell-centre to dwell-centre time also includes two half dwells.
export const calTrip=(calStop-paloStop)/(accel*start)+start+hold
/** @param {number} time @param {number} d @param {number|null} [near] */
export function service(time,d,near){
 let u,z=paloStop
 if(near==null){
  const t=(time+(d===1?73:42))%interval
  u=d===1?t-79:t-123
 }else{
  // Choose the departure nearest this part of the corridor. The change
  // of train ID then occurs over a kilometre beyond the camera, including
  // at the south ends of the platforms. Preserve each downtown gate phase.
  const pass=d*calTrip*clamp((near-paloStop)/(calStop-paloStop))
  const elapsed=time-(d===1?6:81)
  u=elapsed-interval*round((elapsed-pass)/interval)
  if(d*u>calTrip/2){u-=d*calTrip;z=calStop}
 }
 const v=max(abs(u)-hold/2,0),k=min(start,v)
 const s=accel*k*(v-.5*k)
 return {z:z+d*Math.sign(u)*s,v:accel*k,door:smooth(0,1.42,hold/2-.831-abs(u))}
}
/** @param {number} y @param {number} d @param {boolean} [rear]
 * @param {boolean} [extended] @param {number} [key] */
export function coachPose(y,d,rear=false,extended=false,key=coachCar){
 // The end cabs have asymmetric truck centres. Interpolate the chord
 // back to the saloon origin so the coupler and floor stay in register.
 const truck=truckAt(key),offset=hasCab(key)?cabTruck-truck:0
 const toward=(key===15?-1:1)*d
 const lo=toward<0?truck+offset:truck,hi=toward>0?truck+offset:truck
 const xo=trackX(y-lo,d,extended),xn=trackX(y+hi,d,extended)
 const span=lo+hi,amount=lo/span
 const angle=atan2(span,xn-xo)+pi*((d<0)!==rear?1:0)
 const h0=railRise(y-lo,extended),h1=railRise(y+hi,extended)
 const pitch=(h1-h0)/hypot(xn-xo,span)*(rear?-d:d)
 return {x:mix(xo,xn,amount),y:.302+mix(h0,h1,amount),z:y,angle,pitch}
}

/** @param {number} z @param {number} d @param {number} j */
export function saloonPose(z,d,j){
 return coachPose(z+d*carOffset(j,d),d,false,true,carModel(j,d))
}
// The high quality fade ends at 309 m. Include the end coaches and a
// margin for third-person cameras before retiring a complete consist.
const carRange=323
export const trainRange=carRange+cabStation
/**
 * @param {RailScene} scene @param {number} x @param {number} z @param {number} d @param {Run} train
 * @param {boolean} extended
 */
function drawTrain(scene,x,z,d,train,extended){
 if(abs(z-train.z)>(extended?trainRange:389))return
 const display=screenRow(train.z,d,paloStop,calStop,train.door)
 for(let j=0;j<7;j++){
  const y=train.z+carOffset(j,d)*d
  if(abs(z-y)>(extended?carRange:279))continue
  const rear=j===6
  const key=carModel(j,d)
  const c=coachPose(y,d,rear,extended,key)
  scene.push(key,c.x,c.y,c.z,c.angle,0xffffff,1,4,c.pitch,train.door,train.v*(rear?-1:1),rear?-1:1,display,0,numberRow(j,d),carBay(key).doorAt)
  if(extended&&hypot(c.x-x,c.z-z)<93)
   scene.railCabins?.push({...c,d,j,key})
 }
}
/** @param {RailScene} scene @param {number} x @param {number} z @param {number} time */
export function railTraffic(scene,x,z,time){
 const extended=!!scene.world?.data?.oldPaloAlto
 if(extended){
  if(!scene.railCabins)scene.railCabins=[]
  scene.railCabins.length=0
  // A map relocation ends the previous station view. Never show an
  // already-dismissed departure at a crossing on the new clock.
  if(scene.railTail?.length&&abs(z-(scene.railTailZ??z))>84)scene.railTail=null
  scene.railTailZ=z
 }
 if(extended?x>136||x< -549:x>74||x< -508)return
 for(const d of [-1,1]){
  const ride=scene.railView
  const train=extended&&ride?.d===d?ride.run:service(time+(scene.railOffset||0),d,extended?z:null)
  drawTrain(scene,x,z,d,train,extended)
 }
 if(extended&&scene.railTail?.length){
  const tails=scene.railTail
  for(const t of tails){
   if(t.until<=time)continue
   const train=service(time+t.previous,t.d,t.z)
   drawTrain(scene,x,z,t.d,train,true)
  }
  if(tails[0].until<=time)scene.railTail=null
 }
}
