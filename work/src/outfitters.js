// Looking in from University, the casework follows the curved maple
// soffit on the left. The open steel ceiling and suspended vintage bike
// run down the aisle. Display locations beyond the photo views are estimated.
import {Frame,unit} from './mesh.js'
import {M,pi,TAU,sin,cos,clamp,mix,tint,rng,abs,hypot} from './palette.js'
import {pic,textFit,sign} from './atlas.js'
import {silver,paper,iron,bronze} from './millwork.js'
import {glass,tablet} from './display.js'
import {roadBike,classic,cityBike,gravel,race,mountain} from './roadbike.js'
const maple=0xd4a264,oak=0x9d7043,dust=0x97856c
const dark=0x252422,frame=0x474443,steel=0x9d9d99,shelf=0x6a6357
const wall=0xc1b5a1,floor=0xb89974,ceiling=0x302f30
const team=0x455d46,yellow=0xeac049,black=0x242427
const jerseyColors=[0x707960,0xb33b36,0x686c7b,0x41444b,0xc9c3ac,0x24566c,0x85545a]
// Positions are used again by the walking solver.
const bar=q=>q.sub(-3.281,-8.583,-pi/2)
const road=q=>q.sub(1.438,-5.855,.058)
const lounge=q=>q.sub(1.53,-11.348,-.024)
const test=q=>q.sub(-3.931,-16.931,-pi/2)
const trail=q=>q.sub(.092,-16.344)
export function outfitterWalls(g,q){
 g.rect(bar(q),0,-.744,11.125,2.719)
 g.rect(q,4.485,-7.443,1.197,11.744)
 g.rect(q,-4.425,-2.096,1.238,1.983)
 g.rect(road(q),0,0,1.948,3.259)
 g.rect(test(q),0,-.161,4.024,1.936)
 g.rect(q,4.203,-15.99,1.603,5.497)
 g.rect(trail(q),0,0,2.029,3.261)
 g.rect(lounge(q),0,0,2.094,2.911)
 g.rect(q,0,-20.886,9.976,1.386)
}
export function shoppers171(q,at){
 // Employee positions are already behind the solid service counter.
 at(q,-4.324,-7.024,.104,0,45,.979,0x495a42)
 at(q,-4.306,-9.842,-.28,1,49,1.094,0x24282e)
 at(q,-4.232,-12.279,-3.052,1,51,.947,0xb38544)
 at(q,-4.089,-16.835,.716,1,50,1,0x414d5c)
 at(q,-1.909,-6.821,-2.964,2,48,.994)
 at(q,-1.933,-9.972,3.02,3,50,1.034)
 at(q,-.221,-5.569,.191,2,49,.961)
 at(q,3.374,-8.369,-.261,4,21,.956)
 at(q,3.448,-12.104,.261,2,49,1.036)
 at(q,2.873,-17.161,.224,2,48,1)
 at(q,-1.639,-17.016,.231,4,24,.967)
 at(q,1.896,-19.697,-1.307,4,32,.992)
 at(q,-1.893,-19.546,-1.218,2,20,.951)
 at(q,.457,-13.784,2.339,3,28,1)
 at(lounge(q),.642,.719,pi,5,25,1.02)
 at(lounge(q),.596,-.713,pi-.018,5,50,.992)
 at(q,-.106,-11.485,.016,3,24,1)
}
function hall(f,l){
 f.box(0,-.088,-11.114,10.481,.176,21.492,floor,M.STAINED)
 f.box(0,4.498,-11.096,10.531,.226,21.201,ceiling,17)
 f.box(0,2.331,-21.628,10.563,4.812,.19,wall,1)
 for(let d of [-1,1]){
  const q=f.sub(5.172*d,-11.309,d*pi/2)
  q.box(0,2.386,0,21.521,4.804,.216,wall,1)
  q.box(0,.083,.121,21.517,.166,.038,frame,17)
 }
 f.box(0,3.788,-.495,10.371,1.658,.427,wall,1)
 f.box(0,3.347,-.798,10.121,.621,.278,wall,1)
 for(let i=0;i<15;i++){
  const v=f.sub(0,-1.105-1.396*i)
  v.box(0,4.306,0,10.344,.136,.147,frame,M.METAL)
  v.box(0,3.997,0,10.298,.053,.058,frame,M.METAL)
  if(l===2)for(let j=-8;j<9;j++)v.beam([j*.594,4.284,0],[(j+.5)*.594,3.99,0],.029,.032,0x373235,17)
 }
 // Long circular ducts and insulated rectangular trunk.
 for(let x of [-.663,3.511]){
  f.pipe([x,3.692,-1.615],[x,3.692,-21.467],.243,frame,17,.243,14)
  for(let j=0;j<=14;j++)f.pipe([x,3.692,-1.748-j*1.386],[x,3.692,-1.775-j*1.386],.252,ash,17,.251,14)
 }
 f.box(-.062,3.896,-11.501,.69,.404,19.911,0x383535,17)
 for(let i=0;i<5;i++){
  let z=-2.711-4.293*i
  f.box(-.997,3.621,z,.573,.274,.512,ash,17)
  f.box(-1.188,3.491,z,.235,.048,.481,frame,17)
 }
 for(let x of [-1.526,1.119,3.028]){
  f.box(x,3.734,-11.343,.058,.086,20.09,black,17)
  for(let j=0;j<12;j++){
   const q=f.sub(x,-1.901-j*1.709)
   q.pole(0,0,3.544,.186,.034,dark,17,.021,6)
   for(let d of [-1,1]){
    const t=d*(x===3.028?.121:.059)
    q.pipe([0,3.573,.036*d],[t,3.391,.068*d],.046,ash,17,.064,8)
    q.pipe([t,3.391,.068*d],[t*1.031,3.381,.07*d],.052,0xffedd3,20,.052,8)
   }
  }
 }
 for(let d of [-1,1]){
  f.box(d*5.027,2.047,-1,.164,4.133,.294,frame,17)
  f.box(d*4.941,3.286,-1.33,.361,.072,.363,silver,17)
  f.box(d*4.942,3.216,-1.329,.286,.121,.256,dark,17)
 }
}
const ash=0x5c5653
function canopy(v,l){
 let N=l===2?26:11
 // Plywood at this edge changes to exposed black roof trusses over the aisle.
 const curve=t=>[t*6.442,1.546-t*t*2.031]
 for(let i=0;i<N;i++){
  const [x,z]=curve(2*i/N-1),[X,Z]=curve(2*(i+1)/N-1)
  let q=(x,z,y)=>v.p(x,y,z)
  v.b.quad(q(x,z,3.098),q(X,Z,3.098),q(X,Z,3.194),q(x,z,3.194),oak,80)
  v.b.quad(q(x,-1.8,3.106),q(X,-1.8,3.106),q(X,Z,3.106),q(x,z,3.106),tint(maple,1+.046*cos(i*1.859)),80,[0,-1,0])
  v.b.quad(q(x,z,3.183),q(X,Z,3.183),q(X,-1.8,3.183),q(x,-1.8,3.183),maple,80)
  if(i%5===2){
   v.pole(x,z-.426,3.186,1.173,.013,iron,17,.012,6)
   v.pole(x,z-.322,3.064,.036,.063,0xffd397,20,.062,8)
  }
 }
}
function jersey(f,l,col,memorabilia=false){
 // Raglan shoulders, split zip, curved hem and contrasting sleeve cuffs.
 const trim=memorabilia?yellow:0xd5c9ae
 const q=(x,y,z=0)=>f.p(x,y,z)
 const b=f.b
 for(let d of [-1,1]){
  const p=(x,y,z)=>q(x*d,y,z),head=p(.067,.603,0)
  b.quad(q(0,0,.039),p(.193,.017,.022),p(.206,.565,0),q(0,.593,.052),col,M.FABRIC)
  b.quad(p(.193,.017,.022),p(.197,.024,-.043),p(.219,.57,-.019),p(.206,.565,0),col,M.FABRIC)
  b.quad(p(.189,.026,-.043),q(0,.008,-.074),q(0,.606,-.03),p(.219,.57,-.019),col,M.FABRIC)
  b.quad(p(.191,.416,.009),p(.364,.369,-.012),p(.395,.497,-.013),p(.2,.573,0),col,15)
  b.quad(p(.349,.377,-.011),p(.375,.366,-.008),p(.407,.494,-.012),p(.376,.504,-.013),trim,15)
  b.tri(head,q(0,.607,.039),p(.197,.569,.004),col,15)
  f.pipe([.096*d,.593,.016],[.188*d,.458,.023],.004,trim,0,.003,4)
 }
 f.pole(0,.005,.562,.059,.077,col,15,.081,9)
 f.front(0,.295,.059,.407,.123,trim,15)
 f.box(0,.288,.066,.009,.564,.014,0x726654,17)
 if(memorabilia){
  sign(f,0,.297,.069,.419,.093,'PALO ALTO',0x184936,'Narrow',871,3)
  sign(f,0,.189,.072,.26,.074,'Bicycles',paper,'Script',400)
 }
}
function archive(q,l){
 q.box(0,1.964,0,1.183,1.103,.063,0x452e21,M.MAPLE)
 q.front(0,1.964,.041,1.096,1.057,paper,M.STUCCO)
 jersey(q.sub(0,.118,0,1.673),l,team,true)
 glass(q,0,1.134,1.462,2.465,.212,.241)
}
function hang(f,l,kind,index,y,angle=0){
 let v=f.sub(0,0,angle,y)
 roadBike(v,l,kind,index,kind===classic?0xc32c1a:0)
 for(let [x,H] of [[-.256,.808],[.342,.884]])v.pole(x,0,H,4.332-y-H,.004,steel,17,.005,4)
}


