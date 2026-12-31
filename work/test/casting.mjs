// A letter's negative spaces have to be enclosed and its projected
// enamel must be a single layer, even where two pen strokes join.
import assert from 'node:assert/strict'
import {roman} from '../geo/roman.js'
import {Frame,inside} from '../src/mesh.js'
import {cast} from '../src/casting.js'
import {checkSiteFaces} from './planeFaces.js'

const letters=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
const glyphs=letters.map((c,id)=>{
 const [aspect,outline,...holes]=roman[c]
 assert.equal(holes.length,c==='B'?2:'ADOPQR'.includes(c)?1:0,c+' counter count')
 for(let ring of holes)for(let j=0;j<ring.length;j+=2){
  assert(inside(ring[j],ring[j+1],outline),c+' cutout crosses its outline')
 }
 return {id,draw(b,r,l){
  const f=new Frame(b,id*1.4,0,[0,.67,-.927][l])
  cast(f,c,0,4.15,.084,aspect*.000525,.491,0x983f2d,.066)
 }}
})
const data={localSites:glyphs.map(s=>s.id),b:glyphs.map(s=>[s.id])}
const triangles=checkSiteFaces(glyphs,data,glyphs)
console.log(letters.length,'raised letters,',triangles,'triangles')
