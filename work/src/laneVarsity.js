import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,min,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {pane,tiles} from './millwork.js'
import {glass,glazing,entry} from './display.js'
import {bush} from './garden.js'
import {arcade} from './ramona.js'
import {walls,sash,bracket,lantern} from './laneDetails.js'

import {display} from './laneGlass.js'

import {shingleHip} from './laneTwin.js'

// Varsity. The two GeoJSON rings overlap. The small detached record is
// the lobby and the high doorway at the end of the forecourt. The broad
// ring to the south is the crosswise stage and auditorium, including the
// 1990s two-storey addition with its own Mission parapet toward Lot H.
const ivory=0xf2dfbd,plaster=0xe7cba8,red=0x90412c,ochre=0xc5955e,
 gold=0xb29256,tile=0xa8643f,pine=0x47453b,teak=0x624332,stone=0xc3a483

// The sides of the Mission parapet move out in little scallops and
// stepped ledges at each change of radius.
function crown(q,l,w,b,h,t,d,c){
 const stops=[[0,1],[.057,.993],[.106,.967],[.151,.922],[.185,.859],[.198,.797],[.264,.804],[.319,.824],[.397,.813],[.463,.769],[.508,.693],[.577,.682],[.632,.651],[.689,.596],[.723,.527],[.846,.527],[.856,.408],[.916,.399],[.956,.361],[.973,.303],[1,.303]]
 const point=(i,s)=>[s*w*.5*stops[i][0],b+h*stops[i][1]]
 for(let s of [-1,1])for(let k=0;k<stops.length-1;k++){
  let [x,y]=point(k,s),[X,Y]=point(k+1,s)
  let ab=(p,v,r)=>q.p(p,v,r)
  for(let z of [0,-d])q.b.quad(ab(x,b,z),ab(X,b,z),ab(X,Y,z),ab(x,y,z),c,M.STUCCO,[-q.v,0,q.u])
  q.b.quad(ab(x,y,0),ab(X,Y,0),ab(X,Y,-d),ab(x,y,-d),ivory,M.STONE)
  q.beam([x,y,.019],[X,Y,.019],t,t*1.46,soffitColor(c),M.LIMESTONE)
  if(l)q.beam([x,y+.062,.014],[X,Y+.062,.014],t*.541,t*1.717,ivory,M.LIMESTONE)
 }
 for(let s of [-1,1])q.sub(s*w/2,-d/2,-s*pi/2).front(0,b+h*.151,0,d,h*.302,c,M.STUCCO)
}
const soffitColor=c=>tint(c,.897)
function ac(v,l,w,d,h,c=0x8e8474){
 v.box(0,.091,0,w+.167,.193,d+.128,0x675d54,M.METAL)
 v.box(0,h*.5+.194,0,w,h,d,c,M.METAL)
 v.box(0,h+.204,0,w+.091,.086,d+.081,0xb0a690,M.METAL)
 if(l){
  v.pole(0,0,h+.243,.055,min(w,d)*.357,pine,M.METAL,min(w,d)*.357,10)
  for(let i=0;i<6;i++)v.box(0,h*(i*.087+.237),d/2+.019,w*.781,.045,.054,0x565448,M.METAL)
 }
}
function lobby(b,r,l){
 const q=new Frame(b,435.08,36.993,pi)
 // The arcade and lower glazing live with the marquee and fountain.
 q.box(.035,4.261,-3.105,11.856,8.53,6.697,plaster,M.STUCCO)
 q.box(0,8.624,-3.507,11.91,.246,6.942,ochre,M.STONE)
 crown(q.sub(0,-5.765),l,8.337,11.673,3.264,.162,.754,ivory)
 q.box(.106,9.669,-6.217,11.831,4.439,.926,plaster,M.STUCCO)
 q.box(.189,11.818,-6.169,12.047,.193,.972,ivory,M.LIMESTONE)
 // Covered venting over the short connector, distinct from the taller
 // plant parapet running behind the commercial frontage.
 for(let [x,h] of [[3.9,9.094],[-3.928,9.017]]){
  q.box(x,h-.821,-3.145,2.711,1.71,5.916,plaster,M.STUCCO)
  tiles(q,x,h,-2.514,2.902,2.485,1.052,tile,l)
  if(l)bracket(q.sub(x,-.298),l,2.843,h-.107,.427,.652,teak)
 }
 if(l){
  q.arch(0,12.98,-5.69,.437,.894,0x4d392f)
  q.ring(0,13.665,-5.657,.232,.239,.048,ochre,M.LIMESTONE,12)
  q.box(0,12.914,-5.608,.71,.136,.311,ochre,M.LIMESTONE)
 }
}

