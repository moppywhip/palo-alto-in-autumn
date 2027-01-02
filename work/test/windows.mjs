import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {sashOffset} from '../src/sashLight.js'
import {FrontLight,frontGrid,lampLevel} from '../mac/frontLight.mjs'
import {checkBatchFaces} from './planeFaces.js'
import {transomDoor} from '../src/woodwork.js'
import {sash} from '../src/carpentry.js'
import {upperWindow} from '../src/shop.js'
import {casement} from '../src/westEncMed.js'
import {french} from '../src/westEncHotel.js'

// Look along a row of joined double-hung sashes. Meeting rails
// and stops should end inside a stile instead of sharing a cap.
for(const l of [1,2])for(const count of [1,2,3,4])for(const panes of [1,3,-3]){
 const b=new Batch(),q=new Frame(b,-282.52,2306.93,Math.PI-.101)
 sash(q,0,1.912,.012,count===1?1.184:count*.697,1.384,count,0xefece1,l,panes)
 checkBatchFaces(b,l,count)
}

// The horizontal moulding stands forward of the two lower stiles.
// Check the mitres with the same float precision used across town.
for(const l of [0,1,2])for(const count of [0,1,2,3,4]){
 const b=new Batch(),q=new Frame(b,-346.13,2306.93,Math.PI-.098)
 for(const x of [-1.1,1.1])transomDoor(q.sub(x,0),.022,.745,0x614136,0x96674a,l,count)
 checkBatchFaces(b,l,'transom '+count)
}

const sizes=new Set()
const roomCode=t=>Math.floor(-.5*t+.75)-1
let checks=0
for(let i=0;i<380;i++){
 const b=new Batch()
 // Include openings on boundaries of the old world-space checker.
 const f=new Frame(b,Math.floor(i*.813-180)/.15,Math.floor(70-i*.483)/.15,i*.173)
 const w=.31+i*.171%7.283,h=.541+i*.151%2.985,y=1/.245
 const shape=i%3,m=i%2?M.WINDOW:M.BLINDS
 if(shape===0)f.arch(0,y-h/2,0,w,h,0xc2e1cf,m,21)
 if(shape===1)f.disk(0,y,0,w/2,h/2,0xc2e1cf,m,17)
 if(shape===2)f.front(0,y,0,w,h,0xc2e1cf,m)
 const [u,v]=sashOffset(f.p(0,y,0),w,h)
 const a=roomCode(u),c=roomCode(v)
 sizes.add((a>>7)+8*(c>>7))
 assert.equal(a&127,Math.min(127,Math.round(w*20+1e-8)))
 assert.equal(c&127,Math.round(h*20+1e-8))
 for(let j=0;j<b.vi;j++){
  const [x,Y,z,U,V]=b.v.subarray(j*5,j*5+5)
  assert.equal(a,roomCode(U))
  assert.equal(c,roomCode(V))
  assert.equal(lampLevel(U,V),lampLevel(u,v))
  const s=.5+((x-f.x)*f.u+(z-f.z)*f.v)/w,t=.5+(Y-y)/h
  assert(Math.abs(U-u-s)<.00031&&Math.abs(V-v-t)<.00031)
  checks++
 }
}
assert.equal(sizes.size,64)
assert.equal(lampLevel(0,1),0)
assert.equal(lampLevel(4130,4748),0)
for(const l of [0,1,2]){
 const b=new Batch()
 const f=new Frame(b,190.347,763.987,1.56734)
 sash(f,-1.406,6.641,-1.776,2.012,1.978,2,0xffffff,l,1,0x95a1aa)
 const u=sashOffset(f.p(-1.406,6.641,-1.776),2.012,1.978)
 let n=0
 for(let j=0;j<b.vi;j++)if(b.n[j*4+3]===M.WINDOW){
  assert.equal(lampLevel(b.v[j*5+3],b.v[j*5+4]),lampLevel(...u))
  n++
 }
 assert.equal(n,4)
}
// Distant geometry can drop the raised casing or a row of putty.
// It may not move an upstairs light into the next room.
for(let j=0;j<30;j++){
 const angle=j*.476
 for(const draw of [
  (q,l)=>sash(q,0,1.6,0,1.7,1.94,2,0xfceada,l),
  (q,l)=>casement(q,0,.694,1.74,1.89,l,5),
  (q,l)=>french(q,0,1.74,.694,2.104,l,4),
  (q,l)=>upperWindow(q,0,1.6,1.79,2.32,0xffecd6,j%4,l)
 ]){
  const results=[]
  for(let l=0;l<3;l++){
   const b=new Batch(),q=new Frame(b,(j-.551)/.236+.053,(-j-.823)/.236-.061,angle)
   draw(q,l)
   let k=0
   while(k<b.vi&&b.n[k*4+3]!==M.WINDOW)k++
   assert(k<b.vi)
   results.push(lampLevel(b.v[k*5+3],b.v[k*5+4]))
  }
  assert.equal(new Set(results).size,1)
 }
}
console.log(checks,'sash, arch and disk vertices, all 64 addresses and three detail levels')

const panes=new FrontLight([]),b=new Batch()
const f=new Frame(b,21.735,34.957,.278)
f.front(0,1.42,0,2.16,2.3,0x870000,78)
f.front(0,1.42,.1,.14,.2,0x870000,78)
f.flat(0,1.42,0,2.16,2.3,0x870000,78)
panes.gather(b)
assert.equal(panes.clear.length,1)
assert.equal(panes.brightness(panes.clear[0]),0)
panes.add(...f.p(0,2.6,1.2),1)
assert.equal(panes.brightness(panes.clear[0]),0)
panes.add(...f.p(.24,2.6,-1.2),1)
assert(panes.brightness(panes.clear[0])>.45)
const list=panes.sources()
assert.equal(list.length,4)
for(let j=0;j<170;j++){
 let a=j*.0768
 list.push([(j*13.725)%97-42,1,(j*24.114)%88-57,Math.cos(a),Math.sin(a),.16+(j*.215)%6.8,1.4,.14+j*.519%1.53])
}
const bytes=frontGrid(list)
const u=new Uint32Array(bytes.buffer,bytes.byteOffset,bytes.length/4)
const v=new Float32Array(bytes.buffer,bytes.byteOffset,u.length)
assert.equal(u[0],0x57494e31)
assert.equal(u[1],u.length)
assert.equal(u[7],u[6]+u[8])
assert.equal(u[7]+8*u[9],u.length)
let count=0
for(const [idx,r]of list.entries()){
 const [x,,z,nx,nz,w,,energy]=r
 for(let k=0;k<8;k++)assert.equal(v[u[7]+8*idx+k],Math.fround(r[k]))
 const reach=2.625+Math.min(1,energy)*1.933
 for(let j=0;j<=20;j++)for(let i=0;i<=20;i++){
  const d=reach*j/20,s=(w+.287+.437*d)*(i/10-1)
  const a=Math.floor((x+d*nx+s*nz)/4)-(u[2]|0)
  const b=Math.floor((z+d*nz-s*nx)/4)-(u[3]|0)
  assert(a>=0&&b>=0&&a<u[4]&&b<u[5])
  const cell=12+(a+b*u[4])*2,start=u[6]+u[cell]
  assert(u.subarray(start,start+u[cell+1]).includes(idx))
  count++
 }
}
assert.throws(()=>frontGrid([]))
assert.throws(()=>frontGrid([[1,1,1,1,1,1,1,1]]))
console.log(count,'receivers covered on both sides of cell boundaries')
