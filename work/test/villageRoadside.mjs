// Walk from the palm island to suite 65. The aisle, tactile strips,
// entry and path past the redwood need to work in both directions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {plant} from '../src/forest.js'
import {World} from '../src/world.js'
import {patio,lotGrade,arcadeGrade,curbCuts,villagePos,redwoodWell} from '../src/villagePlan.js'
import {entry,face} from '../src/villageRoadsidePlan.js'
import {picnic,picnicGuests} from '../src/villageRoadsidePatio.js'
import {tour} from './sidewalkTour.mjs'
const d=JSON.parse(readFileSync('geo/world.json')),world=new World(d,null),g=world.nav
const axis=patio(null),pos=(x,z)=>{
 const a=axis.sub(x,z)
 return [a.x,a.z]
}
const h=(x,z)=>g.floor(axis.sub(x,z))
const paths={}
for(const x of [-.573,0,.573]){
 const name=x===0?'Middle':x>0?'East':'West'
 paths[name]=[pos(x,19.528),pos(x,-5.117),pos(.613,-7.706),pos(1.492,-9.232),
              villagePos(entry,83.694),villagePos(entry,face-3.151)]
 for(const [toe,s]of curbCuts){
  const samples=Array.from({length:29},(_,i)=>h(x,toe+s*(i*.063-.122)))
  assert(Math.abs(samples.at(-1)-arcadeGrade)<.001)
  assert(Math.abs(samples[0]-lotGrade)<.012)
  for(let j=1;j<samples.length;j++)assert(Math.abs(samples[j]-samples[j-1])<.009)
 }
}
paths.lantern=[pos(1.71,24.609),pos(1.68,22.342),pos(.035,19.402),pos(0,3.556)]
paths.arcade=[pos(0,-4.508),pos(0,-8.192),villagePos(66.424,85.24),villagePos(87.231,85.263)]
paths.corner=[pos(0,-4.913),pos(0,-7.894),pos(-1.172,-8.662),pos(-4.657,-8.299)]
const [tx,tz]=villagePos(...redwoodWell)
const trees=d.t.filter(([x,z])=>Math.hypot(x-tx,z-tz)<2)
assert.equal(trees.length,1)
assert.equal(trees[0][11].variant,4)
assert(g.occupied(tx,tz,.242))
const island=axis.sub(1.592,23.671)
const dates=d.t.filter(([x,z])=>Math.hypot(x-island.x,z-island.z)<5.084)
assert.equal(dates.length,2)
for(const t of dates)assert.equal(plant(t)[3],2)
let tables=0,guests=0
picnic({nav:{post(){},rect(){}}},(x,z,draw,v)=>{
 if(!v.people)return
 tables++
 const {q}=v
 for(const side of [-.688,.688]){
  const p=q.sub(0,side)
  assert(g.occupied(p.x,p.z,.214))
 }
})
picnicGuests(q=>{
 guests++
 assert.equal(g.floor(q),arcadeGrade)
 assert(g.occupied(q.x,q.z,.277))
})
assert.equal(tables,10)
assert(guests>14&&guests<34)
const report=tour(world,paths,{step:.019})
console.log({tables,guests,...report})
