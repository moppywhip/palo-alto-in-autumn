import assert from 'node:assert/strict'
import {studio,equipment,crew499} from '../src/university499Plan.js'
import {solidcore} from '../src/eastCowper.js'
import {visit} from './shopVisit.js'
import {g,w} from './eastWalks.js'

const hall=[[-4.783,-1.741],[studio.door,-1.741],[studio.door,4.226]]
const aisles=[hall.concat([[-3.967,4.226],[-3.967,15.96]]),hall.concat([[1.691,4.226],[1.691,6.157],[3.261,7.476],[3.261,12.813]])]
let n=0
equipment(null,q=>{
 assert(studio.contains(q.x,q.z))
 assert(g.occupied(q.x,q.z,.164)||g.inside(q.x,q.z))
 n++
})
assert.equal(n,20)
crew499((q,k)=>{
 assert(w.life.crowd.patrons.some(p=>p.k===k&&Math.hypot(p.x-q.x,p.z-q.z)<.011))
 assert(g.occupied(q.x,q.z,.18))
})
visit(solidcore,59482,studio,aisles.flatMap(path=>[path,path.slice().reverse()]))
