import {Frame,Batch} from './mesh.js'
import {trackX,servicePeriod,railRise} from './track.js'
import {calStop} from './caltrainPlan.js'
import {openShell,passengerCabin} from './caltrainCoach.js'
import {displayDecks,doorway} from './caltrainWindows.js'
import {pi,TAU,abs,sin,cos,atan2,mix,hypot,clamp,round,smooth,M,max,min} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
// Seven individual rigid bodies carried by pairs of bogies. A unit in the
// middle of a bend follows the chord joining its wheelsets, not the tangent.
const body=0xf0f1ef,red=0xc42225,trim=0x2f363d,black=0x181e23,silver=0x93989b,glass=0x333e47
const length=25.94,di=8.97
export {length as coachLength}
export const fleet=[14,15,16,17,18,19]
const express=d=>d===1?'SAN JOSE':'SAN FRANCISCO'
function logo(){
 return pic('rail-title',201,108,(c,w,h)=>{
  c.beginPath();c.arc(.5*w,.5*h,h*.493,0,TAU)
  c.fillStyle='#df2c32';c.fill()
  textFit(c,'Caltrain',w*.5,h*.5,w*.915,h*.436,'Sans',720,'#1a1d20',-3,true)
 })
}
function bike(){
 return pic('bicycle',104,103,(c,w,h)=>{
  c.fillStyle='#fcd048';c.beginPath();c.arc(52,52,51,0,TAU);c.fill()
  c.strokeStyle='#192b37';c.lineWidth=5;c.lineJoin='round'
  for(let x of [26,78]){c.beginPath();c.arc(x,61,16,0,TAU);c.stroke()}
  c.beginPath();for(let [x,y]of [[29,30],[44,30],[37,30],[50,61],[26,61],[40,39],[70,39],[50,61],[39,39],[70,39],[78,61],[64,26],[75,26]])c.lineTo(x,y);c.stroke()
 })
}
// Tapered curved shell around the broad three-piece cab windshield.
function cab(q,key,l){
 let d=key===15?-1:1
 const rows=[
  [.39,12.214,1.16,trim],[.61,12.552,1.19,trim],[.78,12.64,1.27,red],
  [1.22,12.84,1.314,red],[1.41,12.858,1.326,body],[2.08,12.772,1.394,body],
  [2.19,12.715,1.418,black],[2.36,12.689,1.425,glass],[3.662,12.009,1.398,glass],
  [3.959,11.843,1.382,black],[4.112,11.76,1.278,red],[4.424,11.51,1.17,red],
  [4.632,11.18,.981,red],[4.723,10.805,.904,body]
 ]
 const point=(j,k)=>{
  let [y,x,w]=rows[j],a=pi*.5*k
  return [x-.427*(1-cos(a)),y,w*sin(a)]
 }
 for(let j=1;j<rows.length;j++){
  let m=j===8?59:j===9||j===7?M.MATTE:58
  let n=l===2?14:6
  for(let v=-n;v<n;v++){
   let a=v/n,b=(v+1)/n
   q.b.quad(point(j-1,a),point(j,a),point(j,b),point(j-1,b),rows[j-1][3],m)
  }
  for(let s of [-1,1]){
   const at=j=>[10.19,rows[j][0],s*(j>9?rows[j][2]:1.49)]
   const front=point(j-1,s),rear=at(j-1)
   let shade=j===8?black:j<3?trim:red
   q.b.quad(rear,front,point(j,s),at(j),shade,58)
   if(j===8){
    q.b.quad([10.369,2.39,s*1.507],[11.83,2.39,s*1.456],[11.215,3.597,s*1.433],[10.37,3.597,s*1.511],glass,59)
   }
  }
 }
 q.flat(10.413,4.722,0,.81,1.828,silver,M.METAL)
 const nose=q.sub(12.86,0,-pi/2)
 nose.box(0,.792,.029,.571,.361,.325,black,M.METAL)
 nose.box(0,.811,.225,.427,.163,.197,trim,M.METAL)
 nose.front(0,1.754,.014,1.111,.56,0xffffff,M.SIGN,logo())
 nose.front(0,3.83,-.792,1.441,.214,black)
 if(l)sign(nose,0,3.84,-.768,1.334,.18,key===15?'CALTRAIN':express(key===19?-1:1),0xffbd51,'Narrow',650,4,true)
 nose.box(0,4.287,-1.139,.621,.194,.151,trim)
 for(let s of [-1,1]){
  nose.box(.115*s,4.297,-1.052,.133,.112,.04,d>0?0xffefd4:0xbe2424,d>0?60:61)
  const w=nose.sub(s*.998,-.041,-s*.221)
  w.box(0,1.716,-.012,.447,.397,.103,black,M.METAL)
  w.disk(-s*.061,1.731,.046,.087,.104,d>0?0xffedc6:0xe12318,d>0?60:61,12)
  w.disk(s*.111,1.709,.046,.054,.074,d>0?0xe1d6c6:0xb11027,d>0?60:61,10)
  if(l){
   nose.pipe([s*.017,2.251,-.038],[s*.617,2.523,-.078],.017,trim,M.METAL)
   nose.pipe([s*.489,2.386,-.012],[s*.919,3.22,-.485],.021,trim,M.METAL)
   w.box(0,1.912,.069,.466,.053,.045,red)
   q.pipe([10.333,2.977,s*1.499],[10.588,3.02,s*1.774],.034,black,M.METAL)
   q.box(10.607,2.938,s*1.774,.081,.241,.122,black,M.METAL)
  }
 }
}
function pantograph(q,l,extended){
 if(extended){
  // The transverse shoe bridges the twin arms at contact-wire height.
  q.box(-7.404,5.978,0,.144,.058,1.663,trim,M.METAL)
  if(l)for(const s of [-1,1])q.box(-7.404+s*.067,6.01,0,.035,.019,1.727,black,M.METAL)
 }
 for(let s of [-1,1]){
  const z=s*.385
  q.beam([-7.74,4.787,z],[-9.268,5.427,z],.092,.079,trim,M.METAL)
  q.beam([-9.268,5.427,z],[-7.406,6.008,z],.073,.083,red,M.METAL)
  q.beam([-7.73,4.812,-z],[-9.12,5.376,z],.043,.062,trim,M.METAL)
  q.pipe([-7.404,5.995,z],[-7.404,5.995,s*.96],.045,trim,M.METAL)
  q.pipe([-7.404,5.995,s*.96],[-7.404,5.844,s*1.226],.034,trim,M.METAL)
 }
}
function carriage(q,key,l,extended){
 const glazed=extended&&l>0,open=glazed&&key===18
 let head=key===14||key===15||key===19,lo=-12.613,hi=head?10.2:12.613,w=hi-lo,c=(hi+lo)*.5
 const glass=0x304352
 if(glazed){
  displayDecks(q,l,lo,hi,key,open)
  if(open)openShell(q,l)
 }else q.box(c,2.45,0,w,3.623,2.997,body,58)
 q.box(c,.561,0,w,.238,2.806,silver,M.METAL)
 q.box(c,.469,0,w-.35,.183,2.558,trim,M.METAL)
 q.box(c,4.56,0,w,.368,2.574,silver,M.METAL)
 q.box(c,4.47,0,w,.39,2.861,body,58)
 q.box(-2,4.764,0,6.517,.174,2.003,silver,M.METAL)
 for(let s of [-1,1]){
  const side=q.sub(0,0,s===1?0:pi)
  if(!glazed){
   side.front(c*s,.841,1.502,w,.428,red,58)
   side.front(c*s,1.132,1.502,w,.125,trim,58)
   side.front(c*s,3.601,1.502,w,1.113,black,58)
  }
  side.front(c*s,4.181,1.503,w,.124,red,58)
  side.front(c*s,4.36,1.444,w,.241,body,58)
  side.front(c*s,4.535,1.444,w,.098,red,58)
  if(l&&!glazed)side.front(c*s,.669,1.511,w,.069,black,58)
  if(!glazed)side.front(0,1.866,1.503,11.122,1.057,black,58)
  if(!glazed)for(let row of [0,1]){
   for(let j=-6;j<=6;j++){
    let x=j*1.765
    if(!row&&abs(j)>=4||head&&j>5)continue
    if(!row&&key===16&&abs(j)>2)continue
    let y=row?3.593:1.865
    side.front(x*s,y,1.508,1.638,.951,glass,59)
    if(l===2){
     side.front(x*s,y+.399,1.512,1.597,.036,silver,M.METAL)
     side.front(x*s,y-.466,1.512,1.595,.018,silver,M.METAL)
    }
   }
  }
  for(let end of [-1,1]){
   if(!glazed&&(!head||end<0)){
    let x=end*s*9.888
    side.front(x,2.101,1.505,4.776,1.08,black,58)
    for(let i of [-1,0,1])side.front(x+i*1.461,2.123,1.51,1.347,.884,glass,59)
    if(l)side.front(x,1.398,1.506,2.364,.073,silver,58)
   }
   if(open)continue
   let x=end*6.318
   if(glazed){
    doorway(side,x,l)
    if(l===2)sign(side,x-.977*end,2.776,1.529,.393,.134,String(301+key),trim,'Sans',740)
    continue
   }
   side.front(x,1.837,1.509,1.633,2.427,black)
   side.front(x,1.716,1.514,1.457,2.052,0x51504e,M.METAL)
   side.front(x,.814,1.516,1.498,.254,0xd49d31)
   if(l){
    for(let v of [-1,1])side.front(x+v*.301,1.82,1.519,.063,1.986,0xf6d982,M.METAL)
    side.front(x,2.678,1.519,1.363,.11,0xffefc3,M.GLOW)
   }
   side.box(x,.676,1.521,1.824,.094,.129,silver,M.METAL)
   for(let v of [-1,1]){
    let j=x+.395*v
    // Above 1.53 m from the vehicle's centreline is the sliding door leaf.
    side.front(j,1.852,1.544,.777,2.322,red,58)
    side.front(j,2.075,1.551,.469,1.149,black)
    side.front(j,2.084,1.556,.406,1.064,glass,59)
    if(l)side.disk(j+v*.296,1.433,1.562,.049,.049,0xffcb42,M.METAL,9)
   }
   if(l===2){
    side.front(x,2.923,1.529,1.063,.068,silver,M.METAL)
    sign(side,x-.977*end,2.776,1.529,.393,.134,String(301+key),trim,'Sans',740)
   }
  }
  if(l||head){
   side.front(0,2.653,1.511,1.373,.717,0xffffff,M.SIGN,logo())
   side.front(-3.418*s,2.62,1.51,2.109,.314,black)
   sign(side,-3.418*s,2.62,1.517,1.967,.194,extended?'CALTRAIN   •   LOCAL':'LOCAL   •   PALO ALTO',0xffbc49,'Narrow',640,1,true)
   if(key===16)for(let v of [-1,1])side.front(v*4.922,1.888,1.52,.758,.76,0xffffff,M.SIGN,bike())
   if(head){
    side.front(s*8.604,1.931,1.502,2.389,2.268,red,58)
    side.front(s*8.604,2.248,1.515,1.325,.981,glass,59)
   }
  }
  let x=s*di
  q.box(x,.557,0,3.491,.588,2.231,trim,M.METAL)
  for(let t of [-1,1]){
   for(let k of [-1,1]){
    const y=x+k*1.151
    q.pipe([y,.403,.42*t],[y,.403,.924*t],.407,black,M.METAL,.418,l===2?18:9)
    q.pipe([y,.403,.931*t],[y,.403,1.139*t],.277,silver,M.METAL,.265,11)
   }
   if(l)q.box(x,.381,1.183*t,2.854,.162,.146,trim,M.METAL)
  }
  if(!head||s<0){
   q.box(s*12.788,2.63,0,.433,3.264,2.083,black)
   if(l)for(let k=0;k<4;k++)q.box(s*(12.64+k*.086),2.637,0,.04,3.293,2.138,trim,M.METAL)
  }
 }
 if(head)cab(q,key,l)
 if(key===17)pantograph(q,l,extended)
 if(open)passengerCabin(q,l)
}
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
export function coachPose(y,d,rear=false,extended=false){
 const xo=trackX(y-di,d,extended),xn=trackX(y+di,d,extended)
 const angle=atan2(2*di,xn-xo)+pi*((d<0)!==rear?1:0)
 const h0=railRise(y-di,extended),h1=railRise(y+di,extended)
 const pitch=(h1-h0)/hypot(xn-xo,2*di)*(rear?-d:d)
 return {x:(xo+xn)*.5,y:.302+(h0+h1)*.5,z:y,angle,pitch}
}
// The high quality fade ends at 309 m. Include the end coaches and a
// margin for third-person cameras before retiring a complete consist.
const carRange=323
export const trainRange=carRange+3*length
function drawTrain(scene,x,z,d,train,extended){
 if(abs(z-train.z)>(extended?trainRange:389))return
 for(let j=0;j<7;j++){
  const y=train.z+(3-j)*length*d
  if(abs(z-y)>(extended?carRange:279))continue
  const rear=j===6
  const key=rear?15:!j?(d>0?14:19):j===1||j===5?16:j===2||j===4?17:18
  const c=coachPose(y,d,rear,extended)
  scene.push(key,c.x,c.y,c.z,c.angle,0xffffff,1,4,c.pitch,train.door,train.v*(rear?-1:1),rear?-1:1)
  if(extended&&key===18&&hypot(c.x-x,c.z-z)<93)
   scene.railCabins.push({...c,d})
 }
}
export function railTraffic(scene,x,z,time){
 const extended=!!scene.world?.data?.oldPaloAlto
 if(extended){
  if(!scene.railCabins)scene.railCabins=[]
  scene.railCabins.length=0
  // A map relocation ends the previous station view. Never show an
  // already-dismissed departure at a crossing on the new clock.
  if(scene.railTail?.length&&abs(z-scene.railTailZ)>84)scene.railTail=null
  scene.railTailZ=z
 }
 if(extended?x>136||x< -549:x>74||x< -508)return
 for(const d of [-1,1]){
  const rider=extended&&scene.railView?.d===d
  const train=rider?scene.railView.run:service(time+(scene.railOffset||0),d,extended?z:null)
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
