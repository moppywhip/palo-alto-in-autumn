// Lane markings, paths, turnouts and islands use the same local metre
// grid. Join each change of tangent on the bisector, as in the survey.
import {M,tint} from './palette.js'
import {curbJoint} from './curbJoint.js'
import {ash} from './calAshPlan.js'
import {ring,span} from './willowApproachCraft.js'

export const concrete=0xbfb8ac,red=0xac4c3e
export function lip(q,points,c=concrete,top=.267,width=.159,base=.112){
 const p=ring(q,points),s=width/2,b=q.b,k=top-.017
 const mat=c===red?M.STUCCO:M.CONCRETE
 const bevel=tint(c,1.039),side=tint(c,.913)
 let A=curbJoint(p,0)
 for(let i=2;i<p.length;i+=2){
  const B=curbJoint(p,i)
  const run=(w,y,W,Y,color)=>b.quad(A(w,y),B(w,y),B(W,Y),A(W,Y),color,mat)
  run(s,base,s,k,side)
  run(s,k,s-.013,top,bevel)
  run(s-.013,top,.013-s,top,c)
  run(.013-s,top,-s,k,bevel)
  run(-s,k,-s,base,side)
  if(i===2)b.quad(A(-s,base),A(s,base),A(s,k),A(-s,k),c,mat)
  if(i===p.length-2)b.quad(B(s,base),B(-s,base),B(-s,k),B(s,k),c,mat)
  A=B
 }
}

// The sidewalk and bicycle approaches cut through these runs. Leave
// the raised profile off the crosswalks and their sloped aprons.
const paths=[
 [concrete,[-240.82,366.492,-236.385,366.492,-235.682,366.883,-235.309,367.779,
  -235.449,369.685,-235.879,371.015,-236.587,372.238,-237.97,373.479,
  -239.094,374.068,-240.411,374.453]],
 [red,[-216.635,227.087,-219.747,227.268,-220.881,227.897,-222.059,229.564,-222.583,231.425]],
 [concrete,[-222.669,231.722,-222.669,280.211,-225.409,280.211,-225.706,280.603,
  -225.368,281.127,-224.066,282.783,-223.014,284.868,-222.566,287.024,-222.627,290.711,
  -223.299,292.892,-224.753,294.956,-225.938,295.872,-225.946,296.492]],
 [concrete,[-222.67,298.856,-222.687,366.563,-222.921,368.295]],
 [red,[-223.274,370.513,-224.951,373.477,-227.461,376.484,-230.034,378.681,
  -233.437,380.255,-236.551,381.117,-238.562,381.299]],
 [red,[-240.669,381.371,-244.493,381.306,-245.508,381.397,-245.963,381.951,-247.065,387.018]],
 [concrete,[-247.27,386.984,-260.187,384.428,-271.198,382.701,-280.29,381.794,
  -287.701,381.44,-296.779,381.258,-337.677,381.168,-337.682,376.907,-337.93,376.19,
  -338.43,375.695,-339.42,375.596,-340.651,375.919,-341.915,376.968,-342.661,378.237,
  -342.905,379.697,-342.924,381.686]],
 [concrete,[-342.897,383.573,-342.901,387.138]],
 [concrete,[-350.03,387.212,-350.066,383.523]],
 [red,[-350.083,381.79,-350.089,379.371,-349.724,376.727,-348.706,373.722,
  -346.847,371.06,-344.059,368.815,-341.064,367.56,-337.835,367.168,-296.737,367.217,
  -282.649,367.742,-272.778,368.548,-258.894,370.589,-257.217,371.05,-254.843,372.954,
  -251.958,373.041,-246.768,374.23,-243.316,374.479,-242.407,374.269]],
 [concrete,[-240.976,365.037,-240.976,312.707]],
 [concrete,[-240.973,278.448,-239.608,278.403,-238.752,280.671,-239.77,282.61,
  -240.339,285.369,-240.478,288.021,-240.235,290.83,-239.672,293.541,-238.495,296.487]],
 [concrete,[-238.674,278.067,-238.71,241.593]]
]
function part(b,[points,color],l){
 const f=ash(b)
 lip(f,points,color)
 if(!l)return
 // Shallow tooled joints at longer runs along the bays.
 for(let i=2;i<points.length;i+=2){
  const p=span(f,...points.slice(i-2,i+2))
  const n=Math.floor(p.len/2.711)
  for(let j=1;j<n;j++)p.flat(-p.len/2+j*p.len/n,.269,0,.011,.134,0x77685a,M.CONCRETE)
 }
}
export function addEdging(insert){
 const f=ash(null)
 for(const [c,p] of paths){
  // Bounds use the whole arc so the verge never disappears at a bend.
  const q=[]
  for(let i=0;i<p.length;i+=2)q.push(f.sub(p[i],p[i+1]))
  const x=q.reduce((s,k)=>s+k.x,0)/q.length,z=q.reduce((s,k)=>s+k.z,0)/q.length
  insert(x,z,part,[p,c],.49+Math.max(...q.map(k=>Math.hypot(x-k.x,z-k.z))))
 }
}
