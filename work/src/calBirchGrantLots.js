// Distinct curb islands separate the four short permit rows nearest Park
// from the wider court on Sherman. The separate return along Grant has
// parallel spaces under the conifers. All five drives stay connected.
import {M,pi,rng,cos,sin} from './palette.js'
import {Frame} from './mesh.js'
import {specs,paint} from './motors.js'
import {cal} from './calBirchPlan.js'
import {base} from './calBirchGrantPlan.js'
import {accessBadge} from './calBirchGaragePark.js'
import {curb} from './calBirchGardens.js'
import {ring} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {paper,metal} from './calBirchJoinery.js'
const white=0xe4dfca,blue=0x234974,post=0x665d50
// The row vector points from the first space toward the last. Headings
// follow the diagonal drive on the two most oblique short runs.
const lanes=[
 [180.941,116.928,0,2.679,5,-pi/2,[0,2,3]],
 [202.978,116.657,0,2.65,10,-pi/2,[0,1,2,4,7]],
 [207.641,128.748,0,2.718,4,pi/2,[0,3]],
 [205.187,135.249,1.202,2.68,3,pi-.368,[0,1]],
 [231.634,123.561,pi/2,2.665,5,0,[2]],
 [210.592,155.12,pi/2,2.631,8,0,[0,1,2,3,5,6,7]],
 [219.127,157.561,pi/2,2.637,7,pi,[0,1,2,3,4,6]],
 [231.531,152.383,pi/2,2.685,3,0,[0,2]],
 [231.651,168.473,pi/2,2.706,5,0,[0,2,4]],
 [207.198,187.18,0,2.731,9,pi/2,[2,4,5,7]],
 [199.046,162.051,1.534,3.112,4,pi-.588,[0,1,3]],
 [129.711,170.181,1.288,2.683,5,pi-.283,[1,3,4]]
]
const parallel=[[159.067,189.19],[165.473,189.248],[171.628,189.315],[177.839,189.379],[184.013,189.421]]
const r=rng(704432),stalls=[],marks=[]
function car(x,z,a){
 const q=cal(null).sub(x+r.b(-.052,.053),z+r.b(-.052,.053),a+r.b(-.021,.019)+(r()<.19?pi:0))
 const k=r.pick([0,1,2,3,4,5,6,8,10,11])
 stalls.push([q.x,q.z,q.a,k,r.pick(paint),base])
}
for(let [x,z,dir,d,n,a,occupied]of lanes){
 for(let i=0;i<=n;i++){
  const u=x+cos(dir)*d*i,v=z+sin(dir)*d*i
  if(occupied.includes(i))car(u,v,a)
  marks.push([u-cos(dir)*d/2,v-sin(dir)*d/2,a,4.967])
 }
}
for(let [i,[x,z]]of parallel.entries()){
 if(i&&i<4)car(x,z,.009)
 marks.push([x-3.024,z,pi/2+.007,2.47])
}
marks.push([187.068,189.457,pi/2+.009,2.47])
export const grantCars=stalls
const islands=[
 [182.744,126.084,190.844,126.079,192.227,131.216,191.515,132.744,189.841,132.802],
 [199.744,126.123,204.975,126.156,205.956,131.294,202.716,132.794,201.189,131.676],
 [217.863,128.053,219.742,127.652,220.912,128.79,220.893,131.171,219.91,132.295,217.889,131.875],
 [207.082,152.263,207.672,150.844,210.796,149.287,213.862,149.442,214.937,150.955,214.567,153.559,207.704,153.578],
 [213.527,153.862,216.128,153.866,216.142,175.124,213.579,175.042],
 [207.879,176.167,208.486,175.411,221.01,175.414,221.902,176.446,221.563,177.459,208.416,177.302],
 [229.735,160.863,230.571,160.099,234.814,160.166,234.827,165.43,230.711,165.502,229.783,164.055]
]
const lamps=[[215.463,152.364],[214.973,176.489],[219.902,130.795],[164.378,191.061],
 [201.227,151.172],[129.704,167.663],[157.374,116.237]]
const signs=[[147.381,192.994,0],[188.457,192.873,0],[221.296,192.292,0],[217.49,115.257,pi],
 [134.463,163.018,-.34],[232.927,138.697,-pi/2],[171.78,122.985,pi+.003],[135.795,185.112,-.356]]
