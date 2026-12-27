// White shingle house next to the Methodist nave. The shed on the north
// descends much more slowly than the main hip. The entrance is set back
// to the left of the projecting bay. House datum is the centre of the stair.
import {Frame} from './mesh.js'
import {M,pi,min,max,atan2,hypot,round,tint,rng} from './palette.js'
import {hipped,downspout,course} from './woodwork.js'
import {sash} from './carpentry.js'
import {bush,tuft} from './garden.js'
import {sign} from './atlas.js'

const h=pi/2,pair=[-1,1],milk=0xf6f3e8,ivory=0xece8df,shade=0xc9c6bb,slate=0x75756b
const shell=0xf1f0e7,ash=0xb8b1a5,glass=0x7d8c89,basalt=0x44433a,brass=0xb39861
const eave=3.81,peak=7.25,first=1.012
function lattice(f,l,w,d,n,k){
 if(l!==2)return
 const W=w/n,H=d/k
 for(let s of pair)for(let j=-k;j<=n+k;j++){
  const b=(j-.5)*W
  const L=max(0,b),R=min(w,b+k*W)
  if(R-L<=0)continue
  const p=x=>[x-w/2,s*((x-b)*H/W-d/2),.121]
  f.beam(p(L),p(R),.029,.027,milk,M.PLANK)
 }
}
function picture(q,w,b,t,l,divide=0){
 const H=t-b,y=(b+t)/2
 q.front(0,y,.016,w+.125,H+.118,basalt,M.PLANK)
 q.front(0,y,.032,w,H,glass,M.WINDOW)
 for(let s of pair){
  q.box(s*(w/2+.031),y,.062,.112,H+.238,.147,milk,M.PLANK)
  q.box(0,y+s*(H/2+.037),.074,w+.123,.119,.141,milk,M.PLANK)
  if(l)q.box(s*(w/2-.038),y,.077,.048,H,.086,ivory,M.PLANK)
 }
 q.box(0,b-.12,.086,w+.267,.064,.229,ivory,M.PLANK)
 if(!divide)return
 q.box(0,divide,.091,w,.089,.117,milk,M.PLANK)
 if(l===2)q.front(0,divide-.061,.088,w,.035,shade,M.PLANK)
}
function dormer(q,l,w,b,y,t,lead=false){
 const d=4.089
 q.box(0,(b+y)*.5,-d*.5,w,y-b,d,shell,M.SHAKE)
 for(let s of pair){
  q.box(s*(w/2-.04),(b+y)/2,.048,.118,y-b,.104,milk,M.PLANK)
  q.box(s*w*.5,y-.088,-d*.5,.163,.146,d,ivory,M.PLANK)
 }
 const bar=b+.136,T=y-.171
 if(lead){
  const width=w*.176
  for(let s of pair){
   const p=q.sub(s*(w*.5-width/2-.25),0)
   picture(p,width,bar,T,l)
   lattice(p.sub(0,0,0,(bar+T)*.5),l,width-.112,T-bar-.055,3,4)
  }
  sash(q,0,(bar+T)/2,.018,w*.447,T-bar,2,milk,l,1,glass)
 }else sash(q,0,(bar+T)/2,.022,w*.807,T-bar,3,milk,l,1,glass)
 hipped(q.sub(0,-1.847),w+.612,4.416,y,t,0xaba99b,milk,l,.275)
}
function roofs(f,l){
 const roof=0xaca99b
 hipped(f.sub(2.352,-8.721),10.287,18.143,eave,peak,roof,ivory,l,.454)
 const q=f.sub(-2.885,-8.657)
 // The north edge changes pitch above the sleeping porch.
 const p=(x,z)=>q.p(x,3.879+x*.234,z)
 q.b.quad(p(.402,9.037),p(.402,-9.04),p(-1.896,-9.04),p(-1.896,9.037),roof,M.ROOF)
 for(let s of pair){
  let z=9.032*s
  q.b.quad(p(.405,z),p(-1.896,z),q.p(-1.896,3.282,z),q.p(.405,3.282,z),shell,M.CLAP)
  q.beam([.422,3.966,z],[-1.912,3.412,z],.116,.145,milk,M.PLANK)
 }
 q.box(-1.901,3.378,0,.137,.164,18.18,milk,M.PLANK)
 q.box(-.862,3.267,0,2.115,.095,18.002,ivory,M.PLANK,47)
 dormer(f.sub(2.187,-1.719),l,4.104,4.646,6.315,7.227,true)
 for(let s of pair)dormer(f.sub(2.344+s*4.243,-9.339,-s*h),l,3.632,4.278,5.963,7.036)
 if(l){
  for(let x of [-4.401,7.037])downspout(f,x,x>0?-1.325:.012,x>0?3.65:3.326,milk,l,.426)
 }
}


