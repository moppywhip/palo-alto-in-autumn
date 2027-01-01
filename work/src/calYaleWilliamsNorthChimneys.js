// These two little front gables differ in their foundations, window
// sash, entrances and yards. Both have a brick flue between the door
// and the living-room windows and a shallow bracketed roof above the door.
import {pi,M,rng,tint} from './palette.js'
import {site,apron,ash} from './calAshPlan.js'
import {gable} from './calYaleSouthRakes.js'
import {sash,postLight,cottageDoor,stovepipe} from './calOxfordNorthJoinery.js'
import {downpipe} from './calAshMasonry.js'
import {cart,vehicles,fence} from './calYaleEastBlockDetail.js'
import {fence as boards} from './calCollegeWestYards.js'
import {hedge} from './calYaleLots.js'
import {bush,tuft} from './garden.js'
import {facet} from './willowApproachCraft.js'

const chalk=0xf4f0ea,grout=0xb2a59a,cedar=0x926f56,coal=0x4a4a44,clay=0xb46c4b
const yellow=0xe2d09f,green=0x35473c,wood=0x63574a,willow=0x627339
const light=f=>f.sub(-396.942,-78.234,pi/2+.0193)
const citrus=f=>f.sub(-396.961,-85.875,pi/2+.00905)
const A=apron(),B=apron()
const blue=vehicles([-407.811,-82.249,-pi/2+.017,8,16])
const f=ash(null)
A.slab(-403.995,-384.223,-82.044,-74.691,0x9a825f,M.SOIL,.138)
A.put(f,[-403.963,-80.299,-396.708,-80.022,-396.801,-78.77,-403.963,-79.117],
 .149,0xbca48e,M.CONCRETE)
B.slab(-403.879,-383.776,-89.881,-82.052,0x7e723c,M.GRASS,.141)
B.put(f,[-403.912,-87.725,-400.711,-87.765,-397.292,-87.569,-396.982,-86.394,
 -400.732,-86.403,-403.936,-86.54],.154,0xc2ad89,M.STONE)
