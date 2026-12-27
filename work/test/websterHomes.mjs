import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {building} from '../src/block.js'
import {websterSite} from '../src/websterHomes.js'
import {tour} from './sidewalkTour.mjs'
const city=JSON.parse(readFileSync('geo/world.json')),world=new World(city,null),g=world.nav
const state=[city.s.length,city.surveyedAprons.length,city.shrub.length]
websterSite(city)
assert.deepEqual([city.s.length,city.surveyedAprons.length,city.shrub.length],state)
setPrinter(()=>[0,0,1,1])
for(let [id,x,z,minY,maxY]of [[65422,709,50,12.5,12.7],[57877,706,65,7.2,7.4],[57926,722,60,2.61,2.74],[65423,715,50,0,0]]){
 const rec=city.b.find(v=>v[0]===id)
 for(let l=0;l<3;l++){
  const b=new Batch
  building(b,rec,l)
  if(id===65423){
   assert.equal(b.vi,0,'the unit line must not make a second exterior')
   continue
  }
  checkCell({x,z,extra:18,k:id},b)
  let top=0
  for(let i=0;i<b.vi;i++)top=Math.max(top,b.v[i*5+1])
  assert(top>minY&&top<maxY,id+' height '+top)
 }
}
for(let [id,z]of [[65422,52.86],[57877,58.62]]){
 const s=g.aprons.filter(p=>p[7]===id)
 assert.equal(s.length,1)
 assert(Math.abs(s[0][1]-z)<.11)
}
for(let [x,z]of [[705,45.2],[717.4,48.6],[698.264,60.64],[701.51,67.3],[725.81,61.83]]){
 assert(g.inside(x,z),'lost footprint '+[x,z])
}
assert.equal(g.height(694.77,68.79),.128,'grass by the front steps')
assert(g.occupied(692.18,46.917,.144),'iron garden fence')
assert(g.inside(697,64.36)&&g.occupied(695.947,64.36,.14),'stair')
assert(g.occupied(699.394,58.6,.14),'carriage gate')
console.log(tour(world,{
 walk:[[690.846,32.49],[690.831,83.279]],
 inner:[[691.456,33.59],[691.448,82.104]],
 outer:[[690.318,34.587],[690.286,81.425]],
 garage:[[688.181,52.83],[695.824,52.877]],
 lane:[[688.145,58.586],[698.676,58.682]],
 landing:[[691.099,63.866],[693.477,63.91],[695.393,64.371]],
 passage:[[690.988,73.434],[706.253,73.384],[725.611,73.408]]
}))
