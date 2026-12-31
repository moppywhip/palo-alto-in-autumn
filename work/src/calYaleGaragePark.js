// Two different stall layouts. The 2016 county orthophoto captures
// the herringbone bays on the roof, before the solar panels went up.
// Cambridge's accessibility study shows the angled cars below them.
import {M,pi,rng} from './palette.js'
import {paint,specs} from './motors.js'
import {ash} from './calAshPlan.js'
import {tarmac,arrow} from './calYaleLots.js'
import {accessBadge} from './calBirchGaragePark.js'
import {slab,upper} from './calYaleGaragePlan.js'

const N=-pi*.5,S=pi*.5,asphalt=0xdaD7c9,cream=0xe3d9bc
// first centre, depth, pitch, yaw, count, occupied bays. A solitary
// stall with no occupied list represents an accessible space.
const rows=[
 [
  [-136.291,-88.679,2.912,N-.461,8,[0,1,3,4,6,7]],
  [-112.418,-88.664,3.16,N,1],
  [-106.887,-88.664,3.16,N,1],
  [-99.779,-88.664,3.16,N,1],
  [-94.793,-88.664,3.16,N,1],
  [-91.124,-88.679,2.838,N-.431,10,[1,2,3,4,5,7,9]],
  [-139.107,-61.481,2.979,S-.502,10,[1,2,4,5,6,8]],
  [-107.956,-61.451,3.16,S,1],
  [-99.311,-61.479,3.027,S-.511,11,[0,2,3,4,7,8,9]],
  [-138.383,-78.013,3.101,S-.501,8,[0,1,3,5,6]],
  [-138.356,-72.104,3.109,N+.534,8,[1,2,4,5]],
  [-87.034,-78.011,2.989,S-.506,8,[1,2,3,6,7]],
  [-86.958,-72.084,2.987,N+.503,8,[1,3,5,7]]
 ],
 [
  [-137.968,-88.672,2.681,N,28,[1,4,5,9,12,17,19,21,25]],
  [-139.239,-61.619,3.166,S-.553,23,[0,5,8,9,11,14,20]],
  [-133.971,-77.993,2.729,S,7,[2,3]],
  [-93.015,-77.982,2.717,S,10,[0,4,6]],
  [-132.341,-72.038,3.234,N+.664,5,[1]],
  [-92.057,-72.039,3.207,N+.63,8,[1,5]]
 ]
]
export const cambridgeStalls=rows.map(group=>group.reduce((n,r)=>n+r[4],0))
const f=ash(null),rand=rng(44606),cars=[]
for(const [i,list]of rows.entries()){
 for(const [x,z,d,a,n,where=[]]of list){
  for(const j of where){
   const t=rand.pick([0,1,1,2,3,4,5,6,6,8,10,11])
   const p=f.sub(x+j*d+rand.b(-.059,.055),z+rand.b(-.052,.052),
    a+(Math.abs(a)===S&&rand()<.428?pi:0)+rand.b(-.019,.018))
   cars.push([p,t,rand.pick(paint),i])
  }
 }
}
export const cambridgeCars=cars.map(([p,t,c,i])=>[p.x,p.z,p.a,t,c,i?upper:slab,i])
export function addParking(w){
 for(const p of cambridgeCars)w.lotCars.push(p.slice(0,6))
}
export function parkedWalls(g,i){
 for(const [p,t,,k]of cars)if(k===i){
  const [d,w]=specs[t]
  g.rect(p,0,0,d-.147,w-.076,.084)
 }
}
function badge(q){
 accessBadge(q.sub(0,0,S,tarmac),0)
 const u=q.sub(2.686,0,-S)
 u.pole(0,0,tarmac,1.667,.026,0x7c7f7c,M.METAL,.026,5,false)
 u.box(0,tarmac+1.624,0,.318,.453,.033,0xb7b3ac,M.METAL)
 for(let s of [-1,1])u.front(0,tarmac+1.624+s*.144,.019,.298,.126,0x325285,M.METAL)
 u.front(0,tarmac+1.624,.019,.291,.162,0xeae7df,M.METAL)
}
function spaces(p,l,k){
 for(const [x,z,d,a,n,where]of rows[k]){
  for(let j=0;j<=n;j++){
   const q=p.sub(x+(j-.5)*d,z,a)
   q.flat(0,tarmac+(where?.005:.009),0,5.295,.074,where?asphalt:0x4874a4,M.WHITELINE)
   if(j===n)continue
   const v=p.sub(x+j*d,z,a)
   if(!where&&l)badge(v)
   if(l===2||!where){
    v.box(2.144,tarmac+.064,0,.162,.128,1.537,cream,M.CONCRETE,31)
    if(l===2)for(let s of [-1,1])v.flat(2.145,tarmac+.131,s*.517,.161,.172,0xefc252,M.WHITELINE)
   }
  }
 }
 if(k===0){
  for(let [x,z,w]of [[-109.652,-88.663,2.349],[-97.284,-88.663,1.807],[-105.418,-61.459,1.829]]){
   for(let s of [-1,1])p.flat(x,tarmac+.007,z+s*2.604,w,.071,asphalt,M.WHITELINE)
   if(l)for(let j=-4;j<=4;j++){
    const d=j*.544,t=Math.min(w/2-.039,2.531-Math.abs(d))
    p.sub(x,z+d,pi/4).flat(0,tarmac+.006,0,t*2.788,.071,asphalt,M.WHITELINE)
   }
  }
  for(let z of [-83.583,-66.589])for(let j=0;j<6;j++)
   p.flat(-102.557,tarmac+.005,z+(j-2.5)*.781,1.416,.321,asphalt,M.WHITELINE)
 }
 for(let x of [-136.362,-122.282,-81.152,-68.498]){
  arrow(p.sub(x,-83.121,k?0:pi));arrow(p.sub(x,-67.614,k?pi:0))
 }
}
export function markings(f,l){
 for(let k of [0,1])if(l||!k)spaces(f.sub(0,0,0,(k?upper:slab)-tarmac),l,k)
}
