import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,max,abs,round,tint,rng,M,mix,clamp} from './palette.js'
import {sign} from './atlas.js'
import {pane} from './millwork.js'
import {glazing,entry,room,tracklights,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots,bush,tuft,gardenTree} from './garden.js'

// The county photograph shows the completed 585 Hamilton / 588 Webster
// block. The older elevation scan still contains the demolished premises.
// Follow the new three-storey ring instead, with a low public entry on
// each street, a porch through to the glazed gate and the roof terrace.
const L=628.136,R=669.089,N=90.091,S=129.633,K=102.179,T=632.905,
 W=R-L,D=S-N,C=(N+S)/2,
 west=pi/2,east=-pi/2,north=pi,
 steel=0x454043,metal=0x3e3d40,night=0x28272a,ash=0x6d6763,
 bronzeC=0x61544a,silverC=0xafafa6,graphite=0x696465,
 concrete=0xaaa196,form=0xb6afa4,retaining=0xb3a692,
 taupe=0xd1bda8,tan=0xb7a38d,rib=0xb7a590,trim=0x514844,
 floor=0xc0b7a9,cedar=0xb38556,oakC=0xbf976e,cream=0xf0e8de,
 blue=0x94a9b0,glassC=0x96a29b,soil=0x514235,
 light=0xffedc7,soilEdge=0x995b3c,
 low=.157,terrace=.953,second=4.319,third=8.083,top=11.775

