// @ts-check
/** @import {Detail,Outline} from '../types/geometry.js' */
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
// The detached garage behind the balcony house opens to Churchill,
// where a paired iron gate is set well back between two tall hedges.
import {M,pi} from './palette.js'
import {gable} from './house.js'
import {garage} from './bryantNeighborsTrim.js'
import {facing} from './porchFrame.js'
import {clipped} from './lincolnDetails.js'
import {registerYard} from './stoops.js'
import {sconce} from './woodwork.js'

const stucco=0xefe5ca,white=0xfaf2dc,iron=0x393632
const mid=.713,width=4.234,curb=17.42,gate=9.536,front=13.918
const id=50952
const borders=[[-1.934,.513,-1.934,front-.241,2.818,1.011],
 [3.36,.512,3.36,front-.241,2.951,1.103]]

/** @param {Frame} q @param {Detail} l */
function wroughtIron(q,l){
 const count=l===2?26:l?18:12
 const w=width-.126
 /** @param {number} x */
 const crown=x=>1.609+.493*(1-(2*x/w)**2)
 for(let j=0;j<=count;j++){
  const x=(j/count-.5)*w,y=crown(x)
  if(j<count){
   const u=x+w/count,h=crown(u)
   q.beam([x,y,0],[u,h,0],.044,.044,iron,M.METAL)
   if(l)q.beam([x,y-.159,0],[u,h-.159,0],.022,.025,iron,M.METAL)
  }
  const t=j===0||j===count||j===count/2?.056:.019
  q.box(x,.135+y/2,0,t,y-.186,t,iron,M.METAL)
  if(l===2)q.ball(x,y+.062,0,.026,iron,M.IRON,.042)
 }
 for(const y of [.238,.437])q.box(0,y,0,w,.041,.054,iron,M.METAL)
 if(l===2)for(const s of [-1,1]){
  for(const x of [.32,1.07]){
   q.ring(s*x,.671,.029,.242,.221,.021,iron,M.METAL,18,0,pi*2)
   q.ring(s*x,.711,.054,.139,.143,.021,iron,M.METAL,16,0,pi*2)
   q.beam([s*x,.872,.024],[0,1.288,.024],.021,.033,iron,M.METAL)
  }
 }
}

export const churchillGarage={
 id,
 /** @param {Batch} b @param {unknown[]} row @param {Detail} l */
 draw(b,row,l){
  const f=facing(b,row,2)
  f.box(0,1.441,-3.427,3.816,2.784,6.864,stucco,M.STUCCO)
  gable(f.sub(0,-3.427),3.816,6.864,2.844,.817,0x85857f,stucco,white,l,M.ROOF,0,M.STUCCO,.258)
  garage(f.sub(0,.017),l,3.173,2.223,0xe4dac0,white,5)
  f.box(0,2.668,.044,3.845,.177,.198,white,M.PLANK)
  if(l)sconce(f,0,2.563,.147,l)
  f.flat(mid,.133,front/2,width,front,0xd0be9c,M.CONCRETE)
  if(l===2)for(let j=1;j<=6;j++)f.flat(mid,.137,2.045*j,width,.013,0x93836c,M.CONCRETE)
  for(const s of [-1,1]){
   const x=mid+s*2.324
   f.box(x,1.077,gate,.268,2.102,.265,iron,M.METAL)
   f.box(x,.903,front-.229,.476,1.588,.488,stucco,M.STUCCO)
   f.box(x,1.701,front-.229,.56,.119,.588,white,M.STONE)
   if(l)f.box(x,1.581,front-.229,.516,.073,.537,white,M.STONE)
  }
  clipped(f,l,null,borders,0x566139)
  wroughtIron(f.sub(mid,gate),l)
 },
 /** @param {Obstacles} nav @param {{4:Outline}} row */
 walls(nav,row){
  const f=facing(null,row,2)
  nav.poly(row[4],.129)
  clipped(f,0,nav,borders,0x566139)
  nav.rect(f,mid,gate,width,.092,.051)
  for(const s of [-1,1])nav.rect(f,mid+s*2.324,front-.229,.476,.488,.043)
  if('drives' in nav&&Array.isArray(nav.drives)){
   /** @type {import('../types/approaches.js').DriveSite} */
   const drive={id,f,drive:[mid,0,width],ds:curb}
   nav.drives.push(drive)
  }
  registerYard(nav,f,[mid-width/2,0,mid+width/2,front],()=>.133)
 }
}
