import assert from 'node:assert/strict'
import {Z,chairPositions,zolaGuests} from '../src/zolaPlan.js'
import {zola} from '../src/laneZola.js'
import {visit} from './shopVisit.js'
import {g,w} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {places} from '../src/places.js'

const door=[[Z.door,-2.1],[Z.door,3.522]],pass=[[5.691,-2.117],[5.691,2.76]]
const paths=[
 door.concat([[.513,4.102],[.513,5.441],[-.27,5.743],[-.27,13.98]]),
 door.concat([[-5.56,3.631],[-5.56,11.621]]),
 [[Z.door,-2.1],[Z.door,2.133],[5.791,2.381],[6.711,4.768],[7.175,5.62],[7.175,13.76]],
 pass,
 pass.concat([[Z.door,2.638],[Z.door,-2.1]])
]
// Start on the actual map pin with its oblique heading. Walk through
// the front doors, turn parallel to the bar, then cross the curtain.
const walker=new Walker(w)
for(const hz of [30,35,60,90,120]){
 walker.go(places.findIndex(p=>p.id==='zola'))
 const move=(x,z,until=()=>false,seconds=4.5)=>{
  for(let i=0;i<hz*seconds&&!until();i++)walker.stepFrame(1/hz,x,z,false)
 }
 move(0,1,()=>walker.p.x>=185.49)
 assert(walker.p.x>=185.49)
 walker.aim(-walker.p.a,0)
 move(0,0,undefined,1/6)
 move(-1,0,()=>walker.p.z<=117.91)
 assert(walker.p.z<117.94)
 move(0,0,undefined,8/60)
 move(0,1,()=>walker.table)
 move(0,0,undefined,8/60)
 assert.equal(walker.table?.location,'in the dining room')
 assert(walker.sit())
}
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
