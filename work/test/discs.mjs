import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'

// Previously a flat disc shared the wall normals of its rim. Under the
// afternoon sun even a horizontal patch of poured rubber looked concave.
const count=17
for(const caps of [true,false,'start','end']){
 for(const axis of [[0,1,0],[.6,.8,0],[1,0,0],[0,0,-1]]){
  const b=new Batch(1),p=[735,.129,825],q=p.map((v,i)=>v+.037*axis[i])
  const start=caps&&caps!=='end',end=caps&&caps!=='start'
  const total=Number(start)+Number(end)
  b.tube(p,q,1.69,1.67,0xbbcc55,M.PLAY_MAT,count,caps,.777)
  assert.equal(b.ii,3*(2+total)*count)
  assert.equal(b.vi,(2+total)*(count+1))
  const pos=i=>Array.from(b.v.subarray(i*5,i*5+3))
  const norm=i=>Array.from(b.n.subarray(i*4,i*4+3))
  for(let i=0;i<count;i++){
   for(let side=0;side<total;side++){
    const upper=!start||side===1
    const n=axis.map(u=>Math.round((upper?126:-126)*u)||0)
    const a=6*count+3*(total*i+side)
    for(let j=a;j<a+3;j++){
     const k=b.i[j]
     assert(k<b.vi)
     assert.deepEqual(norm(k),n)
     assert.equal(b.n[4*k+3],M.PLAY_MAT)
     assert.equal(b.c[4*k+3],Math.round(222*(upper?1:.777)))
    }
    // Even at kilometre-scale coordinates the cap and sides join
    // exactly. The seam closes onto the first vertex of the ring.
    assert.deepEqual(pos(b.i[a+(upper?1:2)]),pos(i*2+Number(upper)))
    assert.deepEqual(pos(b.i[a+(upper?2:1)]),pos(((i+1)%count)*2+Number(upper)))
   }
  }
 }
}
// Slender posts retain their shared edges. The two ends of a tapered
// object may independently have a sharp rim or a shared edge.
for(const [r,R,countFlat]of [[.011,.011,0],[.078,.089,0],[.187,.021,1],[.058,.16,1],[.221,.215,2]]){
 const b=new Batch(1)
 b.tube([0,0,0],[0,.1,0],r,R,0x444444,M.METAL,count)
 assert.equal(b.vi,2*(count+1)+2+countFlat*count)
 assert.equal(b.ii,12*count)
 for(let i=0;i<b.ii;i++)assert(b.i[i]<b.vi)
}
console.log('Flat disc normals, seams, shading, optional end caps and tapered posts')
