import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {diagonal,diagonalSurface,reserveDiagonal} from '../src/diagonal.js'
import {Frame} from '../src/mesh.js'
import {checkCell} from '../src/verify.js'
setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json')),w=new World(d,null),g=w.nav
assert(d.diagonal.length>=100)
let samples=0,atCorner=0,edges=0
const fans=[]
reserveDiagonal(g,(_x,_z,k)=>fans.push(k))
assert.equal(fans.length,d.diagonal.length)
for(const [index,r]of d.diagonal.entries()){
 const [x,z,a,h]=r
 const f=new Frame(w.batch,x,z,a)
 assert(h>=1.74&&h<=2.68)
 // A driveway or flower bed can cover only a sliver of either
 // flare while leaving the entire centre walk intact. Sweep the last
 // metre and the meeting line with the sidewalk from edge to edge.
 const fan=fans[index]
 for(let u=-40;u<=40;u++){
  const offset=u*(fan[4]-.007)/40
  for(const t of [.991,.731,.526,.328,.217,.128,.064,.023,.004]){
   const [X,,Z]=f.p(offset,0,h-t)
   const expected=diagonalSurface(fan,offset,h-t),y=g.height(X,Z)
   assert(expected!==null&&Math.abs(y-expected)<.00001,`fan at ${x},${z} covered at ${X},${Z} expected ${expected}, got ${y}`)
   edges++
  }
 }
 for(let j of [-.376,0,.376]){
  let last=0
  for(let i=-12;i<=64;i++){
   const [X,,Z]=f.p(j,0,i*h/64)
   assert(!g.inside(X,Z)&&!g.occupied(X,Z,.286),[X,Z].join(','))
   const y=g.height(X,Z)
   if(i>6){
    assert(g.acrossLanding(X,Z))
    assert(y>=last-.001&&y-last<.003)
   }
   last=y;samples++
  }
  assert(Math.abs(last-.141)<.005)
 }
 for(let i=0;i<=2;i++){
  const b=w.batch
  b.vi=b.ii=0;diagonal(b,r,i)
  assert(b.vi>100&&b.i.subarray(0,b.ii).every(q=>q<b.vi))
  checkCell({x,z,extra:0,k:'ramp'},b)
 }
 if(Math.hypot(x-341.5,z-703)<11)atCorner++
}
assert.equal(atCorner,4)
console.log({ramps:d.diagonal.length,samples,edges,atCorner})
