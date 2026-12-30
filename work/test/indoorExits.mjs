// Generate and re-read the static directions without accepting a silent
// fallback to a fresh flood. Verify a ground exit and an upper landing.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Paths} from '../src/walk.js'
import {World} from '../src/world.js'
import {gridKey,readExit} from '../src/exitMap.js'
import {rooms,roomStep} from '../src/rooms.js'
import {plan} from '../src/stanfordMall/index.js'
import {landingPlanner} from '../src/stanfordMall/descent.js'
import {north,northRoom} from '../src/stanfordCenter/northPlan.js'
import {point} from '../src/stanfordMall/axis.js'
import {writeExit} from '../mac/encodeDoor.mjs'
const city=new World(JSON.parse(readFileSync('geo/world.json')),null)
const n=rooms.findIndex(r=>r.name===northRoom.name)
assert(n>=0)
const hall=plan.halls.find(h=>h.room===northRoom)
const sample=point(north(),-16.835,-2.571)
const first=landingPlanner(new Paths(city.nav),hall,1,hall.flights[0])
const upper=landingPlanner(new Paths(city.nav),hall,2,hall.flights[2])
assert.notEqual(gridKey(first.grid,first.step,1),gridKey(upper.grid,upper.step,2))
let count=0
for(let [g,start,grid,step]of [[city.nav,sample,rooms[n].grid,roomStep],
 [upper.plan.g,point(north(),21.52,-10.71),upper.grid,upper.step]]){
 const planner=new Paths(g),live=planner.fromStore(start,0,grid,step)
 assert(live?.length>2,'missing turns '+JSON.stringify(live))
 const key=gridKey(grid,step,g.layer)
 const text=writeExit(planner.exits[0],grid)
 assert.equal(readExit(text.slice(1),grid),null)
 assert.equal(readExit(text+'x',grid),null)
 assert.equal(readExit('~',grid),null)
 const guard=Object.create(g)
 let calls=0
 guard.occupied=(...args)=>{calls++;return g.occupied(...args)}
 const cold=new Paths(guard,{[key]:text})
 assert.deepEqual(cold.fromStore(start,0,grid,step),live)
 assert(calls<grid[2]*grid[3]*.05,'rebuilt the entire floor')
 assert.deepEqual(cold.exits[0],planner.exits[0])
 count+=planner.exits[0].length
}
console.log('Matching compiled doorway directions for',count,'cells')
