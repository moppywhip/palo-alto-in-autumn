import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,hypot,min,max,round,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,pane,door} from './millwork.js'
import {counter} from './display.js'
import {tuft} from './garden.js'

import {display,ribbon} from './laneGlass.js'

import {clamp,mix} from './palette.js'

// Two street elevations of the Palo Alto Office Center annex. The glass
// runs clear across floors behind a white precast frame, with two reentrant
// returns around the northwest corner.
const milk=0xf5f2eb,pearl=0xe3e0da,trim=0xdbd9d6,cove=0xe9e5df,wall=0xdcd9d5
const seal=0x39373a,ink=0x27282a,glassSmoke=0x37434a,plate=0xc0c0ba,steel=0xb9bcc0
const porcelain=0xe8e4d9,mortar=0xc6bdb0,brick=0xbd7e6d,dark=0x4e4b48,deep=0x393736
const datum=.151,step=.1574,deck=datum+step*6,run=.396
const xmin=521.894,zmin=-130.136,frontEnd=536.153,westEnd=-122.018,rampX=539.239,rampEnd=551.667
const back=-96.468
export const lyttonDeck=deck
const entryCorner=[538.058,-129.671,538.058,-122.791,529.411,-122.791,529.411,-99.054,531.579,-99.054,531.579,back,579.627,back,579.627,-99.719,582.31,-99.719,582.31,-129.671]

