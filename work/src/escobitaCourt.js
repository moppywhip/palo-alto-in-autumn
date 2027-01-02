// @ts-check
// The lane shared by 1508 and 1530 Escobita has one curb cut. The blue
// house provides the driveway up to the offset garage and service wing.
/** @import {Detail,Outline} from '../types/geometry.js' */
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Random} from './palette.js' */
/** @import {HomePlan,PorchDetail} from '../types/homes.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'
import {doorLight,wood,cottage,facing} from './porchFrame.js'
import {downspout,sconce} from './woodwork.js'
import {bush,tuft,gardenTree} from './garden.js'
import {carriageDoor} from './carriageDoor.js'
import {registerYard} from './stoops.js'

const plaster=0xb59a82,trim=0x675446,glass=0x809093,paint=0xe2dfcf,slate=0x68584c
const step=.428,door=-1.797,stone=0xac947c
const wall={color:plaster,side:M.STUCCO,shingles:slate,trim,sill:trim,foundation:0x84735e,
 noVents:true,glass}

/** @satisfies {Record<number,HomePlan>} */
export const escobitaCourt={
 49897:{...wall,inset:[door-.966,door+.966,.947],base:step,ceiling:2.877,
  step:[door,1.601,2,.356],landing:.388,walkable:true,stepBase:.145,treads:stone,deck:stone,
  walk:stone,curved:true,sideLights:{1:false,6:false},fenceGaps:[1,2],detail:front}
}

/** @param {Frame} f @param {Detail} l */
function upper(f,l){
 // This hip stops short of the driveway wall. The window sits high
 // above the break in the lower roof, between 4.61 and 5.83 m.
 const q=f.sub(-.63,-3.555,-.006)
 q.front(0,5.151,.01,6.514,.922,0xa68772,M.CLAP)
 sash(q,1.24,5.112,.056,3.312,.696,4,paint,l,1,glass)
 wood(q,1.243,5.584,.098,3.635,.097,.284,trim)
 wood(q,0,5.652,.05,6.682,.126,.221,trim)
 if(l)for(let i=0;i<14;i++)
  wood(q,-3.119+.21*i,5.113,.024,.032,.904,.07,0x927761)
 const side=f.sub(2.834,-6.37,-pi/2-.006)
 sash(side,-1.577,4.781,.035,.783,1.346,1,trim,l,2,glass)
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function garden(f,l,r){
 const path=f.sub(door,0)
 path.box(0,step*.5,.226,1.713,step+.014,.488,stone,M.STONE)
 path.box(0,.106,4.646,1.399,.078,6.944,0xb8a591,M.CONCRETE)
 if(!l)return
 f.flat(-3.561,.118,3.865,16.607,7.943,0x805b3e,M.SOIL)
 // Narrow joint lines in the continuous concrete path.
 for(let i=0;i<6;i++){
  const z=1.529+i*1.164
  path.flat(0,.149,z,1.392,.015,0x776151,M.CONCRETE)
 }
 for(const s of [-1,1]){
  const max=s<0?9.637:6.28
  for(let j=0;j<11;j++){
   const x=door+s*(1.458+j*.099*max)
   bush(f,x,.122,6.954+r.b(-.18,.208),.653,r.b(.505,.903),j%2?0x59643d:0x4b6339,r,l)
   if(l===2)tuft(f,x+.254,.121,6.137+r.b(-.241,.24),.392,.321,0xa88f5d,r)
  }
 }
 // A pair of small deciduous trees frame the path behind the clipped hedge.
 gardenTree(f,2.031,4.128,4.452,2.081,0xbe7144,723,l,0,true)
 gardenTree(f,-6.789,4.195,4.041,1.995,0xa46538,724,l,0,true)
 for(let i=0;i<8;i++)
  bush(f,-.082+i*.568,.126,.741,.656,r.b(1.199,1.578),i%2?0x334936:0x485b3a,r,l)
 for(let i=0;i<10;i++)
  bush(f,-3.733-i*.668,.136,r.b(-.011,1.8),.822,r.b(.651,1.384),i%2?0x4e5f33:0x6a733e,r,l)
 for(const s of [-1,1])
  for(let i=0;i<4;i++)bush(path,s*1.32,.125,1.235+i*1.166,.469,r.b(.392,.748),0x67733f,r,l)
}

/** @type {PorchDetail} */
function front(frame,o,l,nav,r){
 if(nav){
  const {f}=frame
  registerYard(nav,f,[door-.699,1.21,door+.699,8.118],()=>.145)
  for(const [x,z] of [[2.031,4.128],[-6.789,4.195]])nav.post(f,x,z,.104)
  return
 }
 if(!('rear' in frame))return
 const {f,rear}=frame
 doorLight(rear,door,step,0x563b2e,trim,l,3)
 sash(f,1.585,1.752,.034,2.871,1.398,3,paint,l,2,glass)
 const wing=f.sub(-7.452,-6.028)
 sash(wing,0,1.811,.049,2.244,1.378,3,paint,l,2,glass)
 const lane=f.sub(4.115,-7.618,-pi/2)
 for(const [x,w,n] of [[-5.623,2.568,3],[-1.882,1.064,1],[4.966,1.952,2]]){
  sash(lane,x,1.763,.044,w,1.423,n,paint,l,2,glass)
 }
 upper(f,l)
 wood(f,-.988,2.893,.121,6.246,.124,.266,trim)
 if(l){
  sconce(f,-.625,2.118,.102,l)
  downspout(f,3.941,.081,2.86,trim,l)
  for(let i=-1;i<=1;i++)wood(f,door+i*.806,2.758,.187,.122,.168,.677,tint(trim,.901))
 }
 garden(f,l,r)
}

export const pairedGarage={
 id:49901,
 /** @param {Batch} b @param {unknown[]} row @param {Detail} l */
 draw(b,row,l){
  cottage(b,row,{...wall,base:.202,ceiling:2.687,sideLights:{0:false,2:false,3:false,4:false,5:false}},l)
  // Only edge 3 is reachable from Escobita. Edge 1 is 71 cm
  // further forward and barely a metre behind the back of the house.
  const f=facing(b,row,3),wing=facing(b,row,1)
  carriageDoor(f,l,4.996,0xb2a486,7)
  f.flat(-.759,.137,1.073,3.611,2.182,0xbcb2a3,M.CONCRETE)
  sash(wing,-.897,1.923,.027,2.225,.532,3,trim,l,1,glass)
  if(l){
   sconce(f,-2.721,2.074,.097,l)
   wood(f,0,2.586,.066,5.284,.096,.269,trim)
   downspout(wing,2.784,.087,2.606,trim,l)
  }
 },
 /** @param {Obstacles} nav @param {{4:Outline}} row */
 walls(nav,row){nav.poly(row[4],.176)}
}