A.slab(-398.399,-396.616,-80.063,-78.694,0xb8a492,M.BRICKWALK,.294)
B.slab(-398.408,-396.438,-87.804,-86.203,grout,M.CONCRETE,.426)
B.slab(-398.738,-398.397,-87.778,-86.216,0xb7a69a,M.CONCRETE,.284)
function stack(q,l,c){
 const r=q.sub(0,.289)
 r.box(0,.896,0,1.194,1.742,.692,c,M.BRICK,15)
 r.box(0,.191,.022,1.286,.241,.749,tint(c,.867),M.BRICK,31)
 const p=(x,y,z)=>r.p(x,y,z)
 const vert=(s,y,z)=>p(s*(y<1.8?.597:.348),y,z)
 for(let s of [-1,1]){
  r.b.quad(vert(s,1.767,-.345),vert(s,1.767,.346),vert(s,2.217,.346),vert(s,2.217,-.345),c,M.BRICK)
 }
 r.b.quad(vert(-1,1.767,.346),vert(1,1.767,.346),vert(1,2.217,.346),vert(-1,2.217,.346),c,M.BRICK)
 r.box(0,3.353,.002,.696,2.331,.683,c,M.BRICK,15)
 r.box(0,4.474,.003,.805,.112,.806,tint(c,.865),M.BRICK)
 r.box(0,4.576,.004,.749,.115,.767,grout,M.CONCRETE,31)
 r.box(0,4.72,0,.51,.201,.56,coal,M.METAL)
 if(l)r.box(0,4.834,0,.602,.049,.66,0x4e4d47,M.METAL)
}
function hood(r,l,c,T){
 const h=2.663,t=h+.335,w=1.051
 for(let s of [-1,1]){
  facet(r,[0,.039,w*s,.039,w*s,1.008,0,1.008],x=>t-.319*x*s,c,M.SHAKE,.091,T)
  r.beam([s*.029,t-.047,1.007],[s*w,h-.046,1.007],.142,.137,T,M.PLANK)
  r.beam([s*.794,2.187,.06],[s*.794,h-.062,.813],.09,.113,T,M.PLANK)
 }
 r.b.tri(r.p(-w,h-.079,.962),r.p(w,h-.079,.962),r.p(0,t-.058,.962),T,M.CLAP)
 if(l)r.box(0,h-.084,.958,2*w+.035,.074,.147,T,M.PLANK,47)
}
function cottage(q,l,sand){
 const c=sand?yellow:chalk,m=sand?M.CLAP:M.STUCCO,W=sand?5.901:6.361,D=sand?12.427:12.594
 const a=sand?-.099:.083,e=sand?2.784:2.748
 q.box(0,e*.5-.012,-D*.5,W,e-.024,D,c,m,15)
 q.box(0,.198,-D*.5,W+.061,.335,D+.063,grout,M.CONCRETE,31)
 gable(q,l,W,D,e,sand?4.104:4.058,{
  c:sand?0x7f6754:0x858585,side:c,trim:chalk,m,
  base:e-.033,over:.296,rake:.223,vent:false
 })
 stack(q.sub(a,.017),l,sand?0xa97252:clay)
 const door=q.sub(-1.178,.014)
 cottageDoor(door,l,0,sand?.429:.291,green,.955,sand?wood:chalk,.232)
 hood(door,l,sand?wood:coal,chalk)
 postLight(q,l,-1.918,2.005)
 q.box(-2.102,1.269,.093,.342,.229,.207,green,M.METAL,61)
 const face=q.sub(1.592,.008)
 if(sand){
  sash(face,l,0,1.698,1.446,1.26,1,.318,chalk,3)
  for(let s of [-1,1]){
   face.box(s*.856,1.699,.054,.191,1.459,.096,green,M.PLANK)
   if(l)for(let j=0;j<8;j++)face.front(s*.856,1.186+j*.148,.108,.152,.077,0x59604a,M.PLANK)
  }
 }else for(let x of [-.434,.521])sash(face,l,x,1.749,.716,1.461,1,.066,chalk)
 for(let s of [-1,1]){
  const side=q.sub(s*W/2,-D/2,-s*pi/2)
  for(const x of [-3.741,.019,3.383])sash(side,l,x,1.827,1.187,1.011,x?2:1,.483,chalk)
  downpipe(q,l,s*(W/2-.218),e-.073,.133,chalk)
 }
 const rear=q.sub(0,-D,pi)
 sash(rear,l,-1.559,1.792,1.228,1.16,2,.409,chalk)
 cottageDoor(rear,l,1.097,.226,sand?wood:green,.871,chalk,.497)
 stovepipe(q,l,1.873,-8.299,3.003,.958,0x8d8d88,true)
}
function openGate(f,l,g,b){
 const runs=b?[[-89.95,-87.793],[-86.463,-82.249]]:[[-82.048,-80.363]]
 for(let [z,Z]of runs){
  const x=b?-403.357:-403.323,h=b?1.12:1.136
  boards(f,l,g,[x,z],[x,Z],cedar,h)
  if(!g)f.box(x,h+.031,(z+Z)/2,.156,.08,Z-z+.132,0xb59778,M.PLANK)
 }
 if(!b)return
 fence(f,l,g,-403.477,-89.96,-385.683,-89.962,1.38,0x936745,.152)
 fence(f,l,g,-403.364,-82.08,-397.176,-82.092,1.127,0x7a634b,.143)
}
function gardens(f,l,g,b){
 const q=b?citrus(f):light(f)
 openGate(f,l,g,b)
 if(g){
  g.rect(q,0,b?-6.214:-6.297,b?5.909:6.363,b?12.428:12.594,.047)
  g.rect(q,b?-.099:.083,.31,1.214,.711,.041)
  if(b)blue.block(g)
 }
 if(b)cart(f,l,g,-405.899,-90.02,0x356d94,pi*.5-.108,.122)
 hedge(f,g,l,-397.854,b?-83.412:-76.322,-401.784,b?-83.511:-76.008,.494,b?.634:.372,.14)
 if(g)return
 const r=rng(b?44383:66445)
 for(let i=0;i<(l?11:5);i++){
  const x=r.b(-402.988,-398.71),z=b?r.b(-86.078,-83.267):r.b(-78.862,-76.877)
  tuft(f,x,.143,z,.461,.206,0xa38e44,r)
 }
 if(b){
  for(let i=0;i<7;i++)bush(f,r.b(-402.869,-397.081),.127,r.b(-89.276,-88.362),.913,
   r.b(1.408,2.916),r.pick([0x557732,0x698943,0x406733]),r,l?2:1,0xd3ac3d)
  bush(q,.527,.141,1.154,.568,2.229,0x9da348,r,l?2:1,0xe3973f)
 }
}
export const whiteFlue=site(66445,(f,l)=>{
 cottage(light(f),l,false)
 gardens(f,l,null,false)
},(f,g)=>gardens(f,0,g,false),A)
export const yellowFlue={...site(44383,(f,l)=>{
 cottage(citrus(f),l,true)
 gardens(f,l,null,true)
},(f,g)=>gardens(f,0,g,true),B),extra:blue.add}