function boxwall(q,W,l,seed){
 let r=rng(seed)
 for(let j=0;j<4;j++){
  const t=1.387+.344*j
  q.box(0,t,.205,W,.044,.44,j===0?oak:maple,80)
  let x=-W/2+.05
  while(x<W/2-.211){
   let w=Math.min(r.b(.247,.348),W/2-x),f=q.sub(x+.5*w,.184,0,t+.177)
   let c=r.pick([0xceb284,0xbb9c6f,0xebd4ad,0x97754a,0x443e3a])
   f.box(0,0,0,w-.012,.301,.292,c,M.MATTE)
   if(l===2){
    f.front(0,.083,.147,w*.542,.079,0xece7db,M.MATTE)
    f.front(-w*.091,.083,.148,.044,.027,dark,M.MATTE)
    f.box(0,-.047,.149,w-.018,.021,.01,0xbc9e76,15)
    for(let n=0;n<4;n++)f.box(.018+.006*n,.089,.15,.003,.047,.003,iron,17)
   }
   x+=w
  }
 }
}
function helmet(q,l,k){
 let c=[0xe3dacb,0x272429,0xde8c41,0xacb09d,0x3c5b73,0xbc3320][k%6]
 q.ball(0,.112,0,.102,c,18,.089,.134,l===2?10:6)
 q.ball(0,.064,0,.107,0x24262a,18,.053,.136,8)
 for(let i=-2;i<=2;i++){
  let a=.031*i
  q.ball(a,.168-.006*i*i,.025,.016,dark,18,.033,.095,6)
 }
 for(let d of [-1,1])q.pipe([d*.079,.044,-.041],[0,-.051,.02],.008,dark,18,.008,4)
}
function helmets(q,w,l,n){
 q.box(0,1.241,0,w,2.411,.238,maple,80)
 for(let j=0;j<3;j++){
  let y=.661+j*.526
  q.box(0,y,.247,w,.042,.411,steel,17)
  q.box(0,y-.027,.429,w,.016,.024,0xffe0ae,M.GLOW)
  for(let k=0;k<n;k++){
   let a=q.sub(((k+.5)/n-.5)*w,.26,.083*cos(k+j),y+.032)
   helmet(a,l,14*j+k)
   if(l===2){
    a.box(0,.149,.153,.061,.091,.017,paper,18)
    a.front(0,.131,.163,.043,.023,dark,18)
   }
  }
 }
 sign(q,0,2.223,.126,w*.623,.184,'HELMETS',0x28221c,'Sans',581,18)
}
function display(v,w,l){
 v.box(0,.231,0,w,.461,.722,ash,17)
 v.box(0,.061,.013,w-.025,.112,.713,iron,17)
 v.box(0,.742,-.31,w,.588,.073,oak,80)
 for(let y of [.472,.729,.969]){
  v.box(0,y,0,w,.025,.723,alloy,17)
  v.box(0,y+.021,.311,w,.016,.041,0xffe4af,M.GLOW)
 }
 for(let a of [-1,1])v.box(a*(w*.5-.019),.703,.335,.029,.571,.026,silver,17)
 glass(v,0,w,.402,.996,.334,.256)
 const r=rng(w)
 for(let y of [.51,.769]){
  for(let i=0;i<8;i++){
   let f=v.sub(w*((i+.5)/8-.5),.166,.05*cos(i),y)
   f.box(0,.061,0,.177,.129,.21,r.pick(jerseyColors))
   f.box(0,.105,.116,.129,.054,.018,paper)
   if(l===2)f.ring(0,.091,.134,.045,.037,.009,0x323233,17,9,0,TAU)
  }
 }
}
const alloy=0xafb0ae
function service(v,l){
 canopy(v,l)
 const w=v.sub(0,-1.687)
 for(let i=-3;i<=3;i++){
  let q=w.sub(i*1.597,0)
  q.box(0,.606,.153,1.57,1.206,.516,ash,M.METAL)
  q.box(0,1.183,.179,1.623,.042,.589,maple,80)
  for(let j=1;j<5;j++){
   q.box(0,.222*j,.416,1.541,.203,.024,tint(ash,1.247),17)
   q.box(0,.222*j+.076,.447,.311,.019,.047,silver,19)
  }
 }
 boxwall(w.sub(-2.669,0),5.752,l,7123)
 boxwall(w.sub(3.879,0),3.486,l,913)
 archive(w.sub(1.128,0),l)
 helmets(w.sub(-4.49,.061),1.819,l,5)
 for(let k=0;k<9;k++){
  let p=w.sub(-4.884+k*.651,.021)
  p.box(0,2.803,.212,.641,.309,.552,k%2?0xbb9364:0xccab78)
  if(l===2)p.front(0,2.806,.503,.141,.104,paper)
 }
 display(v.sub(-1.142,.126),2.519,l)
 display(v.sub(1.589,.126),2.932,l)
 v.box(-3.802,.478,.026,2.732,.934,.936,maple,80)
 v.box(-3.796,.977,.052,2.756,.059,.963,ash,17)
 v.box(4.189,.493,0,2.276,.998,.914,maple,80)
 v.box(4.185,1.033,.016,2.32,.07,.926,dark,17)
 for(let i=0;i<3;i++){
  let q=v.sub(-4.49+i*.644,0)
  q.box(0,.671,.502,.575,.339,.021,frame,17)
  for(let j=0;j<3;j++)q.box(0,.524+j*.127,.524,.536,.086,.013,[black,0x474342,0x887554][i],18)
 }
 for(let x of [.161,3.711]){
  tablet(v,x,-.146,1.016,l,2)
  tablet(v,x+.244,.318,1.02,l,1)
  let q=v.sub(x-.418,.233,0,1.018)
  for(let i=0;i<4;i++)q.box(0,.011+i*.012,0,.211,.01,.161,i%2?0xe2a542:paper,18)
 }
 // Thin pendant cords and brushed aluminum half shades.
 for(let i=-3;i<=3;i++){
  let q=v.sub(i*1.472,.234)
  q.pole(0,0,2.213,.901,.006,iron,M.METAL,.006,5)
  q.pole(0,0,2.104,.133,.147,silver,M.METAL,.036,13)
  q.pole(0,0,2.099,.012,.114,0xffebcc,M.GLOW,.118,13)
 }
}


