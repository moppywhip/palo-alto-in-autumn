// Two open parking courts flank the Caminar building. The larger one
// has four one-way aisles. In the small eastern one a clear cross aisle
// connects Birch Street with both rows of nose-in parking.
import {M,rng,pi,tint} from './palette.js'
import {Frame} from './mesh.js'
import {cal,walk} from './calBirchPlan.js'
import {specs,paint} from './motors.js'
import {ring} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'
import {curb} from './calBirchGardens.js'
import {accessBadge} from './calBirchGaragePark.js'
import {paper,metal,dark} from './calBirchJoinery.js'

const base=.124,white=0xebe6da
const columns=[
 // x and z of first space, angle to frontage, number, pitch, occupied
 [3.412,-84.914,-.657,7,3.196,[0,1,2,3,5,6]],
 [12.228,-84.729,.626,7,3.277,[1,3,4,5]],
 [17.914,-84.722,.632,7,3.277,[0,1]],
 [27.518,-84.761,-.64,7,3.264,[0,1,2,3,4,6]],
 [33.087,-84.492,-.634,7,3.173,[1,2,3,4,5]],
 [42.213,-85.546,.642,7,3.382,[0,1,2,3,5,6]],
 [47.824,-84.338,.664,7,3.157,[0,1,2,4,5,6]],
 [56.289,-84.249,-.661,7,3.153,[0,2,3,4,6]]
]
const crossRows=[
 [80.591,-89.161,.898,6,3.488,[1,2,3],5],
 [82.716,-64.376,.933,4,3.611,[1,2],null],
 [89.531,-73.737,-.955,2,3.294,[0],null]
]
const marked=[],parked=[]
const seed=rng(375421)
for(let north of [false,true])for(let [i,[x,z,a,n,d,occupied,blue]]of (north?crossRows:columns).entries()){
 for(let j=0;j<n;j++){
  const p=x+(north?d*j:0),q=z+(north?0:d*j)
  const flip=north?i===0:!(i%2)
  const angle=flip?a+pi:a
  if(occupied.includes(j)){
   const k=seed.pick([0,1,2,3,5,6,8,10,11])
   const u=p+seed.b(-.038,.042),v=q+seed.b(-.065,.06)
   const F=cal(null).sub(u,v,angle+seed.b(-.026,.026)+(seed()<.172?pi:0))
   parked.push([F.x,F.z,F.a,k,seed.pick(paint),base])
  }
  if(j===blue)marked.push([p,q,angle,0,true])
  for(let s of j===n-1?[-1,1]:[-1]){
   const u=p+(north?d*.5*s:0),v=q+(north?0:d*.5*s)
   marked.push([u,v,a,4.984,j===blue])
  }
 }
}
export const cambridgeCars=parked
export function lotCars(world){world.lotCars.push(...parked)}
function marks(f,l){
 const q=f.sub(0,0,0,base)
 for(let [x,z,a,w,blue]of marked){
  const t=q.sub(x,z,a)
  if(w)t.flat(0,.007,0,w,.076,blue?0x527395:white,M.WHITELINE)
  else accessBadge(t.sub(0,0,-pi/2),0)
 }
 for(let [x,s]of [[7.843,1],[22.629,-1],[37.643,1],[52.207,-1]])for(let z of [-87.745,-64.491]){
  const u=q.sub(x,z,s<0?pi:0)
  u.flat(0,.011,-.253,.193,1.517,white,M.WHITELINE)
  u.b.poly([ring(u,[-.513,.361,0,1.179,.513,.361])],u.y+.013,white,M.WHITELINE)
 }
 if(!l)return
 for(let x of [34.638,40.131])q.flat(x,.009,-89.316,.102,3.137,white,M.WHITELINE)
 for(let j=0;j<6;j++)q.sub(101.941+j*.377,-90.013,.842).flat(0,.008,0,2.041,.072,white,M.WHITELINE)
}
const lights=[[15.091,-77.106],[30.279,-73.772],[44.958,-77.093],[94.608,-73.646],[75.814,-61.72]]
const cameraSigns=[[34.167,-90.411,pi],[50.927,-61.741,0],[102.996,-71.043,-pi/2]]
const eastBed=[76.984,-60.272,76.913,-61.433,78.553,-61.833,81.568,-61.551,88.927,-61.23,98.95,-61.371,104.217,-61.822,104.494,-60.314]
const treeBeds=[
 [1.987,-92.94,2.143,walk],[12.89,-92.28,1.492,walk],[18.78,-92.31,1.424,walk],
 [26.91,-92.39,1.361,walk],[31.32,-92.19,1.412,walk],[47.87,-92.22,1.377,walk],
 [55.56,-92.38,1.341,walk],[60.53,-93.42,1.277,walk],[72.47,-93.48,1.262,walk],
 [86.13,-93.61,1.328,walk],[98.99,-93.88,1.07,walk],
 [2.88,-61.57,1.796,base],[16.83,-61.63,2.234,base],[28.47,-61.79,1.991,base],[33.44,-61.52,2.127,base],
 [45.72,-61.68,1.911,base],[57.36,-61.79,1.69,base],[84.12,-74.27,2.56,base],
 [97.82,-78.18,2.013,base],[102.18,-76.18,2.543,base]
]
function wells(q,l){
 const r=rng(25736)
 for(let [x,z,size,y]of treeBeds){
  const t=q.sub(x,z,0,y)
  t.box(0,.014,0,size,.043,size,0xb2a694,M.CONCRETE,31)
  t.flat(0,.042,0,size-.174,size-.174,0x664a32,M.SOIL)
  if(!l)continue
  for(let j=0;j<8;j++){
   const u=t.sub(0,0,j*2.399)
   if(j<5)tuft(u,0,.045,size*.28,.353,r.b(.133,.366),r.pick([0x61633b,0x80743b,0x5a6838]),r)
   u.flat(size*.296,.048+.001*j,0,.152,.039,r.pick([0x735742,0xa37b47,0x97734d]),M.MATTE)
  }
 }
}
function lamp(f,l){
 const c=0x8d8a82
 f.pole(0,0,-.012,.734,.193,0xbab3a5,M.CONCRETE,.192,8,false)
 f.pole(0,0,.721,5.65,.062,c,M.METAL,.045,8,false)
 f.box(0,6.288,0,1.251,.105,.133,metal,M.METAL)
 for(let t of [-1,1]){
  f.box(.582*t,6.294,0,.445,.183,.312,c,M.METAL,63)
  if(l)f.box(.594*t,6.192,0,.341,.031,.237,0xffe9c3,M.GLOW,47)
 }
}
function guides(f,l){
 f.pole(0,0,-.008,2.058,.038,metal,M.METAL,.039,7,false)
 f.box(0,1.816,0,.677,.863,.063,0x3d5c50,M.METAL,63)
 sign(f,0,1.962,.034,.345,.438,'P',paper,'Sans',720,2)
 sign(f,0,1.574,.035,.558,.126,'PUBLIC',paper,'Sans',620,1)
 if(l)f.sub(0,0,pi).front(0,1.813,.034,.661,.846,0x8e877a,M.METAL)
}
export function lotWalls(g,f){
 for(let [x,z,a,k]of parked){
  const [d,w]=specs[k]
  g.rect(new Frame(null,x,z,a),0,0,d-.151,w-.059,.073)
 }
 for(let [x,z]of lights)g.post(f,x,z,.191)
 for(let [x,z]of cameraSigns)g.post(f,x,z,.053)
 curb(f,g,eastBed,base,true)
}
export function cambridgeLots(f,l){
 marks(f,l)
 wells(f,l)
 for(let [x,z]of lights)lamp(f.sub(x,z,0,base),l)
 for(let [x,z,a]of cameraSigns)guides(f.sub(x,z,a,base),l)
 curb(f,null,eastBed,base,true)
 const r=rng(375772),q=f.sub(0,0,0,base+.024)
 for(let x=77.613;x<104;x+=1.112){
  bush(q,x,.004,-60.881,.587,r.b(.451,.824),r.pick([0x4f6537,0x646d3d,0x596838]),r,l)
  if(l)tuft(q,x,.001,-60.414,.562,.498,0x788244,r)
 }
}
