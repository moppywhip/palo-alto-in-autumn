import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {tour} from './sidewalkTour.mjs'
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {border} from '../src/eastHomeParts.js'
import {clipped} from '../src/eastHeritage.js'
import {clippedBed} from '../src/understory.js'

// Check the world transform, planting width and position as a row streams
// from far to near. The same trimmed row has to meet the walk at every LOD.
let tests=0,plants=0
for(const angle of [-1.573,0,1.279,Math.PI]){
 for(let [w,d,h]of [[7.633,1.391,1.557],[36.714,.955,1.492],[2.694,.533,.718],[1.091,.552,.936]]){
  for(let draw of [
   (f,l)=>border(f,l,w,d,h,0x546739,0,627,true),
   (f,l)=>clipped(f,l,w,h,d,707,0,true),
   (f,l)=>clippedBed(f,0,0,w,h,0x415428,l,d,519,.164)
  ]){
   let row
   for(let l of [0,1,2]){
    let b=new Batch(),f=new Frame(b,118.38,-72.11,angle)
    b.growth=[]
    draw(f,l)
    assert(b.growth.length>=9&&b.growth.length%9===0)
    assert(b.growth.every(Number.isFinite))
    for(let j=0;j<b.vi;j++)assert.notEqual(b.n[j*4+3],M.MOSS)
    if(row)assert.deepEqual(row,b.growth)
    else row=b.growth
    const n=row.length/9
    for(let j=0;j<n;j++){
     const [x,y,z,r,H,,k,a]=row.slice(j*9,j*9+9)
     const [X,,Z]=f.p(w*((j+.5)/n-.5),0,0)
     assert(Math.hypot(X-x,Z-z)<.015)
     assert(Math.abs(h-H)<.071&&y>.09&&y<.191)
     assert(k>=12&&k<20&&Math.abs(Math.sin(a+angle))<.023)
     assert(Math.abs(1.144*r*n-w)<.01)
     plants++
    }
   }
   tests++
  }
 }
}
console.log({tests,plants})

const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
assert(w.nav.inside(694.182,439.211))
console.log(tour(w,{
 lutheran:[[690.832,466.376],[690.786,435.859],[699.837,435.859]],
 court:[[390.026,214.498],[370.157,214.383]],
 drive:[[690.978,198.259],[690.878,213.92]]
}))
