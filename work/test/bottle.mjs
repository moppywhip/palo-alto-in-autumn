// The two water vessel dimensions are shared with Tumbler.metal.
// After rotation and translation, check the values sent to shopGlass
// before any material filtering or page compression.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {waterBottle,tumbler} from '../src/waterGlass.js'

let bottles=0,points=0
for(const l of [1,2])for(let level=0;level<8;level++){
 const b=new Batch(),f=new Frame(b,134.66843,-6.109,.287*level,.925)
 waterBottle(f,l,level)
 const h=.105+level*.01
 let wet=0,dry=0,top=0
 for(let j=0;j<b.vi;j++){
  const pos=5*j,c=4*j
  if(b.n[c+3]!==78)continue
  const blue=b.c[c+2]
  assert.equal(b.c[c+1],77)
  if(!blue)continue
  assert.equal(blue%8,level)
  const x=b.v[pos]-f.x,y=b.v[pos+1]-f.y,z=b.v[pos+2]-f.z
  const u=b.v[pos+3],v=b.v[pos+4]
  assert(Math.hypot(x-.046*u,z-.046*v)<.00001)
  const t=b.c[c]/255
  if(blue<240){
   assert(blue>=232)
   assert(y>h-.00001&&Math.abs(y-(t*.16+h))<.00032)
   dry++
  }else{
   assert(blue<248)
   assert(y<=h+.00001&&Math.abs(y-t*.18)<.00036)
   if(b.n[c+1]>100){
    assert(Math.abs(y-h)<.00001&&Math.hypot(u,v)<.941)
    top++
   }else{
    assert.equal(b.n[c+1],0)
    assert(Math.abs(Math.hypot(u,v)-1)<.0003)
    wet++
   }
  }
  points++
 }
 assert(top>=42&&wet>=28&&dry>125)
 bottles++
}
for(const filled of [false,true])for(const wild of [false,true]){
 const b=new Batch(),f=new Frame(b,.091,-.377,.85,.05)
 tumbler(f,2,wild,.001,filled)
 let water=0
 for(let i=0;i<b.vi;i++){
  if(b.n[i*4+3]!==78)continue
  const blue=b.c[i*4+2]
  assert(!blue||blue===255)
  if(blue===255)water++
 }
 assert.equal(water>0,filled)
}
console.log({bottles,points})