// Narrow bands of fluted cement board between full-height windows.
function boards(f,l,x,X,b,t,c=taupe){
 const w=X-x,y=(t+b)/2,h=t-b
 if(w<.028)return
 f.box((x+X)/2,y,-.047,w,h,.094,c,M.STUCCO,29)
 if(l===0)return
 let k=max(1,round(w/1.132))
 for(let i=0;i<=k;i++){
  let u=mix(x,X,i/k)
  f.front(u,y,.024,.019,h,rib,M.METAL)
 }
 if(l===2){
  let n=round(w/.101)
  for(let j=0;j<n;j++)f.front(x+(j+.5)*w/n,y,.016,.022,h,tint(c,.924),M.STUCCO)
 }
 for(let z=b+2.018;z<t;z+=2.035)f.front((x+X)*.5,z,.027,w,.014,graphite,M.STONE)
}
function bay(f,l,a,b,B,T,c=blue,reverse=false){
 let w=b-a,n=max(1,round(w/1.366)),v=f.sub((a+b)/2,.033)
 let h=T-B,y=(T+B)*.5
 pane(v,0,w,B,T,n,metal,23,l,.04,B+1.067,.064,c)
 for(let t of [B,T])v.box(0,t,.064,w+.041,.082,.106,trim,M.METAL)
 // Short projecting jambs and alternating casement returns.
 for(let s of [-1,1])v.box(s*w/2,y,.037,.076,h,.128,night,M.METAL)
 if(!l||w<2.422)return
 let s=reverse?1:-1
 let p=reverse?w/2-w/n:-w/2
 v.box(p+w/(2*n),T-.044,.128,w/n,.077,.196,metal,M.METAL)
 v.box(p+(s>0?w/n:0),y,.142,.061,h,.173,steel,M.METAL)
 if(l===2)for(let j=0;j<n;j++)v.box((j/n-.5)*w+w/(2*n),B+1.111,.112,w*.91/n,.016,.04,ash,M.METAL)
}
function run(f,l,w,openings,b,t,frame=true){
 let u=0
 for(let [x,a,c] of openings){
  boards(f,l,u,x,b,t)
  bay(f,l,x,a,b+.044,t-.052,c||glassC,round(x*11)%2===0)
  u=a
 }
 boards(f,l,u,w,b,t)
 if(frame)f.box(w/2,b-.127,.012,w,.249,.216,steel,M.METAL)
}
function eave(q,x,z,w,d){
 q.box(x,11.957,z,w,.341,d,graphite,M.METAL)
 q.box(x,11.784,z,w-.103,.091,d-.092,tan,M.PLANK)
 q.box(x,12.168,z,w-.224,.104,d-.227,0xb9bcb6,M.ROOF)
}
function hamilton(q,l){
 let f=q.sub(L,S)
 // Above the west office is a two-storey lobby window, screened by
 // the exterior fins on a beam spanning the cedar entrance doors.
 run(f,l,W,[[3.42,12.723,0x728083],[14.921,16.86],[20.267,24.749],
  [27.672,30.079],[31.437,33.442],[37.114,W,blue]],second,third-.32)
 run(f,l,W,[[2.329,6.19],[8.256,11.373],[14.929,16.858],[20.31,24.744],
  [27.662,30.111],[31.402,33.481],[37.109,W,blue]],third,top-.028)
 for(let u of [13.385,27.394])f.box(u,8.065,.116,.259,7.478,.328,steel,M.METAL)
 let g=f.sub(8.066,.141)
 for(let i=0;i<7;i++){
  let y=4.498+i*.493
  g.box(0,y,.124,9.236,.071,.463,steel,M.METAL)
  if(l)g.box(0,y+.033,.328,9.167,.038,.093,graphite,M.METAL)
 }
 for(let x of [-4.548,-1.553,1.511,4.531])g.box(x,6.224,.013,.059,3.722,.132,night,M.METAL)
 for(let j=0;j<9;j++)f.box((j+.5)*W/9,11.901,1.041,.018,.328,.024,metal,M.METAL)
}
function webster(q,l){
 let f=q.sub(R,S,east)
 run(f,l,6.269,[[0,6.24,blue]],third,top-.031)
 let v=f.sub(6.242,0)
 boards(v,l,0,1.532,third,top)
 let t=f.sub(30.457,0)
 run(t,l,D-30.457,[[0,3.163,blue],[5.684,8.011,glassC]],third,top-.026)
 // A slim vertical opening on the first residential level is the view
 // into the planted inner court. Leave it open through the wing.
 let cutL=14.278,cutR=17.322
 run(f,l,cutL,[[0,6.215,blue],[8.971,10.938]],second,third-.357)
 let a=f.sub(cutR,0)
 run(a,l,D-cutR,[[2.39,5.877],[8.14,10.132],[10.632,14.003],[17.586,18.414],[20.221,21.265]],second,third-.321)
 let mid=f.sub((cutL+cutR)/2,-4.164)
 mid.box(0,4.395,0,cutR-cutL,.176,8.421,tan,M.PLANK)
 for(let s of [-1,1])mid.box(s*(cutR-cutL)/2,6.136,0,.088,3.476,8.238,tan,M.STUCCO)
 f.box((cutL+cutR)/2,4.175,0,cutR-cutL,.325,.199,steel,M.METAL)
 f.box(18.288,7.862,-.069,24.617,.367,.239,metal,M.METAL)
 // Top floor loggia. Black slats filter the sun over the seating groups.
 let m=f.sub(19.034,-.217)
 m.box(0,8.102,-4.322,22.645,.171,9.078,0x9d927f,M.PLANK)
 m.box(0,7.873,-4.31,22.693,.283,8.987,graphite,M.METAL)
 glazing(m,0,22.648,8.178,9.245,13,metal,l,.148,0,.038,.68)
 for(let s of [-1,1]){
  let v=m.sub(s*11.321,-4.347,s*pi/2)
  v.box(0,9.912,-.084,8.963,3.592,.177,taupe,M.STUCCO)
  pane(v,0,6.408,8.202,11.506,4,steel,23,l,.042,0,.053,blue)
 }
 for(let x of [-8.133,-3.724,.433,4.85,8.633])m.box(x,9.962,-.132,.117,3.674,.121,metal,M.METAL)
 for(let z of [.084,-2.791,-5.641,-8.318])m.box(0,11.765,z,22.6,.187,.188,steel,M.METAL)
 let n=l?86:36
 for(let j=0;j<n;j++)m.box((j+.5)*22.618/n-11.308,11.946,-4.182,.093,.216,8.943,graphite,M.METAL)
 if(l){
  for(let x of [-8.551,8.56]){
   m.box(x,8.531,-1.622,3.501,.726,1.045,0x937151,M.PLANK)
   for(let j=-2;j<=2;j++)bush(m,x+j*.661,8.862,-1.603,.511,.768,0x455e32,rng(x*55+j),l)
  }
  for(let x of [-4.213,3.184]){
   m.box(x,8.864,-2.269,3.267,.118,.98,tan,M.STONE)
   m.box(x,8.522,-2.269,1.482,.679,.529,ash,M.METAL)
   for(let j=-1;j<=1;j++)for(let s of [-1,1])chair(m.sub(x+j*1.031,-2.269+s*.718,s>0?pi:0,8.192),l,cedar,metal)
  }
 }
}
function upper(q,l){
 hamilton(q,l)
 webster(q,l)
 // Plaster on the less exposed faces, retaining the cut around the two
 // existing redwoods. The exterior wraps two courts at different heights.
 for(let [x,z,a,w]of [[R,N,north,R-T],[L,K,west,S-K],[T,N,west,K-N],[T,K,north,T-L]]){
  let f=q.sub(x,z,a),n=max(1,round(w/5.394))
  f.box(w/2,7.992,-.061,w,7.666,.117,0xcebfae,M.STUCCO)
  for(let i=0;i<n;i++)for(let y of [4.817,8.487]){
   let u=(i+.5)*w/n
   let s=f.sub(u,0)
   pane(s,0,w/n*.556,y,y+2.37,2,metal,23,l,.044,0,.056,0x819693)
   if(l)s.box(0,y-.047,.114,w/n*.566,.065,.141,rib,M.STONE)
  }
 }
 // Floor diaphragms stop at the terrace opening.
 for(let [x,z,w,d]of [[648.614,123.626,W,12.048],[650.997,96.027,R-T,11.957],[633.897,109.872,11.504,15.881]]){
  q.box(x,4.101,z,w,.232,d,ash,M.METAL)
  q.box(x,7.977,z,w,.241,d,ash,M.METAL)
 }
 eave(q,648.589,124.111,43.201,13.145)
 eave(q,651.271,95.406,37.616,13.114)
 eave(q,633.543,109.706,12.102,15.798)
 let t=q.sub(R+1.091,C,east)
 t.box(0,11.933,0,D+2.192,.399,.144,graphite,M.METAL)
 for(let j=-5;j<=5;j++)t.box(j*3.761,11.931,.079,.016,.361,.021,metal,M.METAL)
 // Low mechanical screens set back from both elevations.
 for(let [x,z,w]of [[645.902,122.504,31.016],[651.006,95.056,28.417]]){
  let f=q.sub(x,z)
  f.box(0,12.261,0,w,.149,4.229,tan,M.ROOF)
  f.box(0,12.866,-2.126,w,1.287,.092,0xb5aba0,M.METAL)
  for(let j=-4;j<=4;j++){
   let a=f.sub(j*w*.105,.523)
   a.box(0,12.836,0,1.263,1.111,1.497,0xb2aea7,M.METAL)
   if(l)a.pole(0,0,13.376,.107,.525,0x777470,M.METAL,.521,9)
  }
 }
 q.box(636.861,12.649,100.646,5.259,1.931,4.897,0xc8bdb0,M.STUCCO)
 q.box(636.861,13.672,100.646,5.541,.176,4.996,graphite,M.METAL)
}

