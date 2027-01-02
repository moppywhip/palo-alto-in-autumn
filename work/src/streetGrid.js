// @ts-check
/** @import {PlanPoint} from '../types/geometry.js' */
// Keep the original .75 m lattice. Pack the columns east of Middlefield
// only where there are walkable streets. Leave the creek IDs unchanged.
// Indices on either side of a change of width have the same world axes.
import {town,seneca,bryant,lowell,evergreen,westOfBryant,oxford,california,southLimit,southernEnds} from './oldPaloAltoBounds.js'

export const step=.75
/** @param {number} x */
export const ix=x=>(x-town[0])/step
/** @param {number} z */
export const iz=z=>(z-town[1])/step
export const streetSize=[Math.ceil(ix(town[2]))+1,Math.ceil(iz(town[3]))+1]
export const reverse=[1,0,3,2,7,6,5,4]
/** @param {number} up @param {number} down */
const offsets=(up,down)=>[1,-1,down,-up,down+1,down-1,1-up,-up-1]

/**
 * @typedef {object} StreetBand
 * @property {number} left
 * @property {number} right
 * @property {number} width
 * @property {number} rows
 * @property {number} start
 * @property {number} end
 * @property {number} top
 * @property {number[]} steps
 * @property {number[]} [first] Offsets crossing the north boundary.
 * @property {number[]} [last] Offsets crossing the south boundary.
 */
class StreetGrid{
 /** @param {boolean} extended @param {boolean} [east] */
 constructor(extended,east=false){
  const [width,height]=streetSize
  /** @type {StreetBand[]} */
  this.bands=[]
  this.count=0
  this.height=0
  /** @param {number} left @param {number} right @param {number} bottom */
  const append=(left,right,bottom)=>{
   const width=right-left,rows=bottom-this.height,start=this.count
   const end=start+rows*width
   const band={left,right,width,rows,start,end,top:this.height,steps:offsets(width,width)}
   this.count=end
   this.height=bottom
   this.bands.push(band)
  }
  this.east=east
  this.maxX=east?seneca[2]:town[2]
  if(east){
   append(0,width,Math.floor(iz(seneca[1])))
   append(0,Math.ceil(ix(this.maxX))+1,Math.ceil(iz(seneca[3]))+1)
  }
  append(0,width,height)
  if(extended){
   const right=Math.ceil(ix(bryant[2]))+1
   append(Math.floor(ix(evergreen[0])),width,Math.ceil(iz(lowell[3]))+1)
   append(Math.floor(ix(evergreen[0])),right,Math.floor(iz(oxford[1])))
   append(Math.floor(ix(oxford[0])),right,Math.floor(iz(california[1])))
   append(Math.floor(ix(california[0])),right,Math.ceil(iz(bryant[3]))+1)
   append(Math.floor(ix(southernEnds[0][0])),Math.ceil(ix(southernEnds[southernEnds.length-1][2]))+1,Math.ceil(iz(southLimit))+1)
  }
  // The origin stays on the original town corner. Amherst and Dartmouth
  // are left of it, but their packed indices still start at zero.
  this.minX=town[0]+step*Math.min(...this.bands.map(b=>b.left))
  this.extended=extended
  // For the same x, the stride at a join is the previous row's width
  // plus the change in its left-hand origin. Both diagonals use it too.
  for(let i=1;i<this.bands.length;i++){
   const a=this.bands[i-1],b=this.bands[i],stride=a.right-b.left
   a.last=offsets(a.width,stride)
   b.first=offsets(stride,b.width)
  }
 }
 /** @param {number} j */
 row(j){
  const b=this.bands
  for(let i=1;i<b.length;i++)if(j<b[i].top)return b[i-1]
  return b[b.length-1]
 }
 /** @param {number} n */
 region(n){
  const b=this.bands
  for(let i=0;i<b.length;i++)if(n<b[i].end)return b[i]
  throw new RangeError('Invalid street cell '+n)
 }
 /** @param {number} i @param {number} j */
 index(i,j){
  if(j<0||j>=this.height)return -1
  const r=this.row(j)
  return i<r.left||i>=r.right?-1:r.start+(j-r.top)*r.width+i-r.left
 }
 /** @param {number} n @returns {PlanPoint} */
 point(n){
  const r=this.region(n),k=n-r.start
  return [town[0]+(r.left+k%r.width)*step,town[1]+(r.top+Math.floor(k/r.width))*step]
 }
 /** @param {number} n */
 directions(n){
  const r=this.region(n)
  if(r.first&&n<r.start+r.width)return r.first
  if(r.last&&n>=r.end-r.width)return r.last
  return r.steps
 }
 // The search looks at all eight neighbors. Leave a blocked one-cell
 // border around the outline, including the short edges at every join.
 /** @param {Uint8Array} map */
 border(map){
  const bands=this.bands
  for(let i=0;i<bands.length;i++){
   const r=bands[i]
   for(let j=r.start;j<r.end;j+=r.width)map[j]=map[j+r.width-1]=0
   /** @param {number} start @param {StreetBand|undefined} other */
   const cap=(start,other)=>{
    if(!other){map.fill(0,start,start+r.width);return}
    if(other.left>r.left)map.fill(0,start,start+other.left-r.left+1)
    if(other.right<r.right)map.fill(0,start+other.right-r.left-1,start+r.width)
   }
   cap(r.start,bands[i-1])
   cap(r.end-r.width,bands[i+1])
   // The Stanford side is a separate terrain with its own routing.
   // Mask the angled sections beside El Camino, Stanford Avenue and
   // Amherst in lattice space, including the negative columns.
   if(this.extended&&r.top<iz(bryant[3])){
    const end=Math.min(r.top+r.rows,Math.ceil(iz(bryant[3])))
    for(let j=Math.max(r.top,Math.ceil(iz(1082)));j<end;j++){
     const start=r.start+(j-r.top)*r.width
     const left=Math.min(-584,westOfBryant(town[1]+step*j))
     map.fill(0,start,start+Math.max(0,Math.floor(ix(left))-r.left+1))
    }
   }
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
const senecaGrid=new StreetGrid(true,true)
/** @param {{oldPaloAlto?:unknown,seneca?:unknown} | null} [data] */
export const streetGrid=data=>data?.oldPaloAlto?(data.seneca?senecaGrid:southGrid):townGrid
