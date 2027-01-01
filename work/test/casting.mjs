// A letter's negative spaces have to be enclosed and its projected
// enamel must be a single layer, even where two pen strokes join.
import assert from 'node:assert/strict'
import {roman} from '../geo/roman.js'
import {Frame,inside} from '../src/mesh.js'
import {raisedSans} from '../geo/raisedSans.js'
import {cast,castSans} from '../src/casting.js'
import {checkSiteFaces} from './planeFaces.js'

const letters=[...Object.keys(roman).map(c=>[c,roman,cast]),
 ...Object.keys(raisedSans).map(c=>[c,raisedSans,castSans])]
const glyphs=letters.map((rows,id)=>{
 const [c,face,place]=rows
 const [aspect,outline,...holes]=face[c]
 assert.equal(holes.length,'B8'.includes(c)?2:'ADOPQR0469'.includes(c)?1:0,c+' counter count')
 for(let ring of holes)for(let j=0;j<ring.length;j+=2){
  assert(inside(ring[j],ring[j+1],outline),c+' cutout crosses its outline')
 }
 return {id,draw(b,r,l){
  const f=new Frame(b,id*1.4,0,[0,.67,-.927][l])
  // A plain I only has four corners. Stack three separate sizes so
  // even that case includes enough vertices for the site audit.
  for(let j=0;j<3;j++){
   const h=.451+j*.041
   place(f,c,0,4.15+j*.74,.084,aspect*.001*h,h,0x983f2d,.066)
  }
 }}
})
const data={localSites:glyphs.map(s=>s.id),b:glyphs.map(s=>[s.id])}
const triangles=checkSiteFaces(glyphs,data,glyphs)
console.log(letters.length,'raised letters and numerals,',triangles,'triangles')
