import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

// 550 High. The built scheme has six bays in each direction and a top
// floor pulled back from both streets. A common grid makes the glass
// balustrade and the two parts of the steel sunshade meet at the corner.
const W=27.048,D=27.048,pier=1.049,step=(W-pier)/6,span=step-pier
const root=b=>new Frame(b,-120.317,133.042)
const limestone=0xe0c795,joint=0xaa966b,steel=0x423d39,gunmetal=0x504943,granite=0x686967
const ceiling=0xc6b599,wood=0xab8057,seal=0xa69f93,ledge=0xecd4a2
const center=j=>step*(j+.5)+pier/2
const columns=[0,1,2,3,4,5,6]
function stonework(f,x,w,b,t,l,i){
 let n=max(1,round((t-b)/.585)),k=(t-b)/n,r=rng(550+i*12+round(t))
 f.box(x,(b+t)/2,-.313,w,t-b,.57,l?joint:limestone,M.LIMESTONE)
 if(!l)return
 for(let j=0;j<n;j++){
  const y=b+(j+.5)*k,v=w*r.b(-.22,.22)
  let e=j%3!==0&&w>.623?[-w/2,v,w/2]:[-w/2,w/2]
  for(let a=1;a<e.length;a++){
   let m=e[a-1],s=e[a],d=r.b(.101,.125),c=tint(limestone,r.b(.943,1.055))
   f.box(x+(m+s)/2,y,-.053,s-m-.011,k-.009,d,c,M.LIMESTONE,61)
  }
 }
}
function blade550(f,j,y,t,l){
 const p=f.sub(center(j),0),s=j<3?-1:1
 const width=span+.063,b=y+.111,h=t-.113
 // Thin stainless mullions sit well behind the dark sun fins.
 p.box(0,(h+b)*.5,-.514,width+.117,h-b+.091,.094,steel,M.METAL)
 pane(p,0,width,b,h,3,0x8a8680,23,l,-.438,0,.048,j%3===1?0x74818a:0x889398)
 p.box(s*.563,(h+b)*.5,-.142,.208,h-b+.149,.644,steel,M.METAL)
 if(!l)return
 p.box(s*.563,(h+b)*.5,.189,.137,h-b+.112,.027,0x4c4641,M.METAL)
 for(let x of [-1,1])p.box(x*1.615,(h+b)*.5,-.252,.058,h-b,.37,gunmetal,M.METAL)
 // Projecting horizontal shades and their narrow edge sections.
 for(let i=0;i<3;i++){
  let z=.031,a=h-.412-i*.317
  p.box(0,a,z,width+.035,.058,.264,steel,M.METAL)
  if(l===2)p.box(0,a+.028,z+.121,width+.059,.029,.064,0x5b524a,M.METAL)
 }
 if(j===1||j===4)p.front(-s*.573,b+.639,-.393,1.018,1.204,0x989285,M.BLINDS)
}
function deck(f,l,flip){
 let t=f.sub(W/2,0)
 t.box(0,11.558,-.264,W,.304,.567,ledge,M.LIMESTONE)
 t.box(0,7.577,-.398,W,.289,.779,ledge,M.LIMESTONE)
 t.box(0,3.607,-.334,W,.278,.723,ledge,M.LIMESTONE)
 const s=flip?-1:1,u=flip?step*1.568:W-step*1.568,w=step*3.148
 for(let i=0;i<7;i++){
  if(s*(i-3)<=0){
   const x=i*step+pier/2
   stonework(f,x,pier,11.675,15.558,l,20+i)
   if(i<6&&s*(i+.5-3)<0){
    const v=f.sub(center(i),-.283)
    v.box(0,13.301,-.163,span+.122,3.42,.29,steel,M.METAL)
    pane(v,0,span+.077,11.689,14.771,3,0x92877a,23,l,.037,14.072,.051,0x738187)
    if(l){
     for(let j=0;j<2;j++)v.box(0,14.337-j*.234,.317,span+.084,.058,.271,steel,M.METAL)
    }
   }
  }
 }
 f.box((W-u)+s*.647,15.603,-.394,W*.479,.869,.821,limestone,M.LIMESTONE)
 // The southeast corner is a transparent wraparound with a metal overhang.
 f.box(u,13.297,-1.533,w+.145,3.249,.299,steel,M.METAL)
 pane(f,u,w,11.772,14.921,8,gunmetal,23,l,-1.344,14.362,.061,0x85858a)
 f.box(u,12.747,-.075,w,.054,.054,steel,M.METAL)
 if(l){
  glass(f,u,w-.039,11.688,12.732,-.093,.482)
  for(let j=0;j<=7;j++)f.box(u+w*(j/7-.5),12.208,-.084,.037,1.017,.059,silver,M.METAL)
  for(let j=0;j<3;j++)f.box(u,14.744-j*.213,-.561,w,.058,.323,gunmetal,M.METAL)
  for(let j=0;j<36;j++)f.box(u+w*((j+.5)/36-.5),14.956,-.29,.039,.053,1.969,steel,M.METAL)
 }
 f.box(u,15.307,-.524,w+.297,.538,2.472,steel,M.METAL)
 f.box(W/2,14.932,-.201,W+.147,.121,1.557,gunmetal,M.METAL)
 f.box(W/2,14.851,.598,W+.137,.047,.145,steel,M.METAL)
}
function facade(f,l,high){
 for(let i of columns){
  let x=i*step+pier/2
  stonework(f,x,pier,high||i!==1?.073:3.626,11.517,l,i)
  if(i===6)continue
  blade550(f,i,3.591,7.586,l)
  blade550(f,i,7.579,11.521,l)
 }
 deck(f,l,high)
}
function awning(f,w,l){
 f.box(0,3.234,.94,w+.057,.121,.111,gunmetal,M.METAL)
 f.box(0,3.231,-.261,w+.021,.145,.123,steel,M.METAL)
 for(let s of [-1,0,1])f.box(s*w*.488,3.225,.319,.076,.124,1.342,steel,M.METAL)
 if(!l)return
 f.b.quad(f.p(-w/2,3.271,.928),f.p(w/2,3.271,.928),f.p(w/2,3.271,-.378),f.p(-w/2,3.271,-.378),0x7f0000,78,null,[0,0,1,1])
 f.box(0,3.194,-.18,w-.243,.029,.077,0xffe8cb,M.GLOW)
}
function hedge(f,x,w,l){
 const r=rng(round((f.x+f.z+x)*181))
 f.box(x,.373,.053,w,.446,.749,0x514a43,M.METAL)
 f.box(x,.817,.042,w-.052,.449,.601,0x5f7736,M.SHRUB)
 if(!l)return
 f.box(x,.588,.441,w+.015,.032,.047,0x766d60,M.METAL)
 const n=max(3,round(w/.327))
 for(let j=0;j<n;j++){
  let u=x+w*((j+.5)/n-.5)
  bush(f,u,.622,.138,.264,r.b(.398,.506),0x657938,r,1)
 }
}
// Exterior doors and the quality of the interior finishes are visible
// in the broker's property photos. The two doors flank a separate pier.
function lobby(f,l){
 const v=f.sub((center(4)+center(5))/2,-.311)
 room(v,7.901,3.522,5.822,0xcebfa7,0xbaaa91,0xe0d4bf,.191)
 v.box(.039,1.874,-3.789,.548,3.442,.617,0x8a7e6b,M.CONCRETE)
 v.box(1.557,1.819,-5.61,3.113,3.334,.158,0x88765f,M.PLANK)
 v.box(-1.976,1.746,-5.622,2.89,3.188,.171,0x494136,M.METAL)
 v.box(-1.98,1.516,-5.47,2.636,2.692,.21,0xa19887,M.METAL)
 v.box(-1.98,1.516,-5.356,.034,2.666,.026,steel,M.METAL)
 v.box(0,3.317,-2.022,7.787,.227,3.811,0x805a3f,M.PLANK)
 if(l){
  for(let j=-11;j<=11;j++)v.box(j*.309,3.193,-2.046,.052,.118,3.625,0xa67953,M.PLANK)
  for(let x of [-2.284,2.018])v.box(x,3.115,-2.039,.107,.055,3.027,0xffdfb1,M.GLOW)
  for(let i=0;i<3;i++){
   let q=v.sub(2.287+1.137*cos(i*2*pi/3),-2.974+1.148*sin(i*2*pi/3),i*2*pi/3+pi/2)
   q.box(0,.324,0,.449,.332,.412,0x2f2d2b,M.METAL)
   q.box(0,.576,0,.642,.199,.684,0x524a41,M.FABRIC)
   q.box(0,.821,-.303,.601,.493,.146,0x393635,M.FABRIC)
   for(let s of [-1,1])q.box(s*.299,.703,-.021,.124,.252,.603,0x43403b,M.FABRIC)
  }
  v.pole(2.324,-2.979,.184,.517,.059,steel,M.METAL)
  v.pole(2.324,-2.98,.696,.061,.464,0xcaa783,M.PLANK,.45,13)
  v.pole(2.328,-2.969,2.195,1.011,.022,iron,M.METAL)
  v.pole(2.328,-2.969,2.132,.096,.314,iron,M.METAL,.286,12)
  v.pole(2.328,-2.969,2.115,.02,.28,0xffdda6,M.GLOW,.28,12)
  v.box(1.602,1.51,-5.511,.764,.413,.046,0x8a7f70,M.METAL)
  sign(v,1.607,1.512,-5.475,.634,.196,'550',cream,'Sans',566,8)
 }
 for(let j of [4,5]){
  let q=f.sub(center(j),-.312)
  for(let s of [-1,1])glazing(q,s*1.121,1.061,.186,2.782,1,alum,l,0,0,.045)
  entry(q,0,0,1.15,2.809,alum,l,'',false,2.433,.171,true)
  q.box(0,3.148,-.029,span+.039,.649,.19,steel,M.METAL)
  awning(q.sub(0,.313),span+.008,l)
  if(j===4)for(let s of [-1,1])hedge(q,s*1.218,.785,l)
  if(l){
   q.front(-.867,.947,.062,.167,.198,0x30647e,M.METAL)
   q.disk(-.866,1.014,.071,.024,.024,paper)
   q.box(-.876,.927,.068,.067,.078,.019,paper)
   q.box(0,1.243,.076,1.063,.037,.024,alum,M.METAL)
   q.box(-.66,1.322,.084,.103,.198,.039,steel,M.METAL)
  }
 }
 const x=pier*.5+5*step
 f.box(x,1.977,.019,.704,.366,.047,0xcfb888,M.LIMESTONE)
 sign(f,x+.013,1.948,.051,.776,.34,'550',0x50391f,'Sans',738,4)
 sign(f,x,1.976,.094,.776,.34,'550',0x3a3029,'Sans',735,4)
}
const alum=0xafa899


