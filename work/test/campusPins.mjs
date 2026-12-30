// Test the default lens as well as the permanent journal indices.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
globalThis.stanfordGrade=()=>{throw new Error('This test checks the map boundary only')}
const {places,closest}=await import('../src/places.js')
const {targets}=await import('../src/directory.js')
const {atStanford,Grounds}=await import('../src/grounding.js')

// The lawn with Jules Bastien-Lepage, The Three Shades at the entrance,
// the cypress terrace and the sidewalk outside the garden.
for(const [x,z,inside] of [[-1551.266,298.256,true],[-1506.864,310.637,true],
                           [-1530.206,274.811,true],[-1503.119,321.21,false]]){
 assert.equal(Grounds.prototype.here.call({}, {x,z})==='Rodin Sculpture Garden',inside)
}

const added=[['frost','F',.07],['earth-garden','G',13.39],['flomo','M',23.03],['rodin','R',4.26]]
const raw=readFileSync('mac/Game.hh','utf8').split('campusKeys[]=')[1].split(';')[0]
const bindings=[...raw.matchAll(/\{(\d+),'(.)'\}/g)]
assert.equal(bindings.length,places.length-32)
for(const i of [1,2])assert.equal(new Set(bindings.map(b=>b[i])).size,bindings.length)
assert.equal(places[42].id,'circle-p')
assert.equal(places[43].id,'oval-p')
for(let [i,[id,key,y]] of added.entries()){
 const mark=places[44+i]
 assert.equal(id,mark.id)
 assert.equal(mark,targets[44+i])
 assert.equal(bindings[12+i][2],key)
 assert(atStanford(mark.x,mark.z))
 for(let fov of [43,55,72]){
  const p={...mark,y,fov}
  assert.equal(closest(p,true)?.id,id)
  assert.equal(closest(p)?.id,id)
 }
}