// Ground level. The east entry is reached by two flights sharing a
// center railing, and by a ramp around the corner from Hamilton.
const eastGate=121.997,lowGate=119.205,highGate=124.891,
 eastTop=670.583,eastFoot=672.359,entrance=660.937,
 rampN=highGate,rampS=132.818,rampL=669.046,rampR=670.517,
 officeX=636.171,officeL=631.629,officeR=640.579,
 officeTop=130.669,officeFoot=132.587,officeFront=127.422
function handle(v,l,w,b,h){
 for(let end of [-1,1]){
  let x=end*w*.5
  v.box(x,b+h*.5,0,.041,h,.047,steel,M.METAL)
 }
 v.box(0,b+h,0,w+.055,.051,.053,steel,M.METAL)
 if(l)v.box(0,b+.099,0,w,.037,.042,metal,M.METAL)
}
function stair(a,l,w,d,center){
 let n=5
 for(let j=0;j<n;j++){
  let y=mix(terrace,low,j/n),z=(j+.5)*d/n
  a.box(0,y/2,z,w,y,d/n+.007,concrete,M.CONCRETE)
  a.box(0,y-.012,z+.009,w+.047,.043,d/n+.028,floor,M.LIMESTONE)
 }
 for(let x of [-w/2+.109,center,w/2-.107]){
  a.beam([x,terrace+.931,0],[x,low+1.033,d+.077],.062,.063,metal,M.METAL)
  a.box(x,terrace+.928,-.197,.061,.066,.429,metal,M.METAL)
  for(let j of [0,.5,1]){
   let z=j===0?-.321:j*(d+.077),y=mix(terrace+.926,low+1.051,j)
   a.box(x,y/2,z,.054,y,.052,metal,M.METAL)
  }
 }
}
function slopingWalk(q,l){
 const l0=rampL,r=rampR,z=rampN,Z=rampS
 let A=q.p(l0,low,Z),B=q.p(r,low,Z),a=q.p(l0,terrace,z),b=q.p(r,terrace,z)
 q.b.quad(A,B,b,a,floor,M.LIMESTONE)
 for(let p of [l0,r]){
  q.b.quad(q.p(p,.048,Z),q.p(p,.048,z),q.p(p,terrace,z),q.p(p,low,Z),concrete,M.CONCRETE)
  let rear=rampN+.054
  let y=mix(terrace,low,(rear-z)/(Z-z))
  q.beam([p,y+.932,rear],[p,low+.932,Z],.054,.052,steel,M.METAL)
  q.beam([p,y+.093,rear],[p,low+.093,Z],.163,.087,concrete,M.CONCRETE)
  for(let i=0;i<6;i++){
   let t=i/5,v=mix(y,low,t)
   q.box(p,v+.458,mix(rear,Z,t),.048,.951,.046,metal,M.METAL)
  }
 }
 if(l)for(let i=1;i<8;i++){
  let z0=mix(z,Z,i/8),y=mix(terrace,low,i/8)
  q.flat((l0+r)/2,y+.009,z0,r-l0,.021,concrete,M.STONE)
 }
}
function cement(f,l,w,h,b=.101){
 f.box(0,(b+h)/2,-.101,w,h-b,.207,form,M.CONCRETE)
 if(!l)return
 let n=round((h-b)/.235)
 for(let i=1;i<n;i++){
  let y=b+i*(h-b)/n
  f.front(0,y,.011,w-.019,.014,0x938d83,M.CONCRETE)
  if(l===2&&i%4===2)for(let j=-1;j<=1;j++)f.disk(j*w*.338,y+.057,.019,.012,.011,0x817a6d,M.STONE,6)
 }
}
function vestibule(q,l){
 let e=q.sub(R,eastGate,east)
 let w=highGate-lowGate,d=R-entrance
 q.box(eastFoot+.878,.075,eastGate,1.753,.164,w,concrete,M.CONCRETE)
 q.box((entrance+eastTop)*.5,terrace*.5,eastGate,eastTop-entrance,terrace,w+.126,floor,M.LIMESTONE)
 stair(q.sub(eastTop,eastGate,east),l,w,eastFoot-eastTop,.19)
 slopingWalk(q,l)
 e.box(0,3.987,-d/2,w,.264,d+.28,0x9b7757,M.PLANK)
 e.box(0,3.894,-.023,w,.136,.238,ash,M.METAL)
 // The canopy turns over the sculpture bay before the street wall.
 for(let j=-1;j<=1;j++)for(let z of [-1.442,-4.242,-6.689])e.pole(j*1.742,z,3.811,.068,.072,light,M.GLOW,.072,8)
 let t=q.sub(664.911,lowGate)
 t.box(0,2.184,-.168,8.427,4.138,.337,form,M.CONCRETE)
 cement(t,l,8.416,3.888,terrace)
 let b=e.sub(2.209,-3.851)
 b.box(0,1.149,0,.454,.395,4.897,trim,M.METAL)
 b.box(0,1.364,.017,.574,.086,5.003,cedar,M.PLANK)
 if(l)for(let j=-2;j<=2;j++)b.box(.106*j,1.419,.021,.085,.045,5.019,oakC,M.PLANK)
 e.box(-1.721,2.244,-d,2.449,3.573,.398,form,M.CONCRETE)
 e.box(2.536,2.235,-d,.717,3.653,.331,form,M.CONCRETE)
 // A glazed screen preserves the view through to the private court.
 let f=q.sub(entrance+.238,eastGate,east,terrace-.156)
 entry(f,.394,0,1.936,2.976,metal,l,'',true,2.601,.169)
 f.box(1.863,1.587,.002,1.078,2.921,.144,0x5f5247,M.METAL)
 f.box(1.417,1.541,.121,.128,.456,.073,night,M.METAL)
 if(l){
  for(let j=0;j<3;j++)sign(f,-1.104,2.161-j*.238,.041,.133,.158,'588'[j],cream,'Sans',493,0)
  f.box(1.422,1.656,.169,.084,.124,.029,blue,M.GLASS)
 }
 let v=e.sub(-5.491,-.017)
 cement(v,l,5.282,4.077)
 sign(v,.19,2.839,.036,1.92,.216,'A R B O R A',0x403934,'Sans',523,6)
 if(l){
  let R=rng(588)
  for(let j=-2;j<=2;j++){
   let x=R.b(-1.729,.49),h=R.b(1.771,3.95)
   v.beam([x,.941,.046],[x+j*.314,h,.043],.018,.019,0x634739,M.BARK)
   for(let k=0;k<6;k++){
    let t=R.b(.031,.941)
    v.ball(x+j*.314*t+R.b(-.164,.17),mix(.941,h,t),.082,R.b(.031,.092),R.pick([0x723c33,0x92422e,0x6f6336,0x913b2a]),M.SHRUB,.091,.034,5)
   }
  }
 }
}
function office(q,l){
 let g=q.sub(officeX,officeFront)
 let w=officeR-officeL
 let a=g.sub(0,0,0,terrace-.144)
 q.box(officeX,.079,officeFoot+.579,officeR-officeL,.157,1.139,concrete,M.CONCRETE)
 q.box((officeL+officeR)/2,terrace/2,(officeTop+officeFront)/2,w,terrace,officeTop-officeFront,floor,M.LIMESTONE)
 stair(q.sub((officeL+officeR)/2,officeTop),l,w,officeFoot-officeTop,.072)
 g.box(-5.974,2.117,.637,2.876,4.157,3.061,form,M.CONCRETE)
 cement(q.sub(629.964,S-.059),l,3.507,7.993)
 g.box(.117,4.035,1.097,9.621,.298,3.069,cedar,M.PLANK)
 g.box(.321,4.041,2.484,9.967,.382,.427,metal,M.METAL)
 // Unlettered cedar double doors, as in the completed building.
 room(a,w,3.489,8.013,0xe1d8c9,0x9e8d7d,cream,.144)
 for(let s of [-1,1]){
  let u=s*.489
  a.box(u,1.621,.037,.956,2.972,.135,0xc79969,M.PLANK)
  a.box(s*.052,1.431,.154,.036,1.63,.056,silverC,M.METAL)
  a.box(s*.138,1.357,.141,.041,.624,.066,bronzeC,M.METAL)
  a.box(s*.138,1.384,.234,.046,.678,.068,silverC,M.METAL)
  // High level glass on black mullions. The inner offices remain behind.
  glazing(a,s*2.726,3.539,.187,3.097,3,night,l,.063,0,.038,.749)
  a.box(s*4.486,1.632,.104,.112,3.032,.181,night,M.METAL)
 }
 a.box(.012,3.098,.127,9.123,.083,.109,metal,M.METAL)
 a.box(0,.131,.139,2.063,.047,.251,brushedColor,M.METAL)
 let t=a.sub(.418,-5.881)
 counter(t,3.252,1.215,1.036,0x97744e,cream)
 if(l){
  tablet(t,.818,0,1.241,l)
  a.box(.386,1.696,-7.886,4.798,2.941,.128,0x8a653e,M.PLANK)
  sign(a,.347,2.119,-7.763,1.736,.437,'Sanas',cream,'Sans',629,0)
  for(let s of [-1,1])pots(a,3.672*s,-1.37,rng(s+585),l,1.364)
  tracklights(a,.019,-3.213,3.022,7.501,4,l,metal)
  let f=g.sub(3.32,.627,0,terrace)
  f.box(0,.389,0,1.821,.123,.418,cedar,M.PLANK)
  for(let x of [-.749,.749])f.box(x,.188,0,.073,.391,.316,metal,M.METAL)
 }
 // Railings and double-height glazing along the landscaped return.
 for(let u of [-1,1])handle(g.sub(u*4.388,1.459,west),l,3.12,terrace,.936)
 let f=q.sub(646.772,125.209)
 f.box(0,2.186,-.268,12.493,4.218,.464,0x73685c,M.STUCCO)
 pane(f,0,11.933,1.117,3.857,8,night,23,l,.082,0,.056,0x596661)
 f.box(0,1.021,1.867,11.695,.296,4.741,floor,M.LIMESTONE)
 f.box(0,3.891,2.076,11.101,.288,4.997,oakC,M.PLANK)
 for(let s of [-1,1])f.box(s*5.136,2.396,3.851,.153,2.814,.18,metal,M.METAL)
 if(l)for(let i=0;i<38;i++)f.box(-5.537+i*.297,2.422,3.923,.043,2.628,.077,steel,M.METAL)
}
const brushedColor=0xaeaba2

