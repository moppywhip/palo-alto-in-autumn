// The south side of University, between Centennial Walk and Bryant.
// Local measurements follow the street grid. Building heights and terraces
// use the first-return roof survey and the elevations of 270 and 278.
import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,hypot,min,max,abs,round,ceil,floor,mix,clamp,tint,blend,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,course,reveal,pane,door,shade,blade,canopy} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {ettan} from './ettan.js'
const graphite=0x393d40,steel=0x6b7479,plaster=0xe6e1d5,serena=0xb2aca5,base=0x514c48
const uni=(b,x,z=11.47)=>new Frame(b,x,z,pi)
const N=(b,x,z)=>new Frame(b,x,z,0)
const E=(b,x,z)=>new Frame(b,x,z,-pi/2)
const W=(b,x,z)=>new Frame(b,x,z,pi/2)
function fixture(f,x,z,l,c=0xe9dac8){
 f.box(x,3.72,z,1.179,.061,.147,graphite,M.METAL)
 f.box(x,3.689,z,1.054,.014,.102,c,M.GLOW)
}
function midrail(f,x,y,w,l,z=0){
 f.box(x,y+.984,z,w,.064,.084,steel,M.METAL)
 f.box(x,y+.119,z,w,.053,.078,graphite,M.METAL)
 if(!l)return
 let n=ceil(w/1.343)
 for(let i=0;i<=n;i++)f.box(x+w*(i/n-.5),y+.496,z,.037,.958,.054,graphite,M.METAL)
 if(l===2)for(let i=0;i<n;i++){
  for(let j=1;j<=5;j++)f.box(x+w*((i+j/6)/n-.5),y+.552,z,.014,.835,.029,steel,M.METAL)
 }
}
const frames=(k)=>pic('optics'+k,252,169,(g,w,h)=>{
 let r=rng(97+k)
 g.fillStyle=k===2?'#cfaa83':'#efd9c1';g.fillRect(0,0,w,h)
 for(let y=0;y<5;y++){
  g.fillStyle='#432e28';g.fillRect(0,28+y*34,w,5)
  g.fillStyle='#fff5d6';g.fillRect(0,33+y*34,w,1)
  for(let x=0;x<4;x++){
   let c=r.pick(['#503326','#271b13','#393333','#4e3433','#714729','#996040'])
   let rx=r.b(7,11),ry=r.b(5,8),a=r.b(-.207,.041),shape=r()>.53
   let X=31+x*63,Y=19+y*34
   g.save();g.translate(X,Y)
   g.fillStyle=k===2?r.pick(['#6c5652','#7a6047','#4b5349','#784b46']):'#adcad22f'
   g.strokeStyle=c;g.lineWidth=r.b(1.3,2.8)
   g.beginPath();g.moveTo(-6,-1);g.quadraticCurveTo(0,-6,6,-1);g.stroke()
   for(let s of [-1,1]){
    g.beginPath()
    if(shape)g.ellipse(s*(rx+3),0,rx,ry,s*a,0,TAU)
    else g.roundRect(s*(rx+3)-rx,-ry,2*rx,ry*2,3)
    g.fill();g.stroke()
    g.fillRect((2*rx+4)*s-2,-4,4,3)
   }
   g.restore()
  }
 }
})
const chart=()=>pic('chart',167,222,(g,w,h)=>{
 g.fillStyle='#efeee7';g.fillRect(0,0,w,h)
 let y=9
 for(let [i,s]of ['E','F P','T O Z','L P E D','P E C F D','E D F C Z P','F E L O P Z D','D E F P O T E C','L E F O D P C T'].entries()){
  let a=42/(1+i*.632)
  textFit(g,s,w/2,y+a*.56,w*.822,a,'Sans',800,'#211d1b',6)
  y+=a+6
  if(i===5||i===7){
   g.fillStyle=i===5?'#708568':'#b34238'
   g.fillRect(11,y-2,w-22,2)
  }
 }
})
function opticalRack(q,w,l,N=4,glow=true){
 let u=w/N
 q.box(0,1.841,-.107,w,3.241,.302,0x28282c,M.PLANK)
 q.box(0,.477,.096,w,.628,.576,0x684738,M.PLANK)
 q.box(0,.816,.122,w+.06,.063,.616,0xc5a987,M.PLANK)
 for(let i=0;i<N;i++){
  let f=q.sub(u*(i+.5-N/2),.053)
  const wood=0x373235
  for(let j=0;j<=1;j++)f.front(0,1.26+j*.906,.006,u-.121,.802,0xffffff,glow?M.LIT:M.SIGN,frames((i+j)%3))
  f.box(u*.5,1.884,.043,.073,2.961,.228,wood,M.METAL)
  f.box(0,2.789,.046,u,.084,.296,wood,M.PLANK)
  if(l===2){
   f.box(0,2.78,.094,u-.131,.027,.068,0xffdeb6,M.GLOW)
   for(let j=0;j<11;j++)f.box(0,.861+j*.171,.036,u-.111,.017,.129,steel,M.METAL)
   f.box(0,.622,.333,.401,.022,.067,silver,M.CHROME)
  }
 }
}
function optical(f,l){
 let c=0x3b4046
 room(f,14.694,3.958,12.21,0xc9baab,0xbb8356,0xdbc5ac,.161,.099)
 f.front(0,1.992,-12.266,14.646,3.588,0x3f3a34,M.STONE)
 f.front(0,2.14,-12.243,1.309,1.749,paper,M.LIT,chart())
 if(!l)return
 for(let s of [-1,1]){
  let q=f.sub(s*7.218,-6.146,s*pi/2)
  opticalRack(q.sub(0,.064),11.709,l,8)
  sign(q,0,3.066,.293,4.232,.274,s<0?'OPTICAL':'SUNGLASSES',paper,'Sans',550,14,true)
  let v=f.sub(s*3.785,-7.569)
  opticalRack(v.sub(0,.044),5.096,l,4)
  sign(v,0,3.118,.186,3.711,.397,s>0?'EYE EXAMS':'LENSCRAFTERS',paper,'Sans',478,7,true)
  v=f.sub(s*4.601,-4.318,-pi/2)
  counter(v,3.695,.972,1.112,0x45322c,paper)
  displayCase(v,-.474,.023,2.164,.341,.83,.979,l,graphite)
  tablet(v,1.211,.197,.973,l)
  for(let j=-1;j<=1;j++){
   let x=j*1.377
   chair(v.sub(x,s*.917,s>0?pi:0,.152),l,0x353636,steel)
  }
  // Suspended rectangular light boxes, set back from the glass.
  for(let j=0;j<2;j++){
   let v=f.sub(s*(j*2.8+1.687),-5.94)
   v.box(0,3.855,0,2.292,.131,10.05,0x483b30,M.METAL)
   v.box(0,3.782,0,2.167,.019,9.866,j?0xffd8ac:0xffedd4,M.GLOW)
  }
  let v2=f.sub(s*.613,-.991)
  v2.box(0,1.296,0,.251,2.3,.184,steel,M.METAL)
  v2.box(0,1.443,.112,.331,.543,.067,graphite,M.METAL)
  v2.front(0,1.44,.148,.233,.379,paper,M.LIT,chart())
  // Window displays sit in front of the main product walls.
  let v3=f.sub(s*2.658,-1.293)
  counter(v3,1.796,1.008,.728,0x5c3b2c,paper)
  displayCase(v3,0,.021,1.667,.813,.579,1.006,l,graphite)
  if(l===2)for(let x of [-.571,0,.571]){
   v3.pole(x,0,1.021,.417,.019,steel,M.CHROME)
   for(let i=0;i<3;i++){
    let y=1.135+i*.155
    v3.box(x,y,0,.231,.012,.015,0x3d3129,M.METAL)
    for(let k of [-1,1]){
     v3.disk(x+.055*k,y-.013,.017,.047,.034,0x483c35,M.METAL,11)
     v3.disk(x+.055*k,y-.013,.018,.039,.027,i?0x514a40:0x96918b,M.GLASS,11)
     v3.box(x+.095*k,y,-.057,.009,.01,.161,0x603922,M.PLANK)
    }
   }
  }
 }
 tracklights(f,0,-.596,3.626,13.67,18,l,graphite)
 f.box(-3.31,1.942,-1.551,.021,3.315,1.603,c,M.METAL)
}
function lenses(b,r,l){
 const f=uni(b,135.655),w=14.83
 optical(f,l)
 // Full width glass with a frameless pair of doors, backed by narrow fins.
 let u=w/5
 entry(f,0,-.123,2.187,3.89,steel,l,'270',true,2.542,.161,true)
 for(let s of [-1,1]){
  glazing(f,s*4.194,6.201,.183,3.941,3,graphite,l,-.117,0,.019,.508)
  f.box(s*7.34,4.593,-.067,.151,9.209,.359,graphite,M.METAL)
  for(let j=1;j<=3;j++)f.box(s*(1.071+2.073*j),2.032,-.222,.064,3.674,.24,steel,M.METAL)
 }
 f.box(0,4.18,.049,w,.791,.628,0x555b63,M.METAL)
 sign(f,.008,4.201,.381,5.172,.634,'LENSCRAFTERS',0xffffff,'Sans',488,10,true,true)
 if(l)sign(f,2.848,3.312,-.09,1.611,.316,'EYE EXAMS',paper,'Sans',468,1,true)
 if(l===2)for(let j=-6;j<=6;j++)f.pole(j*1.106,.198,3.746,.047,.064,0xffe4bc,M.GLOW)
 for(let j=-2;j<=2;j++){
  let q=f.sub(j*u,-.043)
  pane(q,0,u-.058,4.56,9.283,2,graphite,23,l,-.113,6.216,.068,0xabb3bd)
  q.front(0,4.978,-.031,u-.043,.805,0x6c757c,M.GLASS)
  for(let y of [5.376,6.673,8.024,9.164])q.box(0,y,.057,u,.084,.222,steel,M.METAL)
  for(let s of [-1,1])q.box(s*(u/2-.027),6.871,.114,.071,4.81,.282,steel,M.METAL)
 }
 f.box(0,9.271,.078,w,.197,.444,graphite,M.METAL)
 let g=f.sub(0,-2.173)
 g.front(0,9.929,0,w,1.733,steel,M.METAL)
 g.box(0,9.273,.948,w,.204,2.063,graphite,M.METAL)
 g.box(0,10.899,-12.94,w,.22,26.014,steel,M.GRAVEL)
 // West elevation facing Centennial Walk, with a louvred steel pergola.
 let q=W(b,128.24,26.49)
 q.front(0,4.661,0,30.04,9.324,0x96897b,M.CONCRETE)
 q.box(0,9.872,-2.016,25.941,2.026,3.757,0x8e8b81,M.STONE)
 q.box(0,9.203,.021,30.04,.187,.243,graphite,M.METAL)
 q.box(-13.519,4.614,1.449,2.986,.193,3.861,0x4e4642,M.METAL)
 for(let i=0;i<8;i++){
  q.box(-13.646,4.793+i*.171,3.329,2.864,.079,.069,graphite,M.METAL)
  q.box(-15.033,4.793+i*.171,1.652,.066,.078,3.311,graphite,M.METAL)
 }
 for(let x of [-15.047,-13.58,-12.138]){
  q.box(x,5.257,3.294,.076,1.428,.079,graphite,M.METAL)
  q.box(x,4.384,1.682,.113,.125,3.318,graphite,M.METAL)
 }
 sign(q,-13.467,3.603,.021,2.072,.328,'LENSCRAFTERS',0xe9e6dd,'Sans',510,6)
 if(l)blade(q,-11.728,3.542,0,1.201,.977,.518,graphite,'EYE EXAMS',paper,l,'Sans',true)
 for(let j=0;j<7;j++){
  const v=q.sub(-9.146+3.668*j,.011)
  for(let y of [5.019,7.044])pane(v,0,2.794,y,y+1.651,2,graphite,23,l,.027,0,.064,0x84939a)
  if(j===3||j===0)door(v,0,.041,1.865,3.047,graphite,l,j?'':'270',true,23)
  else pane(v,0,2.582,.603,3.412,2,steel,23,l,.029,2.691,.064)
  if(j%2===0)canopy(v,0,3.703,3.396,.028,.652,graphite,l)
  if(!l)continue
  v.box(-1.718,1.49,.209,.078,2.981,.367,0x877869,M.CONCRETE)
  v.box(-1.718,3.029,.206,.226,.203,.457,steel,M.METAL)
  v.front(-1.717,3.042,.441,.135,.097,0xffd09c,M.GLOW)
 }
 let v=N(b,135.655,41.51)
 v.front(0,5.43,0,w,10.86,steel,M.METAL)
 for(let j=-2;j<=2;j++){
  pane(v,j*u,u-.141,4.317,9.042,2,steel,23,l,.051,6.622,.082)
  pane(v,j*u,u-.156,.423,3.961,2,steel,56,l,.057,3.036,.089)
 }
 v.box(0,4.247,.317,w,.372,1.015,graphite,M.METAL)
 v.box(0,9.13,.601,w,.217,1.536,graphite,M.METAL)
 midrail(v,0,9.265,14.723,l,1.249)
 v.box(0,9.226,.721,w,.14,1.628,steel,M.METAL)
 door(v,1.369,.108,2.302,3.21,steel,l,'270',true,56)
}
export const centennial={59401:lenses,59404:keen,59687:ettan}

