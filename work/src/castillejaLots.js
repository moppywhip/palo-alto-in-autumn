// @ts-check
// West of Castilleja, between Manzanita and Miramonte. Local x increases
// toward Manzanita. z = 0 is close to the west gutter. A vehicle gate can
// be several metres from both the garage sill and the back of the walk.
/** @import {Batch} from './mesh.js' */
/** @import {Outline,Detail,Material,Placement} from '../types/geometry.js' */
/** @import {Drive,DriveSite} from '../types/approaches.js' */
/** @import {HomeTree} from '../types/homes.js' */
/** @import {Survey} from './escobitaDrives.js' */
/** @import {Obstacles} from './obstacles.js' */
import {Frame} from './mesh.js'
import {M,pi,tint} from './palette.js'
import {connection} from './aprons.js'
import {ring} from './willowApproachCraft.js'
import {registerYard} from './stoops.js'
import {clearUnderstory} from './sitePlants.js'

/** @typedef {Obstacles & {drives?:DriveSite[]}} Yard */
/** @typedef {{t?:HomeTree[],shrub?:number[]}} Street */
/** @template {Batch|null} B @param {B} batch */
export const castilleja=batch=>new Frame(batch,-327.51,1550,-pi/2)

/** @param {{id:number,plan:Outline,eave:number,peak:number,
 * draw:(f:Frame,l:Detail)=>void, yard?:(f:Frame<null>,nav:Yard)=>void,
 * plant?:(data:Street)=>void,radius?:number}} lot */
export function parcel({id,plan,eave,peak,draw,yard,plant,radius=23}){
 return {
  id,radius,
  /** @param {Street} data @param {Survey} row */
  prepare(data,row){
   row[2]=eave
   row[3]=peak-eave
   row[4]=ring(castilleja(null),plan)
   row[5]=0
   row[6]=.1-plan[1]
   row[7]=[0]
   row[9]=row[10]=null
   delete row[11]
   plant?.(data)
  },
  /** @param {Batch} b @param {unknown} _row @param {Detail} l */
  draw(b,_row,l){draw(castilleja(b),l)},
  /** @param {Yard} nav */
  walls(nav){
   const f=castilleja(null)
   nav.poly(ring(f,plan),.043)
   yard?.(f,nav)
  }
 }
}

// Treat the moving part of a closed gate as a thin barrier between the
// piers. A solid footprint here would count the gate as a building.
/** @param {Placement} f @param {Yard} nav @param {number} x
 * @param {number} z @param {number} half @param {number} thickness */
export function closedGate(f,nav,x,z,half,thickness){
 const [a,,b]=f.p(x-half,0,z),[c,,d]=f.p(x+half,0,z)
 nav.wall(a,b,c,d,thickness)
}

// The ground survey captures the crowns over these small gardens. Clear
// only the low clusters behind this sidewalk so they do not come through
// the new stairs, gates or driveways.
/** @param {Street} data */
export function replaceGardens(data){
 clearUnderstory(data,(X,Z)=>{
  const x=1550-Z,z=X+327.51
  return x> -40.064&&x<56.94&&z< -3.196&&z>Math.max(-24,-22.91+.0793*x)
 })
}

// Use the edges directly, not a rotated rectangle with a square end. At
// the gabled garage the driveway narrows AND moves toward the garden wall.
/** @param {number} id @param {number} x @param {number} sill
 * @param {number} rear @param {number} X @param {number} front
 * @param {number} knee @param {number} color @param {Material} [material] */
export function driveway(id,x,sill,rear,X,front,knee,color,material=M.CONCRETE){
 const curb=.1+.0004*X
 const ds=curb-sill
 /** @satisfies {Drive} */
 const drive=[X-x,0,front,[ds,ds-3.31,0,ds-3.004]]
 const surface=.134
 const end=()=>curb-(connection(drive)??3.004)
 /** @param {number} z */
 const section=z=>{
  const t=Math.min(1,(z-sill)/(knee-sill))
  return {x:x+(X-x)*t,w:rear+(front-rear)*t}
 }
 return {
  /** @param {Frame<null>} f @param {Yard} nav */
  walls(f,nav){
   nav.drives?.push({id,f:f.sub(x,sill),drive,ds,apronDepth:0,keepClear:true})
   registerYard(nav,f,[Math.min(x-rear/2,X-front/2),sill,Math.max(x+rear/2,X+front/2),curb],
    (s,d)=>{
     const lane=section(d)
     return d<=end()&&Math.abs(s-lane.x)<=lane.w/2?surface:null
    })
  },
  /** @param {Frame} f @param {Detail} l */
  draw(f,l){
   const z=end()
   f.b.quad(f.p(X-front/2,surface,knee),f.p(X+front/2,surface,knee),
    f.p(x+rear/2,surface,sill),f.p(x-rear/2,surface,sill),color,material)
   f.flat(X,surface,(knee+z)/2,front,z-knee,color,material)
   if(!l)return
   const n=Math.max(2,Math.round((-3.221-sill)/2.118))
   for(let i=1;i<n;i++){
    const d=sill+(-3.221-sill)*i/n,q=section(d)
    f.flat(q.x,surface+.004,d,q.w-.015,.015,tint(color,.711),material)
   }
   if(l===2)for(const sign of [-1,1]){
    const r=x+sign*(rear/2-.087),t=X+sign*(front/2-.087)
    f.b.quad(f.p(t-.009,.138,knee),f.p(t+.009,.138,knee),f.p(r+.009,.138,sill),
     f.p(r-.009,.138,sill),tint(color,.789),material)
    f.flat(t,.138,(knee-3.21)/2,.018,-3.21-knee,tint(color,.789),material)
   }
  }
 }
}

/** @typedef {[back:number,front:number,y:number,width:number]} Landing */
// Behind the curb, the steps double as the ground model. Use one run per
// turn so a flared landing can be wider than the walk in front of it.
/** @param {number} x @param {Landing[]} runs @param {number} color
 * @param {Material} [material] */
export function steps(x,runs,color,material=M.BRICKWALK){
 return {
  /** @param {Frame<null>} f @param {Yard} nav */
  walls(f,nav){
   for(const [back,front,y,w]of runs)
    registerYard(nav,f,[x-w/2,back,x+w/2,front],()=>y)
  },
  /** @param {Frame} f @param {Detail} l */
  draw(f,l){
   for(const [back,front,y,w]of runs){
    const c=y<.18?tint(color,.927):color
    f.box(x,(y+.065)/2,(front+back)/2,w,y-.065,front-back,c,material,29)
    if(y>.18&&l)
     f.box(x,y-.026,front+.009,w+.024,.059,.062,tint(color,1.132),material,31)
   }
  }
 }
}
