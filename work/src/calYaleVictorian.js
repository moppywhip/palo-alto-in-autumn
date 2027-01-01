// The right-hand projection is the only part of the front bay that
// reaches the second floor. A low hipped skirt runs over the porch and
// its left-hand window. The return roofs wrap two sides of the house.
import {M,pi} from './palette.js'
import {ash,apron,site,solids,wall} from './calAshPlan.js'
import {facet,skirt,square} from './willowApproachCraft.js'
import {sash,hip,cottageDoor,stovepipe} from './calOxfordNorthJoinery.js'
import {pane,downpipe} from './calAshMasonry.js'
import {gravelYard,gardenFloor} from './calYaleGravel.js'

const butter=0xe2d5ad,navy=0x2d3b4a,blue=0x455f69,sage=0x8c9d8a
const ecru=0xeadeba,pine=0x634339,slate=0x5b5652,metal=0x565455
const plan=[
 [-344.012,-333.162,-87.136,-76.975],
 [-333.937,-331.787,-86.308,-83.303],
 [-333.897,-331.645,-80.293,-77.151],
 [-347.645,-343.727,-86.756,-77.274],
 [-344.498,-334.481,-88.935,-86.639]
]
const front=f=>f.sub(-333.162,-81.758,-pi/2)
const deck=.828
const yard=apron(),face=front(ash(null))
gardenFloor(yard)
yard.put(face,square(.033,.938,3.18,2.196),deck,0x866248,M.PLANK)
for(let j=0;j<4;j++)yard.put(face,square(.062,2.181+.298*j,1.811+j*.006,.306),
 deck-.134*(j+1),0xa68d76,M.PLANK)

