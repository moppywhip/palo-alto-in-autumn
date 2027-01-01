// The Oxford building beyond the access lane has three ridges.
// A long gable meets the high back hip. A smaller hip projects again
// over the service rooms at the back of the east wing.
import {M,pi,tint,rng} from './palette.js'
import {bush,tuft} from './garden.js'
import {ash,apron,solids,site,bollard} from './calAshPlan.js'
import {facet} from './willowApproachCraft.js'
import {downpipe} from './calAshMasonry.js'
import {hedge,lot,row,tarmac} from './calYaleLots.js'
import {sash,hip,stovepipe,cottageDoor,postLight} from './calOxfordNorthJoinery.js'

const cream=0xcfae91,trim=0xf2e9db,frame=0xf2ede6,panel=0x754d3f,batten=0xd7caba,
 tile=0x635147,brown=0xeaddcb,ledge=0xc49e83,slate=0x827261
const ground=ash(null),wing=f=>f.sub(-269.164,-324.736,.00125)
function roofs(q,l){
 const front=-.869,ridge=6.912,eave=x=>ridge-Math.abs(x)*.368
 for(let s of [-1,1]){
  const e=s>0?4.609:-5.263
  const p=[0,front,4.638*s,front,4.638*s,-2.319,e,-2.319,e,-23.975,0,-23.975]
  if(s>0)p.splice(4,2)
  facet(q,p,x=>ridge-x*s*.368,tile,M.SHAKE,.114,trim)
  q.box(e,eave(e)-.067,-10.176,.105,.156,15.807,brown,M.PLANK)
  if(s<0)q.box(-4.642,5.141,-1.616,.109,.153,1.561,brown,M.PLANK)
  q.beam([0,6.846,front],[s*4.642,5.129,front],.153,.129,frame,M.PLANK)
 }
 q.box(0,6.923,-11.422,.116,.084,21.239,0x745749,M.SHAKE)
 // A hood in front of the gable picks up the two smaller eaves.
 const h=(x,z)=>5.264-.377*z
 facet(q,[-4.665,.063,4.616,.063,4.616,-1.129,-4.665,-1.129],
  h,tile,M.SHAKE,.129,trim)
 q.box(-.024,5.161,.057,9.392,.172,.136,frame,M.PLANK)
 for(let x of [-4.634,4.591])q.beam([x,5.158,.057],[x,5.607,-1.125],.157,.107,frame,M.PLANK)
 const a=q.sub(0,-1.061)
 a.front(0,5.269,0,7.302,.371,slate,M.CLAP)
 a.b.tri(a.p(-3.651,5.454,0),a.p(3.651,5.454,0),a.p(0,6.824,0),slate,M.CLAP)
 // The cross-hip sits 30 cm higher at its eaves than the street gable.
 hip(q.sub(1.961,-24.155,pi/2),l,12.913,14.799,5.408,7.841,tile,brown,.939)
 hip(q.sub(5.547,-29.888),l,7.637,4.91,5.506,6.858,0x7d6654,brown,.313)
 if(!l)return
 for(let [x,z]of [[1.129,-6.193],[1.155,-7.871],[-.205,-9.392],[-1.929,-15.38]])
  stovepipe(q,l,x,z,eave(x),.486,0x989284,true)
 for(let [x,z]of [[2.741,-22.996],[3.362,-22.747],[3.893,-23.622],[2.717,-24.973],[2.104,-25.137]])
  stovepipe(q,l,x,z,7.299,.769,0x918c80,true)
}
function shell(q,l){
 q.box(-.275,3.824,-9.836,8.904,2.666,17.466,frame,M.STUCCO,45)
 q.box(-2.717,1.278,-9.982,4.017,2.537,17.638,cream,M.STUCCO,13)
 q.box(1.727,1.274,-2.271,4.892,2.545,2.215,cream,M.STUCCO,13)
 q.box(1.931,2.681,-24.15,13.721,5.331,11.761,tint(cream,.926),M.STUCCO,15)
 q.box(5.447,2.706,-30.526,6.515,5.415,2.634,cream,M.STUCCO,14)
 q.box(-.129,5.082,-9.75,9.165,.137,17.616,frame,M.PLANK,30)
 q.box(-2.714,.315,-9.86,4.098,.382,17.416,slate,M.CONCRETE,14)
 q.box(1.929,.342,-24.219,13.842,.387,11.722,slate,M.CONCRETE,15)
 const b=q.sub(5.447,-31.843,pi)
 sash(b,l,-1.582,4.134,1.804,1.589,2,.348,trim)
 sash(b,l,.967,4.134,1.394,1.542,2,.655,trim)
 sash(b,l,-1.699,1.779,1.978,1.24,2,.837,frame)
 cottageDoor(b,l,.787,.168,panel,1.036,frame)
 for(let s of [-1,1]){
  const r=q.sub(s<0?-4.727:4.177,0,-s*pi/2)
  r.box(10*s,2.677,.018,17.476,.154,.089,frame,M.PLANK,29)
  for(let [i,z]of [2.527,5.698,8.193,10.631,13.881,16.427].entries()){
   const x=s*z
   if(s>0){
    sash(r,l,x,4.189,i%2===0?1.537:.989,.689,2,.237+i*.053,trim)
   }else{
    const w=i%3===1?.841:1.732
    sash(r,l,x,4.037,w,i%3===1?.995:1.329,i%3===1?1:2,.194+i*.091,trim)
    sash(r,l,x,1.701,w,1.377,i%3===1?1:2,.286+(i%4)*.149,frame)
   }
  }
  const a=q.sub(s<0?-4.929:8.792,0,-s*pi/2)
  for(let z of [19.992,22.324,24.961,28.04])for(let y of [1.527,4.167])
   sash(a,l,s*z,y,1.617,1.217,2,.206+.032*y,trim)
  downpipe(a,l,29.644*s,5.308,.138,brown)
  downpipe(r,l,1.237*s,5.126,.135,brown)
 }
 const r=q.sub(0,-18.269)
 cottageDoor(r,l,6.476,.162,panel,1.018,trim)
 sash(r,l,6.597,4.055,2.342,1.459,3,.427,frame)
}
function breeze(q,l){
 // Terracotta cruciform screen in the lower stucco. A raised border
 // leaves four little diamonds of shadow in each square.
 const p=q.sub(1.251,-1.123,0,1.548),W=1.68,H=.956
 p.front(0,0,.008,W,H,0x654434,M.STUCCO)
 for(let s of [-1,1]){
  p.box(W*.5*s,0,.054,.084,H,.161,ledge,M.STUCCO,13)
  p.box(0,H*.5*s,.059,W+.077,.069,.171,ledge,M.STUCCO,61)
 }
 for(let i=1;i<=6;i++)p.box(i*.24-.84,0,.083,.026,.939,.105,ledge,M.STUCCO,13)
 for(let i=-1;i<=1;i++)p.box(0,i*.24,.091,1.648,.03,.096,ledge,M.STUCCO,61)
 if(!l)return
 for(let i=-3;i<=3;i++)for(let j=0;j<4;j++){
  const a=p.sub(i*.24,.091,0,(j-1.5)*.24)
  for(let s of [-1,1])a.beam([-.114,-s*.114,0],[.114,s*.114,0],.029,.066,0xc69776,M.STUCCO)
 }
}
function cladding(q,l){
 for(let x of [-2.861,.628])sash(q.sub(0,-1.111),l,x,4.091,1.916,1.28,2,.155,frame)
 const p=q.sub(0,-1.091)
 const count=19
 for(let j=0;j<count;j++){
  const x=-4.564+.474*j
  if([-2.861,.628].some(a=>Math.abs(x-a)<1.072)){
   p.box(x,3.009,.011,.071,.739,.05,batten,M.PLANK,13)
   p.box(x,4.967,.011,.074,.358,.053,batten,M.PLANK,13)
  }else p.box(x,3.891,.011,.072,2.504,.05,batten,M.PLANK,13)
  if(l&&j%2)p.box(x,2.531,.11,.134,.153,.509,frame,M.PLANK)
 }
 for(let j=-4;j<5;j++){
  const x=j*.764
  q.beam([x,5.053,.051],[x,5.476,-1.117],.135,.081,brown,M.PLANK)
 }
 const a=q.sub(0,-1.161)
 cottageDoor(a,l,-3.353,.207,0x6e4638,.972,trim)
 postLight(a,l,-2.5,2.127)
 breeze(q,l)
 for(let x of [-4.403,3.78]){
  q.box(x,.282,-.675,.189,.298,.917,ledge,M.STUCCO,31)
  q.box(x,1.398,-.205,.179,2.462,.177,cream,M.STUCCO,15)
 }
 q.box(-3.374,.189,-.693,1.861,.132,1.003,slate,M.CONCRETE,31)
}
const struts=[3.529,8.573,13.458,18.112]
function carports(q,l,g){
 for(let z of struts){
  if(g){g.rect(q,3.982,-z,.351,.378,.041);continue}
  q.box(3.981,1.322,-z,.314,2.429,.355,trim,M.STUCCO,15)
  q.box(3.981,2.399,-z,.448,.193,.466,frame,M.STUCCO)
  q.box(1.627,2.411,-z,4.913,.172,.217,trim,M.STUCCO,47)
  if(l)q.box(3.983,.394,-z,.359,.491,.397,0x91806c,M.CONCRETE,31)
 }
 if(g)return
 q.box(3.994,2.34,-10.801,.363,.331,14.714,frame,M.PLANK,47)
 const side=q.sub(-.697,0,-pi/2)
 for(let x of [5.818,10.884,15.919]){
  q.box(1.318,2.431,-x,.881,.044,.24,0x836d5c,M.METAL,47)
  if(l)q.box(1.318,2.395,-x,.787,.031,.202,0xf9e7c5,M.GLOW,47)
  side.box(x,1.317,.062,4.408,1.664,.133,0xad886a,M.VERTICAL_SIDING,29)
  if(l)for(let c of [-1,0,1])side.box(x+1.05*c,1.317,.141,.07,1.661,.046,cream,M.PLANK,13)
 }
}
function cacti(p,l,r){
 const c=0x627440,edge=0x9e9b57
 for(let j=0;j<9;j++){
  const q=p.sub(0,0,j*2.401),h=r.b(1.212,3.862),x=r.b(.218,.907)
  const k=[x*.643,h*.393,.163],end=[x,h,.322]
  q.pipe([0,.025,0],k,.098,c,M.MATTE,.073,7,false)
  q.pipe(k,end,.073,j%2?0x546a36:c,M.MATTE,.049,7)
  if(!l)continue
  const z=j%2?-.129:.46
  q.pipe(k,[x*.574,h*.775,z],.048,c,M.MATTE,.046,6)
  q.ball(x,h,.322,.048,c,M.MATTE,.069,.048,6)
  q.ball(x*.574,h*.775,z,.047,c,M.MATTE,.059,.047,6)
  if(l===2)for(let s of [-1,1])
   q.pipe([k[0],k[1],.163+.068*s],[x,h,.322+.046*s],.008,edge,M.MATTE,.005,4)
 }
}
function vegetation(f,l,g){
 hedge(f,g,l,-258.601,-319.266,-258.62,-344.791,.645,1.966,.154)
 const p=wing(f)
 hedge(p,g,l,-1.202,3.091,1.172,3.117,1.383,1.022,.169)
 for(let x of [-.217,-2.139]){
  if(g){bollard(g,p,x,1.102,.439);continue}
  cacti(p.sub(x,1.102,0,.171),l,rng(574+x))
 }
 if(g||!l)return
 const r=rng(576)
 for(let j=0;j<16;j++){
  const x=r.b(-2.391,2.933),z=r.b(-.104,4.768)
  if(j<6)bush(p,x,.165,z,r.b(.351,.521),r.b(.553,.926),r.pick([0x939051,0xb2905e,0x8f703e]),r,1)
  else tuft(p,x,.162,z,.711,.557,0xdaae72,r)
 }
}
function drive(){
 const p=apron(),a=wing(ground)
 p.put(a,[4.368,6.476,10.442,6.476,10.442,-18.326,-.645,-18.326,
  -.645,-3.417,4.368,-3.417],tarmac,0xb4a68e,M.CONCRETE)
 p.put(a,[3.507,6.473,4.33,6.473,4.33,.055,3.507,.055],.151,0xc6baa7,M.CONCRETE)
 p.put(a,[-4.624,6.511,-2.527,6.511,-2.527,-.606,-4.624,-.606],.151,0xbcad99,M.CONCRETE)
 p.put(a,[-2.486,6.264,3.475,6.264,3.475,-1.149,-2.486,-1.149],.167,0x735b47,M.SOIL)
 return p
}
const covered=lot(row(-267.272,-329.497,0,-2.374,pi,
 [[0,1],0,0,[1,5],0,[11,13]],4.827,false))
function wingSite(f,l,g){
 const p=wing(f)
 carports(p,l,g)
 vegetation(f,l,g)
 if(g){
  covered.block(g)
  solids(g,p,[[-4.714,-.719,-18.571,-1.164],[-.727,4.182,-3.396,-1.169],
   [-4.964,8.798,-30.078,-18.267],[2.164,8.743,-31.839,-29.381]])
  for(let x of [-4.403,3.78])g.rect(p,x,-.688,.179,.974,.027)
  return
 }
 shell(p,l)
 roofs(p,l)
 cladding(p,l)
 if(l)for(let z of [3.481,-3.439,-8.501,-13.447]){
  const x=z<0?4.836:7.446
  p.flat(x,.149,z,z<0?10.692:5.798,.019,0x8c7d66,M.MATTE)
 }
}
export const wingFlats={...site(44434,wingSite,(f,g)=>wingSite(f,2,g),drive()),extra:covered.add}
