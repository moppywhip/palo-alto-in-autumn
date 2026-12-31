// Keep the original .75 m lattice and all the old ground-level cell IDs.
// Below Churchill, store just the columns that reach the next cross street.
// Indices on either side of a change of width have the same world axes.
import {town,bryant,oxford,california,southLimit,southernEnds} from './oldPaloAltoBounds.js'

export const step=.75
export const ix=x=>(x-town[0])/step,iz=z=>(z-town[1])/step
export const streetSize=[Math.ceil(ix(town[2]))+1,Math.ceil(iz(town[3]))+1]
export const reverse=[1,0,3,2,7,6,5,4]
const offsets=(up,down)=>[1,-1,down,-up,down+1,down-1,1-up,-up-1]

class StreetGrid{
 constructor(extended){
  const [width,height]=streetSize
  this.bands=[]
  this.count=0
  this.height=0
  const append=(left,right,bottom)=>{
   const width=right-left,rows=bottom-this.height,start=this.count
   const band={left,right,width,rows,start,top:this.height,steps:offsets(width,width)}
   this.count+=rows*width
   this.height=bottom
   band.end=this.count
   this.bands.push(band)
  }
  append(0,width,height)
  if(extended){
   const right=Math.ceil(ix(bryant[2]))+1
   append(Math.floor(ix(bryant[0])),right,Math.floor(iz(oxford[1])))
   append(Math.floor(ix(oxford[0])),right,Math.floor(iz(california[1])))
   append(Math.floor(ix(california[0])),right,Math.ceil(iz(bryant[3]))+1)
   append(Math.floor(ix(southernEnds[0][0])),Math.ceil(ix(southernEnds.at(-1)[2]))+1,Math.ceil(iz(southLimit))+1)
  }
  this.extended=extended
  // For the same x, the stride at a join is the previous row's width
  // plus the change in its left-hand origin. Both diagonals use it too.
  for(let i=1;i<this.bands.length;i++){
   const a=this.bands[i-1],b=this.bands[i],stride=a.right-b.left
   a.last=offsets(a.width,stride)
   b.first=offsets(stride,b.width)
  }
 }
 row(j){
  const b=this.bands
  for(let i=1;i<b.length;i++)if(j<b[i].top)return b[i-1]
  return b[b.length-1]
 }
 region(n){
  const b=this.bands
  for(let i=0;i<b.length;i++)if(n<b[i].end)return b[i]
 }
 index(i,j){
  if(j<0||j>=this.height)return -1
  const r=this.row(j)
  return i<r.left||i>=r.right?-1:r.start+(j-r.top)*r.width+i-r.left
 }
 point(n){
  const r=this.region(n),k=n-r.start
  return [town[0]+(r.left+k%r.width)*step,town[1]+(r.top+Math.floor(k/r.width))*step]
 }
 directions(n){
  const r=this.region(n)
  if(r.first&&n<r.start+r.width)return r.first
  if(r.last&&n>=r.end-r.width)return r.last
  return r.steps
 }
 // The search looks at all eight neighbors. Leave a blocked one-cell
 // border around the outline, including the short edges at every join.
 border(map){
  const bands=this.bands
  for(let i=0;i<bands.length;i++){
   const r=bands[i]
   for(let j=r.start;j<r.end;j+=r.width)map[j]=map[j+r.width-1]=0
   const cap=(start,other)=>{
    if(!other){map.fill(0,start,start+r.width);return}
    if(other.left>r.left)map.fill(0,start,start+other.left-r.left+1)
    if(other.right<r.right)map.fill(0,start+other.right-r.left-1,start+r.width)
   }
   cap(r.start,bands[i-1])
   cap(r.end-r.width,bands[i+1])
   if(this.extended&&i===bands.length-1){
    // Never route across the gap between the platform and Grant, or
    // continue from a shorter frontage into an adjacent road. Leave
    // one blocked cell at both sides and the bottom of every section.
    const north=bands[i-1]
    const spans=southernEnds.map(([x,z,X,Z])=>[
     Math.floor(ix(x))+1-r.left,Math.ceil(ix(X))-r.left,Math.floor(iz(z)),Math.ceil(iz(Z))
    ])
    for(let j=r.top-1;j<this.height;j++){
     const start=j===r.top-1?north.end-north.width+r.left-north.left:r.start+(j-r.top)*r.width
     let written=0
     for(const [lo,hi,top,bottom] of spans){
      if(j<top||j>=bottom)continue
      map.fill(0,start+written,start+lo)
      written=hi
     }
     map.fill(0,start+written,start+r.width)
    }
   }
  }
 }
}

export const townGrid=new StreetGrid(false)
const southGrid=new StreetGrid(true)
export const streetGrid=data=>data?.oldPaloAlto?southGrid:townGrid
