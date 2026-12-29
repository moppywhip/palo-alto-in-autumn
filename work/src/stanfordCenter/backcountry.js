// 650A sales floor. The bicycle workshop sits on the south return of
// the court entrance, the fitting rooms and pack wall on the north.
import {M,pi} from '../palette.js'
import {tracklights,glazing} from '../display.js'
import {seatRow} from '../benches.js'
import {sign} from '../atlas.js'
import {soffitLamp} from '../stanfordMall/shopfront.js'
import {leafPot} from '../stanfordMall/salon.js'
import {visit,sofa,sideTable,rug,furnishing,shell} from './promenade.js'
import {install} from './structures.js'
import {cover} from './via.js'
import {lampBasket} from './dining.js'
import {equipment} from './equipment.js'
import {mark,twoDoors} from './trailhead.js'
import {courtDoor,peak as u} from './circlePlan.js'

const sand=0xcab79e,cinder=0x373734,oak=0xbd8250,iron=0x424648
const chalk=0xf2ede2,steel=0xb3aea7,booth=0x63554a,walnut=0x784b31
const H=6.712,P=pi/2

function utilities(f,_,l){
 // Large face-mounted ducts and branching track on an exposed ceiling.
 for(let i=0;i<22;i++){
  let z=-.422-i*1.175
  f.box(15.289,H-.04,z,30.214,.139,.155,iron,M.METAL)
 }
 for(let x of [5.841,13.238,22.356,29.817]){
  f.box(x,H-.186,-12.816,.165,.412,25.413,0xb3a483,M.METAL)
  f.box(x,H-.33,-12.816,.433,.102,25.413,sand,M.MAPLE)
 }
 for(let [x,z]of [[3.581,-26.5],[17.489,-26.97],[27.239,-21.767]]){
  f.pipe([x,5.793,-.343],[x,5.793,z],.324,steel,M.METAL,.324,l?12:7)
  if(l){
   for(let k=-1;k>z;k-=2.568)
    f.pipe([x,5.793,k],[x,5.793,k-.039],.345,iron,M.METAL,.345,11)
   for(let k=-4;k>z;k-=7.179){
    f.box(x,5.539,k,.431,.261,1.14,iron,M.METAL)
    for(let i=0;i<8;i++)f.box(x,5.397,k+(i-3.5)*.126,.431,.027,.043,steel,M.METAL)
   }
  }
 }
 for(let z of [-3.252,-8.987,-15.123,-19.894,-24.773]){
  tracklights(f,15.629,z,4.542,28.785,15,l,iron)
  // Larger reflector shades over the islands, clear of the ducts.
  for(let x=2.94;x<31.2;x+=5.552){
   f.pole(x,z,4.142,.397,.034,cinder,M.METAL,.029,7)
   f.pole(x,z,4.027,.182,.241,steel,M.METAL,.091,11)
   soffitLamp(f,x,4.063,z,l,steel,.213)
  }
  for(let x=1.703;x<30.639;x+=4.483)f.pole(x,z,4.537,H-4.537,.018,iron,M.METAL,.018,6)
 }
 for(let [x,z,r,y]of [[7.113,-7.317,.39,3.817],[6.599,-6.528,.354,2.877],[6.057,-7.213,.344,3.461],
     [5.625,-6.548,.319,2.964],[6.713,-7.838,.451,3.189],[6.042,-5.976,.341,4.112],
     [10.751,-23.812,.347,3.813],[11.846,-24.471,.462,3.331],[12.711,-23.903,.396,4.241]]){
  lampBasket(f.sub(x,z),l,r,y,H,0xbe905d)
 }
}
function partition(f,w,H,c,door=false){
 f.box(0,H/2,0,w,H,.161,c,M.MATTE)
 if(door)for(let x of [-1.09,.992]){
  f.box(x,1.266,.085,1.775,2.532,.048,cinder,M.METAL)
  f.box(x,1.206,.142,1.626,2.412,.081,walnut,M.MAPLE)
  f.box(x-.561,1.281,.192,.036,.433,.092,steel,M.METAL)
 }
}
function service(f,_,l){
 // Split-height storage and recessed double fitting doors.
 f.box(26.972,3.19,-29.134,7.191,6.38,.168,sand,M.CUT_STONE)
 f.box(10.384,3.19,-29.395,5.618,6.38,.178,cinder,M.MATTE)
 let ret=f.sub(29.884,-24.064)
 partition(ret,5.117,H,booth,true)
 if(l)sign(ret,0,2.919,.113,2.175,.286,'FITTING ROOMS',chalk,'Sans',520,4)
 const wall=f.sub(13.061,-26.763,-P)
 partition(wall,5.276,3.784,cinder)
 if(l)sign(wall,0,2.582,.094,2.799,.308,'BIKE SHOP',chalk,'Sans',680,4)
 f.box(10.365,3.793,-26.856,5.659,.126,5.213,oak,M.MAPLE)
 f.box(7.746,1.885,-26.743,.174,3.786,5.421,cinder,M.MATTE)
 let front=f.sub(7.799,-24.201)
 glazing(front,1.248,2.496,.456,3.721,2,iron,l,-.052,2.783,.069,.183)
 front.box(1.248,.231,-.069,2.514,.462,.188,oak,M.MAPLE)
 glazing(front,4.879,.792,.426,3.721,1,iron,l,-.052,2.783,.066,.176)
 front.box(4.879,.219,-.072,.796,.439,.186,oak,M.MAPLE)
 front.box(3.491,3.374,-.071,1.982,.726,.187,cinder,M.METAL)
 if(l)sign(front,3.486,3.384,.047,1.701,.205,'SERVICE',chalk,'Sans',630,4)
 f.box(27.599,3.341,-27.981,.214,6.711,11.029,cinder,M.MATTE)
 f.box(25.452,3.343,-22.622,4.278,6.719,.181,cinder,M.MATTE)
 f.box(23.363,3.318,-24.929,.214,6.735,4.625,cinder,M.MATTE)
 f.box(22.331,3.341,-26.963,2.098,6.711,.162,cinder,M.MATTE)
 f.box(30.558,3.205,-24.401,6.979,6.414,.183,booth,M.MATTE)
 f.box(3.176,3.222,-30.405,6.281,6.438,.212,cinder,M.MATTE)
 const desk=f.sub(.206,-15.055,-P)
 desk.box(0,2.178,0,7.213,4.371,.193,0x252526,M.MATTE)
 mark(desk,0,2.748,.175,.677,l)
 for(let j=0;j<3;j++)desk.box((j-1)*2.423,4.366,.031,2.402,.086,.611,oak,M.MAPLE)
}
function supply(plan){
 const add=(x,z,w,d,a=0)=>plan.nav.push(g=>g.rect(u.q.sub(x,z,a),0,0,w,d))
 add(3.547,-34.916,7.172,9.277)
 add(10.411,-31.442,5.791,4.352)
 add(7.746,-26.743,.174,5.421)
 add(13.061,-26.763,.17,5.276)
 add(9.047,-24.201,2.514,.188)
 add(12.678,-24.201,.795,.188)
 add(25.561,-24.969,4.482,4.837)
 add(22.336,-26.963,2.098,.166)
 add(30.328,-28.867,5.641,9.854)
 for(let [x,z]of [[5.495,-8.218],[5.465,-15.312],[22.687,-10.321],[27.261,-15.307],[19.389,-20.887],[11.951,-2.477]]){
  const f=u.q.sub(x,z)
  install(plan,f,(q,t,l)=>leafPot(q,l,1.546,0x736856),null,1.315)
  plan.nav.push(g=>g.post(f,0,0,.339))
 }
}
function seating(plan){
 const x=6.362,z=-6.842
 const accent=u.q.sub(x,z)
 install(plan,accent,(f,t,l)=>rug(f,4.095,3.731,0x726954,0xe8cba6,1),null,3.38)
 for(let [X,Z,a]of [[x,z-1.21,0],[x-1.723,z+.183,-P]]){
  const q=furnishing(plan,u,X,Z,a,2.512,.914,sofa,[0x97512a,iron,1,0xb7673b])
  plan.nav.push(g=>seatRow(g,q.sub(0,.078),u.name,2,.986,.478))
 }
 furnishing(plan,u,x+.127,z+.36,0,1.221,.81,sideTable,[oak,iron])
}
export function backcountry(plan){
 cover(plan,u,H,7.976,0x625e58,M.CUT_STONE,[8])
 shell(plan,u,{height:H,wallColor:0xa7a399,wallMat:M.MATTE,paving:M.AGGREGATE,finish:0xc5b69e,ceiling:0x9a9990,
  skip:[8],door:-1.291,more:{8:[courtDoor.entry,courtDoor.width,-1.014]}})
 twoDoors(plan)
 supply(plan)
 seating(plan)
 install(plan,u.q.sub(16,-16),(f,t,l)=>{
  const p=f.sub(-16,16)
  utilities(p,t,l);service(p,t,l)
 },null,24.74)
 for(let z of [-3.252,-8.987,-15.123,-19.894,-24.773])for(let x=2.074;x<30.17;x+=4.156){
  if(x>18&&x<26&&z< -22)continue
  plan.light(...u.path[0].map((v,i)=>v+(i?-x:z)),4.38,.979)
 }
 const set=(x,z,a,w,d,k)=>furnishing(plan,u,x,z,a,w,d,equipment,k)
 for(let [x,z,a,w,d,k]of [
  [2.031,-14.988,-P,4.988,.951,['bar',0]],[1.868,-3.162,-.417,1.98,.842,['stand',1]],
  [4.759,-2.514,.211,2.804,.842,'gravel'],[7.949,-2.199,0,1.854,.926,['display',2]],
  [10.428,-3.749,.475,1.953,.924,['stand',0]],[9.779,-8.335,.2,1.946,.753,['rack',1]],
  [4.692,-10.829,-P,1.734,.697,['rack',1]],[8.591,-11.863,.087,1.996,.781,['rack',2]],
  [2.762,-7.515,-P,2.378,.693,['rack',2]],[1.322,-6.943,-P,5.46,.618,'boots'],
  [1.251,-21.076,-P,4.264,.66,'helmets'],[3.885,-21.273,-P,2.345,.792,'mountain'],
  [6.451,-23.562,.13,1.621,.862,['rack',3]],[3.257,-26.7,-.227,1.572,.915,['rack',3]],
  [4.773,-28.449,-P,1.514,.871,['boots',1]],[8.611,-27.067,-P,2.281,.744,'gravel'],
  [9.946,-28.774,0,1.702,.693,'helmets'],[12.439,-26.32,P,2.315,.759,'mountain'],
  [6.791,-16.162,0,2.196,.71,['rack',1]],[6.711,-18.884,0,1.665,.81,['boots',0]],
  [10.544,-15.532,.723,1.793,.754,['rack',0]],[10.865,-18.586,0,2.02,.824,['rack',1]],
  [14.028,-16.182,.753,1.496,.782,['display',1]],[13.747,-12.21,1.299,1.957,.719,['rack',0]],
  [11.232,-11.991,0,1.524,.79,['rack',2]],[11.218,-21.328,.145,1.893,.887,['stand',3]],
  [8.42,-21.464,0,1.753,.821,['display',3]],[1.056,-27.681,-P,3.353,.709,'bottles'],
  [11.688,-6.179,.042,2.749,.976,['stand',3]],[13.563,-3.485,-.483,1.665,.853,['display',1]],
  [16.909,-7.503,-1.146,2.618,.724,['rack',3]],[16.334,-11.547,.106,1.946,.789,['display',0]],
  [18.531,-2.639,.108,2.549,.903,['stand',2]],[20.139,-5.777,-.203,1.826,.771,['rack',0]],
  [22.915,-3.765,-1.251,2.238,.951,['display',2]],[25.264,-3.461,.076,1.895,.683,['rack',2]],
  [28.229,-2.878,.194,2.332,.893,['stand',2]],[29.282,-6.284,-.112,1.42,1.233,['round',0]],
  [26.364,-6.613,.048,1.743,.779,['boots',0]],[23.693,-8.779,.034,2.566,.9,'mountain'],
  [20.204,-9.243,.041,2.029,.714,['rack',2]],[24.783,-13.252,.548,2.334,.81,['rack',2]],
  [26.896,-10.327,.017,1.489,1.381,['round',1]],[21.786,-13.516,.328,2.264,.859,['display',1]],
  [26.485,-18.974,.327,2.231,1.017,['display',2]],[28.532,-15.397,.073,1.624,.729,['rack',0]],
  [23.338,-16.767,-1.08,1.778,.857,['rack',0]],[24.996,-22.036,.011,3.139,.677,'bags'],
  [28.667,-21.969,0,2.816,.798,['rack',3]],[19.036,-19.031,.132,1.67,1.243,['round',0]],
  [31.967,-4.553,P,3.826,.667,'boots'],[31.917,-8.787,P,4.196,.739,'skis'],
  [31.859,-14.381,P,5.216,.669,'shirts'],[31.913,-19.254,P,4.137,.72,'bags']
 ])set(x,z,a,w,d,k)
 visit(plan,u,[
  [1.078,-14.963,.146,44],[3.376,-14.332,3.068,37],[14.386,-8.319,.074,30],[23.919,-20.752,-1.371,38],
  [21.501,-20.938,-1.46,32],[14.504,-21.22,2.356,39],[30.738,-9.463,-.081,31],[5.167,-21.276,3.001,28],
  [26.899,-14.48,2.414,33],[16.446,-2.747,.066,27],[10.145,-26.116,3.089,23],[24.957,-10.262,1.852,24],
  [25.714,-10.469,2.093,28],[9.663,-2.18,2.523,37],[7.907,-16.884,.232,32],[18.509,-15.934,.539,36]
 ])
}
