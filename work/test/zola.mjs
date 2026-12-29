import assert from 'node:assert/strict'
import {Z,chairPositions,zolaGuests} from '../src/zolaPlan.js'
import {zola} from '../src/laneZola.js'
import {visit} from './shopVisit.js'
import {g,w} from './eastWalks.js'

const door=[[Z.door,-2.1],[Z.door,3.522]],pass=[[5.691,-2.117],[5.691,2.76]]
const paths=[
 door.concat([[.513,4.102],[.513,5.441],[-.27,5.743],[-.27,13.98]]),
 door.concat([[-5.56,3.631],[-5.56,11.621]]),
 [[Z.door,-2.1],[Z.door,2.133],[5.791,2.381],[6.711,4.768],[7.175,5.62],[7.175,13.76]],
 pass,
 pass.concat([[Z.door,2.638],[Z.door,-2.1]])
]
let chairs=0,seated=0
chairPositions(null,(q,t,k)=>{
 assert(Z.contains(q.x,q.z))
 assert(g.occupied(q.x,q.z,.18)||g.inside(q.x,q.z))
 if(k)seated++
 chairs++
})
const checkGuest=(q,k)=>{
 assert(w.life.crowd.patrons.some(p=>p.k===k&&Math.hypot(p.x-q.x,p.z-q.z)<.011))
}
zolaGuests(checkGuest,checkGuest)
assert(seated>18&&chairs>60)
visit(zola[51739],51739,Z,paths.flatMap(p=>[p,p.slice().reverse()]))
