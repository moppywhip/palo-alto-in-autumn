import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {emersonRoofs} from '../geo/emersonRoofs.js'
import {house} from '../src/house.js'
import {entry,finishes} from '../src/houseform.js'
import {setPrinter} from '../src/atlas.js'
import {M} from '../src/palette.js'
import {hawthorneFronts} from '../src/hawthorneFronts.js'

setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav
const tests=[
 [51542,2.647,.842],[51497,-.677,.679],[51498,-.604,.513],
 [57535,-3.511,.852],[51493,1.147,1.282],[51494,3.733,.915]
]
const snapshot=JSON.stringify(tests.map(([id])=>d.b.find(a=>a[0]===id)[11]))
hawthorneFronts(d)
assert.equal(snapshot,JSON.stringify(tests.map(([id])=>d.b.find(a=>a[0]===id)[11])))
let steps=0,windows=0
for(const [id,x,y]of tests){
 const row=d.b.find(a=>a[0]===id)
 const {f,d:run,dx,top}=entry(null,row,finishes(row))
 assert.equal(dx,x)
 assert.equal(top,y)
 const [,p]=row[11][3]
 // Test across the entrance as well as at the centre of the gate.
 for(let k=2;k<p.length;k+=2){
  const X=p[k]-p[k-2],Z=p[k+1]-p[k-1],n=Math.ceil(Math.hypot(X,Z)/.08)
  for(let j=0;j<=n;j++)for(let u of [-.238,0,.238]){
   const v=p[k-1]+Z*j/n
   if(v<run+.468)continue
   let [a,,b]=f.p(p[k-2]+X*j/n+u,0,v)
   assert(!g.occupied(a,b,.263)&&!g.inside(a,b),JSON.stringify([id,u,v,a,b]))
   steps++
  }
 }
 assert(emersonRoofs[id])
 {
  const [angle,outline,model]=emersonRoofs[id]
  assert(Math.abs(angle-f.a)<.00001)
  assert(Math.hypot(model[0]-f.x,model[1]-f.z)<.008)
  assert.equal(outline.length,model[4].length*2)
  for(const [A,B,...loops]of model[3])for(const loop of loops){
   assert(loop.length>=3&&loop.every(i=>i>=0&&i*3<model[2].length))
  }
 }
 for(let level of [2,1,0]){
  const b=w.batch
  b.vi=b.ii=0
  house(b,row,level)
  assert(b.vi>30&&b.ii>120)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  let glazing=0,upper=0
  for(let i=0;i<b.vi;i++){
   const X=b.v[5*i]-f.x,Z=b.v[5*i+2]-f.z,Y=b.v[5*i+1]
   const u=f.u*X+f.v*Z,v=f.u*Z-f.v*X
   if(![M.GLASS,M.WINDOW,M.BLINDS].includes(b.n[4*i+3]))continue
   // Check the stepped roof faces, particularly the apartment dormer.
   if(id===51497&&Y>6.836){
    assert(v>.571&&v<.733&&Math.abs(u+1.298)<1.32,JSON.stringify([id,u,v,Y]))
    upper++
   }
   if(id===51498&&Y>4.433&&v>-2.6){
    assert(v< -2.26&&Math.abs(u+.442)<1.171,JSON.stringify([id,u,v,Y]))
    upper++
   }
   if(id===51494&&Y>5.201&&v>-5.163){
    assert(v< -3.99&&u>2.199,JSON.stringify([id,u,v,Y]))
    upper++
   }
   if(Y>.894&&v> -3.03)glazing++
  }
  assert(glazing>=8)
  if([51497,51498,51494].includes(id))assert(upper>=4)
  windows+=glazing
 }
}
console.log({homes:tests.length,steps,glassVertices:windows})