function light(p,l){
 p.pole(0,0,-.02,4.729,.088,post,M.METAL,.072,9)
 p.pole(0,0,-.05,.246,.146,0x908677,M.CONCRETE,.139,8)
 p.box(0,4.693,.391,.108,.081,.841,post,M.METAL,31)
 p.box(0,4.638,.702,.454,.125,.442,post,M.METAL)
 if(l)p.box(0,4.566,.716,.381,.036,.382,0xffe8bc,M.GLOW,47)
}
function notice(p,l,i){
 p.pole(0,0,-.016,2.394,.04,metal,M.METAL,.034,6)
 if(i===7){
  p.disk(0,1.994,.053,.421,.421,0xf9f1db,M.METAL,19)
  p.disk(0,1.994,.061,.409,.409,0x923328,M.METAL,19)
  p.front(0,1.994,.071,.759,.107,paper,M.MATTE)
  for(let [h,t]of [[2.155,'DO NOT'],[1.823,'ENTER']])sign(p,0,h,.077,.616,.103,t,paper,'Sans',730,1)
  return
 }
 p.box(0,1.894,.043,.652,.934,.047,blue,M.METAL)
 const text=i===6?['PATIENT','PARKING']:i===2?['PERMIT','PARKING']:['C','Permit','Parking','Only']
 if(i===6)p.front(0,2.201,.074,.559,.136,0xf5f3de,M.MATTE)
 for(let [j,t]of text.entries()){
  const w=t.length>1?.512:.143,h=t.length===1?.171:.096
  sign(p,0,(text.length===2?2.005:2.187)-.143*j,.077,w,h,t,paper,'Sans',580,1)
 }
 if(!l)return
 const v=p.sub(0,0,pi)
 v.front(0,1.893,-.014,.641,.92,0x8f8778,M.METAL)
 for(let j=0;j<2;j++){
  const q=p.sub(0,0,0,1.525)
  const s=j?1:-1
  q.front(.165*s,0,.079,.114,.024,paper,M.MATTE)
  q.b.tri(q.p(.215*s,.044,.081),q.p(.26*s,0,.081),q.p(.215*s,-.044,.081),paper,M.MATTE)
 }
}
function redScreen(q,l,g){
 if(g){
  g.rect(q,0,-1.162,6.687,2.759,.018)
  return
 }
 q.box(0,.974,-1.184,6.619,1.865,2.664,0x904937,M.VERTICAL_SIDING,31)
 for(let i=0;i<=5;i++){
  const x=(i/5-.5)*6.636
  q.pole(x,.239,.029,1.913,.053,0xb5b2a6,M.CHROME,.051,7)
  if(i===5||!l)continue
  const p=q.sub(x+.661,.173)
  p.front(0,.986,.023,1.245,1.769,0x816a51,M.FENCE)
  for(let y of [.272,1.698])p.front(-.528,y,.082,.197,.076,metal,M.METAL)
  p.front(.572,1.117,.077,.129,.16,0x4c493d,M.METAL)
 }
 q.pipe([-3.314,1.893,.225],[3.336,1.893,.225],.041,metal,M.CHROME,.043,8)
}
function stripes(f,l){
 for(let [x,z,a,w]of marks)f.sub(x,z,a).flat(0,.008,0,w,.076,white,M.WHITELINE)
 for(let i=0;i<5;i++)f.sub(217.48+i*.916,150.686,.771).flat(0,.009,0,3.348,.076,white,M.WHITELINE)
 for(let [x,z]of [[139.216,153.247],[142.114,156.078]]){
  const q=f.sub(x,z,.781)
  accessBadge(q,0)
  for(let s of [-1,1])q.flat(1.426*s,.006,0,.079,4.626,0x4d7fa2,M.WHITELINE)
 }
 for(let [x,z,a]of [[232.687,141.63,pi/2],[232.809,145.729,-pi/2],[196.176,121.951,.017]]){
  const p=f.sub(x,z,a)
  p.flat(0,.012,-.427,.153,1.322,white,M.WHITELINE)
  p.b.poly([ring(p,[-.421,.21,0,.913,.421,.21])],base+.013,white,M.WHITELINE)
 }
 if(l)for(let j=0;j<7;j++)f.sub(134.773+j*.314,162.082,-.167).flat(0,.011,0,.093,2.063,white,M.WHITELINE)
}
export function grantParking(f,l,g){
 const p=f.sub(0,0,0,base)
 for(let shape of islands)curb(f,g,shape,base,true)
 redScreen(p.sub(193.851,180.287,-.517),l,g)
 if(g){
  for(let [x,z,a,k]of stalls){
   const [d,w]=specs[k]
   g.rect(new Frame(null,x,z,a),0,0,d-.151,w-.059,.073)
  }
  for(let [x,z]of lamps)g.post(f,x,z,.143)
  for(let [x,z]of signs)g.post(f,x,z,.048)
  return
 }
 stripes(p,l)
 for(let [x,z]of lamps)light(p.sub(x,z),l)
 for(let [i,[x,z,a]]of signs.entries())notice(p.sub(x,z,a),l,i)
}