// The corner conference room is visible from two sides. End the room
// walls at the two piers instead of subdividing the room at each window.
function boardroom(f,l){
 let q=f.sub(W-4.819,-4.847)
 q.box(0,.126,0,9.177,.131,9.175,0xb9ad97,M.STONE)
 q.box(0,3.418,0,9.271,.155,9.327,0xdfd6c4,M.STUCCO)
 q.box(0,1.827,-4.368,9.386,3.384,.133,0xbdb5a9,M.STUCCO)
 q.box(-4.373,1.831,0,.16,3.376,9.342,0xc5bbae,M.STUCCO)
 q.box(0,1.872,-4.194,2.837,1.614,.113,0x3c3c39,M.METAL)
 q.front(0,1.872,-4.119,2.757,1.551,0x383c3d,M.GLASS)
 q.box(0,.224,0,7.114,.071,6.841,0x625d52,M.FABRIC)
 q.box(0,.965,.051,2.154,.135,5.042,0xd1c6ac,M.STONE)
 if(!l)return
 for(let s of [-1,1]){
  q.box(0,.613,.063+s*1.529,1.147,.673,.385,gunmetal,M.METAL)
  q.box(s*.699,3.037,0,.129,.061,5.294,0xffead6,M.GLOW)
  q.box(s*.641,1.033,.143,.135,.016,.571,0x767676,M.METAL)
  for(let j=-2;j<=2;j++){
   let x=s*1.524,z=j*.923,v=q.sub(x,z,s*pi/2)
   v.pole(0,0,.261,.391,.065,steel,M.METAL)
   v.box(0,.662,0,.576,.123,.49,gunmetal,M.FABRIC)
   v.box(0,.971,-.218,.519,.562,.104,steel,M.FABRIC)
   if(l===2){
    for(let k of [-1,1])v.box(k*.246,.82,0,.068,.076,.256,steel,M.METAL)
    v.box(0,.282,0,.542,.043,.067,steel,M.METAL)
    v.box(0,.279,0,.067,.043,.492,steel,M.METAL)
   }
  }
 }
 for(let j=-15;j<=15;j++)q.box(j*.154,3.231,0,.078,.112,5.793,0x966844,M.PLANK)
 q.box(0,.59,-4.097,4.397,.71,.41,0xbfb6a8,M.PLANK)
 for(let j=-2;j<=2;j++)q.box(j*.836,.606,-3.881,.821,.602,.051,0xd5cdbd,M.PLANK)
 q.sub(-4.231,.081,-pi/2).front(0,1.917,0,3.423,1.194,0x8c7561,M.PLANK)
}
function lightBay(f,j,l,conference){
 let q=f.sub(center(j),-.388)
 if(conference){
  glazing(q,0,span+.112,.204,3.216,2,0x908679,l,0,0,.048,.664)
  q.front(0,2.721,-.068,span+.032,.893,0x8c8780,M.BLINDS)
 }else{
  q.box(0,1.791,-.186,span+.041,3.347,.203,gunmetal,M.METAL)
  pane(q,0,span+.042,.179,3.118,2,0x988f83,23,l,0,0,.032,0x848585)
  q.front(0,1.982,.018,span-.067,1.707,0x79746e,M.GLASS)
 }
 q.box(0,3.316,.006,span+.066,.332,.219,steel,M.METAL)
 awning(f.sub(center(j),0),span+.039,l)
 hedge(f,center(j),span-.011,l)
}
function garage(f,l){
 let w=span*2+pier,q=f.sub(step+pier/2,0)
 const t=reveal(q,0,w,.12,3.494,.861,gunmetal,M.METAL)
 t.box(0,1.721,-.064,w,3.484,.114,0x494039,M.METAL)
 for(let s of [-1,1]){
  q.box(s*(w/2-.369),1.726,-.346,.708,3.418,.425,0x4d423a,M.METAL)
  q.box(s*(w/2-.753),1.524,-.254,.144,2.924,.225,0x928675,M.METAL)
  q.box(s*(w/2-.846),1.531,-.591,.12,2.91,.482,0x857863,M.METAL)
 }
 q.box(0,3.257,-.291,w,.636,.409,0x534738,M.METAL)
 q.box(0,2.972,-.297,w-1.394,.151,.369,0x8f8577,M.METAL)
 if(l){
  for(let k=0;k<27;k++){
   t.box(0,.211+k*.097,.056,w-1.416,.037,.107,0x938575,M.METAL)
  }
  for(let j=-2;j<=2;j++)t.box(j*1.107,1.536,.011,.069,2.931,.09,0x8c7d69,M.METAL)
  for(let s of [-1,1])t.box(s*2.823,2.81,.216,.14,.067,.388,0xffdda3,M.GLOW)
 }
 q.flat(0,.151,1.427,w+.111,4.351,0xb0a798,M.CONCRETE)
 for(let i=-1;i<=1;i++)q.flat(i*2.524,.154,1.599,.014,3.262,0x786e60,M.STONE)
}
// The narrow west court sits between the dark block wall of 115 and
// the garage. The rear staircase crosses over the light well.
function walkway(f,l){
 const a=f.sub(-1.44,-10.07)
 a.box(0,.126,0,2.941,.142,20.139,0xc3b4a0,M.CONCRETE)
 a.box(-1.319,2.178,0,.184,4.296,20.121,0x777466,M.SPLITFACE)
 const west=f.sub(0,0,pi/2)
 west.box(-D/2,6.182,-.316,D,12.362,.59,0xc8b59b,M.STUCCO)
 for(let j=0;j<6;j++){
  let x=-step*(j+.5)-pier*.5
  if(j<4)pane(west,x,span,.273,3.254,2,0x978e81,23,l,.058,0,.055,0x98958e)
  for(let b of [4.489,8.377])pane(west,x,2.679,b,b+2.487,2,0x6f6356,23,l,.023,0,.071,0x777e78)
 }
 f.box(-1.376,6.077,-23.529,2.829,12.143,7.058,0xb7a68e,M.STUCCO)
 const q=f.sub(-1.403,-.248)
 q.box(0,1.459,.023,2.881,2.689,.139,0x4a4238,M.METAL)
 if(l){
  for(let i=-5;i<=5;i++)q.box(0,1.558+i*.205,.111,2.845,.084,.159,steel,M.METAL)
  for(let s of [-1,1])q.box(s*1.351,1.621,.139,.089,2.921,.157,gunmetal,M.METAL)
  q.box(0,2.877,.055,2.934,.19,.341,steel,M.METAL)
  for(let j=0;j<5;j++){
   let v=a.sub(.424,6.591-j*3.372)
   pots(v,0,0,rng(1551+j),1,1.11,0x9d8299)
   v.box(.391,.61,-1.303,.551,.117,1.254,wood,M.PLANK)
   for(let s of [-1,1])v.box(.391,.409,-1.312+s*.529,.541,.431,.087,steel,M.METAL)
   v.pole(-1.613,0,.193,3.610,.043,steel,M.METAL)
   v.box(-.423,3.731,0,2.631,.021,.023,steel,M.METAL)
   for(let i=-2;i<=2;i++)v.ball(-.429+i*.482,3.64,0,.043,0xffd096,M.GLOW,.061,.043,6)
  }
 }
}
function serviceRear(f,l){
 const q=f.sub(W,-D,pi)
 q.box(W/2,6.003,-.194,W,11.994,.411,0xc9baa0,M.STUCCO)
 for(let j=0;j<6;j++){
  const x=center(j)
  if(j>1&&j<5)pane(q,x,3.274,.76,3.093,2,steel,23,l,.034,2.774,.071,0x8a8e8e)
  for(let b of [4.174,8.182])pane(q,x,3.403,b,b+3.081,3,steel,23,l,.023,6.311,.059,0x787c7b)
  q.box(x-step/2,5.917,.114,.551,11.691,.34,0xcab79a,M.LIMESTONE)
 }
 for(let x of [center(1),center(5)]){
  door(q,x,-.013,1.479,2.738,steel,l)
  q.box(x,2.947,.361,1.894,.106,.947,steel,M.METAL)
 }
 const northGate=q.sub(0,1.483,-pi/2)
 northGate.box(0,1.378,-.057,3.009,2.693,.194,steel,M.METAL)
 if(!l)return
 for(let j=0;j<14;j++)northGate.box(0,.269+j*.166,.097,3.026,.079,.126,0x5d544b,M.METAL)
 northGate.box(0,2.713,.041,3.069,.127,.176,steel,M.METAL)
 q.box(.752,1.45,.093,.838,2.611,.304,0x81776c,M.METAL)
}
function penthouse(f,l){
 f.flat(W*.5,11.521,-D*.5,W,D,0x807a70,M.GRAVEL)
 f.box(W*.5,13.336,-D*.5,W-1.473,3.57,D-1.557,0x766653,M.STUCCO)
 f.flat(W*.5,15.056,-D*.5,W-1.055,D-1.407,0xbfb6a8,M.GRAVEL)
 f.box(10.581,15.436,-20.728,7.963,.982,5.052,0xb9b3a7,M.STUCCO)
 f.box(19.163,15.663,-21.081,3.818,1.255,2.043,0x958b7d,M.TIN)
 f.box(4.989,13.242,-13.779,9.598,3.876,7.919,0x9b8b7a,M.STUCCO)
 if(l){
  for(let k=0;k<11;k++)f.box(19.142,16.323,-21.886+k*.162,3.939,.069,.061,0x75726d,M.METAL)
 }
}

