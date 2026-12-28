import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {lincolnRoofs} from '../geo/lincoln.js'
import {tour} from './sidewalkTour.mjs'
const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav
const apron=g.aprons.find(k=>k[7]===50663)
assert(apron&&apron[4]-apron[6]>1.72)
for(let [x,z] of [[157.919,817.783],[148.932,823.231],[149.664,815.144],[134.581,828.673],[159.023,833.21]]){
 assert(g.inside(x,z),'Missing barrier at '+[x,z])
}
for(const k of [50663,'1052east','1052north','1052south','1052lane']){
 const [outline,roof]=lincolnRoofs[k]
 assert.equal(roof[4].length,outline.length/2)
 for(let p of roof[4])assert(p[0]>2060&&p[0]<7900)
}
console.log(tour(w,{
 bryant:[[162.571,806.453],[162.559,835.519],[160.413,835.514]],
 lincoln:[[160.401,835.616],[131.883,835.573],[127.291,835.569]],
 lane:[[127.262,838.084],[127.263,809.533]],
 garage:[[133.876,838.631],[133.895,835.537],[133.386,830.592]],
 steps:[[162.641,817.791],[159.478,817.795]],
 hedge:[[148.597,835.46],[148.57,825.124]]
}))
