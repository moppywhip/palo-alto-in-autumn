import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {plant} from '../src/botany.js'
import {localSites} from '../src/localSites.js'
import {checkMesh,checkSite,follow} from './siteSurvey.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
checkSite(data,57454,[57.24,-577.6,84.405,-525.893],[11.68,11.82,11.82],23000,[])
const extras=[]
localSites[57454].extra(world,(x,z,draw,r)=>extras.push([draw,r]))
assert.equal(extras.length,2)
checkMesh('garden',...extras[0],[56.897,-575.953,85.623,-563.088],3.11,2390,['ROBLE VISTA'])
checkMesh('pool',...extras[1],[56.8,-526.36,84.598,-510.12],3.11,9230,['Mitchell paint 3 FT','Mitchell paint 8 FT'])

const palm=data.t.find(([x,z])=>x===75.75&&z===-571.25)
assert.equal(palm[9],'Phoenix canariensis')
assert.equal(plant(palm,.105)[3],2)
const cuts=g.aprons.filter(a=>a[7]===57454)
assert.equal(cuts.length,1)
assert(Math.abs(cuts[0][0]-73.104)<.03)
follow(g,[[54.435,-569.998],[86.229,-580.972]],.478,.01)
follow(g,[[73.104,-578.052],[72.914,-565.69]],.62,.03)

// The side path begins just east of the marker. Walk it all the way
// around the deep end, back up through the gap by the maple and then
// up both flights. Check the return trip down to the birdbath too.
follow(g,[[60.696,-571.421],[82.018,-578.478],[82.218,-575.702],
 [82.18,-573.85],[83.434,-572.24],[83.624,-551.939],[83.624,-525.998],
 [83.427,-520.516],[82.297,-519.564],[82.18,-511.566],[62.583,-511.566],
 [62.583,-519.38]],.382,.091)
follow(g,[[68.31,-511.597],[68.31,-519.658],[70.62,-519.638]],.474,.071)
const view=follow(g,[[64.12,-527.594],[76.465,-527.594]],.427,.005)
assert(view.every(y=>y===2.16))
for(const [x,z,e,base,r]of [[60.696,-569.597,-564.245,.151,.521],[70.62,-519.638,-529.61,.182,.486]]){
 for(const dx of [-.273,.269,0]){
  const points=[[x+dx,z],[x+dx,e]]
  const steps=follow(g,points,r,.169)
  assert.equal(new Set(steps).size,13)
  assert.equal(steps[0],base)
  assert.equal(steps.at(-1),2.16)
  assert(steps.every((y,i)=>!i||y>=steps[i-1]))
  assert.deepEqual(steps.slice().reverse(),follow(g,points.reverse(),r,.169))
 }
}
for(const [x,z]of [[69.496,-567.7],[60.696,-563.41],[72.697,-564.832],[76.958,-574.645],
 [70.62,-530.273],[65.962,-526.092],[63.449,-528.451],[74.451,-529.745],[66.008,-519.435],[74.34,-515],[60.021,-516.842],[65.3,-514.24],[75.34,-520.282]]){
 assert(g.occupied(x,z,.31)||g.inside(x,z),'missing barrier at '+[x,z])
}
console.log({palm:palm[9],creekSteps:12,rearSteps:[4,8],apronWidth:cuts[0][4]*2})