function stairs(q,l){
 const n=6,dy=(first-.147)/n,run=.292
 for(let j=0;j<n;j++){
  let y=.147+(j+1)*dy,z=1.978-(j+.5)*run,w=2.994-.084*j
  q.box(0,(y+.096)/2,z,w,y-.096,run+.001,ivory,M.CONCRETE,15)
  q.box(0,y-.032,z+.012,w+.049,.064,run+.029,milk,M.CONCRETE)
  if(l===2){
   q.front(0,y-.084,z+run/2+.003,w-.073,.027,shade,M.STUCCO)
   for(let k of pair)q.flat(k*(w/2-.156),y+.002,z,.012,run,ash,M.CONCRETE)
  }
 }
 q.box(0,.556,-.203,2.917,.915,.882,ivory,M.CLAP)
 q.box(0,first-.033,-.209,2.841,.066,.832,ivory,M.CONCRETE)
 for(let s of pair){
  q.box(s*1.42,.927,.077,.429,1.614,.98,shell,M.SHAKE)
  q.box(s*1.421,1.784,.084,.494,.121,1.041,milk,M.PLANK)
  q.box(s*1.409,2.599,.172,.19,1.574,.184,milk,M.PLANK)
  for(let [y,d,r] of [[1.877,.293,.063],[1.933,.241,.049],[3.287,.274,.073],[3.367,.341,.096]]){
   q.box(s*1.412,y,.171,d,r,d,ivory,M.PLANK)
  }
  if(!l)continue
  q.pipe([s*1.651,.341,1.354],[s*1.651,1.672,.459],.031,ivory,M.METAL)
  q.pipe([s*1.651,1.672,.459],[s*1.651,1.672,-.078],.03,ivory,M.METAL)
  q.pole(s*1.651,1.34,.131,.279,.028,ivory,M.METAL)
  q.box(s*1.41,2.612,.272,.112,1.263,.025,ivory,M.PLANK)
 }
 q.box(0,3.462,.151,3.229,.242,.326,milk,M.PLANK)
 q.box(0,3.59,.222,3.471,.087,.431,milk,M.PLANK)
}
function entry(q,l){
 // Deep reveal between the bank of three windows and the projecting bay.
 for(let s of pair)q.box(1.337*s,2.212,-.298,.293,2.415,.586,ivory,M.CLAP)
 q.box(.213,2.096,.09,1.127,2.223,.219,shade,M.PLANK)
 q.box(.213,2.096,.203,.988,2.124,.065,0xe0dcd1,M.PLANK)
 for(let s of pair)q.box(.214+.544*s,2.149,.17,.117,2.287,.131,milk,M.PLANK)
 q.box(.213,3.293,.164,1.299,.111,.163,milk,M.PLANK)
 q.box(.221,2.869,.241,.766,.451,.047,0x8d8776,M.WINDOW)
 q.box(.22,1.051,.267,1.188,.078,.402,0xc8c4b7,M.STONE)
 if(l){
  for(let x of [-.008,.444])for(let [y,t] of [[1.709,.902],[2.421,.315]]){
   q.box(x,y,.241,.397,t,.023,ash,M.PLANK)
   q.box(x,y,.256,.332,t-.068,.027,milk,M.PLANK)
  }
  for(let s of pair)q.box(.221+s*.401,2.896,.246,.048,.553,.087,milk,M.PLANK)
  q.box(.221,2.641,.261,.857,.049,.121,milk,M.PLANK)
  q.box(-.14,2.045,.279,.076,.271,.028,brass,M.METAL)
  q.pipe([-.14,2.045,.265],[-.14,2.045,.334],.041,brass,M.CHROME,.054,8)
  q.box(.992,2.848,.193,.184,.299,.204,basalt,M.METAL)
  q.box(.992,2.834,.219,.142,.216,.197,0xffd894,M.GLOW)
  for(let s of pair)q.box(.992+s*.077,2.834,.322,.016,.214,.022,basalt,M.METAL)
  q.box(.992,2.98,.211,.222,.064,.263,basalt,M.METAL)
  sign(q,.225,3.295,.237,.433,.094,'523',basalt,'Serif',552,5)
 }
 q.box(-.842,1.723,.082,.761,.524,.16,ivory,M.PLANK)
 for(let j=0;j<3;j++){
  let x=-1.087+.24*j
  q.box(x,1.725,.184,.19,.298,.147,0x483f37,M.METAL)
  if(l){
   q.box(x,1.882,.201,.223,.047,.186,basalt,M.METAL)
   q.front(x,1.754,.265,.117,.037,0xc1b898,M.METAL)
   q.disk(x,1.691,.266,.012,.012,brass,M.CHROME,7)
  }
 }
}
function bay(f,l){
 const q=f.sub(4.97,-.45)
 // Mitre the side windows into the two diagonal walls at their true angles.
 const D=hypot(.89,.545),a=atan2(.89,.545)
 q.box(0,1.849,-.568,2.302,3.519,1.137,shell,M.SHAKE)
 picture(q,1.968,1.576,3.275,l,2.573)
 lattice(q.sub(0,0,0,2.918),l,1.851,.63,6,3)
 q.box(0,1.312,.026,2.356,.145,.125,ivory,M.PLANK)
 q.box(0,.316,.019,2.326,.164,.087,shade,M.PLANK)
 for(let s of pair){
  const p=q.sub(s*1.434,-.456,-s*a)
  p.box(0,1.848,-.177,D+.056,3.506,.345,shell,M.SHAKE)
  p.box(-s*(D*.5-.029),1.863,.028,.116,3.471,.114,milk,M.PLANK)
  picture(p,.648,1.576,3.275,l,2.499)
  p.box(0,1.312,.028,D+.083,.146,.119,ivory,M.PLANK)
  p.box(0,.315,.022,D+.083,.164,.091,shade,M.PLANK)
 }
 const C=(x,z)=>q.p(x,3.644,z)
 q.b.quad(C(-1.238,.123),C(1.237,.123),C(1.851,-1.026),C(-1.851,-1.026),slate,M.ROOF,[0,1,0])
 q.box(0,3.562,.036,2.562,.17,.173,milk,M.PLANK)
}
function walls(f,l){
 // Front left wall, recess for the vestibule, short right return, longer wing.
 const wing=(x,X,z,t=3.649)=>{
  f.box((x+X)/2,(t+.074)/2,(z-17.076)/2,X-x,t-.074,17.076+z,shell,M.SHAKE)
  f.box((x+X)/2,.342,z+.033,X-x,.128,.139,ivory,M.PLANK)
 }
 wing(-4.364,-2.87,0,3.309)
 wing(-2.872,-1.495,-.003)
 wing(-1.495,1.496,-.663)
 wing(1.496,2.442,-.047)
 wing(2.441,7.145,-1.34)
 const p=f.sub(-2.973,.061)
 sash(p,0,2.422,0,2.443,1.014,3,milk,l,1,glass)
 course(p,0,-.058,2.675,.501,1.852,shell,l,.135,.022)
 for(let x of [-4.326,-1.57,1.63,2.37])f.box(x,1.742,.028,.111,3.21,.118,milk,M.PLANK)
 stairs(f,l)
 entry(f.sub(0,-.663),l)
 bay(f,l)
 for(let s of pair){
  const q=f.sub(s<0?-4.364:7.145,0,-s*h)
  for(let d of [4.026,8.246,12.137,15.119]){
   const w=d>14?1.264:1.871
   sash(q,s*d,2.24,0,w,1.307,2,milk,l,1,glass)
  }
  q.box(s*8.754,.337,.03,16.667,.116,.105,ivory,M.PLANK)
  if(l)for(let i=0;i<5;i++)q.box(s*(2.271+3.303*i),.567,.051,.537,.249,.058,slate,M.BLINDS)
 }
 const r=f.sub(1.431,-17.076,pi)
 for(let x of [-4.174,-1.514,1.643,4.096])sash(r,x,2.294,.006,1.493,1.383,2,milk,l,1,glass)
}


