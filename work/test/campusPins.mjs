// Test the default lens as well as the permanent journal indices.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
globalThis.stanfordGrade=()=>{throw new Error('This test checks the map boundary only')}
const {places,placesFor,closest}=await import('../src/places.js')
const {targets,targetsFor}=await import('../src/directory.js')
const {atStanford,Grounds}=await import('../src/grounding.js')

// The lawn with Jules Bastien-Lepage, The Three Shades at the entrance,
// the cypress terrace and the sidewalk outside the garden.
for(const [x,z,inside] of [[-1551.266,298.256,true],[-1506.864,310.637,true],
                           [-1530.206,274.811,true],[-1503.119,321.21,false]]){
 assert.equal(Grounds.prototype.here.call({}, {x,z})==='Rodin Sculpture Garden',inside)
}

// The map starts the tour at the outside entrances. Upstairs, room
// labels must follow the visitor without leaking to the floor below.
for(const key of ['walk:green','walk:anderson','walk:coda','walk:huang','walk:shriram','walk:spilker','walk:varian','walk:sequoia','walk:hewlett','walk:packard']){
 const p=targets.find(t=>t.id===key)
 assert.equal(Grounds.prototype.here.call({},p),p.name)
}
for(const key of ['green-east','coupa','old-union','tresidder']){
 const t=targets.find(p=>p.id==='walk:'+key)
 assert(t&&!t.room&&t.street.includes('Stanford')&&atStanford(t.x,t.z),key)
 assert(!places.includes(t),'Outings do not replace journal entries')
}
for(const [x,z,name] of [[-1794.247,872.08,'Lane Reading Room'],[-1807.638,892.794,'Munger Rotunda'],[-1816.903,876.538,'Peterson Gallery']]){
 const room=y=>Grounds.prototype.here.call({},{x,z,y})
 assert.equal(room(13.36),name)
 assert.equal(room(8.41),'Green Library')
}

const added=[['frost','F',.07],['earth-garden','G',13.39],['flomo','M',23.03],['rodin','R',4.26]]
const raw=readFileSync('mac/Game.hh','utf8').split('campusKeys[]=')[1].split(';')[0]
const bindings=[...raw.matchAll(/\{(\d+),'(.)'\}/g)]
const south={oldPaloAlto:true},all=placesFor(south)
assert.deepEqual(all.slice(0,48),places)
assert.equal(bindings.length,all.length-32)
assert.equal(placesFor({}),places)
assert.deepEqual(all.slice(48).map(t=>t.id),['walk:cal-ave','walk:cal-station','walk:bowden','walk:bryant2257','starbird','odori','coho'])
assert.equal(bindings.slice(16).map(b=>b[2]).join(''),'CTBASDJ')
const local=targetsFor(south)
assert.equal(new Set(local.map(t=>t.id)).size,local.length)
for(let i=48;i<all.length;i++){
 assert.equal(local[i],all[i])
 for(const fov of [43,55,72])assert.equal(closest({...all[i],y:all[i].id==='coho'?15.012:1.77,fov},true,all),all[i])
}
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
