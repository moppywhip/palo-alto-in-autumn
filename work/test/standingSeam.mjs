import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {standingGable,standingHip} from '../src/standingSeam.js'

// A folded seam runs just above the metal sheet. It must stay within
// the same ridge and eave line at every zoom, including on a short hip.
for(const shape of ['gable','pyramid','hip','flared']){
 const w=shape==='pyramid'?5:8,d=5,eave=3,rise=2
 let low
 for(const l of [0,1,2]){
  const b=new Batch(),f=new Frame(b)
  const colors=[0x706760,0xeddcb1]
  if(shape==='gable')standingGable(f,l,w,d,eave,eave+rise,...colors)
  else standingHip(f,l,[-w/2,-d,w/2,0,eave,eave+rise],...colors,.443,true,shape==='flared')
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  let top=0
  for(let i=0;i<b.vi;i++){
   const [x,y,z]=b.v.subarray(i*5,i*5+3)
   const t=shape==='gable'?1-Math.abs(x)/(w/2):Math.min(w/2-Math.abs(x),-z,d+z)/(d/2)
   const knee=.412/(d/2)
   const h=shape==='flared'?(t<=knee?t*.41:knee*.41+(1-knee*.41)*(t-knee)/(1-knee)):t
   assert(Math.abs(y-eave-h*rise)<.251,shape+' off pitch at '+[x,y,z])
   top=Math.max(top,y)
  }
  assert(Math.abs(top-eave-rise)<.066)
  if(l===0)low=b.ii
  else if(l===2)assert(b.ii>low)
 }
}
console.log('Gable, square, clipped and flared standing seams passed at three distances')
