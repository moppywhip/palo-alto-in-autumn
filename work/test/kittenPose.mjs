// Recreate the packed joint inputs used by kittenMotion in autumn.metal.
// Test world-sized positions and oblique yaw, including the 127/0 seam.
// A rounded UV or a changed pivot can detach a moving iris or tail ring.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {forms} from '../src/calAshPaws.js'
import {kitten} from '../src/calAshKittens.js'
import {register} from '../src/kittenPose.js'

const tau=Math.PI*2
let samples=0,peak=0
function nearest(delta,step){
 assert(Math.abs(delta)<step*.50001+1e-9,'detached kitten vertex '+delta)
 peak=Math.max(peak,Math.abs(delta))
}
for(const [i,pose] of Object.keys(forms).entries()){
 const byLevel=[]
 for(const l of [1,2]){
  const b=new Batch(),joints=new Map()
  const q=new Frame(b,-638.251,2537.925,(i-2)*.973,.196),id=i===6?31:i*3
  let end=0
  kitten(q,l,{id,pose,coat:'ginger',yaw:.387-i*.159,pitch:.142,roll:-.112,scale:.929},(batch,g)=>{
   const {part,first,last,forward,fraction,pivot,asleep}=g
   assert.equal(batch,b)
   assert.equal(first,end)
   assert(last>first)
   end=last
   register(b,g)
   const tail=part===4,anchor=tail?pivot:g.head
   const step=tail?1/1024:1/4096
   if(!joints.has(part))joints.set(part,anchor)
   for(let i=first;i<last;i++){
    const n=i*5,[x,y,z,u,t]=b.v.subarray(n,n+5),v=-t
    if(!part){assert(v<8388608);continue}
    assert(Number.isInteger(v)&&Number.isInteger(u)&&v>=8388608)
    assert.equal(v&7,part)
    assert.equal((v>>3)&31,id)
    assert.equal(!!(u&8388608),asleep)
    nearest(x-((u&2047)-1024)*step-anchor[0],step)
    nearest(z-(((u>>11)&2047)-1024)*step-anchor[2],step)
    if(tail){
     nearest(((v>>8)&32767)/32767-fraction,1/32767)
    }else{
     const a=(((u>>16)&64)|((v>>17)&63))*tau/128
     const error=a-Math.atan2(forward[2],forward[0])
     assert(Math.abs(Math.atan2(Math.sin(error),Math.cos(error)))<=tau/256+1e-9)
     if(part!==1)nearest(y-(((v>>8)&511)-256)/2048-pivot[1],1/2048)
    }
    samples++
   }
  })
  assert.equal(end,b.vi)
  assert(joints.size>=5)
  byLevel.push(joints)
 }
 assert.deepEqual(byLevel[0],byLevel[1])
}
console.log('Kitten joints',{samples,peak})
