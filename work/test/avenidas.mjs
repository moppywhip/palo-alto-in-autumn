import assert from 'node:assert/strict'
import {avenidas} from '../src/laneCogswell.js'
import {center,redwood,readers} from '../src/avenidasPlan.js'
import {visit} from './shopVisit.js'
import {g,w} from './eastWalks.js'

const paths=[
 [[center.door,-3.873],[center.door,3.61],[1.423,3.61],[1.423,10.93],[5.943,10.93]],
 [[redwood.door,-3.842],[redwood.door,2.987],[.624,2.987],[.624,7.776],[2.983,7.776]]
]
for(const [i,t] of [center,redwood].entries()){
 const present=w.life.crowd.patrons.filter(p=>t.contains(p.x,p.z))
 let n=0
 const placed=(q,k)=>{
  if(!t.contains(q.x,q.z))return
  assert(present.some(p=>p.k===k&&Math.hypot(p.x-q.x,p.z-q.z)<.002))
  assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.214))
  n++
 }
 readers(placed,placed)
 assert(n>=4)
 assert.equal(n,present.length)
 visit(avenidas,51651,t,[paths[i],paths[i].slice().reverse()])
}
