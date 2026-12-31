// Crossing from both paths must leave the creek deck and return to it
// without snapping onto the lower bank or walking through a tree.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {specs} from '../src/motors.js'
import {willow} from '../src/creekPlan.js'
import {localSites} from '../src/localSites.js'
import {willowApproach} from '../src/willowApproach.js'

const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data),g=world.nav
const ids=[57438,57487,2200677,2208984,2208999]
const pathFrame=new Frame(null,363,-740,-.51)
const point=(p,u,v)=>{
 const [x,,z]=p.p(u,0,v)
 return [x,z]
}
let samples=0,triangles=0,cars=0,aprons=0
function travel(points){
 for(const path of [points,points.slice().reverse()]){
  const [x,z]=path[0],p={x,z}
  g.stream.spawn(p,false)
  let high=0
  for(const [X,Z] of path.slice(1)){
   const a=p.x,b=p.z,n=Math.ceil(Math.hypot(X-a,Z-b)/.127)
   for(let j=0;j<n;j++){
    const y=g.floor(p)
    g.move(p,(X-a)/n,(Z-b)/n)
    const drift=Math.hypot(p.x-a-(X-a)*(j+1)/n,p.z-b-(Z-b)*(j+1)/n)
    assert(drift<.061,'Path obstruction at '+[p.x,p.z])
    const Y=g.floor(p)
    assert(Y>-.027&&Math.abs(Y-y)<.158,'Height jump at '+[p.x,p.z,y,Y])
    high=Math.max(high,Y)
    samples++
   }
  }
  assert(high>.92)
 }
}
const start=[willow.point(-1),willow.point(willow.length+1),[346.1,-731.49]]
const end=[[378.58,-748.14],[381.2,-750.03]]
travel([...start,[358.41,-734.64],[363.33,-736.98],...end])
travel([...start,...[[-10.15,.071],[-5.04,-2.167],[-1.595,-3.079],[2.07,-2.488],
 [7.081,-1.337],[11.827,-.143],[15.79,.569]].map(p=>point(pathFrame,...p)),...end])
for(let p of [[383,-751],[390,-758],[409,-767],[384,-748],[373.31,-729.51],[500.72,-778.66],[434.52,-759.11]]){
 assert(!g.occupied(...p,.328),'Blocked street view at '+p)
}
for(let [x,z,u,v,w,d,wing,id]of g.aprons){
 if(!ids.includes(id))continue
 for(let a of [0,w-wing-.15,-w+wing+.15]){
  let h=0
  for(let j=0;j<19;j++){
   const k=d*j/19,H=g.height(x+a*u-v*k,z+a*v+u*k)
   assert(H>=h-.002&&H-h<.033,'Apron at '+[id,x,z,a,k,h,H])
   h=H
  }
  assert(h>.122)
 }
 aprons++
}
assert.equal(aprons,4)
const redwoods=data.t.filter(t=>t[0]>469&&t[0]<478&&t[1]>-717&&t[1]<-710&&t[3]>30)
assert.equal(redwoods.length,2)
assert(redwoods.every(t=>t[2]===4))
for(const [x,z,a,k,,y]of world.lotCars){
 if(x<305||x>537||z> -620||z< -852)continue
 const f=new Frame(null,x,z,a),[,w,,axles]=specs[k]
 for(let u of [-1,1])for(let v of [-1,1]){
  const p=point(f,u*axles/2,v*(w/2-.129))
  assert(Math.abs(y-g.height(...p))<.008,'Wheel height at '+p)
 }
 cars++
}
assert(cars>=80)
setPrinter(()=>[0,0,1,1])
for(let s of willowApproach){
 if(!ids.includes(s.id))continue
 assert.equal(localSites[s.id],s)
 assert(data.localSites.includes(s.id))
 const r=data.b.find(r=>r[0]===s.id)
 for(let l=0;l<3;l++){
  const b=new Batch(),seen=new Set()
  s.draw(b,r,l)
  s.extra?.({lotCars:[],nav:{rect(){},post(){}}},(x,z,draw,object)=>draw(b,object,l))
  assert(b.vi>48&&b.ii%3===0)
  for(let i=0;i<5*b.vi;i++)assert(Number.isFinite(b.v[i]),'Invalid vertex on '+s.id)
  const point=k=>[b.v[k*5],b.v[k*5+1],b.v[k*5+2]]
  for(let i=0;i<b.ii;i+=3){
   const [a,c,d]=[b.i[i],b.i[i+1],b.i[i+2]].map(point)
   const [x,y,z]=c.map((t,i)=>t-a[i]),[X,Y,Z]=d.map((t,i)=>t-a[i])
   assert(Math.hypot(y*Z-z*Y,z*X-x*Z,x*Y-y*X)>1e-9,'Flat triangle at '+[s.id,l,i])
   const key=[a.join(','),c.join(','),d.join(',')].sort().join('|')
   assert(!seen.has(key),'Repeated triangle at '+[s.id,l,i])
   seen.add(key)
   triangles++
  }
 }
}
console.log({sites:ids.length,samples,aprons,cars,triangles})