function backwall(f,l){
 // Rotate the front wheel up to a high wall hook and place each set
 // of bars slightly above the next to interleave the drops.
 f.box(0,1.863,-21.426,9.93,3.758,.172,0xaca597,M.STUCCO)
 f.box(0,3.655,-20.962,10.183,.113,1.152,oak,M.MAPLE)
 f.box(0,3.591,-20.517,9.991,.031,.051,0xffe1aa,M.GLOW)
 const q=f.sub(0,-20.864)
 const count=12
 for(let j=0;j<count;j++){
  let x=(j-5.5)*.791,y=1.234+(j%2)*.313
  let v=q.sub(x,0,-pi/2,y)
  // The rear wall is below this row in the plan. Pitch the complete bicycle
  // once, preserving the radial normals on the wheels.
  const b=f.b,start=b.vi
  roadBike(v,1,[race,gravel,classic,mountain,cityBike][j%5],j)
  const a=-1.541,c=cos(a),s=sin(a)
  for(let i=start;i<b.vi;i++){
   const k=i*5,m=i*4
   const X=b.v[k+2]-v.z,Y=b.v[k+1]-v.y
   b.v[k+2]=v.z+c*X-s*Y-.436
   b.v[k+1]=v.y+s*X+c*Y+.019
   const u=b.n[m+2],w=b.n[m+1]
   b.n[m+2]=Math.round(c*u-s*w)
   b.n[m+1]=Math.round(s*u+c*w)
  }
  q.box(x,1.643,-.421,.077,3.234,.076,frame,M.METAL)
  q.box(x,y+.839,-.227,.027,.035,.398,frame,M.METAL)
  q.box(x,y+.791,-.043,.036,.114,.032,frame,M.METAL)
  if(l===2)q.box(x+.036,y+.794,-.142,.043,.042,.136,black,M.METAL)
 }
}


