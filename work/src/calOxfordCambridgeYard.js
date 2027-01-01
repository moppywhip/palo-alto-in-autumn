// Cambridge storefronts, 454 through 460. The alley east of the tea
// shop opens onto a small asphalt lot. Face the stalls into the hedge
// at the College parcels and leave the back doors accessible.
import {M,rng,tint} from './palette.js'
import {ash,apron,site,wall} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {row,lot,lip,tarmac,hedge} from './calYaleLots.js'
import {service,shutter} from './calAshMasonry.js'
import {bush,tuft} from './garden.js'

const dark=0x64584b,honey=0xb28157,trim=0x968572,roof=0x746f64
const p=apron(),f=ash(null),join=-72.082
const parking=lot(
 row(-86.941,-136.942,2.972,0,-2.121,[[2,4],0,[1,14],[11,11,true],0],5.037,false)
)
// Connect to the alley beside 450 Cambridge. The other building draws
// its own continuous paving along the shared seam.
const lotEdge=[-92.832,-130.038,-81.655,-130.009,-81.677,-124.301,join,-124.324,
 join,-139.972,-84.687,-140.027,-89.155,-139.968,-91.853,-138.217,-92.695,-135.631]
p.put(f,lotEdge,tarmac,0x6e6962,M.ROAD)
p.put(f,[-72.109,-125.563,-73.529,-127.886,-77.33,-128.103,
 -79.945,-126.913,-80.716,-125.928,-80.493,-124.274,-72.097,-124.298],.171,0x755543,M.SOIL)
p.slab(-81.729,-80.516,-127.499,-124.287,0xb9b1a6,M.CONCRETE,.166)
p.slab(-92.498,-81.347,-130.832,-129.891,0xbdb4a3,M.CONCRETE,.16)

// Keep Wesley’s footpath continuous around the northeast office
// corner, between the hedge and the tiny store under the tree.
p.put(f,[-89.185,-140.719,-89.213,-139.123,-93.699,-137.442,-94.421,-136.197,
 -95.684,-135.505,-95.102,-137.384,-94.847,-138.113,-94.818,-140.351,-90.612,-140.471],.156,0xb7b0a3,M.CONCRETE)
function divide(f,l,g,x,z,X,Z,h){
 const q=span(f,x,z,X,Z)
 if(g)return g.rect(q,0,0,q.len,.103,.063)
 q.box(0,h/2,0,q.len,h,.089,0x8d6b52,M.VERTICAL_SIDING,15)
 q.box(0,h,.008,q.len+.041,.057,.144,0x986f4b,M.PLANK)
 if(l)for(let i=0,n=Math.ceil(q.len/1.962);i<n;i++){
  q.box((i/n-.5)*q.len,h*.464,.045,.114,h+.056,.121,dark,M.PLANK,15)
 }
}
function court(f,l,g){
 divide(f,l,g,-89.219,-140.013,-72.194,-140.185,1.893)
 hedge(f,g,l,-88.726,-140.471,-78.162,-140.717,.942,2.472,.127)
 hedge(f,g,l,-88.671,-142.09,-88.733,-145.4,.853,2.682,.115)
 for(let a of [[-79.99,-126.898,-77.26,-128.107],[-77.259,-128.069,-73.532,-127.841],
  [-73.524,-127.85,-72.164,-125.512]])lip(f,g,l,...a,.165,.068)
 if(g){
  parking.block(g)
  return
 }
 parking.mark(f,l)
 if(!l)return
 const R=rng(202106)
 for(let a of [[-88.12,-144.725],[-86.271,-143.461],[-84.616,-143.178],[-83.825,-140.927]]){
  bush(f,a[0],.12,a[1],R.b(.846,1.788),R.b(2.819,3.381),0x446844,R,l)
 }
 for(let i=0;i<13;i++){
  const x=R.b(-79.12,-73.748),z=R.b(-126.801,-125.095)
  if(i%2===0)tuft(f,x,.171,z,.467,.496,tint(0x838045,R.b(.82,1.158)),R)
  else bush(f,x,.167,z,.793,R.b(.471,.956),0x647239,R,l,i%3===2?0xd39b8e:0)
 }
 for(let [x,z,h]of [[-88.791,-139.908,1.731],[-77.944,-139.967,1.698]]){
  f.box(x,h/2,z,.081,h,.081,trim,M.METAL,15)
  f.box(x,h,z+.018,.378,.492,.036,0xf3eadb,M.METAL)
  f.front(x,h+.162,z+.038,.353,.128,0x6d7662)
  f.front(x,h-.125,z+.042,.296,.029,0x49483f)
 }
}
export const backLot={...site(44609,court,(f,g)=>court(f,0,g),p),extra:parking.add}

// This small flat shelter sits under a spreading tree against Wesley’s
// office wall. The low returns form a plane about 2.59 m above grade.
const e=apron()
const little=f=>f.sub(-96.537,-139.084,.03149)
e.put(f,[-98.704,-140.381,-93.756,-140.288,-93.41,-134.794,
 -95.321,-135.106,-98.816,-136.626],.145,0xb6ad98,M.CONCRETE)
e.put(f,[-96.229,-129.17,-93.809,-115.31,-92.368,-115.259,-92.381,-132.981,
 -93.414,-134.916,-95.227,-135.136],.129,0x947958,M.SOIL)
function rearStore(f,l,g){
 const t=little(f)
 if(g){
  g.rect(t,0,0,3.524,2.144,.054)
  wall(g,f,-96.661,-129.056,-94.692,-117.794,.117)
  return
 }
 t.box(0,1.285,0,3.532,2.445,2.151,0xa18672,M.VERTICAL_SIDING,15)
 t.box(0,2.528,0,3.812,.123,2.337,roof,M.ROOF)
 t.box(0,2.515,1.162,3.863,.158,.061,dark,M.METAL)
 for(let s of [-1,1]){
  service(t,l,.486*s,1.09,0x967e5e,.868,2.132)
  t.box(s*1.737,1.299,1.106,.077,2.353,.085,honey,M.PLANK,15)
 }
 if(!l)return
 shutter(t,l,1.317,2.005,1.093,.413,.273,0x77614f)
 const r=rng(1709)
 for(let i=0;i<11;i++){
  const x=-95.98+i*.186,z=-129.941+i*1.144
  bush(f,x,.139,z,.596,r.b(.348,.901),0x576536,r,l,i%3?0:0x985a7d)
 }
}
export const wesleyStore=site(44608,rearStore,(f,g)=>rearStore(f,0,g),e)