function sculpture(q,l){
 // Light stone forms in the open corner gallery. Original curved solids
 // with separate rounded reveals on the garden and vestibule sides.
 const white=0xf1ece1,tan=0xd4cfc7
 let v=q.sub(663.383,127.931)
 function loop(f,w,h,y,dx=0){
  let n=l?28:14
  let pt=(j,r,z)=>{
   let a=TAU*j/n
   return f.p(w*cos(a)*(.921+.113*sin(a))*r+dx*(1-r),y+h*sin(a)*r,z)
  }
  for(let j=0;j<n;j++){
   let a=j+1
   f.b.quad(pt(j,.994,.265),pt(a,.994,.265),pt(a,.358,.266),pt(j,.358,.266),white,M.LIMESTONE)
   f.b.quad(pt(j,.994,-.255),pt(j,.358,-.255),pt(a,.358,-.255),pt(a,.994,-.255),tan,M.LIMESTONE)
   f.b.quad(pt(j,.994,-.255),pt(a,.994,-.255),pt(a,.994,.265),pt(j,.994,.265),white,M.LIMESTONE)
   f.b.quad(pt(j,.358,.266),pt(a,.358,.266),pt(a,.358,-.255),pt(j,.358,-.255),0xc9c2b8,M.LIMESTONE)
  }
 }
 loop(v.sub(.09,.039,.209),.494,1.221,2.438,-.189)
 loop(v.sub(1.128,.037,-.189),.43,1.039,2.283,.096)
 loop(v.sub(-.501,.266,.089),.775,.534,2.801,.211)
 v.ball(1.69,2.205,-.131,.657,white,M.LIMESTONE,.392,.214,11)
 v.ball(.498,2.896,-.247,.513,tan,M.LIMESTONE,.374,.293,11)
 for(let x of [.071,1.058])v.pole(x,.027,.966,.511,.231,tan,M.LIMESTONE,.176,10)
 let h=q.sub(664.803,126.641)
 h.box(0,.511,.681,8.084,.966,4.586,form,M.CONCRETE)
 h.flat(0,1.003,.622,7.882,4.418,0x7f6b5b,M.GRAVEL)
 h.box(0,.644,2.997,8.102,.808,.163,concrete,M.CONCRETE)
 h.box(0,3.976,-.076,8.899,.217,6.803,oakC,M.PLANK)
 let r=rng(585)
 for(let j=0;j<10;j++)tuft(h,-3.479+j*.777,1.036,2.356,.617,r.b(.288,.531),0x668238,r)
 for(let j=-2;j<=2;j++)bush(h,j*1.608,1.053,-1.417,.326,.432,0x506334,r,l)
 let e=q.sub(656.612,S-.115)
 cement(e,l,8.29,4.047)
 e.box(3.976,2.364,-2.627,.277,3.904,5.221,form,M.CONCRETE)
 e.box(2.741,2.477,-4.443,2.515,4.131,6.498,tan,M.STUCCO)
 e.box(3.808,1.242,-.022,.127,1.732,.192,ash,M.METAL)
}
function eastGround(q,l){
 // Three garden-facing units reached through the private court.
 let f=q.sub(667.062,110.122,east)
 f.box(0,2.247,-.28,17.328,4.208,.537,tan,M.STUCCO)
 f.box(0,.526,1.701,17.193,.856,3.807,form,M.CONCRETE)
 let g=f.sub(-8.768,0)
 run(g,l,17.862,[[1.277,3.047],[5.221,7.334],[8.037,9.855],[12.071,14.21]],1.071,3.89,false)
 f.box(0,3.976,1.122,18.761,.349,2.466,ash,M.METAL)
 for(let x of [-8.047,.131,8.056]){
  let t=f.sub(x,3.626)
  t.box(0,1.178,-.424,1.111,.613,1.027,brushedColor,M.CONCRETE)
  bush(t,0,1.457,-.316,.448,.471,0x455632,rng(x),l)
 }
 for(let s of [-1,1]){
  let t=f.sub(s*8.727,1.944,-s*pi/2)
  cement(t,l,4.344,3.976)
 }
 let u=q.sub(669.979,93.411)
 u.box(0,.348,0,3.001,.508,2.706,concrete,M.CONCRETE)
 for(let s of [-1,1]){
  u.box(.139,1.097,s*.533,2.54,1.321,.954,0x455345,M.METAL)
  u.box(.14,1.781,s*.531,2.648,.067,.97,0x3e4e41,M.METAL)
  if(l)for(let i=-2;i<=2;i++)u.box(1.412,1.181+.111*i,s*.528,.04,.053,.69,0x323c32,M.METAL)
 }
 let n=q.sub(667.927,91.964,east)
 cement(n,l,4.783,4.133)
 n.box(0,2.158,-3.611,4.336,4.154,7.134,tan,M.STUCCO)
}
const garageZ=98.191,garageW=6.741,garageD=8.596
function garage(q,l){
 let f=q.sub(R,garageZ,east)
 f.box(0,.072,-1.667,garageW,.172,13.926,0xa39d95,M.CONCRETE)
 f.box(0,4.08,-garageD/2,garageW,.377,garageD+.719,0x6d6662,M.CONCRETE)
 for(let s of [-1,1]){
  f.box(s*(garageW*.5+.128),2.018,-garageD/2,.282,4.11,garageD+.153,form,M.CONCRETE)
  f.box(s*(garageW*.5+.131),.553,2.339,.298,.928,4.724,form,M.CONCRETE)
  f.box(s*(garageW*.5+.138),1.058,2.34,.337,.121,4.757,taupe,M.STONE)
 }
 let g=f.sub(0,-garageD)
 g.box(0,1.922,-.207,garageW,3.936,.346,0x302e30,M.METAL)
 for(let j=-3;j<=3;j++)g.box(j*1.068,1.902,.018,.091,3.777,.115,metal,M.METAL)
 if(l)for(let j=0;j<27;j++)g.box(0,.227+j*.141,.069,garageW-.129,.044,.041,ash,M.METAL)
 f.box(0,3.651,-.117,garageW,.312,.186,metal,M.METAL)
 f.box(0,3.217,-1.492,garageW*.741,.083,.094,0xd2b045,M.METAL)
 if(l){
  for(let j=-7;j<=7;j++)f.box(j*.311,3.219,-1.434,.129,.077,.031,metal,M.METAL)
  for(let z of [-2.681,-6.741])f.box(0,3.861,z,1.281,.051,.132,light,M.GLOW)
  f.box(-2.887,1.108,-1.086,.258,1.762,.436,metal,M.METAL)
  f.box(-2.74,1.503,-1.084,.076,.214,.364,blue,M.GLASS)
 }
}
function perimeter(q,l){
 // Rear and west returns including the setback under the redwoods.
 for(let [x,z,a,w]of [[R,N,north,R-T],[L,K,west,S-K],[T,N,west,K-N],[T,K,north,T-L]]){
  let f=q.sub(x,z,a),n=max(1,round(w/4.31))
  f.box(w/2,2.212,-.118,w,4.258,.218,form,M.CONCRETE)
  for(let i=0;i<n;i++){
   let u=(i+.5)*w/n
   if(i===1||i===5){
    f.box(u,1.378,.056,1.469,2.471,.111,ash,M.METAL)
    if(l)f.box(u+.577,1.318,.137,.086,.451,.12,metal,M.CHROME)
   }else{
    pane(f,u,w/n*.537,1.426,3.719,2,metal,23,l,.041,0,.064,0x878688)
    if(l)f.box(u,1.373,.079,w/n*.551,.074,.144,retaining,M.STONE)
   }
  }
 }
 // Close the return of the recessed office hood at the edge nearest 555.
 q.box(630.024,2.176,122.872,3.526,4.231,8.462,tan,M.STUCCO)
 q.box(629.938,5.947,128.594,3.377,3.431,2.037,form,M.CONCRETE)
 q.box(646.463,3.968,129.677,11.971,.307,.163,steel,M.METAL)
}
function courtyard(q,l){
 // Views through the 588 gate and upper opening. Two concrete beds and
 // brick-length pavers curve around one another between the gallery walls.
 const L=639.47,R=660.768,N=101.889,S=117.771
 q.box(650.105,.517,109.844,21.391,.871,15.863,taupe,M.LIMESTONE)
 q.box(658.417,.52,121.036,5.095,.866,6.713,taupe,M.LIMESTONE)
 q.box(655.839,2.46,121.145,.169,3.415,7.219,taupe,M.STUCCO)
 q.box(658.377,2.467,124.399,5.557,3.305,.207,concrete,M.CONCRETE)
 for(let [x,z,a,w]of [[L,S,east,S-N],[L,N,0,R-L],[R,S,north,R-L]]){
  let f=q.sub(x,z,a),n=round(w/4.066)
  f.box(w/2,7.939,-.103,w,7.636,.188,0xd7caba,M.STUCCO)
  let d=a===north?4.791:0
  f.box((w+d)/2,2.38,-.117,w-d,3.506,.202,0xd7caba,M.STUCCO)
  for(let i=0;i<n;i++){
   let t=f.sub((i+.5)*w/n,0)
   for(let y of [1.296,4.642,8.401])if(y>4||i>0||a!==north)pane(t,0,2.336,y,y+2.638,2,metal,23,l,.073,0,.069,glassC)
  }
  for(let y of [4.317,8.037]){
   f.box(w/2,y,.667,w,.246,1.581,ash,M.METAL)
   handle(f.sub(w/2,1.417),l,w,y+.056,1.069)
   if(l)for(let i=0;i<round(w/.253);i++)f.box(i*.253,y+.571,1.398,.036,1.046,.05,metal,M.METAL)
  }
 }
 let n=l?19:8
 for(let s of [-1,1]){
  let p=(i,y,w=0)=>{
   let t=i/n
   return q.p(650.312+s*(2.303+4.635*sin(t*pi))+w,y,102.042+t*15.341)
  }
  for(let j=0;j<n;j++){
   let B=p(j,1.259),C=p(j+1,1.259)
   q.b.quad(p(j,.934),B,C,p(j+1,.934),retaining,M.CONCRETE)
   q.b.quad(B,p(j,1.26,-s*2.261),p(j+1,1.26,-s*2.261),C,soil,M.SOIL)
   if(l&&j%2===1){
    let [x,y,z]=p(j,1.276,-s*1.034)
    bush(q,x,y,z,.671,.846,0x536038,rng(j+s),l)
   }
  }
 }
 // The end of the screened vestibule opens into a planted loggia
 // behind the glazed gate. Only the approach is open to the street.
 let niche=q.sub(656.489,121.343,east)
 niche.box(0,1.124,0,3.162,.356,1.148,form,M.CONCRETE)
 niche.flat(0,1.313,0,2.976,.955,soil,M.SOIL)
 if(l){
  let r=rng(588)
  for(let i=-2;i<=2;i++)tuft(niche,i*.584,1.322,.049,.623,.624,0x778242,r)
  gardenTree(niche.sub(.389,-.01,0,1.322),0,0,2.668,1.074,0x84944d,588,l)
  let back=q.sub(655.941,121.353,east)
  for(let i=-13;i<=13;i++)back.box(i*.184,2.505,.03,.094,2.886,.088,oakC,M.PLANK)
  back.box(.068,3.641,.124,2.61,.037,.051,light,M.GLOW)
 }
 if(l)for(let [x,z,h]of [[644.681,109.216,5.96],[655.366,107.536,5.133],[654.701,113.794,3.971]])gardenTree(q.sub(0,0,0,1.21),x,z,h,h*.255,0x6d7a3b,round(x*33),l)
}

