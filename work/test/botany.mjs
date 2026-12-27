import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {forms,plant} from '../src/botany.js'
import {sprout} from '../src/forest.js'
const {t}=JSON.parse(readFileSync('geo/world.json'))
const represented=new Set()
let fixed=0,shaped=0
for(let tree of t){
 let spec=plant(tree,.11)
 assert(spec.length===18&&spec.every(Number.isFinite))
 const [x,z,k,v,a,h,r,c,d,sw,u,w,stem,y,A,B,C,D]=spec
 represented.add(k)
 assert(k>=0&&k<forms.length&&v>=0&&v<(k===0?6:3))
 assert(h>0&&d>0&&r>0&&c>0&&stem>0)
 if(sw===2)fixed++
 if(!tree[8])continue
 shaped++
 assert(Math.hypot(u,w)<4.16)
 for(let i=0;i<48;i++){
  let f=i*Math.PI/24
  const radius=1+A*Math.cos(2*f)+B*Math.sin(2*f)+C*Math.cos(3*f)+D*Math.sin(3*f)
  assert(radius>.17&&radius<1.84)
 }
}
assert(fixed>=80&&shaped>14000&&represented.size===forms.length)
let models=0
for(let k of represented)for(let v=0;v<(k===0?6:3);v++)for(let l=0;l<3;l++){
 const b=sprout(k,v,l)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 assert(b.ii>250&&b.ii%3===0)
 assert(b.i.subarray(0,b.ii).every(i=>i>=0&&i<b.vi))
 models++
}
console.log('Verified',models,'models across',forms.length,'habits;',shaped,'fitted crowns and',fixed,'avenue plantings.')
