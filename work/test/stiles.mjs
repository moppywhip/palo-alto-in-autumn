// Classify the finished mesh by its encoded hinges. In the closed pose
// both vertical stiles used to share a strip of metal at exactly z=0.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {swingPair} from '../src/doors.js'
import {suites} from '../src/villageSuitePlan.js'
import {vic,fox} from '../src/plazaTwinPlan.js'
import {hingeW} from '../src/homerCassisPlan.js'
const widths=[1.583,hingeW,2.016,2.075,vic.opening,fox.opening,...suites.filter(s=>!s.hinge).map(s=>s.opening)]
let count=0,min=1,max=-1
for(const w of widths)for(let l=0;l<3;l++)for(let j=0;j<16;j++){
 const b=new Batch(),q=new Frame(b,-406.956,697.501,j*.479)
 swingPair(q,l,null,w,2.247,0x37342a,0xc1c7ba)
 let left=-Infinity,right=Infinity
 for(let i=0;i<b.vi;i++){
  const [x,,z,u,v]=b.v.subarray(i*5,i*5+5)
  if(Math.abs(u)<2048||v<2048)continue
  const local=(x-q.x)*q.u+(z-q.z)*q.v
  if(u<0)left=Math.max(left,local)
  else right=Math.min(right,local)
 }
 assert(left<0&&right>0&&right-left<.006&&right-left>.0049,[w,l,j,left,right].join(' '))
 min=Math.min(min,right-left);max=Math.max(max,right-left);count++
}
console.log({count,min,max})