function signLogo(q,x,y,l,t=1){
 let z=.128
 sign(q,x-.622*t,y,z,5.086*t,.385*t,'BANK OF AMERICA',0x133781,'Sans',757,1.17)
 let a=x+2.541*t
 // Six individual metal strips and two open notches make up the flag.
 const tape=(u,v,U,V,c)=>{
  let p=(dx,dy)=>q.p(a+dx*t,y+dy*t,z+.015)
  q.b.quad(p(u,v),p(U,V),p(U,V+.121),p(u,v+.121),c,M.METAL)
 }
 for(let i=0;i<2;i++){
  tape(-.263+i*.237,.113+i*.087,.064+i*.237,-.006+i*.087,0x16488d)
  tape(.009,-.156-i*.159,.642,.079-i*.159,0xd22b36)
  tape(-.645,-.132+i*.163,-.245,.018+i*.163,0xd22b36)
 }
}
function archCove(q,l,wide=false,side=0){
 const r=wide?1.684:1.167,n=l===2?13:l?8:4
 for(let s of side?[side]:[-1,1]){
  let p=(j,z,top=false)=>{
   let a=j*pi*.5/n
   return q.p(s*(.319+r*(1-cos(a))),top?5.672:5.448-r*(1-sin(a)),z)
  }
  for(let i=0;i<n;i++){
   q.b.quad(p(i,.904),p(i+1,.904),p(i+1,.904,true),p(i,.904,true),milk,M.CONCRETE)
   q.b.quad(p(i,.904),p(i+1,.904),p(i+1,-.202),p(i,-.202),0xc7c1b4,M.CONCRETE)
  }
 }
}
function topFlare(q,l,deep=false){
 // A convex crown above the long flat ribbons.
 const n=l===2?16:l?8:5
 const p=(i,x,b=false)=>{
  let a=pi*.5*i/n
  return q.p(x,14.297+1.601*sin(a),b?-.33:1.412-1.142*sin(a*.917)*sin(a*1.118))
 }
 let w=deep?2.013:.364
 for(let i=0;i<n;i++){
  q.b.quad(p(i,-w),p(i,w),p(i+1,w),p(i+1,-w),milk,M.CONCRETE)
  for(let s of [-1,1])q.b.quad(p(i,s*w),p(i+1,s*w),p(i+1,s*w,true),p(i,s*w,true),pearl,M.CONCRETE)
 }
 q.b.quad(p(n,-w),p(n,w),p(n,w,true),p(n,-w,true),pearl,M.CONCRETE)
}
function glassBay(q,l,w,n=6,k=0){
 let v=q.sub(0,.158),g=w-.427
 const b=6.118,t=13.79
 v.front(0,9.975,-.071,w+.124,7.817,glassSmoke,M.GLASS)
 for(let i=0;i<n;i++){
  let x=g*((i+.5)/n-.5)
  for(let j=0;j<3;j++){
   let a=[b,9.064,10.804,t],h=a[j+1]-a[j],y=(a[j]+a[j+1])*.5
   let c=(j===1?0x3d454b:j===2?0x57616b:0x505a65)
   let m=(k*19+j*257+i*17)%29
   if(j!==1&&m<3)c=m===2?0x8a7b6b:0x898884
   v.front(x,y,.002,g/n-.008,h,tint(c,.935+(m%7)*.022),M.GLASS,[0,0,1,1])
   if(l&&j!==1&&m>25)v.front(x,a[j+1]-.412,.009,g/n-.026,.812,0x8b8b85,M.BLINDS)
  }
 }
 for(let i=0;i<=n;i++)v.box(g*(i/n-.5),9.976,.047,.069,t-b+.097,.111,ink,M.METAL)
 for(let y of [b,9.064,10.804,t])v.box(0,y,.059,g+.041,.095,.112,seal,M.METAL)
 if(l)for(let i=0;i<n;i++)v.front(g*(i/n-.5),9.973,.108,.018,t-b,0x716e6b,M.METAL)
 q.box(0,5.776,.366,w+.011,.707,1.101,milk,M.AGGREGATE)
 q.box(0,14.089,.371,w+.013,.617,1.282,milk,M.AGGREGATE)
 q.box(0,14.776,.094,w+.018,1.108,.627,pearl,M.AGGREGATE)
 q.box(0,15.484,.051,w+.011,.418,.712,milk,M.CONCRETE)
 q.box(0,13.843,.389,w-.432,.107,1.012,0xb8b5ae,M.CONCRETE)
 // Roll outward from the parapet, terminating at the lintel. Each
 // projecting return is separately modelled so the side shadow reads.
 let p=(a,x)=>q.p(x,15.677-1.326*sin(a),.403+.917*(1-cos(a)))
 let nC=l===2?12:l?7:4
 for(let j=0;j<nC;j++){
  let a=pi*.5*j/nC,A=pi*.5*(j+1)/nC
  q.b.quad(p(a,-w/2),p(a,w/2),p(A,w/2),p(A,-w/2),milk,M.CONCRETE)
 }
}
function facade530(q,l,w,n,k){
 let dw=w/n
 for(let i=0;i<n;i++)glassBay(q.sub((i+.5)*dw,0),l,dw,6,17*k+i)
 for(let i=0;i<=n;i++){
  let v=q.sub(dw*i,0)
  v.box(0,k?8.775:10.547,.351,.669,k?13.827:10.283,1.179,milk,M.AGGREGATE)
  if(k)v.box(0,3.563,.196,.647,4.253,1.426,milk,M.AGGREGATE)
  v.box(0,13.112,.996,.506,2.419,.837,milk,M.AGGREGATE)
  if(k)v.box(0,1.417,.071,.728,2.741,1.152,pearl,M.CONCRETE)
  topFlare(v,l)
  if(k&&i&&i<n)archCove(v,l)
  if(l){
   v.box(0,7.181,.959,.069,1.636,.035,0xd1cac1,M.CONCRETE)
   for(let s of [-1,1])v.box(s*.193,6.089,1.004,.127,.204,.129,seal,M.METAL)
  }
 }
}
function post530(q,l,x,z,a,depth=2.819,s=1){
 let f=q.sub(x,z,a)
 f.box(0,8.314,.119,depth,15.411,1.031,milk,M.AGGREGATE)
 f.box(0,3.064,.039,depth-.041,3.827,1.665,milk,M.AGGREGATE)
 f.box(0,2.956,-.046,depth+.089,5.634,.676,pearl,M.CONCRETE)
 f.box(0,13.148,.644,depth+.354,2.447,1.382,milk,M.AGGREGATE)
 f.box(0,15.308,.136,depth+.071,1.428,.773,pearl,M.CONCRETE)
 archCove(f.sub(s*(depth*.5-.316),.072),l,true,s)
}
function cashPoint(f,l){
 f.box(0,1.416,0,1.207,2.422,.194,0x565556,M.METAL)
 f.box(0,2.141,.118,1.139,.768,.121,0x164991,M.METAL)
 sign(f,0,2.181,.186,.582,.257,'ATM',porcelain,'Sans',730,2)
 f.box(0,1.109,.157,.973,1.21,.31,0x9c9d9b,M.METAL)
 f.box(0,1.28,.363,.824,.648,.139,0x37393d,M.METAL)
 f.front(0,1.298,.444,.646,.439,0x224575,M.GLOW)
 if(l){
  f.box(0,.82,.421,.873,.093,.359,steel,M.METAL)
  f.box(.263,1.019,.519,.164,.058,.108,0x284936,M.METAL)
  for(let j=-1;j<=1;j++)for(let k=0;k<4;k++)f.box(.077*j,.881,.367+.058*k,.059,.02,.045,0x606366,M.METAL)
  f.box(0,.614,.334,.479,.063,.08,ink,M.METAL)
  for(let s of [-1,1])f.box(s*.447,1.161,.239,.083,.931,.614,0x60666b,M.METAL)
 }
}
function glen(q,l){
 // The recessed corner is a real glazed vestibule on both sides.
 let n=q.sub(533.775,-122.772,pi,deck-datum)
 let a=display(n,l,0,8.557,4.494,-2.34,1.918,'',{sill:.189,depth:.141,trim:seal,cross:2.794,d:4.911,coating:.617,wall:0xe4dfd4,paving:0xbab2a5,spacing:1.542})
 counter(a.sub(-.713,-3.617),4.627,1.066,.803,0x8b694b,0xe6e3dd)
 let v=q.sub(538.087,-126.126,pi*.5,deck-datum)
 let b=display(v,l,.254,5.686,4.488,1.421,1.867,'',{sill:.18,depth:.064,trim:seal,cross:2.831,d:5.844,coating:.609,wall:0xded9d1})
 counter(b.sub(-.616,-3.791),2.474,1.102,.833,0x79654f,0xe9e3d3)
 v.box(-3.101,2.317,-.074,.998,4.478,.247,milk,M.CONCRETE)
 cashPoint(v.sub(-2.694,.171),l)
 if(l){
  sign(a,-2.37,1.666,.094,.692,.154,'530',milk,'Sans',552,4)
  sign(b,1.377,1.693,.085,.769,.153,'530',milk,'Sans',542,4)
  a.box(2.767,2.966,-.487,1.704,.844,.112,0xe4e0d7,M.STONE)
  signLogo(a.sub(2.779,-.519),0,3.012,l,.246)
  for(let x of [-3.131,-.079,2.731])a.pole(x,-2.317,4.29,.173,.21,milk,M.GLOW,.22,8)
  for(let x of [-1.224,.001,1.216])b.pole(x,-2.317,4.291,.187,.222,milk,M.GLOW,.22,8)
 }
 let u=q.sub(533.753,-122.821,pi)
 let e=q.sub(538.094,-126.233,pi*.5)
 glassBay(u,l,8.521,5,15)
 glassBay(e,l,6.715,4,16)
 u.box(0,9.411,-.124,8.716,8.892,.182,seal,M.METAL)
 e.box(0,10.26,-.155,6.877,11.079,.244,seal,M.METAL)
 u.box(0,5.54,-1.083,8.575,.151,4.312,pearl,M.CONCRETE)
 e.box(0,5.541,-.874,6.885,.135,3.513,pearl,M.CONCRETE)
}
function parking(q,l){
 // Raised sidewalls around the driveway. The section under the office
 // is intentionally closed below the approach grade.
 let f=q.sub(585.812,-119.542,pi)
 f.box(-3.045,1.211,4.146,.689,2.378,16.992,pearl,M.AGGREGATE)
 f.box(3.216,.612,5.021,.754,1.419,15.843,milk,M.AGGREGATE)
 f.box(3.209,1.346,5.033,.831,.105,15.911,pearl,M.CONCRETE)
 f.box(0,.122,5.512,5.96,.061,14.925,0xaaa39b,M.CONCRETE)
 f.box(0,1.695,.034,6.315,3.361,.226,0x2d2b2a,M.METAL)
 f.box(0,3.118,.087,6.464,.474,.435,0xbeb9af,M.CONCRETE)
 f.box(-2.998,1.484,12.819,.963,2.684,.593,milk,M.AGGREGATE)
 f.box(-2.798,2.134,13.208,.921,1.284,.223,ink,M.METAL)
 sign(f,-2.793,2.366,13.333,.444,.443,'P',milk,'Sans',636,0)
 f.ring(-2.798,2.364,13.332,.354,.354,.017,milk,M.METAL,27,0,TAU)
 sign(f,-2.791,1.802,13.339,.661,.103,'PARKING',milk,'Sans',609,1)
 let h=f.sub(3.267,8.806,pi)
 h.box(0,.833,.123,.768,1.126,5.976,ink,M.METAL)
 let u=h.sub(.413,0,-pi/2)
 sign(u,0,.883,.037,4.684,.531,'530 LYTTON',milk,'Sans',591,3)
 if(!l)return
 for(let j=0;j<13;j++)f.box(0,.142+.219*j,.166,5.816,.047,.07,0x716c61,M.METAL)
 for(let k=-3;k<=3;k++)f.box(.833*k,1.532,.164,.024,2.599,.043,0x97938d,M.METAL)
 f.box(0,2.877,.402,4.07,.201,.171,ink,M.METAL)
 sign(f,0,2.871,.505,2.21,.121,'CLEARANCE',paper,'Sans',661,4)
 f.pole(-2.201,3.607,.151,.871,.146,0xc1bbaa,M.METAL,.142,8)
 f.box(-2.196,1.193,3.577,.426,.773,.337,0x494642,M.METAL)
 f.box(-2.177,1.237,3.755,.371,.183,.051,0x246652,M.METAL)
 for(let i=0;i<5;i++)f.flat(0,.161,10.313+.493*i,5.304,.22,0xd8c594,M.WHITELINE)
}