function tools(q,l){
 q.box(0,.451,-.554,3.863,.902,.691,0x2c3a46,17)
 q.box(0,.911,-.553,3.872,.043,.747,maple,80)
 q.box(0,1.628,-.853,3.944,1.36,.077,ash,17)
 for(let i=-4;i<=4;i++){
  let f=q.sub(.391*i,-.688)
  f.box(0,1.137,0,.071,.43,.064,[0xad291b,0x677026,0x3e485c][(i+5)%3],18)
  f.box(0,1.376,0,.091,.064,.096,silver,17)
  f.pipe([0,1.709,0],[0,1.977+.146*sin(i),0],.016,steel,17,.023,7)
  f.ring(0,1.987+.146*sin(i),0,.039,.036,.012,alloy,17,11,0,TAU)
 }
 q.pole(.376,.073,0,1.963,.051,bronze,17,.039,9)
 q.box(.26,1.454,.238,.271,.098,.439,black,M.METAL)
 q.box(0,.066,.372,1.395,.071,.072,iron,M.METAL)
 roadBike(q.sub(.416,.477,0,.604),l,mountain,4)
 sign(q,0,2.792,-.748,3.274,.337,'SERVICE',paper,'Sans',640,19)
}
function clothing(q,l,n){
 q.box(0,1.537,0,n*.402,2.99,.153,oak,80)
 q.box(0,2.376,.203,n*.403,.064,.583,maple,80)
 q.pipe([-.2*n,1.724,.312],[.2*n,1.724,.312],.018,silver,M.METAL,.018,6)
 for(let i=0;i<n;i++){
  let x=.4*(i+.5-n/2)
  const p=q.sub(x,.253,-1.126)
  p.pipe([0,1.669,0],[0,1.76,0],.009,alloy,19,.007,6)
  for(let k of [-1,1])p.pipe([0,1.68,0],[k*.207,1.541,0],.011,maple,80,.015,6)
  jersey(p.sub(0,0,0,1.045),l,jerseyColors[(i*3+5)%7])
  if(i%2)helmet(q.sub(x,.22,0,2.419),l,i)
 }
 for(let d of [-1,1])q.box(n*.2*d,1.701,.241,.034,.051,.505,frame,17)
 q.box(0,.282,.211,n*.392,.543,.541,ash,17)
 q.box(0,.541,.223,n*.404,.063,.551,oak,80)
 for(let j=0;j<n;j++){
  const h=q.sub(.391*(j+.5-n/2),.22)
  for(let i=0;i<3+j%3;i++)h.box(.006*cos(i),.596+i*.041,.01*sin(i),.319,.039,.359,jerseyColors[(j+2+(i>2))%7],15)
 }
}
function wing(q,l){
 const p=q.sub(4.857,-7.397,pi/2)
 helmets(p.sub(3.634,0),4.045,l,12)
 clothing(p.sub(-.424,0),l,10)
 clothing(p.sub(-4.295,0),l,8)
 const w=q.sub(4.361,-15.928,pi/2)
 w.box(0,.127,0,5.18,.246,.971,frame,17)
 w.box(0,1.656,-.478,5.179,3.323,.141,0x8d8471,80)
 w.box(0,1.525,0,5.211,.061,.893,maple,80)
 for(let s of [-1,1]){
  let v=w.sub(1.332*s,.034)
  roadBike(v.sub(0,0,0,.256),l,cityBike,s+2)
  roadBike(v.sub(0,0,0,1.567),l,gravel,s+3)
  v.box(0,1.671,.312,.142,.214,.026,paper,M.MATTE)
  v.box(0,.388,.328,.142,.214,.026,paper,M.MATTE)
  v.box(0,2.941,0,2.047,.031,.629,oak,80)
  v.box(0,2.918,.241,2.013,.026,.031,0xffdfa0,M.GLOW)
 }
}
function island(v,l,k){
 v.box(0,.036,0,1.907,.059,3.216,frame,M.FABRIC)
 for(let i=-1;i<=1;i++){
  let q=v.sub(0,i*.974,i%2?.101:-.131)
  q.box(0,.071,0,1.834,.052,.094,steel,M.METAL)
  roadBike(q.sub(0,0,0,.097),l,k===gravel&&i===0?mountain:k,i+1+(k===race?2:0))
  for(let s of [-1,1])q.box(.546*s,.287,-.096,.022,.442,.032,silver,17)
  q.box(-.677,.303,.091,.216,.191,.029,0xf6eadd,18)
  q.front(-.679,.365,.106,.169,.021,0x3e392e)
  q.front(-.669,.313,.106,.146,.015,0xa79b91)
  if(l===2)q.front(-.69,.268,.107,.125,.012,0x6e645b)
 }
}
function stools(q,l){
 // Two textured lounge chairs and an ottoman face the counter.
 q.box(0,.011,0,2.072,.023,2.938,0x665d54,15)
 for(let d of [-1,1]){
  const v=q.sub(.611,d*.704,pi/2)
  v.pole(0,0,.064,.533,.463,0x3d3835,15,.501,16)
  v.pole(0,0,.399,.094,.442,0x5e5b52,15,.407,16)
  v.pole(0,0,.496,.034,.392,0x766b59,15,.383,17)
  for(let j=0;j<12;j++){
   let a=(j/11-.5)*2.95
   const t=v.sub(.444*sin(a),-.43*cos(a),a)
   t.box(0,.654,0,.129,.517-.251*abs(sin(a)),.113,0x474138,M.FABRIC)
   if(l===2)for(let k=0;k<14;k++)t.box(0,.432+.024*k,-.056,.128,.013,.012,0x615548,15)
  }
 }
 q.box(-.581,.242,0,.663,.433,.658,0xe0d4c2,15)
 q.box(-.581,.483,0,.691,.062,.683,paper,15)
 q.box(-.566,.518,.012,.242,.012,.319,0x373933,18)
 q.box(-.571,.535,.001,.211,.021,.281,0xd97f4b,18)
}
export function outfitters(q,l){
 hall(q,l)
 service(bar(q),l)
 wing(q,l)
 stools(lounge(q),l)
 island(road(q),l,race)
 island(trail(q),l,gravel)
 tools(test(q),l)
 backwall(q,l)
 archive(q.sub(-4.817,-1.822,-pi/2),l)
 hang(q.sub(.351,-4.352),l,classic,0,2.338,1.095)
 hang(q.sub(1.803,-9.139),l,race,0,2.203,-.677)
 hang(q.sub(-.679,-13.163),l,gravel,3,2.172,1.398)
 hang(q.sub(-1.697,-18.648),l,classic,0,2.173,.29)
 q.flat(0,.015,-1.701,2.653,2.107,0x393735,M.FABRIC)
 q.flat(0,.019,-1.703,1.863,.526,paper,M.POSTER,pic('171-welcome',283,67,(g,w,h)=>{
  textFit(g,'Palo Alto Bicycles',140,34,267,54,'Script',400,'#dbc7ad')
 }))
}

