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
 const length=lengths[lengths.length-1],count=Math.ceil(length/.196),xyz=[]
 let j=1
 for(let i=0;i<count;i++){
  const d=i*length/count
  while(lengths[j]<d)j++
  const [u,v]=between(path[j-1],path[j],(d-lengths[j-1])/(lengths[j]-lengths[j-1]))
  const [x,y,z]=place(u,v)
  xyz.push(x*1000,y*1000,z*1000)
 }
 return {length,xyz}
}