function deckSlab(f,x,z,X,Z,y=deck,c=porcelain,m=M.AGGREGATE){
 let h=y-.071
 f.box((x+X)/2,.071+h/2,(z+Z)/2,X-x,h,Z-z,c,m)
}
function pipeRun(q,a,z,b,Z,c,t,l){
 let h=.936
 q.pipe([a,c+h,z],[b,t+h,Z],.028,steel,M.METAL,.028,l===2?9:5)
 let n=max(1,round(hypot(a-b,Z-z)/2.009))
 for(let j=0;j<=n;j++){
  let u=j/n,p=mix(a,b,u),s=mix(z,Z,u),y=mix(c,t,u)
  q.pole(p,s,y-.108,h+.109,.023,steel,M.METAL,.024,l===2?8:5)
  if(l){
   q.pole(p,s,y,.024,.071,steel,M.METAL,.057,8)
   if(j===0||j===n)q.ball(p,y+h,s,.03,steel,M.METAL,.03,.03,5)
  }
 }
}
function entrance(q,l,g){
 // The two flights meet at a diagonal. The walk at the top connects
 // to the west garden. The ramp starts at the second bay on Lytton.
 if(g){
  g.rect(q,529.163,-129.152,5.297,2.134)
  g.wall(536.111,-130.267,536.111,-127.329,.054)
  g.wall(521.838,-124.978,524.828,-124.978,.042)
  g.wall(521.889,-122.081,524.66,-122.081,.062)
  g.wall(536.147,-131.637,551.806,-131.637,.062)
  g.wall(536.147,-131.688,536.147,-129.936,.056)
  g.rect(q,523.827,-111.455,3.677,20.983)
  g.rect(q,526.222,-111.513,1.177,17.947)
  g.rect(q,529.421,-121.268,1.073,2.976)
  g.rect(q,538.829,-129.564,1.649,1.866)
  return
 }
 q.flat((xmin+frontEnd)*.5,.154,-131.481,frontEnd-xmin+.696,2.694,0xb98877,M.BRICKWALK)
 q.flat(521.317,.156,-126.037,1.147,8.171,0xc78d74,M.BRICKWALK)
 for(let i=0;i<6;i++){
  let x=xmin+run*i,z=zmin+run*i,y=datum+(i+1)*step
  deckSlab(q,x,z,frontEnd,z+run-.003,y,brick,M.BRICKWALK)
  deckSlab(q,x,z+run,x+run-.003,westEnd,y,tint(brick,.971),M.BRICKWALK)
  if(l){
   q.box((x+frontEnd)*.5,y-.024,z-.014,frontEnd-x+.015,.056,.053,0xc59075,M.STONE)
   q.box(x-.013,y-.031,(z+run+westEnd)/2,.054,.057,westEnd-(z+run),0xc58c71,M.STONE)
  }
 }
 deckSlab(q,xmin+6*run,zmin+6*run,frontEnd,westEnd)
 deckSlab(q,frontEnd,-131.641,rampX,-129.672)
 deckSlab(q,frontEnd,-129.672,538.124,westEnd)
 deckSlab(q,525.634,westEnd,529.604,-99.322)
 deckSlab(q,529.608,westEnd,531.93,-98.791)
 if(l){
  for(let j=0;j<7;j++)q.flat(524.62+j*2.032,deck+.008,-125.243,.016,4.848,mortar,M.CONCRETE)
  for(let j=0;j<3;j++)q.flat(530.847,deck+.012,-127.158+2.036*j,12.335,.017,mortar,M.CONCRETE)
  q.flat(530.382,deck+.007,-127.541,11.291,.409,0xc18475,M.BRICKWALK)
  for(let j=0;j<10;j++)q.flat(527.616,deck+.008,-121.408+j*2.177,3.822,.02,mortar,M.CONCRETE)
 }
 q.box(529.173,.723,-129.157,5.281,1.28,2.172,deep,M.AGGREGATE)
 q.box(529.183,1.409,-129.174,5.328,.12,2.186,0x797570,M.CONCRETE)
 q.box(529.178,1.477,-129.16,5.031,.06,1.901,0xa7a097,M.GRAVEL)
 let f=q.sub(529.002,-129.372,pi*.743)
 f.box(0,2.717,0,1.159,2.462,.184,ink,M.METAL)
 for(let v of [f,f.sub(0,0,pi)]){
  sign(v,0,3.423,.101,.865,.411,'530',milk,'Sans',610,2)
  sign(v,0,3.037,.102,.628,.139,'LYTTON',milk,'Sans',667,4)
  sign(v,0,2.485,.107,.823,.082,'BANK OF AMERICA',plate,'Sans',634,1)
  if(l)for(let k=0;k<3;k++)v.box(0,2.224-.193*k,.108,.562,.018,.014,plate,M.METAL)
 }
 for(let x of [526.402,531.962,536.104]){
  pipeRun(q,x,zmin-.164,x,zmin+6*run,datum,deck,l)
  pipeRun(q,x,zmin+6*run,x,zmin+6*run+.423,deck,deck,l)
 }
 for(let z of [-124.978,-122.118])pipeRun(q,xmin-.012,z,xmin+run*6+.379,z,datum,deck,l)
 let a=[rampX,deck,-131.632],A=[rampX,deck,-129.67],b=[rampEnd,datum,-131.632],B=[rampEnd,datum,-129.67]
 q.b.quad(a,A,B,b,porcelain,M.AGGREGATE)
 q.b.quad([a[0],.131,a[2]],a,b,[b[0],.133,b[2]],trim,M.CONCRETE)
 pipeRun(q,rampX,a[2]-.032,rampEnd,a[2]-.032,deck,datum,l)
 pipeRun(q,frontEnd,a[2]-.028,rampX,a[2]-.028,deck,deck,l)
 pipeRun(q,frontEnd,-130.231,frontEnd,-131.673,deck,deck,l)
 let R=rng(53011)
 deckSlab(q,521.928,westEnd,525.643,-100.995,1.651,dark)
 deckSlab(q,525.646,-120.469,526.799,-102.543,1.63,dark)
 q.box(523.785,1.664,-111.463,3.247,.081,20.683,0x573d2b,M.SOIL)
 q.box(523.776,1.064,-122.076,3.748,.056,.096,plate,M.METAL)
 if(l){
  for(let i=0;i<38;i++){
   let x=R.b(522.439,525.447),z=R.b(-121.498,-101.525)
   tuft(q,x,1.687,z,R.b(.431,.793),R.b(.529,.916),R.pick([0x526c36,0x697d39,0x667433]),R)
  }
 }
}
export function lytton530Grade(x,z){
 if(x<521.687||z<-132.94||x>551.782||z>-99.327)return null
 if(z<zmin&&x<frontEnd)return .154
 if(z<-131.67)return null
 if(x>=frontEnd&&z<=westEnd)return mix(deck,datum,clamp((x-rampX)/(rampEnd-rampX),0,1))
 if(x>538.154||z<zmin)return null
 if(z>westEnd)return x<525.519||x>531.895?null:deck
 let j=min((x-xmin)/run,(z-zmin)/run)
 return datum+step*clamp(floor(j)+1,0,6)
}
function annex(b,r,l){
 let q=new Frame(b)
 entrance(q,l)
 // Roof and opaque masses are behind the glazed corner.
 q.box(563.498,8.035,-113.862,37.053,15.527,31.521,wall,M.AGGREGATE)
 q.box(541.512,10.591,-113.868,6.932,10.425,31.488,wall,M.AGGREGATE)
 q.box(541.497,2.913,-110.386,6.912,5.439,24.347,wall,M.AGGREGATE)
 q.box(533.724,10.588,-110.768,8.724,9.726,23.538,trim,M.CONCRETE)
 q.box(533.699,2.739,-108.436,8.689,5.348,18.772,wall,M.AGGREGATE)
 q.box(530.149,3.803,-121.296,.868,7.396,3.002,milk,M.CONCRETE)
 q.box(534.006,14.806,-121.334,8.919,2.181,2.887,pearl,M.CONCRETE)
 q.box(539.089,14.892,-125.682,2.441,2.223,6.618,pearl,M.CONCRETE)
 q.box(546.99,3.241,-128.492,5.013,6.101,1.897,wall,M.AGGREGATE)
 q.box(555.613,10.573,-97.573,47.917,10.296,1.794,cove,M.CONCRETE)
 q.box(555.605,2.776,-97.545,47.993,5.511,2.184,wall,M.AGGREGATE)
 let n=q.sub(579.293,-130.639,pi),w=q.sub(529.052,-119.974,pi/2),t=q.sub(582.147,-99.833,-pi/2),s=q.sub(531.724,-96.511)
 facade530(n,l,38.527,4,0)
 facade530(w,l,20.958,2,1)
 facade530(t,l,29.816,3,2)
 facade530(s,l,47.851,5,3)
 q.box(559.953,10.417,-129.722,38.693,10.108,1.976,0x847e74,M.CONCRETE)
 // Recessed panels behind each row of load-bearing posts.
 for(let j=0;j<4;j++){
  let a=n.sub(9.633*(j+.5),-1.016)
  a.box(0,2.752,-.104,9.702,5.479,.264,wall,M.AGGREGATE)
  if(j<2)a.box(0,3.151,.063,9.076,3.261,.103,cove,M.AGGREGATE)
 }
 signLogo(n.sub(33.67,-.997),-.064,3.314,l,1.016)
 for(let [face,step,n]of[[s,9.574,5],[t,9.937,3],[w,10.47,2]]){
  for(let j=0;j<n;j++){
   let f=face.sub(step*(j+.5),.031)
   f.box(0,2.758,-.146,step-.478,5.359,.318,wall,M.AGGREGATE)
   f.box(0,.654,.006,step-.433,1.18,.246,trim,M.AGGREGATE)
   if((face===w&&j===1)||(face===s&&j===2)){
    pane(f,0,3.129,deck,5.115,3,seal,23,l,.127,3.344)
    if(face===s)door(f.sub(0,0,0,deck-datum),0,.176,1.926,2.398,seal,l,'530',true)
   }else if(face===s)ribbon(f.sub(0,.172),l,step-1.336,1.753,4.878,5,seal,0x514f4e)
   else if(face===t&&j!==0){
    f.box(0,2.161,.093,3.847,3.82,.184,0x665f58,M.METAL)
    if(l)for(let i=0;i<17;i++)f.box(0,.372+.216*i,.189,3.681,.038,.08,0x837c73,M.METAL)
   }
  }
 }
 glen(q,l)
 for(let [x,z,a,d,side]of [
  [539.293,-129.734,pi,2.681,-1],[529.317,-121.254,pi/2,2.834],
  [530.291,-98.612,pi/2,2.629,-1],[530.305,-98.466,0,2.827],
  [580.861,-98.726,0,2.74,-1],[580.788,-98.588,-pi/2,2.707],
  [580.746,-130.196,pi,2.946],[581.726,-130.013,-pi/2,2.359,-1]
 ])post530(q,l,x,z,a,d,side)
 q.box(559.25,15.692,-114.408,42.534,.481,32.093,0xcac8c1,M.GRAVEL)
 q.box(534.566,15.688,-110.476,7.116,.484,24.508,0xcac8c1,M.GRAVEL)
 q.box(536.214,14.681,-121.587,3.612,2.059,2.663,pearl,M.CONCRETE)
 q.box(530.331,15.706,-109.542,2.949,.41,21.449,0xd2d0c9,M.GRAVEL)
 q.box(537.724,17.192,-111.967,13.927,2.818,15.226,milk,M.AGGREGATE)
 q.box(574.477,17.224,-111.997,8.729,2.871,15.388,milk,M.AGGREGATE)
 q.box(537.69,18.697,-111.942,14.031,.171,15.399,cove,M.CONCRETE)
 q.box(574.437,18.769,-111.994,8.867,.241,15.521,cove,M.CONCRETE)
 if(l){
  for(let i=0;i<6;i++){
   let x=547.123+i*3.98
   q.box(x,16.801,-115.072,2.934,1.749,3.914,0x888886,M.METAL)
   for(let z of [-116.097,-114.154])q.pole(x,z,17.687,.173,.918,seal,M.METAL,.874,10)
  }
  for(let i=0;i<10;i++)for(let x of [541.316,573.216])q.box(x,16.51+.156*i,-119.809,1.924,.057,.257,0x8d8d87,M.METAL)
 }
 parking(q,l)
}
export const lytton530={57882:annex}
export function annexWalls(g,r){
 if(r[0]!==57882)return false
 let f=new Frame(null)
 g.poly(entryCorner)
 entrance(f,0,g)
 // North supports fall behind the Lytton ramp.
 g.rect(f,538.035,-128.846,1.48,1.26)
 for(let j=0;j<=2;j++)g.rect(f,528.923,-119.974+j*10.476,.963,.763)
 g.rect(f,529.806,-98.622,2.095,2.993)
 g.rect(f,580.911,-98.791,2.835,3.114)
 for(let j=0;j<=5;j++)g.rect(f,531.717+j*9.571,-96.274,.796,1.088)
 g.rect(f,580.708,-130.084,3.078,2.279)
 g.rect(f,539.751,-129.688,1.86,1.7)
 g.rect(f,588.861,-123.734,.779,17.284)
 g.rect(f,582.643,-124.564,.883,16.462)
 g.rect(f,585.8,-119.56,6.213,.471)
 g.rect(f,588.016,-123.118,.498,.504)
 return true
}

