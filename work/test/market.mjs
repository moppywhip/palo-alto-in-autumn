import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {places} from '../src/places.js'
import {roomAt,rooms} from '../src/rooms.js'
import {storeView,shopLevel,shopDoors,frontEdge,goodsPlan,baskets} from '../src/groceryPlan.js'
import {marketGuests} from '../src/groceries.js'
import {villageLocal} from '../src/villagePlan.js'

const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=w.nav,paths=new Paths(g),floor=storeView(null)
const world=(x,z)=>{let p=floor.sub(x,z);return [p.x,p.z]}
const pos=p=>({x:p[0],z:p[1]})
const ix=rooms.findIndex(r=>r.name==='Trader Joe’s')
assert.ok(ix!==-1)
for(let z of shopDoors){
 for(let x=frontEdge-2.81;x<frontEdge+2.48;x+=.059){
  for(let d of [-.51,0,.51]){
   let p=world(x,z+d)
   assert.ok(!g.inside(...p)&&!g.occupied(...p,.299),'blocked doorway '+[x,z+d])
   if(x>frontEdge){
    assert.equal(roomAt(...p),ix)
    assert.equal(g.floor(pos(p)),shopLevel)
   }
  }
 }
}
for(let {x,z}of goodsPlan)assert.ok(g.inside(...world(x,z)))
for(let [x,z]of baskets)assert.ok(g.inside(...world(x,z)))
let visitors=0
marketGuests((q,x,z)=>{
 let p=world(x,z)
 assert.equal(roomAt(...p),ix)
 assert.ok(!g.occupied(...p,.224)&&!g.inside(...p),'patron in fixture at '+[x,z])
 visitors++
})
let points=0
for(let x=256.31;x<291;x+=.5)for(let z=66.53;z<94.4;z+=.5){
 let p=world(x,z)
 if(roomAt(...p)!==ix||g.occupied(...p,.331)||g.inside(...p))continue
 let path=paths.fromStore(p,ix)
 assert.ok(path,'no exit at '+[x,z])
 assert.equal(roomAt(...path.at(-1)),-1)
 if(++points%23===0)for(let j=1;j<path.length;j++)assert.ok(paths.clear(path[j-1],path[j],.277),'blocked route '+villageLocal(...p))
}
assert.ok(points>1750)
const paly=places.find(p=>p.id==='paly')
let walk=paths.build(pos(world(281.262,82.748)),paly,true)
assert.ok(walk&&walk.total>238&&walk.total<712,'route to school, length '+walk?.total)
console.log(visitors,'shoppers and crew,',points,'open spots,',Math.round(walk.total),'m from aisle to Paly')