const keenMark=()=>pic('keenSign',304,94,(g,w,h)=>{
 g.strokeStyle='#f4b828';g.lineWidth=6
 g.beginPath();g.ellipse(w/2,h/2,146,42,0,0,TAU);g.stroke()
 textFit(g,'KEEN',w/2,h/2,218,47,'Sans',810,'#ffc035',3)
})
function ashlar(f,x,b,w,h,l,c=serena,foot=false){
 let q=f.sub(x,0)
 q.box(0,b+h*.5,-.194,w,h,.388,c,M.STONE)
 if(foot){
  q.box(0,.542,-.166,w+.015,1.054,.389,base,M.STONE)
  q.box(0,1.064,-.157,w+.018,.039,.417,graphite,M.METAL)
 }
 if(!l)return
 let n=max(1,round(w/.884)),m=max(1,round(h/.5))
 for(let i=1;i<n;i++)q.front(w*(i/n-.5),b+h*.5,.003,.007,h,tint(c,.64))
 for(let i=1;i<m;i++)q.front(0,b+h*i/m,.004,w,.009,tint(c,.701))
}
function loft(f,w,l,side=false){
 // Balcony at the third floor and the recessed glass penthouse above.
 let r=f.sub(0,-2.337),n=max(2,round(w/3.363))
 f.box(0,8.965,-1.28,w,.213,2.627,serena,M.STONE)
 for(let j=0;j<n;j++){
  let a=w/n,x=a*(j+.5-n/2)
  pane(r,x,a-.06,8.916,12.171,2,graphite,23,l,-.115,11.464,.071)
  pane(r,x,a-.056,12.242,15.126,2,steel,23,l,-.117,14.441,.061,0xb9c2c5)
  r.box(x+a/2,12.027,-.011,.136,6.243,.176,steel,M.METAL)
 }
 r.box(0,12.114,.132,w,.263,.546,graphite,M.METAL)
 r.box(0,14.996,.326,w+.262,.193,1.162,graphite,M.METAL)
 if(l)for(let j=0;j<4;j++)r.box(0,15.114+.068*j,.797,w+.401,.042,.163,steel,M.METAL)
 midrail(f,0,8.962,w,l,-.041)
 f.box(0,9.109,-.057,w,.398,.211,0xcbc4bf,M.STONE)
 if(!side){
  for(let s of [-1,1])f.box(s*(w/2-1.273),10.672,-1.193,2.546,3.337,2.306,plaster,stone)
 }
}
const stone=M.STUCCO
function thirdFloor(f,w,l){
 // Two opaque corner boxes bookend the recessed balconies.
 for(let s of [-1,1]){
  let q=f.sub(s*(w/2-2.236),0)
  q.box(0,10.52,-1.971,4.47,3.277,3.854,plaster,stone)
  q.box(0,12.186,-1.812,4.628,.171,4.167,0xdad3c9,M.CONCRETE)
  pane(q,0,2.595,9.368,11.588,2,steel,23,l,.027,10.876,.061,0xafbdc5)
  q.box(0,9.326,.042,2.771,.076,.136,0xc7bcae,M.STONE)
  if(l)for(let k=0;k<3;k++)q.box(0,11.642+.084*k,.035,2.829,.044,.126,graphite,M.METAL)
 }
}
function signBand(f,w,l,logo=true){
 let c=0x3a2e31
 f.box(0,4.068,-.011,w,.809,.511,c,M.METAL)
 if(logo)sign(f,0,4.067,.251,1.724,.506,keenMark(),0xfed98a,'Sans',700,0,true,true)
 if(!l)return
 for(let i=0;i<round(w/.634);i++){
  let x=w*((i+.5)/round(w/.634)-.5)
  f.pole(x,.114,3.653,.035,.043,0xffdfa2,M.GLOW,.043,7)
 }
}
function clerestory(q,w,l){
 q.box(0,4.918,-.152,w,.897,.117,0x4d5255,M.METAL)
 pane(q,0,w,5.298,7.899,round(w/1.59),graphite,23,l,-.193,6.688,.061,0xb6c1c1)
 if(!l)return
 for(let y of [5.977,7.316])q.box(0,y,-.135,w,.042,.073,graphite,M.METAL)
 q.box(0,5.248,-.077,w,.086,.144,graphite,M.METAL)
 q.box(0,7.902,-.068,w,.107,.197,graphite,M.METAL)
}
function boot(q,c,l,sport=false){
 // Low and high cut hiking shoes. Local origin is the sole.
 const tag=0xeab044,sole=sport?0xe4dbc8:0x2e2f2d
 q.box(0,.021,0,.247,.039,.103,sole,M.MATTE)
 q.ball(.119,.035,0,.057,sport?sole:0x282829,M.MATTE,.035,.054,6)
 q.ball(0,.073,0,.143,c,M.FABRIC,.055,.058,7)
 q.box(-.072,.115,0,.108,sport?.036:.096,.105,c,M.FABRIC)
 if(l===2){
  q.box(-.073,sport?.135:.164,0,.064,.009,.067,0x36281b)
  q.box(-.102,.068,.056,.046,.022,.012,tag,M.FABRIC)
  for(let j=0;j<3;j++){
   let x=.008+j*.022
   q.beam([x,.093,.051],[x-.017,.132-j*.009,0],.008,.016,0xffdc9b,M.FABRIC)
  }
  q.beam([-.047,.048,.057],[.005,.117,.045],.012,.014,0x332f28)
  q.beam([.071,.05,.058],[.042,.104,.045],.013,.014,0x332f28)
 }
}
function gearRack(f,w,l,R,aisle=false){
 let wood=0xa76738
 f.box(0,1.721,0,w,3.176,.149,0x75432a,M.PLANK)
 f.box(0,.369,.19,w,.402,.436,wood,M.PLANK)
 const tones=[0xcb8c46,0xcd9837,0xad5b3b,0x53483e,0x434443,0x9e6b39,0xcb7756,0x949a8d,0x496965]
 let n=round(w/.486)
 for(let i=0;i<5;i++){
  const y=.622+i*.442
  f.box(0,y,.205,w,.064,.421,wood,M.PLANK)
  f.box(0,y+.352,.156,w-.102,.036,.053,0xffdfa3,M.GLOW)
  if(i===4||!l)continue
  for(let k=0;k<n;k++){
   const c=R.pick(tones),x=w*((k+.5)/n-.5)
   let q=f.sub(x,.266,R.b(-.341,.432),y+.034)
   if(aisle&&l===2)boot(q,c,1,i===1)
   else{
    q.box(-.012,.079,0,.233,.104,.164,c,M.FABRIC)
    q.box(.117,.053,0,.077,.069,.161,0x332e29,M.MATTE)
    q.box(-.071,.119,0,.118,.102,.163,c,M.FABRIC)
   }
   if(l===2)f.front(x,y,.421,.111,.044,paper,M.MATTE)
  }
 }
 for(let x of [-.5,0,.5])f.box(x*w,1.594,.288,.05,2.919,.084,graphite,M.METAL)
 f.box(0,2.792,.257,w,.459,.103,tint(wood,.625),M.PLANK)
 sign(f,0,2.785,.319,1.221,.384,keenMark(),0xffffff,'Sans',700,0,true)
}
function goods(f,l){
 // Entrance on the right, to the west of the first group of trees.
 let g=f.sub(.37,-.152)
 glazing(g,0,4.977,.276,3.646,1,graphite,l,0,0,.066,.425)
 g=f.sub(-5.213,-.146)
 entry(g,0,0,2.049,3.65,0x443b32,l,'278',true,2.646,.16,true)
 for(let s of [-1,1])glazing(g,s*1.394,.744,.209,3.659,1,0x403e38,l,0,2.649,.054)
 // Open retail corner. Walls stop behind both banks of windows.
 f.box(-2.145,.127,-5.991,12.101,.077,11.994,0xae7047,M.PLANK)
 f.box(-2.145,3.931,-5.991,12.113,.231,11.994,0x463d33,stone)
 f.front(-2.15,2.008,-11.892,12.087,3.912,0x977354,M.PLANK)
 f.sub(3.876,-5.986,pi/2).front(0,2,0,11.953,3.888,0xc3a375,M.STONE)
 if(!l)return
 const c=0xa4653d,R=rng(278)
 for(let i=0;i<4;i++){
  tracklights(f,-2.172,-.676-i*2.974,3.623,11.42,9,l)
  f.box(-2.172,3.639,-1.226-i*2.951,12.028,.24,.177,0x74472c,M.PLANK)
 }
 for(let x of [-5.996,-1.813,1.969])gearRack(f.sub(x,-11.794),3.684,l,R)
 gearRack(f.sub(3.802,-3.812,pi/2),5.011,l,R,true)
 let v=f.sub(-.529,-6.116)
 counter(v,4.181,1.089,1.083,c,0xd4b797)
 sign(v,0,.652,.574,1.927,.599,keenMark())
 tablet(v,-1.327,.105,1.089,l)
 tablet(v,1.368,.105,1.089,l)
 for(let i=0;i<3;i++){
  let a=f.sub(-1.208+1.525*i,-1.224,.051*i-.103)
  let h=[.619,.852,.525][i]
  counter(a,1.242,h,.837,i===1?0x614537:0x80401c,c)
  a.box(0,h+.073,-.147,1.023,.144,.346,0xb98646,M.PLANK)
  if(l===2){
   for(let j=0;j<6;j++){
    const u=a.sub((j%3-1)*.374,j<3?.167:-.156,.33*(j%3-1),h+(j<3?0:.152))
    boot(u,R.pick([0xe18628,0x566346,0x724c2a,0xe5d28e,0xc4a076,0x425259]),l,j>=3)
   }
   let q=a.sub(0,-.223,0,h+.15)
   q.pole(0,0,0,.393,.017,graphite,M.METAL)
   q.box(0,.467,0,.463,.179,.033,graphite)
   sign(q,0,.466,.02,.417,.115,['TRAIL','HIKE','EVERYDAY'][i],paper,'Narrow',590,9)
  }
 }
 for(let k=0;k<7;k++){
  let v=f.sub(-7.141,-2.14-.574*k)
  v.box(0,.652,0,.697,.091,.078,0x855330,M.PLANK)
  v.box(0,1.432,0,.564,2.046,.086,0x855330,M.PLANK)
  let c=[0x853927,0x835424,0x235449,0xbd933a][k%4]
  v.box(.142,1.443,0,.381,.545,.412,c,M.FABRIC)
  v.box(.341,1.402,0,.067,.311,.292,tint(c,.89),M.FABRIC)
  v.box(.381,1.422,0,.024,.053,.151,0xe0aa54,M.FABRIC)
 }
 for(let j=0;j<3;j++){
  let p=f.sub(.224-j*1.432,-3.867)
  p.pole(0,0,2.762,1.212,.018,iron,M.METAL)
  p.pole(0,0,2.614,.234,.251,0xcf8437,M.METAL,.039,12)
  p.pole(0,0,2.592,.025,.211,0xffd8a7,M.GLOW,.21,11)
 }
}

