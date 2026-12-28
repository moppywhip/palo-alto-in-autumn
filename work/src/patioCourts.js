import {M,pi,sin,cos,tint} from './palette.js'
import {sign} from './atlas.js'
import {tablet} from './display.js'
import {station,cubby,shortTaps} from './patioBar.js'
import {promotion} from './patioDance.js'
import {drink} from './patioService.js'
import {backHeat} from './patioPlan.js'
const iron=0x292623,black=0x191c1d,walnut=0x552814,cedar=0x854628,zinc=0x7e7769
const copper=0xb57545,cream=0xeee7cf,lamp=0xffcb79
const steel=M.METAL,chrome=M.CHROME,wood=M.PLANK,canvas=M.FABRIC
function heat(t,l){
 const N=l===2?16:9
 t.pole(0,0,.003,.071,.241,iron,steel,.229,N)
 t.pole(0,0,.068,.687,.209,zinc,steel,.202,N)
 t.pole(0,0,.72,.102,.223,0x908b80,chrome,.101,N)
 t.pole(0,0,.822,.914,.043,zinc,chrome,.044,N)
 t.pole(0,0,1.709,.19,.116,0x867565,steel,.114,N)
 t.pole(0,0,1.912,.196,.146,0xeb974a,M.GLOW,.146,N)
 t.pole(0,0,2.114,.045,.409,0xd1c7aa,chrome,.401,N)
 t.pole(0,0,2.154,.108,.401,0xdad6c8,chrome,.188,N)
 if(!l)return
 t.pole(0,0,.663,.019,.213,0x504e49,steel,.212,N)
 t.pole(0,0,1.814,.04,.124,0xa7947b,steel,.124,N)
 t.box(0,1.809,.116,.133,.126,.049,0x4d4339,steel)
 t.disk(0,1.824,.144,.029,.03,black,steel,8)
 t.disk(.001,1.828,.146,.015,.008,0x9f391c,steel,7)
 for(let j=0;j<10;j++){
  const a=pi*.2*j
  t.pole(.153*cos(a),.153*sin(a),1.906,.222,.006,0x60513f,steel,.006,5,false)
 }
 for(let i=0;i<6;i++)t.pole(0,0,1.91+i*.039,.011,.154,0x5d544b,steel,.154,N,false)
 t.box(0,.431,.207,.163,.148,.013,0xf0e4ce,M.FABRIC)
 t.front(0,.472,.215,.128,.039,0xa54024,M.FABRIC)
}
function lampShade(t,l){
 t.pole(0,0,.204,.531,.011,black,steel,.011,6)
 t.pole(0,0,.264,.062,.063,copper,chrome,.033,8)
 t.pole(0,0,.054,.231,.184,iron,steel,.067,12,false)
 t.pole(0,0,.033,.036,.188,copper,chrome,.187,12)
 t.pole(0,0,.027,.014,.174,0xffdfad,M.GLOW,.177,12)
 t.ball(0,.014,0,.049,lamp,M.GLOW,.076,.051,6)
}
function glassRack(t,l){
 for(let k=0;k<8;k++){
  const x=-.407+.119*k
  t.box(x,.123,0,.031,.007,.568,0xc6b59d,chrome)
  t.box(x,.133,0,.021,.015,.553,0x6e645c,chrome)
  if(!l)continue
  for(let j=0;j<3;j++){
   if((j+2*k)%6===0)continue
   const f=t.sub(x+.044,j*.116-.123)
   f.pole(0,0,.116,.004,.032,0xb2bbbe,chrome,.033,7)
   f.pole(0,0,.041,.078,.006,0xb3b9b6,chrome,.005,6)
   f.pole(0,0,-.033,.087,.045,0xabaeae,chrome,.015,7,false)
   f.pole(0,0,-.035,.012,.046,0xd7d9ce,chrome,.043,7,false)
  }
 }
}
function gardenBar(t,l){
 // Reflecting bronze back bar with bottles, a draft tower and a
 // glass rack under the lintel. The low counter remains in the court.
 t.box(0,.51,-.112,5.934,1.021,.28,0xc0a477,M.STUCCO)
 t.box(0,1.036,-.106,6.046,.105,.41,walnut,wood)
 t.box(0,1.085,-.114,6.079,.021,.439,0x9d603f,wood)
 t.box(0,.987,.035,5.881,.019,.028,0xffcd7f,M.GLOW)
 t.box(0,.119,.013,5.957,.183,.059,0x8e7557,M.STONE)
 t.box(0,.962,-1.364,5.942,.083,.728,0x786759,steel)
 t.box(0,.467,-1.427,5.939,.928,.586,0x292827,M.METAL)
 t.box(0,2.217,-1.005,6.025,.17,.117,0x584331,wood)
 t.box(0,2.13,-1.101,5.68,.021,.046,0x90e0c8,M.GLOW)
 for(let s of [-1,1]){
  t.box(2.923*s,1.58,-.583,.169,1.205,.193,0x7c5e46,wood)
  t.box(2.954*s,2.64,-.722,.306,.976,.237,0x907056,wood)
  t.box(2.661*s,1.035,-.665,.559,.047,1.021,walnut,wood)
  // A tied curtain stands clear of the beer taps.
  for(let k=0;k<(l===2?11:6);k++){
   let x=(2.362+k*(l===2?.048:.094))*s
   const c=k%2?0xb49973:0xe8d6ac
   const z=-.544+.054*sin(k*1.521)
   t.beam([2.733*s,1.636,z],[x,2.81,z],.067,.073,c,canvas)
   t.beam([2.733*s,1.643,z-.005],[2.753*s+.42*(x-2.585*s),1.07,z],.059,.094,c,canvas)
  }
  t.box(2.737*s,1.659,-.549,.145,.079,.224,0x846b37,canvas)
 }
 if(!l)return
 for(let u of [-1.857,0,1.857]){
  const q=t.sub(u,-1.474)
  cubby(q,l,6+Math.round(u*1.06),1.836)
  q.box(-.925,1.468,.143,.047,1.221,.144,0x79583b,wood)
  q.box(0,1.018,.256,1.841,.023,.041,0x94cdca,M.GLOW)
  if(!u)continue
  q.box(0,.515,.346,1.657,.715,.063,0x745038,wood)
  for(let k of [-.539,0,.539]){
   q.box(k,.488,.384,.461,.533,.034,0x43413b,steel)
   q.box(k,.722,.41,.23,.019,.047,0xc2aa86,chrome)
  }
 }
 shortTaps(t.sub(-1.762,-.19,pi,1.096),l)
 tablet(t.sub(2.173,-.144,pi),0,0,1.096,l,2)
 t.box(1.517,1.107,-.134,.661,.017,.177,black,steel)
 for(let j=0;j<3;j++)drink(t.sub(.955+.142*j,-.086-.037*(j%2),0,1.101),l,j,j===1)
 t.box(-.54,1.198,-.144,.207,.209,.155,iron,steel)
 t.box(-.551,1.305,-.143,.171,.101,.113,cream,canvas)
 for(let u of [-.408,.531]){
  glassRack(t.sub(u,-.807,0,1.722),l)
  for(let i of [-1,1])t.box(u+.377*i,2.082,-.755,.013,.499,.016,zinc,chrome)
 }
 for(let k=-3;k<=3;k++)t.box(k*.837,.471,.037,.024,.79,.022,0xae8f70,M.STUCCO)
 sign(t,-.123,2.525,-.963,1.234,.249,'THE PATIO',0xf5e1bd,'Fraunces',715,2)
}
function terrace(t,l){
 // The short wall at the east end steps around the curtain. Place
 // trellis lights over the seating, out of reach of the walkway.
 for(let [x,d]of backHeat)heat(t.sub(x,-d),l)
 gardenBar(t.sub(-10.522,-29.969),l)
 for(let i=0;i<2;i++){
  const d=26.308+3.017*i
  const n=18,p=j=>[-6.631-.687*j,(i?3.194:2.833)-.251*sin(j*pi/n),-d]
  for(let j=0;j<n;j++){
   const [x,y,z]=p(j)
   t.pipe(p(j),p(j+1),.007,black,steel,.007,5,false)
   t.pole(x,z,y-.076,.078,.024,black,steel,.022,6)
   t.ball(x,y-.107,z,.036,0xffe3b6,M.GLOW,.061,.035,6)
  }
 }
 t.box(-8.476,2.459,-23.279,3.401,.12,.143,0x775432,wood)
 t.box(-19.251,1.135,-26.767,.079,2.214,6.275,0xcbaa87,M.STUCCO)
 t.box(-19.192,1.086,-26.774,.069,.047,6.271,0x75482e,wood)
 t.box(-16.459,.645,-31.02,5.978,1.37,.095,0x7a4b32,wood)
 t.box(-16.421,1.316,-30.973,6.018,.109,.182,0xb08052,wood)
 if(!l)return
 const q=t.sub(-17.918,-23.77,pi)
 q.box(0,.367,0,1.655,.754,.463,0xb7895e,wood)
 q.box(0,.785,.014,1.684,.092,.573,0x63442c,wood)
 for(let k=-2;k<=2;k++){
  q.box(.307*k,.445,.238,.281,.536,.036,0x8a5b39,wood)
  const n=3+(k+4)%4
  for(let j=0;j<n;j++)q.pole(.312*k,0,.841+.033*j,.034,.132,0xece5d5,M.STONE,.149,11)
 }
 q.box(.394,.891,.176,.629,.106,.096,0xe9c390,canvas)
 for(let [j,d]of [24.336,25.874,28.22].entries())promotion(t.sub(-19.184,-d,-pi/2,1.729),l,j,.714)
 for(let x of [-18.314,-16.247,-14.078])t.box(x,1.878,-30.998,.112,1.096,.078,0x73502c,wood)
 promotion(t.sub(-6.637,-27.637,pi/2,1.639),l,1,.523)
 promotion(t.sub(-6.638,-28.52,pi/2,1.631),l,3,.541)
 const m=t.sub(-7.013,-29.654)
 m.box(0,1.287,.009,.849,2.383,.119,cedar,wood)
 m.front(.007,1.301,.075,.714,2.244,0x935432,wood)
 m.box(.312,1.043,.119,.077,.141,.078,0xae8759,chrome)
 sign(m,0,1.765,.081,.412,.109,'STAFF',cream,'Narrow',720,4)
}
function porch(t,l){
 const q=t.sub(-5.951,-29.292,-pi/2)
 // Service ledge, cabinet and stacked plates behind the opening from
 // the indoor dance floor. A warm line of lamps over the high table.
 q.box(0,1.18,-.141,2.386,2.354,.592,0x744125,wood)
 q.box(0,.524,.09,2.461,.917,.171,0x9a6640,wood)
 q.box(0,.997,.129,2.489,.095,.331,0x422816,wood)
 for(let j of [-1,1])station(q.sub(.583*j,.055),l,j>0)
 const v=t.sub(-1.477,-25.313,pi/2)
 v.box(0,.522,-.034,2.391,1.016,.176,cedar,wood)
 v.box(0,1.036,.018,2.441,.108,.246,walnut,wood)
 v.box(0,1.629,-.024,2.365,.984,.097,0x81512f,M.PLANK)
 v.box(0,2.14,.013,2.452,.131,.241,cedar,wood)
 for(let s of [-1,1])v.box(s*1.144,1.068,.046,.103,2.122,.14,cedar,wood)
 for(let [x,d,h]of [[-3.013,23.833,2.624],[-2.234,25.559,2.344],[-3.947,28.938,2.294],[-1.63,30.221,2.726]])lampShade(t.sub(x,-d,0,h),l)
 if(!l)return
 for(let x of [-.831,-.401,0,.423,.822]){
  const n=2+Math.ceil(2*(1+sin(4.34*x)))
  for(let i=0;i<n;i++)v.pole(x,.019,1.096+.039*i,.038,.126,cream,M.STONE,.149,12)
  if(x!==0)v.box(x,1.457,.039,.157,.365,.116,0xa95b23,M.FABRIC)
 }
 v.box(0,1.307,.067,2.432,.052,.251,zinc,steel)
 for(let j=0;j<3;j++){
  v.front((j-1)*.498,1.751,.049,.331,.4,0xefdfb8,M.FABRIC)
  for(let i=0;i<5;i++)v.front((j-1)*.498,1.807-.039*i,.053,.239,.013,0x584836,M.FABRIC)
 }
 const h=t.sub(-4.631,-31.013)
 h.box(0,1.303,0,1.195,2.588,.145,walnut,wood)
 h.front(0,1.29,.076,1.082,2.446,0x8d5633,wood)
 h.box(.422,1.089,.123,.074,.18,.082,0xd5b173,chrome)
 h.box(0,1.736,.086,.573,.21,.048,black,steel)
 sign(h,0,1.736,.114,.432,.136,'STAFF',cream,'Narrow',690,3)
 for(let i of [0,1])promotion(t.sub(-6.303,-27.281-i*1.174,-pi/2,1.734),l,i,.531)
 const r=t.sub(-.132,-27.247,pi)
 r.box(-3.105,1.124,.019,4.332,.087,.066,0xcdba96,M.STUCCO)
 for(let [j,x]of [-1.914,-3.811].entries())promotion(r.sub(x,-.027,0,1.782),l,j===0?2:3,.592)
 promotion(t.sub(.635,-27.186,pi,1.746),l,1,.523)
 const cap=t.sub(2.634,-37.795)
 cap.box(0,1.667,.004,2.229,.42,.118,0x3f2d25,wood)
 cap.front(0,1.659,.068,2.135,.347,0x40352b,wood)
 sign(cap,0,1.671,.073,1.982,.282,'THE PATIO',0xffdfac,'Fraunces',590,2)
 for(let d of [28.159,30.936,33.668,36.431])t.box(5.416,1.439,-d,.125,2.877,.127,0xc9b99e,M.STUCCO)
 for(let k=0;k<22;k++){
  const d=27.297+.481*k
  t.box(5.377,1.141,-d,.032,2.226,.443,tint(0xaa9871,.907+.14*cos(63.17*k)),wood)
 }
}
export function courts(f,l){terrace(f,l);porch(f,l)}