// Young trees in square steel guards and the paired loops between them.
const young=[4.97,13.654,22.282]
const racks=[8.074,8.824]
function sidewalk(f,l){
 const r=2.284
 for(let i=0;i<young.length;i++){
  let x=young[i]
  f.flat(x,.159,r,1.124,.893,0x68543c,M.SOIL)
  if(!l)f.pole(x,r,.15,3.992,.081,0x574333,M.BARK,.033)
  gardenTree(f,x,r,5.831+.222*i,1.168,[0xc88433,0xa29e49,0xbf722c][i],907+i,l)
  let v=f.sub(x,r)
  for(let s of [-1,1]){
   for(let d of [-1,1])v.pole(s*.235,d*.228,.133,1.432,.022,steel,M.METAL,.022,5)
   for(let y of [.309,1.454,1.564]){
    v.box(s*.234,y,0,.033,.032,.479,steel,M.METAL)
    v.box(0,y,s*.23,.491,.031,.033,steel,M.METAL)
   }
   if(l)for(let j=-1;j<=1;j++){
    v.box(s*.235,.928,j*.118,.018,1.128,.018,gunmetal,M.METAL)
    v.box(j*.117,.928,s*.23,.018,1.128,.018,gunmetal,M.METAL)
   }
  }
 }
 for(let x of racks){
  let v=f.sub(x,r,-pi/2)
  const p=a=>[.338*cos(a),.663+.354*sin(a),0]
  for(let j=0;j<8;j++)v.pipe(p(j*pi/8),p((j+1)*pi/8),.031,granite,M.CHROME,.031,6)
  for(let s of [-1,1])v.pole(.338*s,0,.156,.515,.031,granite,M.CHROME)
 }
}

function high(b,r,l){
 const f=root(b),h=f.sub(W,0,-pi/2)
 garage(f,l)
 boardroom(f,l)
 walkway(f,l)
 serviceRear(f,l)
 penthouse(f,l)
 facade(f,l,false)
 facade(h,l,true)
 for(let i=0;i<4;i++){
  lightBay(f,i+2,l,i>1)
  lightBay(h,i,l,i<2)
 }
 lobby(h,l)
 sidewalk(h,l)
}
export function footprint550(g,r){
 if(r[0]!==67641)return false
 const f=root(null),h=f.sub(W,0,-pi/2)
 g.rect(f,(W-2.876)/2,-D/2,W+2.876,D)
 g.rect(h,D+1.49,0,3.057,.157)
 for(let x of young)g.post(h,x,2.284,.309)
 for(let x of racks)g.rect(h,x,2.284,.073,.71)
 for(let j=0;j<4;j++){
  g.rect(f,center(j+2),.084,span-.006,.713)
  g.rect(h,center(j),.084,span-.006,.713)
 }
 return true
}
export const high550={67641:high}

