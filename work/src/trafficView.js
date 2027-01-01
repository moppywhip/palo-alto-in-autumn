// @ts-check
// A lane is parameterised by distance along the road, including bends
// and both halves of a loop. The lookup only rejects distant draw calls.
// Movement, stop lines and queues still use the full fleet.
export const blockLength=32,drawRadius=213

/** @param {{len:number,point:(s:number)=>number[]}} lane */
export function laneSamples(lane){
 const n=Math.floor(lane.len/blockLength)+1
 const points=new Float32Array(2*n)
 for(let i=0;i<n;i++){
  const t=Math.min(lane.len,(i+.5)*blockLength)
  const [x,z]=lane.point(t)
  points[2*i]=x
  points[2*i+1]=z
 }
 return points
}

// At most 16 m along the curve plus a generous allowance for both
// lateral offsets on a divided road. The survey test checks every lane.
export const margin=48
/** @param {Float32Array} samples @param {number} t @param {number} x @param {number} z */
export function beyondView(samples,t,x,z){
 const k=Math.floor(t/blockLength)*2
 return Math.abs(samples[k]-x)>drawRadius+margin||Math.abs(samples[k+1]-z)>drawRadius+margin
}