export function whiteHouse(b,l){
 const f=new Frame(b,697.91,64.425,h)
 walls(f,l)
 roofs(f,l)
 yards(f,l)
}
export function carriageHouse(b,l){
 const q=new Frame(b,718.178,60.424,h)
 q.box(0,1.33,-4.121,5.862,2.506,8.242,shell,M.CLAP)
 q.box(0,2.623,-4.115,6.153,.152,8.545,slate,M.ROOF)
 q.box(0,2.51,-4.126,6.19,.117,8.591,milk,M.PLANK)
 for(let s of pair){
  const x=s*1.385
  q.box(x,1.222,.022,2.499,2.165,.094,ash,M.PLANK)
  q.box(x,1.223,.064,2.382,2.092,.071,ivory,M.PLANK)
  if(!l)continue
  for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   const u=x-.87+.58*k,y=.463+j*.516
   q.box(u,y,.115,.524,.399,.037,shade,M.PLANK)
   q.front(u,y,.141,.454,.348,j===3?glass:milk,j===3?M.GLASS:M.PLANK)
  }
 }
 for(let s of pair)downspout(q,2.829*s,.016,2.549,ivory,l,.097)
}


function singleTopiary(q,x,z,H,R,l,t){
 const c=R.pick([0x4c5a29,0x485531,0x42562c,0x4c5e2d])
 q.pole(x,z,.125,H*.803,.064,0x68523c,M.BARK,.041,7)
 for(let s of pair)q.pipe([x,.34,z],[x+s*.198,H*.83,z+.086*s],.036,0x594534,M.BARK,.018)
 bush(q,x,H*.268,z,t,H*.756,c,R,l)
 if(!l)return
 for(let i=0;i<6;i++)bush(q,x+R.b(-.313,.313),H*.362,z+R.b(-.251,.251),t*.666,R.b(.424,.665)*H,tint(c,R.b(.902,1.113)),R,l)
}
function yards(f,l){
 const q=new Frame(f.b),R=rng(523)
 q.flat(692.788,.139,63.922,1.936,1.624,0xbbb19e,M.AGGREGATE)
 const point=(x,z)=>q.p(x,.14,z)
 q.b.quad(point(693.422,64.612),point(696.038,65.371),point(696.037,63.412),point(693.425,63.13),0xbfb29e,M.AGGREGATE,[0,1,0])
 q.flat(705.036,.143,58.626,26.187,2.845,0x8d8272,M.GRAVEL)
 q.flat(693.533,.131,60.505,3.157,.912,0x874f36,M.SOIL)
 q.flat(696.902,.133,61.506,1.927,2.948,0x7d553d,M.SOIL)
 q.flat(697.121,.132,69.16,2.602,6.174,0x69503c,M.SOIL)
 if(l){
  for(let z of [57.827,59.321])q.flat(703.792,.145,z,23.629,.427,0x857969,M.GRAVEL)
  for(let z of [57.183,60.043])q.box(705.006,.148,z,26.134,.072,.094,ash,M.CONCRETE)
 }
 q.box(699.354,1.046,58.669,.128,1.817,2.731,0xb59672,M.PLANK)
 q.box(699.282,1.98,58.669,.185,.082,2.812,0x7d6346,M.PLANK)
 for(let s of pair)q.box(699.297,1.074,58.681+s*1.318,.157,1.884,.168,0x8a7058,M.PLANK)
 if(l)for(let i=0;i<21;i++)q.box(699.282,1.056,57.41+i*.124,.056,1.738,.115,tint(0xb18b66,R.b(.836,1.077)),M.PLANK,12)
 singleTopiary(q,696.513,60.932,1.721,R,l,.561)
 for(let [x,z,H,t] of [[697.235,67.628,1.63,.841],[696.922,68.912,1.983,.868],[697.344,70.379,2.355,.967]])singleTopiary(q,x,z,H,R,l,t)
 // The narrow concrete walk between the grounds and the back of the church.
 q.flat(709.03,.138,73.38,34.277,1.858,0xd0c0aa,M.AGGREGATE)
 if(l){
  for(let i=0;i<18;i++)q.flat(692.391+i*1.872,.14,73.38,.019,1.839,0x94806e,M.CONCRETE)
  q.flat(710.211,.135,72.236,31.445,.421,0x665338,M.SOIL)
  for(let i=0;i<39;i++)tuft(q,694.67+i*.788,.137,72.187,.688,R.b(.242,.544),R.pick([0x6b6e32,0x737339,0x486238]),R)
 }
 q.box(710.986,.95,72.177,30.362,1.655,.109,0xb4a489,M.PLANK)
 if(l){
  for(let j=0;j<16;j++)q.box(696.019+j*1.988,1.005,72.213,.106,1.779,.183,0xb5a381,M.PLANK)
  for(let y of [.309,1.589])q.box(710.96,y,72.194,30.296,.088,.158,0x857661,M.PLANK)
 }
 q.box(720.821,.934,63.483,10.531,1.653,.169,0xa49171,M.PLANK)
}
