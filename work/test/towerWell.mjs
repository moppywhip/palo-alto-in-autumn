import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {well,wellGarden} from '../src/well.js'
import {tour} from './sidewalkTour.mjs'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,site='Fred Eyerly Tower Well Park'
const record=world.data.b.find(t=>t[0]===51555)
assert(g.inside(-140.8,-402.23))
assert(g.inside(-144.73,-403.26))
assert(!g.inside(-141.6,-405.89))
assert(g.occupied(-152.74,-404.12,.149))
assert.equal(g.here({x:-149,z:-403}),site)
const spots=new Set([...world.benches.values()].flat().filter(s=>s.site===site))
assert.equal(spots.size,4)
const display=new Set()
setPrinter((key)=>{if(key.startsWith('Eyerly'))display.add(key);return [0,0,1,1]})
assert([...world.blocks.values()].some(c=>c.list.some(([draw])=>draw===wellGarden)))
const counts=[]
for(const l of [0,1,2]){
 const b=new Batch()
 well(b,record,l)
 const p=b.v.slice(0,b.vi*5)
 const top=Math.max(...p.filter((_,i)=>i%5===1))
 assert(Math.abs(top-24.008)<.003)
 wellGarden(b,null,l)
 assert(b.v.slice(0,5*b.vi).every(Number.isFinite))
 counts.push(b.ii/3)
}
assert.equal(display.size,6)
const paths=tour(world,{
 Alma:[[-164.162,-406.286],[-159.78,-406.411],[-154.29,-406.161],[-151.36,-405.229],[-149.811,-403.274],[-146.362,-402.24]],
 Hawthorne:[[-148.107,-415.28],[-148.145,-412.59],[-149.018,-410.246],[-150.423,-408.429],[-151.466,-405.031],[-151.53,-403.472],[-152.465,-401.881]],
 wheel:[[-155.56,-405.237],[-154.169,-405.369],[-153.941,-404.396],[-153.645,-402.718],[-152.407,-401.963],[-151.038,-402.974],[-151.421,-405.378],[-153.361,-405.669],[-155.56,-405.237]]
})
console.log({site,counts,spots:spots.size,...paths})
