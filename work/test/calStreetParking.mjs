import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {calStreetCars} from '../src/calStreetParking.js'
import {lowellSigns} from '../src/bryantLowell.js'
import {stops} from '../src/bryantBike.js'
import {box,overlaps} from './parkedCars.mjs'
import {follow} from './siteSurvey.js'

const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d),g=w.nav
const cars=w.life.list,boxes=cars.map(box)
assert.equal(calStreetCars.length,54)
assert.equal(calStreetCars.filter(c=>c[5]===.124).length,10)
for(const [i,c]of calStreetCars.entries()){
 const name='California Avenue bay '+i
 const k=cars.indexOf(c),foot=boxes[k]
 assert(foot,name+' absent from the street')
 const {x,z,y,l,w,f}=foot
 assert(g.inside(x,z),name+' has no footprint')
 for(const s of [-1,1]){
  const [X,,Z]=f.p(0,0,s*w/2)
  assert(g.occupied(X,Z,.02),name+' has no side collision')
 }
 for(const u of [-.495,-.348,0,.348,.495])for(const v of [-.49,0,.49]){
  const [a,,b]=f.p(l*u,0,w*v)
  assert.equal(g.skin(a,b),y===.124?6:1,name+' crosses a curb')
  assert(Math.abs(y-g.height(a,b))<.012,name+' sits off grade')
 }
 for(const [j,other]of boxes.entries())if(j!==k)
  assert(!overlaps(foot,other,.103),name+' overlaps parked car '+j)
 for(const [u,v]of d.t){
  if(Math.abs(u-x)>4||Math.abs(v-z)>4)continue
  const along=(u-x)*f.u+(v-z)*f.v,across=(v-z)*f.u-(u-x)*f.v
  assert(Math.abs(along)>=l/2+.262||Math.abs(across)>=w/2+.24,name+' clips a tree')
 }
}

// The Shopping Center road survey edits both directions of El Camino
// during world creation. Never join its centreline to the Cal Ave survey.
const real=d.r.filter(r=>r[0]==='El Camino Real').map(r=>r[6])
assert(real.filter(p=>p.some((v,j)=>j%2&&v>2400)).length>=2)
for(const p of real)for(let j=2;j<p.length;j+=2)
 assert(Math.hypot(p[j]-p[j-2],p[j+1]-p[j-1])<500,'El Camino skips part of the city')

assert.equal(stops.length,17)
assert.equal(stops.filter(r=>r[2]!=null).length,15)
for(const [name,a,x,z,u,v,X,Z,right=2.534]of stops){
 const label=name+' at '+[X,Z]
 assert(g.occupied(X,Z,.04)&&g.height(X,Z)>.096,label+' post')
 assert(!g.acrossLanding(X,Z,.25),label+' overlaps a curb ramp')
 if(x===null)continue
 for(const [f,left,end,depth]of [[new Frame(null,x,z,a),-2.534,right,.1655],
                                 [new Frame(null,u,v,a),-.971,.971,1.22]]){
  for(let j=0;j<=24;j++)for(const k of [-depth,0,depth]){
   const [p,,q]=f.p(left+(end-left)*j/24,0,k)
   assert.equal(g.skin(p,q),1,label+' paint crosses curb at '+[p,q])
  }
 }
}
assert(g.occupied(170.68,1695.72,.01),'missing Lowell filter post')
// Each bike slot remains open beside the Lowell island reflectors.
for(const [x,z]of [...lowellSigns,[168.228,1695.527],[172.943,1695.633],[176.803,1811.074],[164.374,1814.804]]){
 assert(g.occupied(x,z,.03),'Missing Bryant post at '+[x,z])
 assert(!g.acrossLanding(x,z,.28),'Sign blocks ramp at '+[x,z])
}
const coleridge=d.diagonal.filter(([x,z])=>x>176&&x<178&&Math.abs(z-1544.82)<8)
assert.equal(coleridge.length,2)
assert(coleridge.every(a=>a[6]==='yellow'))
const warning=d.diagonal.filter(([x,z])=>x>162&&x<179&&Math.min(Math.abs(z-1684.8),Math.abs(z-1825))<8)
assert.equal(warning.length,8)
assert(warning.every(a=>a[6]==='yellow'))
for(const x of [169.656,171.704]){
 for(const offset of [-.346,0,.346]){
  const u=x+offset
  for(let j=0;j<=130;j++){
   const z=1692.5+j*.052
   assert(!g.occupied(u,z,.402)&&g.height(u,z)<.04,'Bike gap obstructed at '+[u,z])
  }
 }
}
const runs=[[[169.19,1455],[169.19,2522]],[[172.19,2522],[172.19,1455]]]
let samples=0
for(const route of runs)samples+=follow(g,route,.441,.03).length
console.log({california:calStreetCars.length,parked:cars.length,approaches:stops.length,bryantSamples:samples})