function panel(q,l,x,y,w,h){
 q.front(x,y,.108,w,h,navy,M.PLANK)
 if(!l)return
 q.front(x,y,.113,w-.096,h-.135,blue,M.PLANK)
 q.front(x,y,.118,w-.148,h-.195,0x324358,M.PLANK)
}
function bay(q,l,tall){
 const h=tall?7.39:3.588
 q.box(0,.457,.049,3.012,.591,.148,0x807867,M.STUCCO,29)
 for(let x of [-.713,.713]){
  sash(q,l,x,2.274,1.222,2.034,1,.071,blue)
  if(tall)sash(q,l,x,5.982,1.206,2.262,1,0,blue)
 }
 if(!tall)return
 q.box(0,4.153,.028,2.809,1.261,.141,sage,M.PLANK,29)
 for(let j=0;j<4;j++)panel(q,l,(j-1.5)*.663,4.147,.591,1.115)
 for(let y of [.823,3.487,4.782,7.206]){
  q.box(0,y,.056,3.041,.142,.224,blue,M.PLANK,29)
  if(l)q.box(0,y+.038,.067,3.098,.047,.255,ecru,M.PLANK,29)
 }
 for(let s of [-1,1]){
  q.box(1.435*s,(h+.371)/2,.037,.103,h-.37,.176,blue,M.PLANK,13)
  if(l)q.box(1.442*s,(h+.398)/2,.143,.042,h-.41,.053,sage,M.PLANK,13)
 }
 // Dark ornamental brackets under the eaves of the projecting bay.
 if(l)for(let j=0;j<6;j++){
  const a=q.sub((j-2.5)*.51,.145)
  a.box(0,7.301,.048,.099,.204,.159,navy,M.PLANK,13)
  a.beam([0,7.19,.044],[0,7.406,.292],.056,.083,blue,M.PLANK)
 }
}
function turned(q,l){
 const H=3.202
 q.box(0,1.122,0,.17,.682,.175,blue,M.PLANK,15)
 q.pole(0,0,1.417,H-1.417,.068,ecru,M.PLANK,.076,l?10:5,false)
 q.box(0,H-.107,0,.174,.259,.173,sage,M.PLANK,15)
 if(!l)return
 for(let [y,r,h]of [[.866,.115,.096],[1.461,.127,.083],[1.553,.093,.062],[2.816,.108,.102],[2.966,.118,.11]]){
  q.pole(0,0,y-h/2,h,r,navy,M.PLANK,r*.935,8)
  q.pole(0,0,y+h/2+.002,.037,r*.935,sage,M.PLANK,r*.843,8,false)
 }
 for(let s of [-1,1]){
  q.beam([0,2.896,.031],[.25*s,3.22,.031],.076,.097,blue,M.PLANK)
  q.pole(.182*s,.03,3.066,.152,.034,ecru,M.PLANK,.039,6)
 }
}
function steps(q,l,g){
 for(let s of [-1,1]){
  const x=.062+s*.881
  if(g){
   wall(g,q,x,1.773,x,3.158,.039)
   continue
  }
  turned(q.sub(x,1.811))
  q.box(x,.834,3.139,.133,1.216,.139,blue,M.PLANK,15)
  q.box(x,1.449,3.138,.201,.071,.202,sage,M.PLANK,31)
  q.beam([x,1.813,1.811],[x,1.267,3.136],.091,.098,blue,M.PLANK)
  if(l)for(let i=1;i<9;i++){
   const z=1.812+1.323*i/9,y=deck-Math.max(0,Math.ceil((z-2.036)/.298))*.134
   q.pole(x,z,y-.02,1.811-.544*i/9-y,.024,ecru,M.PLANK,.018,6)
  }
 }
 if(g)return
 cottageDoor(q,l,-.234,deck,navy,1.041,blue)
 q.box(-.234,3.119,.038,1.233,.29,.171,blue,M.PLANK,29)
 q.front(-.234,3.119,.136,1.027,.21,0x605449,M.WINDOW)
 q.box(-.017,3.282,1.811,3.164,.159,.18,blue,M.PLANK,15)
 if(!l)return
 q.box(-.017,3.24,1.826,3.193,.047,.224,ecru,M.PLANK,29)
 q.box(.741,2.44,.058,.091,.231,.089,navy,M.METAL,29)
 q.box(.74,2.49,.144,.121,.218,.108,0xffd69a,M.GLOW,31)
 for(let i=0;i<5;i++)q.box(.062,deck-.134*i-.013,2.049+i*.298,
  1.839+i*.009,.034,.039,0xb69f86,M.PLANK,29)
}
function panels(q,l,grade){
 // Two arrays on the west and south slopes. The west array has one
 // extra short row extending upslope beside a pair of vents.
 const panel=(x,v,turned)=>{
  const w=turned?1.597:.987,d=turned?.981:1.586
  const height=(x,z)=>grade(x,z)+.128
  const p=square(x,v,w,d)
  facet(q,p,height,0x434955,M.METAL,.069,metal)
  if(!l)return
  skirt(q,p,height,.064,0x393735,M.METAL)
  facet(q,square(x,v,w-.042,d-.044),(u,z)=>height(u,z)+.009,0x334252,M.WINDOW)
  for(let i=1;i<3;i++)facet(q,square(x+(i/3-.5)*w,v,.015,d-.048),
   (u,z)=>height(u,z)+.015,0x777478,M.METAL)
 }
 for(let i=-2;i<=2;i++)panel(i*1.016+.213,4.049,false)
 for(let i=-2;i<=2;i++)panel(-4.529,.094+i*1.006,true)
 panel(-2.899,.088,true)
}
function roof(f,l){
 const q=f.sub(-338.587,-82.003)
 const eave=7.53,peak=10.156
 const W=6.045,D=5.686,w=1.533,d=1.047
 const slope=(t,h,b)=>peak-(peak-eave)*(t-h)/(b-h)
 for(let s of [-1,1]){
  facet(q,[s*W,-D,s*W,D,s*w,d,s*w,-d],x=>slope(s*x,w,W),slate,M.SHAKE,.122,sage)
  facet(q,[-W,s*D,W,s*D,w,s*d,-w,s*d],(_,v)=>slope(s*v,d,D),slate,M.SHAKE,.122,sage)
  q.box(s*W,eave-.104,.005,.134,.206,2*D+.143,blue,M.PLANK,47)
  q.box(.012,eave-.102,s*D,2*W+.173,.219,.114,blue,M.PLANK,47)
  if(l)for(let t of [-1,1])
   q.beam([s*w,peak+.023,t*d],[s*W,eave+.029,t*D],.074,.118,0x655c55,M.SHAKE)
 }
 q.flat(0,peak,0,2*w,2*d,0x8d8474,M.ROOF)
 q.box(0,7.369,0,2*W-.026,.084,2*D-.028,ecru,M.PLANK,32)
 panels(q,l,(x,z)=>Math.min(slope(-x,w,W),slope(z,d,D)))
 stovepipe(q,l,-3.375,-.73,8.927,.775,metal,true)
 stovepipe(q,l,-.033,3.696,8.161,.886,metal,true)
 hip(f.sub(-332.978,-84.754,-pi/2),l,3.892,3.169,7.558,8.396,0x4e4a49,blue,.081)
 hip(f.sub(-332.538,-79.836,-pi/2),l,6.812,3.195,3.532,4.112,0x4a4845,blue,.101)
 const side=f.sub(-339.921,-88.023),rear=f.sub(-345.837,-82.021)
 for(const [r,wid,dep,grade] of [[side,10.261,2.491,(_,z)=>3.906+.313*z],[rear,4.895,10.072,x=>3.96+.184*x]]){
  const p=square(0,0,wid,dep)
  facet(r,p,grade,0x746d60,M.SHAKE,.091,ecru)
  skirt(r,p,grade,.192,blue)
 }
}
function facades(f,l){
 const heights=[7.419,7.431,3.503,3.766,3.594]
 for(const [i,[x,X,v,V]]of plan.entries()){
  const y=heights[i]
  f.box((x+X)/2,(.109+y)/2,(v+V)/2,X-x,y-.109,V-v,butter,M.CLAP,15)
 }
 roof(f,l)
 bay(f.sub(-331.787,-84.805,-pi/2),l,true)
 bay(f.sub(-331.645,-78.722,-pi/2),l,false)
 const south=f.sub(-339.142,-76.975),north=f.sub(-339.249,-87.136,pi)
 for(let side of [south,north])for(let x of [-3.79,-1.327,1.623,3.896])
  sash(side,l,x,5.872,1.071,1.876,1,.356,blue)
 for(let x of [-3.952,-1.564,1.199,3.644]){
  sash(south,l,x,2.146,1.18,1.907,1,.611,blue)
  pane(f.sub(-339.557,-88.935,pi),l,x,2.086,.023,1.637,1.491,blue,0x606b68,1,2)
 }
 for(let x of [-3.238,.152,3.038]){
  sash(f.sub(-344.012,-82.125,pi/2),l,x,6.167,1.461,1.21,2,.418,blue)
  sash(f.sub(-347.645,-82.021,pi/2),l,x,2.11,1.542,1.542,2,.274,blue)
 }
 for(let x of [-4.715,4.893])downpipe(south,l,x,7.429,.141,blue)
 if(!l)return
 const q=front(f)
 q.box(0,3.798,.024,10.146,.122,.127,sage,M.PLANK,29)
 for(let x of [-4.716,5.236])q.box(x,4.2,.056,.127,6.241,.154,blue,M.PLANK,13)
}
function house(f,l,g){
 if(g)solids(g,f,plan)
 else facades(f,l)
 steps(front(f),l,g)
 gravelYard(f,l,g)
}
export const yaleVictorian=site(44359,house,(f,g)=>house(f,0,g),yard)