function lobby(f,l){
 const q=f.sub(5.886,0)
 room(q,3.435,7.962,6.726,0xeee3ca,0xb5aba0,0xf2eadc)
 q.box(0,2.967,.004,2.686,.825,.61,0x564e4d,M.METAL)
 sign(q,0,2.956,.318,.901,.344,'278',paper,'Sans',520,14,true,true)
 entry(q,0,-.697,2.686,2.588,0x786e60,l,'',true,2.49,.152,true)
 for(let s of [-1,1])q.box(s*1.367,1.426,-.674,.134,2.77,1.33,base,M.STONE)
 glazing(q,0,2.674,3.376,7.801,2,graphite,l,-.189,0,.048,.388)
 for(let y=3.991;y<7.8;y+=.647)q.box(0,y,-.164,2.666,.038,.104,graphite,M.METAL)
 for(let j=0;j<2;j++){
  let p=q.sub(-.698+j*1.424,-6.631)
  p.front(0,1.423,.006,1.316,2.64,0x564b40,M.METAL)
  for(let s of [-1,1])p.front(s*.287,1.429,.036,.567,2.424,0xad9e87,M.METAL)
 }
 if(!l)return
 q.box(0,6.987,-1.396,2.932,.086,.158,0xffdcad,M.GLOW)
 q.box(0,2.75,-3.124,2.941,.091,5.406,0xfceaca,M.STONE)
 for(let k=0;k<4;k++){
  q.pole(.494*jitter(k),-1.227-k*1.138,2.656,.06,.099,0xffe3b8,M.GLOW,.097,8)
  q.box(0,4.442+k*.732,-4.143,2.791,.082,.516,0xffefb9,M.GLOW)
 }
 for(let x of [-1,1]){
  q.box(x*1.187,4.349,-2.601,.117,2.147,3.135,0xffc474,M.GLOW)
  q.box(x*1.349,1.281,-.266,.099,.334,.127,graphite,M.METAL)
  q.front(x*1.349,1.296,-.201,.061,.061,0x6cb3b4,M.GLOW)
 }
}
const jitter=k=>k%2?1:-1
function keen(b,r,l){
 let f=uni(b,151.34),w=16.54
 goods(f,l)
 lobby(f,l)
 let bands=[[-8.27,-6.981],[-3.445,-2.119],[2.859,4.543],[7.229,8.27]]
 for(let [a,c]of bands)ashlar(f,(a+c)/2,0,c-a,7.846,l,serena,true)
 ashlar(f,0,7.846,w,1.103,l)
 signBand(f.sub(.37,0),4.978,l)
 signBand(f.sub(-5.213,0),3.536,l,false)
 for(let [x,m] of [[.37,4.978],[-5.213,3.536]])clerestory(f.sub(x,0),m,l)
 if(l)blade(f,-2.807,3.518,.02,.822,.618,.651,0x30302d,keenMark(),0xfbe1a4,l,'Sans',true)
 if(l===2)for(let [a,c]of bands){
  let x=(a+c)/2
  f.box(x,.226,.116,.278,.196,.209,graphite,M.METAL)
  f.flat(x,.33,.13,.196,.063,0xffddaa,M.GLOW)
 }
 loft(f,w,l,true)
 thirdFloor(f,w,l)
 let k=E(b,159.61,26.49)
 // Five tall windows facing Bryant. Their awnings return around both corners.
 const d=30.04,step=(d-1.227)/5,open=step-1.227
 for(let j=0;j<=5;j++)ashlar(k,(j-2.5)*step,0,1.227,7.846,l,serena,true)
 ashlar(k,0,7.846,d,1.103,l)
 for(let j=0;j<5;j++){
  let a=k.sub((j-2)*step,0)
  clerestory(a,open,l)
  signBand(a,open,l,j===4)
  if(j>=3){
   glazing(a,0,open,.177,3.683,2,graphite,l,-.181,0,.05)
   a.box(0,.293,-.09,open,.271,.222,base,M.STONE)
   if(l){
    let q=a.sub(0,-.97)
    counter(q,3.755,.748,.881,0x8b522e,0xab7e56)
    for(let i=-3;i<=3;i++){
     let x=i*.488,y=.788+.123*(i%2?1:0)
     q.box(x,(y+.748)/2,0,.408,y-.747,.446,0xd9a059,M.PLANK)
     boot(q.sub(x,.076,.632,y),[0x553c25,0x874b36,0xd39135,0x455c57][(i+3)%4],l)
    }
   }
  }else pane(a,0,open,.315,3.656,3,graphite,j===1?56:55,l,-.15,2.767,.064)
  if(j===1)door(a,0,-.037,2.376,3.508,graphite,l,'',true,56)
  shade(a,0,3.974,open+.065,.19,.982,0x463e39,l,'','Sans',0,.27,.213)
  if(l){
   for(let s of [-1,1])a.pipe([s*(open/2-.218),3.738,1.12],[s*(open/2-.218),4.891,-.059],.019,steel,M.METAL)
  }
 }
 loft(k,d,l,true);thirdFloor(k,d,l)
 let rear=N(b,151.34,41.51)
 for(let i=-2;i<=2;i++){
  let q=rear.sub(3.308*i,0)
  ashlar(q,0,0,3.313,8.959,l,serena,true)
  let v=q.sub(0,.205)
  clerestory(v,2.437,l)
  pane(q,0,2.426,.477,3.693,2,graphite,55,l,.044,2.641)
  if(i===-2)door(q,0,.118,1.264,3.268,graphite,l,'',false,23)
  if(l){
   q.box(0,4.716,.071,2.476,1.286,.11,graphite,M.METAL)
   shade(q,0,3.997,2.576,.103,.893,0x433e3b,l,'','Sans',0,.33,.184)
  }
 }
 loft(rear,w,l,true);thirdFloor(rear,w,l)
 const a=N(b,151.34,26.49)
 a.box(-8.127,11.481,0,.278,7.02,d,0xc9c5bc,M.STONE)
 a.box(0,8.955,0,w,.034,d,0x8b867f,M.GRAVEL)
 a.box(-.318,12.06,0,15.603,.163,27.268,graphite,M.GRAVEL)
 a.box(-.817,15.068,0,14.841,.171,26.212,steel,M.METAL)
 for(let i of [-1,1]){
  a.box(-8.111,13.511,i*13.845,.268,3.183,2.329,plaster,stone)
  a.box(.084,12.172,i*13.999,w-.149,.192,2.028,steel,M.METAL)
  a.box(5.939,13.247,i*12.538,.328,3.392,.388,graphite,M.METAL)
 }
}
