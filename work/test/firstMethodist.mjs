import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {M} from '../src/palette.js'
import {building} from '../src/block.js'
import {sanctuary} from '../src/foldedRoof.js'
import {methodistSite} from '../src/firstMethodist.js'
import {tour} from './sidewalkTour.mjs'
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav
const counts=[d.t.length,d.s.length,d.shrub.length]
methodistSite(d)
assert.deepEqual([d.t.length,d.s.length,d.shrub.length],counts)
const rec=d.b.find(v=>v[0]===57628)
setPrinter(()=>[0,0,1,1])
for(let l=0;l<=2;l++){
 const b=new Batch
 building(b,rec,l)
 checkCell({x:726,z:105,extra:12,k:57628},b)
 assert(b.ii>9000)
 let peak=-1
 for(let i=0;i<b.vi;i++)peak=Math.max(peak,b.v[i*5+1])
 assert(peak>22.12&&peak<22.34)
}
const b=new Batch
sanctuary(b,2)
let glass=0
for(let i=0;i<b.vi;i++){
 if(b.n[4*i+3]===M.GLASS)glass++
 assert(Math.hypot(...b.n.slice(i*4,i*4+3))>121,'degenerate surface')
}
assert.equal(glass,1500*4)
for(const [x,z]of [[704,98],[726,99],[744,100],[728,130.3],[723.77,125.511],[716.23,127.435],[745.67,124.21]])assert(g.inside(x,z))
assert.equal(g.here({x:730,z:122}),'First United Methodist Church')
console.log(tour(w,{
 webster:[[690.55,73],[690.55,132]],
 hamilton:[[696.101,134.764],[755.6,134.764]],
 southDoor:[[690.55,121.04],[693.701,120.782]],
 northDoor:[[690.55,92.776],[695.398,93.568]],
 patio:[[721.237,134.787],[721.237,129.237],[722.902,128.795],[722.952,123.101],[722.947,119.619],[725.079,118.816],[725.153,110.274],[730.147,109.774],[734.461,110.321],[734.657,122.473],[732.726,127.978],[732.731,134.868]],
 entrance:[[724.794,127.221],[723.184,127.351],[722.868,125.553],[722.873,120.714]],
 byron:[[760.601,88.565],[760.601,129.315]],
 classrooms:[[757,89.041],[730,89.092],[725.949,89.146]]
}))
