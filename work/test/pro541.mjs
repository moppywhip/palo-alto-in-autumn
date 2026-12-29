import assert from 'node:assert/strict'
import {pro,proGuests,proFrame} from '../src/proPlan.js'
import {thePro} from '../src/pro541.js'
import {visit} from './shopVisit.js'
import {g,w,walk,report} from './eastWalks.js'

visit(thePro,59397,pro,[])
const expected=[],inside=w.life.crowd.patrons.filter(p=>pro.contains(p.x,p.z))
const count=(q,k)=>expected.push({x:q.x,z:q.z,k})
proGuests(count,count)
assert.equal(inside.length,expected.length)
for(let {x,z,k} of expected){
 assert(inside.some(a=>a.k===k&&Math.hypot(a.x-x,a.z-z)<.002))
 assert(g.inside(x,z)||g.occupied(x,z,.231),'Walkable guest at '+[x,z,k])
}
const f=proFrame(null)
for(let path of [
 [[0,-1.55],[0,2.729],[.112,12.748],[-2.676,12.753],[-2.676,2.75],[0,2.75]],
 [[0,2.753],[5.944,2.753],[5.944,12.576],[8.318,12.576]],
 [[5.922,2.88],[5.922,6.017],[9.504,6.017]],
 [[5.922,12.53],[5.922,9.216],[9.504,9.216]]
])walk(path.map(([u,d])=>{const p=f.sub(u,-d);return [p.x,p.z]}))
report()
