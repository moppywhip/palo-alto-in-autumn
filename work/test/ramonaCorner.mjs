import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {house} from '../src/house.js'
import {Batch,Frame} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {M,pi} from '../src/palette.js'
import {ramonaCornerYards} from '../src/ramonaCorner.js'
import {checkPaving,follow} from './siteSurvey.js'
import {surface,roofClearance} from './surface.js'

const labels=new Set()
setPrinter(key=>{labels.add(key.split('/')[0]);return [0,0,1,1]})
const data=JSON.parse(readFileSync('geo/world.json')),g=new World(data).nav
const rear=data.b.find(row=>row[0]===50565),front=data.b.find(row=>row[0]===50566)
assert(rear&&front)
assert(!rear[11]?.[3]&&!front[11]?.[3])
const before=data.t.length
ramonaCornerYards(data)
assert.equal(before,data.t.length)
assert(g.inside(52.59,728.77)&&g.inside(66.69,721.545))
assert(g.occupied(54.69,735.2,.091)&&g.inside(76.95,736.548))
assert(g.occupied(59.4,726.03,.121))
assert(g.occupied(58.79,734.25,.101))

// Follow the concrete through the lane opening, around the projecting
// room and past the maple. The worn centre strip ends at the sidewalk.
const side=[[45.74,734.479],[48.347,734.573],[56.471,734.583],[58.082,733.303],
 [60.698,733.15],[62.26,733.544],[64.248,734.41],[78.4,734.408]]
follow(g,side,.358)
follow(g,[[45.513,725.963],[46.73,725.963],[46.779,733.341],[46.743,734.441]])
follow(g,[[78.439,712.343],[78.439,739.991]])
follow(g,[[78.55,720.779],[71.471,720.764]],.339,.141)
follow(g,[[56.51,734.56],[56.505,733.445]],.339,.16)
follow(g,[[58.914,733.36],[59.571,731.186],[59.362,728.423],[57.598,728.4]],.339,.14)
follow(g,[[54.35,721.77],[54.435,720.798],[55.121,720.846]],.339,.121)
assert.equal(g.height(45.8,725.28),.136)
assert.equal(g.height(73.23,720.754),.402)
checkPaving(g,[[house,rear],[house,front]],[
 [46.38,726.82,M.CONCRETE],[46.843,731.559,M.CONCRETE],[52.145,734.461,M.CONCRETE],
 [57.392,733.445,M.BRICKWALK],[57.497,728.422,M.BRICKWALK],[62.151,733.541,M.BRICKWALK],
 [75.471,734.462,M.CONCRETE],[75.133,720.795,M.CONCRETE],[71.992,720.724,M.PLANK]
])

// Probe the packed meshes. The upstairs sash projects substantially
// farther toward the lane than the doors. Both courtyard entries and
// the recessed door of the bungalow must remain visible at every LOD.
for(const rec of [rear,front])for(let l=0;l<=2;l++){
 const b=new Batch()
 b.growth=[];b.expandGarden=true
 house(b,rec,l)
 assert(b.vi>900&&b.ii<3*(rec===rear?18400:12800))
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 assert(b.i.subarray(0,b.ii).every(k=>k<b.vi))
 assert(b.growth.length%9===0&&b.growth.every(Number.isFinite))
 const roofHeights=[]
 for(let i=0;i<b.vi;i++){
  assert(Math.hypot(...b.n.subarray(4*i,4*i+3))>=119)
  if(b.n[i*4+3]===M.ROOF)roofHeights.push(b.v[i*5+1])
 }
 assert.equal(roofClearance(b,new Frame(b)),null)
 const y=Math.max(...roofHeights)
 assert(Math.abs(y-(rec===rear?6.857:6.082))<.064)
 const door=(x,z,a,u,Y)=>surface(b,new Frame(b,x,z,-pi/2+a),u,Y)
 if(rec===rear){
  const west=new Frame(b,47.529,728.718,pi/2+.0121)
  for(const u of [-2.492,.335])assert(Math.abs(surface(b,west,u,1.778,.23)-.086)<.014)
  for(const u of [-2.867,1.446])assert(Math.abs(surface(b,west,u,4.49,.83)-.594)<.047)
  assert(Math.abs(door(55.924,733.48,.0121,.123,1.689)-.156)<.021)
  assert(Math.abs(door(56.991,728.393,.0121,.231,1.511)-.182)<.021)
 }else assert(Math.abs(door(70.917,720.739,.01629,.193,1.78)-.222)<.038)
}
for(const number of ['1000','1004','1006'])assert(labels.has(number))
console.log('Ramona at Addison · two roofs, three entries, courtyard, lane and both sidewalk walks')
