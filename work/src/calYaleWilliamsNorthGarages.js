// The broad drive on Williams serves a pair of single doors, then
// squeezes past the house to the small cottage behind the red stair.
import {M,pi,rng} from './palette.js'
import {ash,site,apron} from './calAshPlan.js'
import {sash,postLight,cottageDoor,stovepipe} from './calOxfordNorthJoinery.js'
import {gable} from './calYaleSouthRakes.js'
import {sectional} from './calYaleSouthRear.js'
import {downpipe} from './calAshMasonry.js'
import {vehicles,fence,cart} from './calYaleEastBlockDetail.js'
import {landing} from './calYaleSouthSteps.js'
import {hedge} from './calYaleLots.js'
import {bush,tuft} from './garden.js'
import {facet} from './willowApproachCraft.js'

const pine=0x434842,butter=0xe4d8b7,rail=0x4b4f4a,clay=0x8f4539,roof=0x908478,trim=0xece3d3
const p=apron(),back=apron(),walk=0xb9b1a1
const porch=f=>f.sub(-397.296,-54.051,pi/2+.00638),w=11.153,d=16.478
const steps=landing(p,f=>porch(f).sub(-1.239,.013),{
 width:1.373,height:.703,depth:.939,steps:4,metal:rail
})
const parked=vehicles([-400.846,-47.312,-.011,2,11,.155],[-408.172,-60.882,-pi/2+.015,4,12])
p.put(ash(null),[-404.24,-54.243,-397.101,-54.191,-397.053,-48.513,-380.218,-48.318,
 -380.367,-46.038,-401.964,-46.151,-404.238,-46.784],.155,walk,M.CONCRETE)
p.slab(-399.787,-398.252,-56.01,-53.847,walk,M.CONCRETE,.161)
p.put(ash(null),[-404.142,-59.864,-380.398,-59.79,-380.811,-48.41,
 -397.353,-48.359,-404.129,-51.123],.142,0x7f833f,M.GRASS)
function garage(f,l){
 const q=porch(f)
 q.box(0,1.532,-d/2,w,3.053,d,butter,M.CLAP,15)
 q.box(0,.221,-d/2,w+.045,.345,d+.066,0xb4a991,M.STUCCO,31)
 // The main ridge runs almost the whole length of the house. Its front
 // gable rises from behind a shallower roof that wraps over both doors.
 gable(q.sub(0,-1.893),l,w,d-1.893,3.12,4.953,{
  c:roof,side:butter,trim,base:3.055,rake:.321,over:.51,vent:true
 })
 const W=w/2+.5,F=.805,B=2.427,S=3.077,T=3.914
 facet(q,[-W,F,W,F,W-1.807,-B,-W+1.807,-B],(_,z)=>S+(F-z)*(T-S)/(F+B),roof,M.SHAKE,.135,trim)
 q.box(0,S-.104,F,W*2+.131,.213,.09,trim,M.PLANK,61)
 for(let s of [-1,1]){
  facet(q,[s*W,F,s*(W-1.807),-B,s*W,-B],x=>S+(W-s*x)*(T-S)/1.807,roof,M.SHAKE,.128,trim)
  q.box(s*W,S-.085,(F-B)/2,.133,.198,F+B,trim,M.PLANK,47)
  downpipe(q,l,s*(w*.5-.187),S,.122,trim)
  const b=q.sub(s*w/2,-d*.5,-s*pi/2)
  for(let j=0;j<3;j++)sash(b,l,-4.485+j*4.369,1.858,1.368,1.297,2,.586,trim)
 }
 for(let x of [1.105,4.024])sectional(q.sub(x,.088,0,.146),l,2.472,2.243,0xe6e2d5,trim,4,5)
 cottageDoor(q,l,-1.239,.695,clay,.921,trim)
 postLight(q,l,-.615,2.473)
 sash(q,l,-3.869,1.825,2.032,1.568,2,.584,trim,2)
 q.box(2.575,1.401,.106,.364,.269,.215,rail,M.METAL,61)
 q.box(2.575,1.52,.166,.426,.078,.258,pine,M.METAL)
 if(l)q.front(2.575,1.377,.221,.17,.054,0xd7d2c2,M.METAL)
 const r=q.sub(0,-d,pi)
 cottageDoor(r,l,-2.148,.324,0x82543b,.945,trim,.31)
 for(const x of [-4.044,.164,3.563])sash(r,l,x,1.901,1.502,1.363,2,.48,trim)
 stovepipe(q,l,3.105,-10.41,3.805,.767,0xaaa28e,true)
}
function verge(f,l,g){
 steps.rails(f,l,g)
 if(g){parked.block(g);g.rect(porch(f),0,-d/2,w,d,.057)}
 fence(f,l,g,-396.00,-45.393,-376.538,-45.381,1.831,0x836146)
 hedge(f,g,l,-396.382,-45.982,-383.817,-45.973,.796,1.863)
 hedge(f,g,l,-405.617,-57.791,-405.661,-56.073,.687,.545,.106)
 cart(f,l,g,-385.072,-47.997,0x3f5847,-.153,.154)
 cart(f,l,g,-385.799,-47.982,0x31566a,-.09,.154)
 if(g)return
 const r=rng(44350)
 for(let i=0;i<17;i++){
  const x=r.b(-400.03,-397.639),z=r.b(-59.834,-56.696)
  bush(f,x,.151,z,.319,r.b(.263,.629),r.pick([0x61733d,0x646936,0x747f3e]),r,1)
 }
 for(let i=0;i<7;i++)tuft(f,r.b(-401.3,-398.6),.149,r.b(-59.67,-58.84),.672,.484,0x918844,r)
 if(!l)return
 for(const v of [-52.611,-50.052,-48.329])f.flat(-400.761,.157,v,6.473,.014,0x958877,M.CONCRETE)
 for(const x of [-399.718,-402.431])f.flat(x,.158,-50.22,.019,7.695,0x908573,M.CONCRETE)
 // A single pale warning cone sits on the tree side of the curb cut.
 f.box(-406.196,.157,-45.846,.338,.06,.328,0x9c7338,M.MATTE)
 f.pole(-406.196,-45.846,.171,.416,.131,0xf0ab4e,M.MATTE,.027,8)
 f.pole(-406.196,-45.846,.352,.114,.091,0xffeacd,M.MATTE,.062,8)
}
export const doubleDoor={...site(44350,(f,l)=>{garage(f,l);verge(f,l)},(f,g)=>verge(f,0,g),p),extra:parked.add}
// The shallow wing has a second, transverse peak. The southern
// ridge stands about 1.3 m above the older longitudinal one.
back.slab(-380.497,-364.951,-60.237,-45.616,0x6d733f,M.GRASS,.133)
back.put(ash(null),[-380.548,-48.293,-375.644,-48.148,-375.783,-57.119,-374.482,-57.045,
 -374.382,-46.671,-380.533,-46.09],.151,0xb8a088,M.GRAVEL)
