// @ts-check
import {pose,walk,Capacity,Stride} from './pose.js'

// Only independent pedestrians use the parallel path. Steering, greetings,
// leashes, seats and the player still interact inside the main scene.
// Keep doubles up to the same Float32 joint writes as the serial solver.
export const walkFields=11
export class WalkBatch{
 count=0
 data=new Float64Array(Capacity*walkFields)
 /** @param {number} row @param {number} time @param {number} cycle
  * @param {number} run @param {number} distance @param {number} id
  * @param {number} phase @param {number} speed @param {number} length
  * @param {number} width @param {number} model */
 record(row,time,cycle,run,distance,id,phase,speed,length,width,model){
  const a=this.data,i=this.count++*walkFields
  a[i]=row;a[i+1]=time;a[i+2]=cycle;a[i+3]=run;a[i+4]=distance
  a[i+5]=id;a[i+6]=phase;a[i+7]=speed;a[i+8]=length;a[i+9]=width;a[i+10]=model
 }
 // On first sight or a time jump the previous pose must match this
 // frame. Use the same negative row encoding as the distant-pose mixer.
 /** @param {number} row */
 resetHistory(row){
  const i=(this.count-1)*walkFields
  if(i<0||this.data[i]!==row)return false
  this.data[i]=-row-1
  return true
 }
}

/** @param {Float64Array} a @param {Float32Array} out @param {number} count */
export function solveWalks(a,out,count){
 for(let i=0,k=0;i<count;i++,k+=walkFields)
  pose(out,i*Stride,walk,a[k+1],a[k+2],a[k+3],a[k+4],a[k+5],a[k+6],a[k+7],
   a[k+8],a[k+9],null,null,null,null,a[k+10])
}
