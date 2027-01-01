// The paired broad gables run at right angles to the outer wall.
// On the street the inward-facing eaves turn down beside a shared
// deck, exposing a triangular light above each sliding window.
import {pi,M} from './palette.js'
import {site} from './calAshPlan.js'
import {pane,address,downpipe} from './calAshMasonry.js'
import {facet} from './willowApproachCraft.js'
import {drivePave,rampFrame,knee,rampAndSteps} from './calCollegeWestSlope.js'

const linen=0xe8e8dd,shade=0x949994,sill=0xc8c7ba,ink=0x3e4543
const glass=0x445961,slate=0x49545a
const ridge=11.643,eaves=8.699,fall=5.987
const width=11.918,depth=12.656,mid=depth/2,elbow=4.576
function light(q,l,s){
 const P=(x,y,z=.036)=>q.p(x*s,y,z)
 const a=knee+.251,b=elbow-.171
 const A=[a,5.862],B=[b,5.862],C=[b,8.016],D=[a,6.083]
 let ring=[A,B,C,D]
 if(s<0)ring.reverse()
 const pts=ring.map(([x,y])=>P(x,y))
 q.b.quad(...pts,glass,M.WINDOW)
 for(let i=0;i<4;i++){
  const point=([x,y])=>[x*s,y,i%2?.049:.06]
  q.beam(point(ring[i]),point(ring[(i+1)%4]),.079,.105,linen,M.PLANK)
 }
}
function shell(q,l,s){
 const face=x=>s*x,n=knee-.009,c=(n+width)/2,w=width-n
 q.box(s*c,1.551,-mid,w,3.086,depth,0x999c95,M.STUCCO,15)
 q.box(s*c,4.542,-mid+.036,w+.007,2.89,depth+.321,shade,M.STUCCO,15)
 q.box(s*(width+elbow)/2,7.369,-mid+.038,width-elbow,2.901,depth+.318,shade,M.STUCCO,15)
 // Side gable and bonnet over the bottom course of sliders.
 for(let [v,j]of [[.194,1],[-depth-.118,-1]]){
  const P=(x,y)=>q.p(face(x),y,v)
  const V=[P(n,5.949),P(elbow+.003,5.949),P(elbow+.003,8.841)]
  if(s*j<0)V.reverse()
  q.b.tri(...V,shade,M.STUCCO)
 }
 for(let [x,k] of [[width,1],[elbow,-1]]){
  const P=(z,y)=>q.p(face(x)+k*s*.004,y,z)
  const V=[P(.213,8.738),P(-depth-.127,8.738),P(-mid,ridge-.071)]
  if(k*s<0)V.reverse()
  q.b.tri(...V,shade,M.STUCCO)
 }
 const F=.453,B=-depth-.36,X=width+.222,R=elbow-.037
 const slope=(ridge-eaves)/(F+mid)
 for(let [z,j]of [[F,1],[B,-1]]){
  const a=(x,v)=>ridge-j*(v+mid)*slope
  facet(q,[R*s,z,X*s,z,X*s,-mid,R*s,-mid],a,slate,M.SHAKE,.123,sill)
  q.box((R+X)*s/2,a(0,z)-.071,z,X-R+.044,.224,.125,linen,M.PLANK)
  q.beam([s*X,a(0,z)-.061,z],[s*X,ridge-.082,-mid],.168,.129,linen,M.PLANK)
  q.beam([s*R,a(0,z)-.058,z],[s*R,ridge-.067,-mid],.163,.104,linen,M.PLANK)
 }
 q.box(s*(X+R)*.5,ridge+.011,-mid,X-R,.081,.205,slate,M.SHAKE)
 const L=knee-.087,A=fall-.047,drop=(eaves-A)/(R-L)
 facet(q,[L*s,F,R*s,F,R*s,B,L*s,B],x=>A+drop*(s*x-L),slate,M.SHAKE,.106,sill)
 for(let z of [F,B])q.beam([L*s,A-.063,z],[R*s,eaves-.039,z],.189,.144,linen,M.PLANK)
 q.box(s*L,A-.069,(F+B)/2,.103,.222,F-B+.129,linen,M.PLANK)
 for(let z of [.224,-depth-.217]){
  q.box(s*c,3.171,z,w+.321,.128,.634,sill,M.PLANK)
  q.box(s*c,3.173,z+(z>0?.311:-.311),w+.372,.169,.112,linen,M.PLANK)
  if(l)for(let i=0;i<7;i++)q.box(s*(n+.364+i*1.413),3.034,z,.098,.147,.762,linen,M.PLANK,47)
 }
}
function side(q,l,s){
 const k=q.sub(s*width,-mid,-s*pi/2)
 for(let i of [-1,1]){
  pane(k,l,4.281*i,4.526,.051,1.948,1.431,linen,glass,1,3,i<0)
  pane(k,l,3.722*i,7.365,.07,2.366,1.314,linen,glass,1,3)
  pane(k,l,2.978*i,1.79,.053,1.346,1.299,linen,glass,1,2,true)
 }
 pane(k,l,-.046,7.417,.043,1.598,1.562,linen,glass,1,2,true)
 downpipe(k,l,5.964*s,8.606,.149,0xbabeb6)
 const back=q.sub(0,-depth,pi)
 for(let y of [1.836,4.609,7.375]){
  for(let x of [6.114,9.671])pane(back,l,-s*x,y,y<3?.032:.202,2.494,1.275,linen,glass,1,3,y<5)
 }
 const rear=q.sub(0,-depth-.13,pi)
 for(let z of [-8.013,-3.629]){
  const r=q.sub(s*knee,z,s*pi/2)
  pane(r,l,0,4.436,.061,1.742,1.497,linen,glass,1,2)
 }
 pane(rear,l,-s*3.634,4.419,.07,1.476,1.56,linen,glass,1,2)
}
function windows(q,l,s){
 const a=q.sub(0,.201)
 light(a,l,s)
 for(let [x,w]of [[3.638,1.484],[5.697,1.531],[7.927,1.551],[10.061,2.486]]){
  pane(a,l,s*x,4.74,.043,w,1.517,linen,x<5?0x425962:0x596665,1,w>2?3:2,s<0&&x>6,.076)
  if(l)a.front(s*x+(x>9?.36:0),4.74,.118,.039,1.379,ink,M.METAL)
 }
 pane(a,l,s*5.959,7.404,.037,2.637,1.536,linen,glass,1,3,s<0,.081)
 pane(a,l,s*9.271,7.79,.035,1.937,.761,linen,glass,1,2,true,.072)
 for(let x of [4.451,7.928])pane(q,l,x*s,1.924,.027,2.741,1.204,linen,glass,1,3,x>6,.081)
 const h=q.sub(11.033*s,.04)
 h.box(0,1.821,.018,1.309,2.283,.091,linen,M.METAL,29)
 h.front(0,1.823,.079,1.16,2.142,0x54514a,M.PLANK)
 h.front(-.152*s,2.196,.089,.635,1.066,0x453e34,M.WINDOW)
 h.box(0,2.98,.176,1.632,.081,.982,linen,M.PLANK,61)
 if(!l)return
 h.pole(s*.381,.15,1.469,.313,.023,ink,M.METAL)
 for(let y of [1.493,1.749])h.pipe([s*.381,y,.084],[s*.381,y,.149],.022,ink,M.METAL)
 h.box(-.79*s,2.718,.074,.222,.193,.219,0xd9c38e,M.GLOW)
 h.box(-.79*s,2.851,.072,.266,.093,.229,ink,M.METAL)
 address(q,9.899*s,2.346,.024,s>0?2156:2160,ink,.134)
}
function bridge(q,l){
 const span=2*knee+.079
 // Two roofless decks with deep beams, staggered dividers and paired
 // flues. Leave the sky between them and the triangular windows.
 q.box(0,4.377,-6.728,span,3.092,6.976,shade,M.STUCCO,15)
 q.box(0,2.921,-4.472,span+.089,.262,9.335,shade,M.STUCCO)
 q.box(0,3.002,.128,span+.023,.297,.183,linen,M.PLANK)
 q.box(0,3.168,-.199,span-.106,.092,.796,sill,M.PLANK)
 q.box(0,5.987,-6.997,span-.183,.245,9.484,shade,M.STUCCO)
 for(let [y,z]of [[3.066,.082],[6.028,-2.37]]){
  for(let x of [-2.476,0,2.476])q.box(x,y+.965,z,.119,2.106,.159,sill,M.PLANK,31)
  for(let i=0;i<2;i++)q.box(0,y+.45+i*.531,z+.086,5.162,.283,.111,linen,M.PLANK)
  q.box(0,y+2.027,z+.035,5.218,.157,.212,linen,M.PLANK)
 }
 // At the lower landing the central post meets a partition. The
 // upper pair have an open timber trellis behind the balustrade.
 q.box(0,4.061,-1.619,.113,2.015,3.301,sill,M.STUCCO,28)
 q.box(0,7.036,-4.666,.111,1.98,4.619,sill,M.STUCCO,28)
 q.box(0,7.437,-7.268,span-.039,2.764,4.277,shade,M.STUCCO,15)
 q.box(0,8.814,-7.279,span+.073,.147,4.388,slate,M.SHAKE,19)
 const rear=q.sub(0,-10.219,pi)
 for(let s of [-1,1]){
  pane(q,l,s*1.281,4.196,-3.203,1.926,2.317,sill,glass,1,2)
  pane(q,l,s*1.277,7.283,-5.078,1.963,2.297,linen,glass,1,2,true)
  pane(rear,l,s*1.33,4.201,.043,1.811,2.127,linen,glass,1,2)
  q.box(s*.579,9.42,-6.44,.534,3.551,.637,0xd9d5ca,M.STUCCO,31)
  q.box(s*.579,11.207,-6.44,.598,.107,.701,linen,M.CONCRETE)
  q.pole(s*.579,-6.44,11.249,.242,.173,ink,M.METAL,.147,9)
  q.box(s*2.414,8.31,-3.642,.139,.156,2.937,linen,M.PLANK)
 }
 if(l)for(let i=0;i<5;i++)q.box(0,8.463,-2.297-.662*i,5.162,.149,.102,sill,M.PLANK)
}
function homes(f,l,g){
 rampAndSteps(f,l,g)
 const q=rampFrame(f)
 if(g){
  for(let s of [-1,1])g.rect(q,s*(width+knee)/2,-mid,width-knee,depth,.028)
  return
 }
 for(let s of [-1,1]){
  shell(q,l,s)
  windows(q,l,s)
  side(q,l,s)
 }
 bridge(q,l)
}
export const stauntonHomes=site(44458,homes,(f,g)=>homes(f,0,g),drivePave)