back.slab(-379.138,-374.303,-54.632,-52.497,0xbca892,M.BRICKWALK,.158)
const redCottage=f=>f.sub(-370.991,-53.316,-.014)
function studio(f,l){
 const q=redCottage(f)
 q.box(0,1.419,-2.044,7.094,2.838,6.322,0xc7b9a2,M.CLAP,15)
 gable(q.sub(0,1.027),l,7.094,6.232,2.917,4.293,{
  c:0x76685e,side:0xc7b9a2,trim,base:2.834,over:.279,rake:.227,vent:true
 })
 const b=q.sub(-3.55,3.147,pi/2)
 b.box(0,2.382,-3.559,4.119,4.764,7.118,0xd1bc9e,M.CLAP,15)
 gable(b,l,4.117,7.118,4.763,5.657,{c:0x746862,side:0xd1bc9e,trim,base:4.755,over:.309,rake:.297})
 sash(b,l,0,3.669,1.736,1.18,2,.473,trim)
 sash(b,l,.209,1.656,2.181,1.392,3,.306,trim)
 const r=q.sub(-3.547,-1.013,pi/2)
 cottageDoor(r,l,.845,.171,clay,1.006,trim,.37)
 sash(r,l,-1.051,1.682,1.338,1.341,1,.585,trim)
 const flat=(x,z)=>2.877-z*.39
 facet(r,[-1.932,.012,1.732,.012,1.732,1.693,-1.932,1.693],flat,roof,M.SHAKE,.123,trim)
 for(const x of [-1.681,1.471])r.box(x,1.106,1.428,.117,2.167,.119,trim,M.PLANK,15)
 for(let s of [-1,1]){
  const a=q.sub(0,s<0?-5.205:5.207,s<0?pi:0)
  for(let x of [-1.715,1.723])sash(a,l,x,1.714,1.211,1.252,2,.311,trim)
  if(s>0)sash(a,l,1.719,3.788,1.357,1.306,2,.632,trim)
  sash(b.sub(0,-7.118,pi),l,s*1.046,3.64,.641,1.173,1,.151,trim)
 }
 postLight(r,l,.136,2.009)
 downpipe(b,l,1.893,4.589,.121,trim)
 stovepipe(q,l,-.885,-2.512,3.674,1.041,0x9b8e74,true)
}
function enclosure(f,l,g){
 const q=redCottage(f)
 if(g){
  g.rect(q,0,0,7.119,10.419,.056)
  for(const z of [-2.694,.458])g.rect(q,-4.975,z,.119,.117,.057)
 }
 fence(f,l,g,-376.539,-45.381,-364.979,-45.398,1.828,0x83593f)
 fence(f,l,g,-364.971,-45.506,-364.974,-59.527,1.744,0x856451,.171)
 fence(f,l,g,-364.974,-59.625,-378.558,-59.92,1.754,0x74624b)
 hedge(f,g,l,-367.181,-47.349,-366.205,-53.318,.956,1.069,.138)
 if(g)return
 const r=rng(395)
 for(let i=0;i<9;i++){
  const x=r.b(-379.615,-376.427),z=r.b(-52.251,-49.481)
  bush(f,x,.131,z,.678,r.b(.522,1.187),r.pick([0x787944,0x576538,0x9a9951]),r,1)
 }
}
export const transverse=site(44351,(f,l)=>{studio(f,l);enclosure(f,l)},(f,g)=>enclosure(f,0,g),back)
