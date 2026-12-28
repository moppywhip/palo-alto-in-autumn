// Two slow exercises. Follow the soles and the wrist joints through a
// whole sequence. These loops also run for people visible in the mirrors.
import assert from 'node:assert/strict'
import {salute,lunge,pose,transform,Stride} from '../src/pose.js'
import {person,shoulders} from '../src/person.js'
const {abs,hypot}=Math,a=new Float32Array(Stride)
let frames=0,ground=0,stretch=0
for(let k=88;k<94;k++)for(const action of [salute,lunge]){
 const w=shoulders(k)
 assert(person(k,2).ii>5000)
 let high=0,low=2,previous
 for(let i=0;i<600;i++){
  const t=i/60
  pose(a,0,action,t,0,0,0,k,k*.831,0,1.381,w)
  const arms=[]
  for(const j of [0,1]){
   const d=2*j-1,leg=j*6+3,arm=leg+3
   const point=(k,...p)=>transform(a,k,p)
   const foot=point(leg+2,0,.083,.089*d)
   ground=Math.max(ground,abs(foot[0]-(action===salute?.004:.434*d)),abs(foot[1]-.083))
   const hand=point(arm+2,0,.843,d*.194*w)
   arms.push(hand)
   high=Math.max(high,hand[1]);low=Math.min(low,hand[1])
   const wrist=point(arm+1,0,.843,d*.194*w)
   stretch=Math.max(stretch,hypot(...wrist.map((x,m)=>x-hand[m])))
   if(previous)assert(hypot(...hand.map((x,m)=>x-previous[j][m]))<.026)
  }
  if(action===lunge)assert(arms[0][2]<-.045&&arms[1][2]>.045)
  previous=arms
  frames++
 }
 assert(high-low>(action===salute?.691:.085))
}
assert(ground<.00001&&stretch<.00001,[ground,stretch].join(','))
console.log({frames,ground,stretch})