const faceZ=68.469,center=435.74
function rearMarquee(q,l){
 // Shallow curved canopy. The lower edge and stepped left and right
 // returns are separate strips. The sign band is vacant after HanaHaus.
 let n=l?18:8
 let P=(t,y,d=0)=>q.p(2.013*sin(t),y,.346+(1.113+d)*cos(t))
 for(let j=0;j<n;j++){
  let a=pi*(j/n-.5),A=pi*((j+1)/n-.5)
  q.b.quad(P(a,3.058),P(A,3.058),P(A,3.638),P(a,3.638),0x3d3935,M.METAL)
  for(let y of [3.066,3.573])q.b.quad(P(a,y,.024),P(A,y,.024),P(A,y+.051,.024),P(a,y+.051,.024),gold,M.CHROME)
  for(let y of [3.061,3.643])q.b.tri(q.p(0,y,-.118),P(a,y),P(A,y),y>3.5?ebonyColor:ochre,M.METAL)
  if(l>1)q.ball(1.845*sin(a),3.042,.346+.971*cos(a),.032,0xffce83,M.GLOW,.036,.032,5)
 }
 q.box(0,3.348,.136,4.021,.588,.432,ebonyColor,M.METAL)
 for(let s of [-1,1]){
  q.beam([1.757*s,4.156,.05],[1.754*s,3.628,.917],.037,.044,pine,M.METAL)
  if(l)lantern(q,1.893*s,2.663,.269,l)
 }
}
const ebonyColor=0x473c37
function rearPortal(q,l){
 const w=6.887
 q.box(0,4.173,-1.307,w,8.611,2.583,plaster,M.STUCCO,28)
 walls(q,-w/2,w/2,0,9.942,[[0,2.486,.144,8.697]],plaster)
 let v=arcade(q,2.486,.144,7.439,1.239,8.697,.341,l,plaster)
 q.ring(0,7.439,.046,1.251,1.26,.101,ivory,M.LIMESTONE,24)
 q.ring(0,7.439,.066,1.337,1.347,.057,stone,M.LIMESTONE,24)
 // Circle inscribed in the top light over the secondary entrance.
 let h=7.462
 glass(v,0,2.494,3.542,8.696,.017,.579)
 v.front(0,5.972,-2.811,2.582,5.691,0x62513d,M.PLANK)
 for(let y of [3.588,4.953,6.269,7.448])v.box(0,y,.032,2.509,.053,.109,teak,M.PLANK)
 for(let s of [-1,1]){
  v.box(s*1.227,5.493,.053,.092,3.911,.082,teak,M.PLANK)
  v.box(s*.514,4.864,.051,.063,2.711,.097,teak,M.PLANK)
  q.box(s*1.282,5.521,.047,.126,3.835,.148,ivory,M.LIMESTONE)
 }
 v.ring(0,h,.058,1.183,1.178,.056,gold,M.CHROME,l?32:14,0,TAU)
 if(l)v.ring(0,h,.061,1.11,1.107,.052,pine,M.METAL,24,0,TAU)
 entry(v,0,.015,2.471,3.103,teak,l,456,true,2.482,.156,true)
 v.box(0,3.297,0,2.496,.432,.24,teak,M.PLANK)
 v.box(0,.079,-1.667,2.591,.161,3.774,0xb89d79,M.TERRAZZO)
 v.box(0,2.664,-3.486,2.579,5.419,.164,ivory,M.STUCCO)
 if(l){
  for(let i=0;i<9;i++){
   v.box(.131,.245+i*.185,-1.134-.25*i,1.972,.19,.25,stone,M.LIMESTONE)
   v.box(.131,.351+i*.185,-1.139-.25*i,2.016,.031,.292,ivory,M.LIMESTONE)
  }
  v.beam([-.832,1.173,-1.056],[-.832,2.956,-3.365],.056,.055,teak,M.PLANK)
  lantern(v,.416,5.631,-1.991,l,2.644)
 }
 for(let s of [-1,1]){
  q.box(s*2.396,.319,.039,2.093,.633,.199,stone,M.LIMESTONE)
  q.box(s*2.375,.679,.057,2.132,.132,.262,ivory,M.STONE)
  q.box(s*3.235,4.953,.041,.336,9.914,.159,ivory,M.LIMESTONE)
 }
 crown(q,l,w,9.942,2.394,.155,.641,plaster)
 q.arch(0,10.931,.063,.607,1.006,0x634b35,M.STONE)
 q.arch(0,11.018,.079,.448,.819,0x402f25)
 q.box(0,10.902,.122,.714,.116,.253,ivory,M.STONE)
 if(l)q.pole(0,.099,11.191,.306,.176,gold,M.CHROME,.083,7)
 rearMarquee(q,l)
}

