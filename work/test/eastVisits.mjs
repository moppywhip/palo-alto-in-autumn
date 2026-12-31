// Check the ends as well as the sidewalk network between them. A map
// selection and an on-foot arrival must identify the same photo subject.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {places} from '../src/places.js'
const game=new World(JSON.parse(readFileSync('geo/world.json')),null)
const w=new Walker(game),{p,follow:f}=w
f.enabled=true
const tick=()=>stepInTraffic(w,1/30,0,0,false,2)
const index=id=>places.findIndex(p=>p.id===id)
const fresh=['webster','methodist','inn','lincoln','greenrow','cardvault','eyerly','local271','wildseed','zola']
const shortcuts=readFileSync('mac/Game.hh','utf8').split('shortcuts[]=')[1].split(';')[0]
const keys=[...shortcuts.matchAll(/\{(\d+),'(.)'\}/g)]
assert.equal(new Set(keys.map(k=>k[1])).size,keys.length)
assert.equal(new Set(keys.map(k=>k[2])).size,keys.length)
assert.equal(keys.length,places.length-10)
for(const [i,id]of fresh.entries()){
 const k=index(id)
 assert.equal(keys[k-10][2],'DSILNKYQZX'[i])
 w.go(k)
 for(let j=0;j<40;j++)tick()
 assert.equal(w.shot?.id,id)
 assert(!game.nav.occupied(p.x,p.z,.389)&&!game.nav.inside(p.x,p.z))
 assert(f.active&&f.visibility>.92)
 assert(game.nav.height(p.x,p.z)>=.105)
}
const routes=[
 ['theatre','methodist'],['varsity','webster'],['methodist','webster'],
 ['webster','inn'],['inn','lincoln'],['inn','paly'],['webster','creek'],
 ['village','greenrow'],['greenrow','cardvault'],['cardvault','station'],['cardvault','paly'],
 ['local271','wildseed'],['wildseed','village'],['wildseed','paly'],['local271','theatre'],['local271','paly'],['eyerly','creek'],['theatre','eyerly'],['zola','paly'],['wildseed','zola'],['zola','theatre']
]
let count=0,frames=0,meters=0,visible=0
for(let [a,b]of routes){
 for(let [u,v]of [[a,b],[b,a]]){
  const k=index(v),l=index(u)
  assert(k>=0&&l>=0,'Missing place '+[u,v])
  w.go(l)
  w.bike=false
  assert.equal(w.guide(k),1,'No route '+[u,v])
  const path=w.trail
  const err=()=>[u,v,p.x,p.z].join(' ')
  let length=0
  for(let i=0;w.guiding&&i<24850;i++){
   const {x,z}=p
   tick()
   if(w.guiding)assert(w.trail===path,'Replanned '+err())
   const d=Math.hypot(p.x-x,p.z-z)
   length+=d
   assert(d<.21&&!game.nav.inside(p.x,p.z),'Step '+err())
   if(f.visibility>.813)visible++
   frames++
  }
  assert.equal(w.arrival?.id,v,err())
  assert(Math.hypot(places[k].x-p.x,places[k].z-p.z)<.09)
  if(fresh.includes(v)){
   for(let j=0;j<85;j++)tick()
   assert.equal(w.shot?.id,v,'Wrong journal subject after '+err())
  }
  if(a==='methodist')assert(length<94,'Long way round the corner '+length)
  meters+=length
  count++
 }
}
assert(visible>frames*.943)
console.log({count,frames,visible,meters:Math.round(meters)})
