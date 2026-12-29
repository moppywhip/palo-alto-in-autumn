// Exterior walls and furniture on the two sides of Encina Drive.
import {M,pi,tint,rng} from './palette.js'
import {jamba,juiceTables} from './villageCorners.js'
import {village,arcadeGrade} from './villagePlan.js'
import {flowers} from './lotus.js'
import {bush,tuft,pots} from './garden.js'
import {sign} from './atlas.js'
import {abMark} from './asianInk.js'
import {placeSetting} from './asianKitchen.js'

const cream=0xf6f1e8,black=0x262524,iron=0x3c3b39,
 oak=0x66513b

// Ribbed, round terracotta pots along the oak tree well.
const jars=[[97.383,.667],[98.689,.724],[100.861,.758],[102.326,.777]]
const tables=[[97.494,-.853,-.025],[100.224,-.914,.056],[104.194,-4.919,pi*.5],[104.257,-7.117,pi*.5]]
function tub(f,l,r,i){
 const w=r.b(.316,.351),redware=tint(0xc57243,r.b(.833,1.149))
 for(let j=0;j<8;j++){
  const radius=k=>w*(1-.034*(k-4)**2)
  f.pole(0,0,.003+j*.071,.074,radius(j),redware,M.STONE,radius(j+1),l===2?14:8,false)
  if(l===2)f.pole(0,0,.002+j*.071,.019,radius(j)+.006,tint(redware,.896),M.STONE,radius(j)+.009,14,false)
 }
 f.pole(0,0,.557,.047,.222,redware,M.STONE,.222,13)
 if(l){
  f.pole(0,0,.592,.018,.19,0x61402b,M.SOIL,.19,12)
  flowers(f,0,.785,0,.271,l,r,true)
  for(let u of [-1,1])bush(f,u*.096,.571,0,.19,.279,0x526838,r,l,[0x6c66ce,0xf4ede5,0x534799,0x614db3][(i+(u>0?1:0))%4])
 }
}
// Stretch the diamond grid right to each edge of the seat and tabletop.
function mesh(p,w,d,n,back=false){
 const point=(x,z)=>back?[x,z,.036*x*x+z*.18]:[x,0,z]
 for(let i=1;i<n;i++)for(let s of [-1,1]){
  const a=i/n,t=Math.min(a,1-a)
  const x=(a-.5)*w,z=(a-.5)*d
  p.pipe(point(x-t*w,s*(z+t*d)),point(x+t*w,s*(z-t*d)),.0035,iron,M.METAL,.0035,4)
 }
}
function chair(q,l){
 const p=q.sub(0,0,0,.444)
 if(l===2)mesh(p,.371,.358,22)
 else p.box(0,0,0,.351,.012,.352,iron,M.METAL)
 const back=p.sub(0,.183,0,.217)
 for(let x of [-1,1]){
  for(let z of [-1,1]){
   p.pipe([.202*x,-.443,.213*z],[.18*x,0,.169*z],.014,iron,M.METAL,.014,6)
  }
  p.pipe([.178*x,0,-.18],[.179*x,0,.18],.014,black,M.METAL)
  p.pipe([-.177,0,.178*x],[.177,0,.178*x],.013,black,M.METAL)
  p.pipe([.184*x,0,.163],[.184*x,.329,.2],.013,black,M.METAL)
  p.pipe([.194*x,0,-.107],[.197*x,.205,-.087],.012,iron,M.METAL)
  p.pipe([.197*x,.202,-.088],[.181*x,.219,.189],.016,iron,M.METAL)
 }
 back.ring(0,.112,.017,.183,.097,.014,black,M.METAL,16)
 if(l===2)mesh(back,.356,.224,14,true)
 else back.box(0,0,0,.351,.17,.012,iron,M.METAL)
}
function patioTable(q,l,i){
 for(let s of [-1,1]){
  const t=q.sub(.411*s,-.033,.011*s)
  for(let z of [-1,1])for(let x of [-1,1]){
   t.pipe([.256*x,.018,.216*z],[.034*x,.407,.03*z],.014,iron,M.METAL)
   t.pipe([.034*x,.407,.03*z],[.247*x,.745,.221*z],.013,black,M.METAL)
  }
  for(let k of [-1,1]){
   t.box(k*.361,.74,0,.027,.058,.67,black,M.METAL)
   t.box(0,.74,.326*k,.731,.052,.027,iron,M.METAL)
  }
  if(!l)continue
  if(l===2)mesh(t.sub(0,0,0,.756),.704,.643,37)
  else t.box(0,.743,0,.699,.016,.641,iron,M.METAL)
  chair(t.sub(.052*s,.371,.124*s),l)
  if(i===0&&s===1)placeSetting(t.sub(-.039,.037,.103,.773),l,2)
 }
}
export function encinaPatio(b,k,l){
 const q=village(b,arcadeGrade),r=rng(718)
 q.flat(100.016,.008,.625,7.484,1.174,0x805437,M.SOIL)
 for(let j of [-1,1])q.box(100.016,.026,.617+j*.611,7.494,.056,.073,0xb4a494,M.CONCRETE)
 for(let [j,[x,z]] of jars.entries())tub(q.sub(x,z),l,r,j)
 for(let [i,t] of tables.entries())patioTable(q.sub(...t),l,i)
 const map=q.sub(103.147,.569,-.204)
 for(let j of [-1,1])map.box(j*.422,.765,0,.056,1.521,.053,iron,M.METAL)
 map.box(0,1.639,0,1.012,1.419,.081,iron,M.METAL)
 map.box(0,2.371,0,1.053,.074,.126,black,M.METAL)
 for(let side of [0,pi]){
  const f=map.sub(0,0,side)
  f.front(0,1.536,.046,.89,1.107,cream,M.MATTE)
  f.front(0,2.213,.047,.907,.169,0xbdbf6a,M.MATTE)
  if(!l)continue
  sign(f,0,2.22,.054,.869,.103,'TOWN & COUNTRY',iron,'Fraunces',637,2)
  for(let [i,key] of ['PARKING','DRIVE AISLE','PLEASE SLOW'].entries()){
   f.front(0,1.957-i*.219,.052,.808,.211,[0xcbbe79,0xd45e31,0xd45e31][i])
   sign(f,0,1.953-i*.219,.061,.757,.098,key,i?cream:black,'Narrow',720,4)
  }
  const s=side===0?1:-1
  f.front(-s*.051,1.211,.057,.433,.081,0xb94b21)
  f.b.tri(f.p(s*.096,1.071,.057),f.p(s*.336,1.211,.057),f.p(s*.096,1.351,.057),0xb94b21,M.MATTE)
 }
 // Timber grille over the side pickup passage and the tiled return.
 for(let z of [-11.976,-15.496])q.box(104.139,2.674,z,5.302,.167,.162,oak,M.PLANK)
 for(let j=0;j<=7;j++)q.box(102.061+j*.638,2.807,-13.674,.133,.145,4.024,oak,M.PLANK)
 for(let j=0;j<6;j++)q.box(104.434,2.916,-11.966-j*.689,4.96,.086,.098,tint(oak,1.249),M.PLANK)
 for(let [x,z,w] of [[99.016,-3.311,5.394],[103.959,-6.735,.194]]){
  q.box(x,2.654,z,w,.188,w<1?6.993:.181,black,M.PLANK)
 }
 if(!l)return
 const hanging=q.sub(102.681,-8.563,.085,.077)
 hanging.box(0,2.246,0,.803,.603,.063,0xb3ad61,M.PLANK)
 for(let side of [0,pi])hanging.sub(0,0,side).front(0,2.246,.038,.796,.592,cream,M.SIGN,abMark(1))
 for(let s of [-1,1])hanging.pole(.289*s,0,2.454,.27,.011,black,M.METAL)
 for(let [x,z] of [[103.889,.339],[104.505,-.492],[105.278,-1.169],[104.884,-3.139]])tuft(q,x,.011,z,.731,.648,0xa8904a,r)
 for(let j=0;j<4;j++){
  let p=q.sub(96.497+j*.142,-.094)
  p.pole(0,0,.026,.551,.031,black,M.METAL,.027,6)
  p.box(0,.583,0,.148,.139,.569,j<2?0x244f83:0x36623b,M.METAL)
 }
 pots(q,103.978,-10.218,r,l,1.379,0xf4c847,0)
}
export function encinaPlacement(world,insert){
 const q=village(null),g=world.nav,at=q.sub(101.421,-6.361)
 insert(at.x,at.z,encinaPatio,1,11.331)
 for(const [d,a] of juiceTables)g.rect(q.sub(jamba.lo-.538,-5.19+d,pi/2+a),0,0,1.307,.839,.046)
 for(let [x,z] of jars)g.post(q,x,z,.294)
 for(let t of tables)g.rect(q.sub(...t),0,.119,1.623,.912,.047)
 g.rect(q,103.147,.569,.993,.209,.079)
 g.post(q,103.978,-10.218,.388)
 for(let [x,z,r,s] of [[100.144,-2.604,2.974,.235]]){
  let p=q.sub(x,z)
  world.light.add(p.x,p.z,r,s)
 }
}