function access(v,l,w=1.052){
 let dark=0x4c4c46
 v.box(0,1.354,.068,w+.162,2.674,.139,stone,M.STONE)
 v.front(0,1.314,.148,w,2.462,dark,M.METAL)
 let n=w>1.7?2:1
 for(let k=0;k<n;k++){
  let p=v.sub(w*((k+.5)/n-.5),.173)
  p.box(0,1.398,.019,w/n-.041,2.285,.054,0x807260,M.METAL)
  if(l){
   for(let j=0;j<6;j++)p.box(0,1.61+j*.123,.061,w/n*.62,.074,.044,pine,M.METAL)
   p.box((k?-.344:.344),1.282,.078,.057,.327,.072,ebonyColor,M.METAL)
  }
 }
 if(l){
  v.box(0,2.754,.12,w+.284,.118,.677,teak,M.PLANK)
  v.box(0,2.619,.347,.375,.087,.122,0xfad19c,M.GLOW)
 }
}
function lotElevation(f,l){
 // Plaster at the lower office wall. The continuous tile plane faces
 // away from the forecourt. The brown window strip returns at both ends.
 const L=29.958
 walls(f,0,L,0,9.351,[[23.284,2.403,.182,3.097],[11.63,2.536,.762,2.872],[17.562,2.485,.773,2.889]],plaster)
 let r=rng(365)
 for(let [x,w] of [[11.63,2.536],[17.562,2.485],[23.284,2.403]]){
  if(x>20){
   let v=display(f,l,x,w,3.103,0,1.93,0,{depth:.25,sill:.161,d:1.78,wall:ivory,trim:pine,coating:.623})
   v.box(0,1.818,-1.638,1.845,2.741,.139,teak,M.PLANK)
  }else sash(f,l,x,w,.76,2.91,ivory,pine,3,2.117,.226,.064,0xb29e81)
  f.box(x,3.191,.047,w+.238,.152,.32,stone,M.STONE)
  if(l)lantern(f,x-w/2-.317,2.696,.331,l)
 }
 access(f.sub(1.748,.02),l,1.853)
 access(f.sub(27.925,.002),l)
 for(let j=0;j<8;j++){
  let x=(j+.5)*L/8
  let q=f.sub(x,0)
  pane(q,0,2.684,5.277,6.35,4,pine,23,l,.032,0,.05,r.pick([0xaaa392,0xc2b29d,0xb1a48e]))
  q.box(0,5.201,.082,2.88,.128,.284,ivory,M.STONE)
  q.box(0,6.437,.102,2.85,.159,.33,ivory,M.STONE)
  if(j===3||j===4||j===5)continue
  q.box(0,.486,.009,3.735,.947,.187,stone,M.LIMESTONE)
  if(l&&j){
   let v=f.sub(x-L/16,0)
   v.pole(0,.153,.312,8.825,.072,0x9c714c,M.METAL,.066,8)
   for(let h of [1.041,4.44,7.773])v.box(0,h,.113,.197,.119,.293,teak,M.METAL)
  }
 }
 // Back wall steps down under the large lean-to. A row of short
 // projecting rafters stays visible under the tiled drip edge.
 f.box(L/2,9.173,.074,L+.072,.209,.471,ivory,M.STONE)
 tiles(f,L/2,9.381,-4.224,L+.139,4.517,2.646,tile,l)
 if(l)bracket(f,l,L,9.03,.434,.694,teak,.121)
}
function borders(b,r,l){
 const q=new Frame(b,0,0),south=67.016
 // Old walls are concrete. The later stair and tile addition occupy
 // a narrower platform. The wing projecting over Lot H is at the east,
 // as shown in the parking-lot photograph and the laser returns.
 q.box(419.389,5.47,53.111,39.901,10.94,19.557,ivory,M.STUCCO)
 q.box(416.589,4.621,63.741,28.514,9.242,6.171,plaster,M.STUCCO,28)
 q.box(431.114,4.677,64.918,2.221,9.355,4.132,plaster,M.STUCCO,28)
 q.box(416.631,4.445,62.421,31.112,8.819,.277,0x7a624d,M.STUCCO)
 q.box(435.64,4.591,62.886,7.019,9.183,.749,plaster,M.STUCCO)
 q.box(432.07,4.579,64.843,.32,9.159,4.621,plaster,M.STUCCO)
 q.box(439.034,4.465,62.362,.388,8.93,7.37,plaster,M.STUCCO)
 q.box(439.06,4.733,65.046,.137,9.468,1.741,plaster,M.STUCCO)
 q.box(435.736,9.136,65.408,6.847,1.443,5.652,plaster,M.STUCCO)
 shingleHip(q.sub(435.722,65.336),l,7.296,6.198,9.876,1.312,tile,ivory,1.489)
 q.box(419.37,11.473,62.48,39.786,1.057,.416,plaster,M.STUCCO)
 q.box(419.364,11.95,43.448,39.805,.367,.548,ivory,M.STUCCO)
 q.box(419.316,11.3,43.887,39.803,1.11,.542,plaster,M.STUCCO)
 q.box(419.355,11.796,62.827,39.827,.578,.528,ivory,M.STUCCO)
 q.box(420.965,10.219,56.035,35.652,1.938,14.004,plaster,M.STUCCO)
 shingleHip(q.sub(421.47,52.88,-pi/2),l,18.607,34.673,11.279,1.583,0xbab0a2,soffitColor(ivory),2.072)
 for(let j=0;j<6;j++)for(let k of [-1,1]){
  if(k===-1&&j===0)continue
  let v=q.sub(409.278+j*3.67,52.98+k*4.736)
  v.pole(0,0,11.477,1.002,.334,0x887f76,M.METAL,.345,10)
  v.pole(0,0,12.478,.191,.483,0xa19d91,M.METAL,.416,10)
 }
 // Mechanical bridge and condenser pads behind the west wing.
 q.box(414.504,4.605,40.957,30.173,9.21,5.595,0xc1b099,M.STUCCO)
 q.box(414.521,9.377,38.281,30.251,.961,.286,plaster,M.STUCCO)
 for(let j=0;j<6;j++)ac(q.sub(402.026+j*4.849,40.86,0,9.205),l,j===0?3.461:2.726,2.128,1.31-j*.04)
 q.box(402.187,11.211,53.239,5.394,1.036,18.541,0xa39781,M.CONCRETE)
 q.box(399.564,11.399,53.106,.358,1.552,19.916,plaster,M.STUCCO)
 q.box(400.914,6.867,62.121,3.157,13.734,3.116,plaster,M.STUCCO)
 q.box(400.926,13.795,62.089,3.387,.16,3.247,ivory,M.STONE)
 // Western utility stair below a half-hip. Surface doors, lights and
 // metal ports along the service alley remain separate from the hall.
 let u=q.sub(399.359,48.986,pi/2)
 access(u,l,1.731)
 access(u.sub(11.774,0),l)
 access(q.sub(400.657,63.684),l,1.659)
 if(l){
  const m=q.sub(402.189,65.621,pi/2)
  m.box(0,1.649,.093,1.314,1.453,.212,0x646254,M.METAL)
  for(let x of [-.319,.319]){
   m.box(x,1.671,.205,.593,1.392,.087,0x8d8779,M.METAL)
   m.box(x,2.099,.26,.32,.079,.04,0x453e35,M.METAL)
   for(let j=0;j<4;j++)m.box(x,1.211+j*.066,.255,.379,.044,.044,pine,M.METAL)
   m.pole(x,.163,2.224,4.861,.044,0x8b7964,M.METAL,.046,6)
   m.pole(x,.118,.018,1.015,.092,pine,M.METAL,.092,7)
  }
  m.box(0,7.071,.139,.99,.263,.176,0x886f56,M.METAL)
  m.box(0,2.436,.135,1.436,.091,.321,0x735d48,M.METAL)
  const d=q.sub(439.302,62.097,-pi/2)
  for(let x of [-4.102,-3.892,-3.682])d.pole(x,.071,.231,8.744,.051,0x927462,M.METAL,.04,6)
  d.box(-3.893,.688,.113,.737,.523,.269,0x8e7f67,M.METAL)
  for(let h of [2.396,5.106,7.941])d.box(-3.893,h,.069,.671,.113,.189,pine,M.METAL)
 }
 if(l){
  for(let x of [1.19,6.831,11.321]){
   u.box(x,2.113,.097,.425,.717,.293,0x7c746a,M.METAL)
   u.pole(x,.29,.216,9.542,.042,0x847168,M.METAL,.044,6)
   u.box(x,1.964,.278,.231,.084,.09,ebonyColor,M.METAL)
  }
 }
 let east=q.sub(439.337,60.944,-pi/2)
 access(east.sub(5.064,.033),l)
 for(let i of [1.21,8.886,13.092])if(l){
  east.box(i,3.346,.137,.369,.153,.399,ebonyColor,M.METAL)
  east.box(i,3.264,.231,.297,.077,.114,0xffefb7,M.GLOW)
 }
 q.box(402.346,4.567,64.453,.229,9.161,5.041,plaster,M.STUCCO)
 for(let [x,z] of [[402.29,south],[432.188,south-.028]]){
  let f=q.sub(x,z)
  f.b.tri(f.p(0,9.327,0),f.p(0,11.974,-4.207),f.p(0,9.326,-4.207),plaster,M.STUCCO)
 }
 lotElevation(q.sub(402.283,south),l)
 rearPortal(q.sub(center,faceZ),l)
 q.box(center,.102,68.912,7.41,.118,3.36,0xab9786,M.BRICKWALK)
 q.box(417.353,.091,68.497,29.961,.125,3.763,0xb4a490,M.CONCRETE)
 if(l){
  let R=rng(1984)
  for(let [x,w] of [[408.536,4.143],[417.163,3.923],[429.106,2.811]]){
   q.box(x,.349,67.635,w,.507,1.076,ivory,M.LIMESTONE)
   q.box(x,.611,67.631,w+.125,.093,1.13,stone,M.STONE)
   for(let i=0;i<w/.437;i++)bush(q,x-w/2+.216+i*.424,.795,67.665,.354,.269,R.pick([0x65793d,0x7a854b,0x55653e]),R,l,i%3?0:0xecc08a)
  }
 }
}
export const varsityRear={1017:lobby,59700:borders}
export function varsityRearWalls(g,r){
 if(r[0]===1017){
  g.poly([429.124,36.77,441.024,36.77,441.024,43.53,429.124,43.53])
  return true
 }
 if(r[0]!==59700)return false
 g.poly([399.34,38.126,429.42,38.126,429.42,43.339,439.389,43.339,439.389,63.976,439.207,63.976,439.207,68.495,432.29,68.495,432.29,67.055,402.266,67.055,402.266,63.716,399.339,63.716])
 for(let [x,w] of [[408.536,4.143],[417.163,3.923],[429.106,2.811]])g.rect(new Frame(null,x,67.635),0,0,w+.113,1.104)
 return true
}

