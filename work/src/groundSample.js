// @ts-check
// Offline checks on the actual visible surface below a set of points.
// A pavement, slope and garden can come from three different city tiles.
// Keep the highest upward triangle across all batches with no mesh copies.
/** @import {Batch} from './mesh.js' */
/** @typedef {{x:number,z:number,ceiling:number,height:number,material:number|null}} Probe */
const {min,max,abs,floor}=Math
const step=4
/** @param {number} a */
const bin=a=>floor(a/step)
/** @param {number} i @param {number} j */
const key=(i,j)=>i+j*65536

export class GroundSample {
 /** @type {Map<number, Probe[]>} */
 cells=new Map()
 top=-Infinity
 /** @param {number} x @param {number} z @param {number} [ceiling] @returns {Probe} */
 add(x,z,ceiling=1.1){
  if(!Number.isFinite(x+z+ceiling))throw Error('Invalid ground sample')
  const point={x,z,ceiling,height:-Infinity,material:null},k=key(bin(x),bin(z))
  const points=this.cells.get(k)
  if(points)points.push(point)
  else this.cells.set(k,[point])
  this.top=max(this.top,ceiling)
  return point
 }
 /** Check whether a block can contribute. Over-inclusion is fine.
  * @param {number} x @param {number} z @param {number} radius */
 near(x,z,radius){
  const X=bin(x+radius),Z=bin(z+radius)
  for(let j=bin(z-radius);j<=Z;j++)for(let i=bin(x-radius);i<=X;i++)
   if(this.cells.has(key(i,j)))return true
  return false
 }
 /** @param {Batch} mesh */
 include(mesh){
  const {v,i,n,ii}=mesh
  for(let h=0;h<ii;h+=3){
   const a=i[h]*5,b=i[h+1]*5,c=i[h+2]*5
   if(n[4*i[h]+1]<105||min(v[a+1],v[b+1],v[c+1])>this.top)continue
   const ax=v[a],az=v[a+2],ay=v[a+1]
   const u=v[b]-ax,w=v[b+2]-az,s=v[c]-ax,t=v[c+2]-az,det=u*t-w*s
   if(abs(det)<1e-9)continue
   const left=bin(min(ax,v[b],v[c])),right=bin(max(ax,v[b],v[c]))
   const back=bin(min(az,v[b+2],v[c+2])),front=bin(max(az,v[b+2],v[c+2]))
   for(let j=back;j<=front;j++)for(let k=left;k<=right;k++){
    const points=this.cells.get(key(k,j))
    if(!points)continue
    for(let m=0;m<points.length;m++){
     const point=points[m],x=point.x-ax,z=point.z-az
     const p=(x*t-z*s)/det,q=(z*u-x*w)/det
     if(p<0||q<0||p+q>1)continue
     const y=ay+(v[b+1]-ay)*p+(v[c+1]-ay)*q
     if(y<=point.ceiling&&y>point.height){
      point.height=y
      point.material=n[4*i[h]+3]
     }
    }
   }
  }
 }
}
