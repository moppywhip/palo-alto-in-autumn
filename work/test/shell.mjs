// Only the split between the right-hand wall and the soffit changes.
// A full roof in plan is insufficient evidence that a room is closed.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {openings,enclosed} from './shell.js'

for(const a of [-1.477,0,1.736,3.11]){
 const b=new Batch(),q=new Frame(b,-335.547,1621.816,a)
 const eye=q.p(-.11,2.818,-.34)
 for(let i=0;i<4;i++){
  const h=i?3.277:3.124
  q.sub(0,0,i*Math.PI/2).front(0,h/2,2,4.001,h,0xe1d3bb)
 }
 q.flat(0,3.277,0,4.571,4.571,0x654533)
 const gaps=openings(b,eye)
 assert(gaps.length>25)
 for(const {yaw,bottom,top} of gaps){
  assert(Math.sin(yaw-a)>.686)
  assert(top>bottom&&bottom>0)
 }
 assert.throws(()=>enclosed(b,eye,'missing course'),/missing course open/)
 q.front(0,3.199,2,4.001,.158,0xe1d3bb)
 enclosed(b,eye,'covered gap')
}
console.log('Closed and open soffits, including rotated houses')
