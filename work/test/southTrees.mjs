// Check the generated world before any of the runtime tree edits. A measured
// tree replacing an inferred crown should leave a single trunk at the grate.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {cal} from '../src/calBirchPlan.js'

const read=file=>JSON.parse(readFileSync(file))
const data=read('geo/world.json')
const frame=cal(null)
const surveys=['calAsh','calBirch','calPark','calStreet','calYale','calYaleWest','calOxford',
 'calWestGrant','calParkSouth','calCambridge','bryantApproach','bryantRinconada']
let count=0
for(const survey of surveys){
 const {add}=read('geo/'+survey+'Trees.json')
 for(const [u,v,,,,form,name]of add){
  const [x,,z]=survey.startsWith('cal')?frame.p(u,0,v):[u,0,v]
  const group=data.t.filter(([a,b])=>Math.abs(a-x)<.43&&Math.hypot(a-x,b-z)<.43)
  const where=survey+' at '+u+', '+v
  assert.equal(group.length,1,where)
  const [tree]=group
  assert(Math.hypot(tree[0]-x,tree[1]-z)<.011,where)
  assert.equal(tree[8][0],form,where)
  if(name)assert.equal(tree[9],name,where)
  count++
 }
}
console.log(count,'reviewed street and garden trees, one root per site')
