import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,bounds} from '../src/mesh.js'
import {building} from '../src/block.js'
import {setPrinter} from '../src/atlas.js'
import {commerce} from '../src/commerce.js'
import {barrelRoof} from '../src/alma999.js'
import {Walker} from '../src/walker.js'
setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav
let walked=0,tris=0
function clear(x,z,X,Z,r=.286){
 const n=Math.ceil(Math.hypot(X-x,Z-z)/.039)
 for(let i=0;i<=n;i++){
  const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
  assert(!g.inside(u,v)&&!g.occupied(u,v,r),'Door, aisle or walk blocked at '+[u,v])
  assert(Number.isFinite(g.floor({x:u,z:v})))
  walked++
 }
}
// A former residential parcel must not silently regain a porch or a yard.
for(let id of Object.keys(commerce)){
 const record=data.b.find(t=>t[0]===Number(id))
 assert(record&&(record[1]===2||record[1]===3),'Commercial parcel '+id)
 assert(!record[11],'Redundant residential walls at '+id)
 const [xmin,zmin,xmax,zmax]=bounds(record[4])
 for(let l of [0,1,2]){
  const b=new Batch()
  b.unsurveyed=[]
  building(b,record,l)
  assert(!b.unsurveyed.length&&b.ii>90,id)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite),id)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi),id)
  let peak=-1
  for(let i=0;i<b.vi*5;i+=5){
   const x=b.v[i],z=b.v[i+2]
   peak=Math.max(peak,b.v[i+1])
   assert(x>=xmin-9&&x<=xmax+9&&z>=zmin-9&&z<=zmax+9,id+' stray vertex '+[x,z])
  }
  if(Number(id)===51714)assert(peak>11.429&&peak<11.566)
  if(Number(id)===51634)assert(peak>8.01&&peak<8.57)
  if(Number(id)===51571)assert(peak>4.61&&peak<5.65)
  tris+=b.ii/3
 }
}
for(let z of [770.945,771.673,772.73])clear(-161.471,z,-143.037,z)
for(let x of [-155.911,-155.657,-155.391])clear(x,771.273,x,767.498)
for(let x of [-150.914,-152.13])clear(x,713.269,x,757.515)
clear(-143.023,718.005,-143.023,757.882)
clear(-138.33,709.353,-138.33,717.68)
for(let [x,z]of [[-138,739],[-155.641,764.169],[-145.378,765.748],[-141,770.574],[-134,759.133]])assert(g.inside(x,z))
for(let x of [-156.4,-154.96])assert(g.occupied(x,769.819,.12))
// Exercise the stair with player movement from the paver court. The sweep
// should pass the balustrade but stay outside the glazed front door.
const k=new Walker(w)
Object.assign(k.p,{x:-155.673,z:771.621,a:-Math.PI*.5,b:0,cut:null})
k.follow.enabled=true
const heights=new Set()
for(let i=0;i<168;i++){
 k.stepFrame(1/60,0,1,false,1,false)
 heights.add(g.floor(k.p).toFixed(3))
}
assert(k.p.z>=767.218&&k.p.z<=767.781,'Stair climb '+k.p.z)
assert.equal(heights.size,7)
assert(Math.abs(k.height-1.134)<.003)
// Keep both sidewalks, the 999 entry and the raised split entrance
// of 105 clear. Check the crown at the center and away from the apex.
for(let [x,z,u,v]of [[-162.862,664.33,-162.862,695.45],[-163.106,664.1,-163.106,696],[-161.62,695.27,-128.84,695.27],[-143.024,695.72,-143.024,692.53],[-139.083,695.31,-139.083,692.59],[-152.82,695.51,-152.82,692.493]])clear(x,z,u,v)
for(let [x,z,y]of [[14.5,14.07,7.737],[19,9.21,7.313],[9,6.5,6.63],[26,13.1,7.12]])
 assert(Math.abs(barrelRoof(x,z)-y)<.234,'Vault profile '+[x,z,y,barrelRoof(x,z)])
assert(g.inside(-160.955,680.693))
// 819 Ramona. Follow three lines up the five flared steps, stop at the
// locked entrance, and turn through a full circle under the porch.
clear(92.132,450.731,92.132,489.47)
clear(92.166,462.742,110.94,462.742)
clear(92.145,478.126,107.22,478.126)
for(let z of [467.782,468.263,469.028]){
 clear(92.166,z,96.781,z)
 const walker=new Walker(w)
 Object.assign(walker.p,{x:92.167,z,a:0,b:0,cut:null})
 walker.follow.enabled=true
 walker.follow.reset()
 const rises=new Set()
 for(let i=0;i<176;i++){
  walker.stepFrame(1/60,0,1,false,1,false)
  let y=g.floor(walker.p)
  if(y>.155)rises.add(y.toFixed(3))
 }
 assert.deepEqual([...rises],['0.309','0.467','0.624','0.782','0.939'])
 assert(walker.p.x>96.92&&walker.p.x<97.169)
 assert(Math.abs(walker.height-.9394)<.005)
 for(let i=0;i<180;i++){
  walker.p.a=Math.PI*i/90
  walker.stepFrame(1/60,0,0,false,1,false)
  let c=walker.follow.camera
  assert(!g.inside(c.x,c.z)&&!g.occupied(c.x,c.z,.155))
  assert(Number.isFinite(c.y)&&c.y>g.floor(c)+.18)
 }
}
assert(g.inside(97.616,468.24))
console.log({buildings:Object.keys(commerce).length,walked,tris})
