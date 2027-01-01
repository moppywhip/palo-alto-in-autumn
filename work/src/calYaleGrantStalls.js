// Eastward across the office end, clockwise on the roof. The herringbone
// surrounds the narrow, two-way climbing lane. Painted to the plan in the
// county's 2025 orthophoto. Downstairs the drive opening and accessible
// aisles replace four of the regular spaces.
import {M,pi,rng} from './palette.js'
import {paint,specs} from './motors.js'
import {ash} from './calAshPlan.js'
import {tarmac,arrow} from './calYaleLots.js'
import {accessBadge} from './calBirchGaragePark.js'
import {levels,split,west,east,north,south,bank} from './calYaleGrantPlan.js'

const f=ash(null),S=pi/2,c=(west+east)/2,P=2.583
const northRow=north+3.092,southRow=south-3.096
const outer=(sign,occupied)=>[c-4.5*P,sign>0?southRow:northRow,P,S*sign,10,occupied]
const inner=(sign,occupied)=>[c-6.465+.757*sign,split-sign*(bank+3.214),2.635,
 S*sign-.244,6,occupied]
// Keep the route west of the intermediate landing free. A few cars
// remain on the top deck, ahead of the midday turnover.
const spaces=[
 [
  [c-4.5*P,northRow,P,-S,3,[1,2]],
  [c+1.5*P,northRow,P,-S,4,[0,2,3]],
  [c-4.5*P,southRow,P,S,6,[0,2,3,5]],
  [-271.286,southRow,4.831,S,2,[],'access'],
  inner(1,[0,3,4,5]),inner(-1,[1,2,4]),
  [west+1.976,split,0,-S,1,[],'compact']
 ],
 [outer(-1,[0,2,3,5,6,8]),outer(1,[2,4,7,9]),inner(1,[2,3]),inner(-1,[1,3,5])],
 [outer(-1,[1,8]),outer(1,[6]),inner(1,[]),inner(-1,[5])]
]
export const grantStalls=spaces.map(level=>level.reduce((n,row)=>n+row[4],0))
const cars=[],rand=rng(67573)
for(const [i,list]of spaces.entries()){
 for(const [x,z,d,a,,where]of list)for(const j of where){
  const t=rand.pick([0,1,2,3,5,6,8,10,11])
  const q=f.sub(x+j*d+rand.b(-.047,.047),z+rand.b(-.056,.056),
   a+rand.b(-.023,.023)+(Math.abs(a)===S&&rand()<.376?pi:0))
  cars.push([q,t,rand.pick(paint),i])
 }
}
export const grantCars=cars.map(([q,t,color,k])=>[q.x,q.z,q.a,t,color,levels[k],k])
export function addGarageCars(w){
 for(const p of grantCars)w.lotCars.push(p.slice(0,6))
}
export function parked(f,l,k,g){
 if(g){
  for(const [q,t,,i]of cars)if(i===k){
   const [d,w]=specs[t]
   g.rect(q,0,0,d-.147,w-.076,.084)
  }
  return
 }
 if(!l&&k===1)return
 const level=f.sub(0,0,0,levels[k]-tarmac),stripe=0xf5f1e7
 const line=(x,z,w,d)=>level.flat(x,tarmac+.005,z,w,d,stripe,M.WHITELINE)
 for(const [x,z,d,a,n,,detail]of spaces[k]){
  if(detail==='compact'){
   for(const s of [-1,1]){
    line(x+s*1.274,z,.071,5.267)
    line(x,z+s*2.671,2.615,.072)
   }
   continue
  }
  const blue=detail==='access'
  for(let j=0;j<n;j++){
   const q=level.sub(x+j*d,z,a),pitch=blue?2.927:d
   for(const s of (j===0||blue?[-1,1]:[1]))
    level.sub(x+j*d+s*pitch/2,z,a).flat(0,tarmac+.005,0,5.291,.081,blue?0x34608f:stripe,M.WHITELINE)
   if(blue&&l)accessBadge(q.sub(0,0,S,tarmac),0)
   if(l>1||!k){
    q.box(2.178,tarmac+.062,0,.174,.123,1.681,0xd5cbbc,M.CONCRETE,31)
    if(l===2)for(let s of [-1,1])q.flat(2.178,tarmac+.127,s*.618,.175,.179,0xf7c154,M.WHITELINE)
   }
  }
 }
 if(!k){
  for(let s of [-1,1])line(-268.8705,southRow+s*2.604,1.793,.074)
  if(l)for(let i=-4;i<=4;i++){
   const dz=i*.551
   level.sub(-268.8705,southRow+dz,pi/4).flat(0,tarmac+.008,0,
    Math.min(.834,2.482-Math.abs(dz))*2.795,.079,stripe,M.WHITELINE)
  }
 }
 if(!l)return
 for(let s of [-1,1]){
  arrow(level.sub(c-.448,split+s*14.276,s===1?pi:0))
  for(const v of [162.149,179.165])arrow(level.sub(c+s*10.988,v,S*s))
 }
}