const planting=[
 // x,z,width,depth. The rectangular rings are steel along Hamilton.
 [629.783,131.998,3.052,1.783],
 [654.931,131.525,27.649,2.499],
 [672.281,128.93,2.913,7.643],
 [672.038,110.097,2.697,16.741],
 [672.878,92.041,1.383,3.551],
]
function plantingBeds(q,l){
 let r=rng(588585)
 for(let [x,z,w,d]of planting){
  let a=q.sub(x,z,w>d?0:west)
  if(w<d)[w,d]=[d,w]
  a.box(0,.175,0,w,.237,d,soilEdge,M.IRON)
  a.flat(0,.301,0,w-.055,d-.071,soil,M.SOIL)
  let n=max(1,round(w/.838))
  for(let j=0;j<n;j++){
   let u=(j+.5)*w/n-w/2
   let c=r.pick([0x556132,0x466029,0x6c712e])
   bush(a,u,.296,-d*.169,.352,r.b(.311,.708),c,r,l)
   if(l)for(let k=0;k<2;k++)tuft(a,u+r.b(-.249,.25),.302,d*r.b(.187,.369),.544,r.b(.455,.684),r.pick([0x7c8a39,0x758036,0x8e8444]),r)
  }
 }
 let h=q.sub(671.024,128.871)
 h.box(0,.537,0,.764,.944,7.782,form,M.CONCRETE)
 h.flat(0,1.014,0,.581,7.576,soil,M.SOIL)
 if(l)for(let i=-5;i<=5;i++)tuft(h,0,1.021,i*.67,.621,.478,0x607239,r)
 for(let [x,z,h]of [[642.238,131.381,4.146],[648.683,131.202,3.589],[656.115,131.409,4.238],[665.079,131.239,4.012],[672.003,106.716,4.729],[672.03,115.139,4.367]]){
  if(!l)continue
  let u=q.sub(x,z,0,.193)
  gardenTree(u,0,0,h,1.191,r.pick([0xb49039,0x817c36,0xa3a34a,0x777333]),round(99*x+z),l,0,true)
  for(let s of [-1,1]){
   u.pole(s*.218,0,.088,1.761,.026,oakC,M.PLANK,.022,6)
   u.box(s*.11,1.31,0,.219,.061,.026,0x605e43,M.FABRIC)
  }
 }
}
function arbora(b,r,l){
 let q=new Frame(b)
 for(let v of [upper,perimeter,courtyard,office,vestibule,sculpture,eastGround,garage,plantingBeds])v(q,l)
}
export const arboraHomes={67709:arbora}
function stairY(x,top,foot){
 if(x<=top)return terrace
 if(x>=foot)return low
 return mix(terrace,low,Math.floor((x-top)*5/(foot-top))/5)
}
export function arboraGrade(x,z){
 if(x<L||x>674.17||z<N||z>133.86)return null
 if(x>=entrance&&z>=lowGate&&z<=highGate)return stairY(x,eastTop,eastFoot)
 if(x>=rampL&&x<=rampR&&z>rampN&&z<=rampS+.27)return mix(terrace,low,clamp((z-rampN)/(rampS-rampN),0,1))
 if(x>=officeL&&x<=officeR&&z>officeFront-.021)return stairY(z,officeTop,officeFoot)
 if(x>R-garageD&&abs(z-garageZ)<garageW*.5)return low
 return null
}
export function arboraWalls(g,r){
 if(r[0]!==67709)return false
 let a=garageZ-garageW/2,b=garageZ+garageW/2,q=new Frame(null)
 g.poly([T,N,R,N,R,a,R-garageD,a,R-garageD,b,R,b,
  R+1.604,b,R+1.604,lowGate,entrance+.207,lowGate,
  entrance+.207,highGate,rampL-.04,highGate,rampL-.04,S,
  officeR,S,officeR,officeFront,officeL,officeFront,officeL,S,L,S,L,K,T,K],.136)
 for(let [x,z,w,d]of planting)g.rect(q,x,z,w,d,.082)
 for(let z of [a-.117,b+.12])g.wall(R,z,R+4.761,z,.191)
 g.rect(q,669.998,93.183,2.793,2.396,.093)
 g.rect(q,R-1.059,garageZ+2.88,.407,.264,.081)
 for(let u of [lowGate+.107,eastGate-.19,highGate-.107])g.wall(eastTop-.378,u,eastFoot+.12,u,.059)
 for(let x of [rampL,rampR])g.wall(x,highGate-.014,x,rampS,.067)
 g.rect(q,671.024,128.871,.744,7.821,.039)
 g.rect(q,R-3.851,eastGate-2.209,5.073,.528,.092)
 let center=(officeL+officeR)/2
 for(let x of [officeL+.105,center+.072,officeR-.103])g.wall(x,officeTop-.312,x,officeFoot+.116,.062)
 for(let x of [officeX-4.388,officeX+4.388])g.wall(x,officeFront,x,officeTop,.087)
 g.rect(q,officeX+3.32,officeFront+.627,1.867,.481,.072)
 return true
}
