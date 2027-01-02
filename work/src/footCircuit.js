// @ts-check
import {hypot,min,mix} from './palette.js'

/** @param {number[]} a @param {number[]} b */
const dist=([x,z],[X,Z])=>hypot(X-x,Z-z)
/** @param {number[]} a @param {number[]} b @param {number} f */
const between=([x,z],[X,Z],f)=>[mix(x,X,f),mix(z,Z,f)]
// Cut only the corners, retaining long straight runs. Measure the curved
// trace again before resampling at uniform distances for foot timing.
/** @param {number[][]} points @param {number} radius */
function roundCorners(points,radius){
 const out=[]
 for(const [i,p]of points.entries()){
  const prev=points[(i+points.length-1)%points.length],next=points[(i+1)%points.length]
  out.push(between(p,prev,min(.36,radius/dist(p,prev))),between(p,next,min(.36,radius/dist(p,next))))
 }
 return out
}
/** @param {number[][]} points @param {(u:number,v:number)=>number[]} place */
export function footCircuit(points,place){
 const path=roundCorners(roundCorners(points,1.442),.633)
 path.push(path[0])
 const lengths=[0]
 for(let i=1;i<path.length;i++)lengths.push(lengths[lengths.length-1]+dist(path[i-1],path[i]))
 const span=lengths[lengths.length-1],count=Math.ceil(span/.196)
 // The walkers interpolate chords. Equal distances along the original
 // path can produce a short stride where a sample straddles a tight bend.
 // Redistribute just those loops before setting the animation clock.
 const gaps=new Float64Array(count).fill(span/count)
 const samples=Array.from({length:count},()=>[0,0])
 let length=span
 for(let pass=0;pass<12;pass++){
  let j=1,d=0
  for(let i=0;i<count;i++){
   while(lengths[j]<d)j++
   const f=(d-lengths[j-1])/(lengths[j]-lengths[j-1])
   const a=path[j-1],b=path[j]
   samples[i][0]=mix(a[0],b[0],f)
   samples[i][1]=mix(a[1],b[1],f)
   d+=gaps[i]
  }
  const pitch=length/count
  let worst=0,corrected=0,total=0
  for(let i=0;i<count;i++){
   const chord=dist(samples[i],samples[(i+1)%count])
   if(!(chord>1e-6))throw Error("Repeated point on walking circuit")
   total+=chord
   worst=Math.max(worst,Math.abs(chord/pitch-1))
   gaps[i]*=pitch/chord
   corrected+=gaps[i]
  }
  // Straight segments initially cannot exceed the pitch. A correction
  // can overshoot on the next bend, so converge to submillimetre steps
  // once we have started redistributing the spacing.
  if(worst<(pass?.001:.032)||pass===11)break
  for(let i=0;i<count;i++)gaps[i]*=span/corrected
  length=total
 }
 const xyz=[]
 for(const [u,v] of samples){
  const [x,y,z]=place(u,v)
  xyz.push(x*1000,y*1000,z*1000)
 }
 return {length,xyz}
}
