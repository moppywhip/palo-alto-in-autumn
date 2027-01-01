// Page Mill & El Camino, VTA 64446. The low glass canopy follows the
// bend of Page Mill. The stop flag is at the west end of the apron.
// A separate solar pole at the east carries the bike lane sign.
import {M,pi,cos,sin,rng} from './palette.js'
import {ash,bollard} from './calAshPlan.js'
import {seatRow} from './benches.js'
import {glass} from './display.js'
import {pic,sign,textFit} from './atlas.js'
import {lip,red} from './calMayfieldCurb.js'

export const pageShelter=[-272.46,387.28,.113,.174]
const paper=0xe5e6dd,powder=0xccd1c9,aluminum=0x9b9f99,dark=0x354042,wood=0xab7550
const flag=[-4.76,1.57,-pi/2],solar=[4.179,1.656,-pi/2],trash=[2.995,-.109,.127]
const bench=[.867,-.365]
export function stopPaving(p,f){
 // Rejoin the park path behind the roof without interrupting the
 // accessible boarding area. Cut the outer corners to the curb radius.
 p.put(f,[-277.382,383.106,-268.034,384.162,-267.943,389.745,-271.31,389.353,
  -275.546,388.985,-277.733,388.879],pageShelter[3],0xb6b4ac,M.CONCRETE)
}
function routes(){
 return pic('Page Mill 64446',192,342,(c,w,h)=>{
  const block=(y,d,k)=>{c.fillStyle=k;c.fillRect(0,y,w,d)}
  const line=(v,y,s,k='#ffffff')=>textFit(c,v,w/2,y,w-20,s,'Narrow',735,k,1)
  block(0,h,'#f2f2e9')
  line('VTA',22,34,'#1c5883')
  block(48,73,'#af2f3f')
  line('EXPRESS',63,19)
  line('101  102',96,35)
  block(128,54,'#aa3241')
  line('103  104',155,36)
  block(189,104,'#20668f')
  line('89',227,69)
  line('VA HOSPITAL',275,22)
  line('STOP  64446',319,22,'#1b5071')
 })
}
function pole(q,l){
 q.pole(0,0,-.046,3.224,.039,aluminum,M.METAL,.035,8)
 q.box(.137,2.698,0,.445,.785,.055,paper,M.METAL)
 q.box(.138,2.123,.017,.474,.249,.053,paper,M.METAL)
 q.box(.111,1.843,-.019,.272,.277,.045,aluminum,M.METAL)
 if(!l)return
 for(const s of [-1,1]){
  const p=q.sub(0,0,s<0?pi:0)
  sign(p,.137*s,2.698,.032,.433,.759,routes())
  const t=.017*s+.032
  p.front(.138*s,2.189,t,.441,.074,0x184675,M.MATTE)
  sign(p,.138*s,2.19,t+.004,.389,.046,'DUMBARTON EXPRESS',paper,'Narrow',710)
  sign(p,.138*s,2.08,t,.39,.108,'DB1',0x175885,'Sans',740)
 }
 q.pole(0,0,.939,.268,.047,0xd9dcd6,M.METAL,.048,9)
 for(let y of [1.774,2.126,2.597,2.944])q.pole(0,0,y,.026,.049,dark,M.METAL,.049,8)
}
function reader(q,l){
 q.box(0,.013,0,.439,.049,.447,aluminum,M.METAL,31)
 q.pole(0,0,.018,3.951,.105,powder,M.METAL,.073,10,'end')
 q.pole(0,0,.021,.073,.152,aluminum,M.METAL,.118,11)
 q.beam([-.511,3.963,.023],[.47,4.168,.023],.071,.553,dark,M.METAL)
 q.box(0,3.499,-.125,.192,.274,.246,dark,M.MATTE)
 q.box(0,2.535,.098,.614,.606,.028,paper,M.METAL)
 q.box(.007,1.876,.113,.338,.481,.026,paper,M.METAL)
 if(!l)return
 q.front(0,2.535,.116,.594,.589,0x262e2d,M.MATTE)
 q.front(0,2.535,.12,.568,.563,paper,M.MATTE)
 sign(q,0,2.376,.126,.516,.099,'BIKE LANE',0x26302e,'Narrow',780)
 const line=(x,y,X,Y,w=.012)=>q.pipe([x,y,.135],[X,Y,.135],w,0x26302e,M.MATTE,w,5,false)
 for(const x of [-.137,.137])for(let j=0;j<13;j++){
  const a=j*2*pi/13,k=a+2*pi/13
  line(x+.091*cos(a),2.543+.091*sin(a),x+.091*cos(k),2.543+.091*sin(k),.009)
 }
 line(-.137,2.543,-.045,2.67)
 line(-.137,2.543,.017,2.543)
 line(-.067,2.718,.017,2.543)
 line(.017,2.543,.095,2.657)
 line(-.043,2.645,.094,2.666)
 line(.137,2.543,.078,2.733)
 line(-.113,2.714,-.048,2.714)
 line(.078,2.733,.136,2.733)
 for(const [v,y]of [['NO',2.019],['PARKING',1.914],['ANY TIME',1.766]])
  sign(q,0,y,.131,.316,.078,v,0x963a39,'Narrow',745)
 for(const s of [-1,1])for(const k of [-1,1])q.pole(s*.153,k*.151,.034,.04,.024,dark,M.METAL,.023,6,'end')
}
function bin(q,l){
 q.pole(0,0,.004,.848,.271,0x243531,M.METAL,.29,14,'end')
 q.pole(0,0,.86,.119,.298,0x405751,M.METAL,.284,14)
 q.pole(0,0,.981,.117,.28,0x40514c,M.METAL,.115,14)
 q.box(0,.928,.273,.242,.076,.041,0x1d2623,M.MATTE)
 if(l){
  q.front(0,.693,.293,.19,.209,paper,M.MATTE)
  sign(q,0,.709,.298,.16,.078,'TRASH',dark,'Sans',720)
 }
}
function slats(q,l){
 for(const x of [-.278,.278]){
  q.box(x,.218,0,.064,.397,.062,aluminum,M.METAL,15)
  q.box(x,.031,0,.117,.063,.147,aluminum,M.METAL,31)
  q.box(x,.384,0,.071,.065,.481,dark,M.METAL,15)
 }
 for(let j=0;j<5;j++)q.box(0,.439,j*.102-.204,1.802,.052,.094,j%2?wood:0xb18156,M.PLANK)
 if(l>1)for(const x of [-.276,.276])for(let j=0;j<5;j++)q.pole(x,j*.102-.204,.463,.006,.009,
  aluminum,M.METAL,.01,7,'end')
}
// The two shallow U frames turn into the rails under the roof. Round
// the shoulders in the same section as the uprights at every detail level.
function rib(q,z,l){
 const n=l===2?8:l?5:3
 for(const s of [-1,1]){
  const elbow=j=>[s*(1.672+.259*cos(pi*j/(2*n))),1.993+.259*sin(pi*j/(2*n)),z]
  q.pole(s*1.931,z,-.027,2.02,.066,powder,M.METAL,.066,9,false)
  for(let j=0;j<n;j++)q.pipe(elbow(j),elbow(j+1),.067,powder,M.METAL,.067,9,false)
  if(l)q.pole(s*1.931,z,-.013,.036,.092,aluminum,M.METAL,.084,8,'end')
 }
 q.pipe([-1.672,2.252,z],[1.672,2.252,z],.066,powder,M.METAL,.066,9,false)
}
function casePanel(q,l){
 q.box(0,1.506,0,1.524,.962,.075,aluminum,M.METAL)
 for(const s of [-1,1]){
  const f=q.sub(0,0,s<0?pi:0)
  f.front(0,1.505,.042,1.466,.899,0x455255,M.METAL)
  if(!l)continue
  f.front(0,1.512,.046,1.411,.814,0x657674,M.MATTE)
  f.front(0,1.839,.05,1.364,.109,0x305571,M.MATTE)
  sign(f,0,1.839,.055,1.187,.065,'PAGE MILL   •   EL CAMINO',paper,'Sans',720)
  // Route diagram and separate schedule pockets inside the case.
  for(const k of [-1,1]){
   const a=f.sub(k*.341,0)
   a.front(0,1.444,.051,.636,.592,0xd3d8ca,M.MATTE)
   a.front(0,1.662,.055,.58,.087,k<0?0x275a80:0x9e4041,M.MATTE)
   sign(a,0,1.661,.06,.509,.058,k<0?'89   VA HOSPITAL':'EXPRESS',paper,'Narrow',710)
   if(l>1)for(let j=0;j<11;j++){
    const w=j%4?.522:.318
    a.front((w-.524)*.5,1.562-j*.036,.056,w,j%4?.005:.013,j%4?aluminum:dark,M.MATTE)
   }
  }
  glass(f,0,1.424,1.091,1.928,.065,.641)
 }
}
function canopy(q,l){
 for(const z of [-.821,.764])rib(q,z,l)
 q.box(0,2.355,.013,4.317,.059,2.031,0x9ab7b1,M.METAL)
 q.box(0,2.405,.044,1.382,.058,2.03,0x677f80,M.METAL)
 if(l){
  q.box(0,2.439,.031,1.297,.02,1.966,0x384e58,M.METAL,31)
  for(let j=-4;j<=4;j++)q.flat(0,2.45,j*.199,1.273,.012,0x647979,M.METAL)
  for(let x of [-1.759,-.736,.736,1.759])q.box(x,2.299,-.026,.056,.059,1.826,aluminum,M.METAL)
  q.box(0,2.293,.01,1.038,.08,1.067,dark,M.METAL)
  q.box(0,2.243,.051,.911,.022,.26,0xf8f8de,M.GLOW)
  for(let x of [-.731,.731])q.box(x,2.409,0,.025,.088,2.064,powder,M.METAL)
 }
 // Transparent rear screen and the two feet of its centre joint.
 for(const x of [-1.079,.912])if(l)glass(q,x,1.684,.236,2.178,-.807,.319)
 q.pole(-.16,-.824,-.015,.279,.039,powder,M.METAL,.039,7,'end')
 casePanel(q.sub(-1.932,-.017,-pi/2),l)
}
function shelter(b,_,l){
 const f=ash(b),q=f.sub(...pageShelter)
 canopy(q,l)
 slats(q.sub(...bench),l)
 pole(q.sub(...flag),l)
 reader(q.sub(...solar),l)
 bin(q.sub(...trash),l)
 // Follow the slight curve down to the street. The curb face sits
 // outside the survey curb by 5 mm to keep the red paint continuous.
 lip(f,[-280.02,388.86,-275.524,389.089,-271.318,389.454,-267.259,389.922,-258.457,391.057],
  red,.158,.209,.002)
 if(!l)return
 const r=rng(64446)
 for(let i=0;i<73;i++){
  const t=(i+r.b(.367,.629))/73
  const v=f.sub(-275.52+t*8.172,389.089+t*.821,.101)
  v.flat(0,.162,r.b(-.053,.052),r.b(.015,.075),r.b(.009,.062),
   r.pick([0x746356,0x916c61,0xcaa388]),M.CONCRETE)
 }
}
export function stopWalls(g,f){
 const q=f.sub(...pageShelter),seat=q.sub(...bench)
 seatRow(g,seat,'Page Mill & El Camino',2,.853,.465)
 g.rect(seat,0,0,1.804,.498,.038)
 g.rect(q,0,-.821,3.937,.104,.066)
 g.rect(q,-1.931,-.031,.114,1.681,.063)
 bollard(g,q,1.931,.764,.082)
 for(const [[x,z],r]of [[flag,.05],[solar,.126],[trash,.31]])bollard(g,q,x,z,r)
}
export function addStop(insert){
 const q=ash(null).sub(...pageShelter)
 insert(q.x,q.z,shelter,null,14.735)
}
