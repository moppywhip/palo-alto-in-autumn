// @ts-check
/** @import {HomePlan,PorchDetail} from '../types/homes.js' */
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M} from './palette.js'
import {sash} from './carpentry.js'
import {doorLight,gardenWalk,squarePost} from './porchFrame.js'
import {sconce} from './woodwork.js'
import {registerGardenWalk,registerYard} from './stoops.js'
import {bush,pots,tuft} from './garden.js'
import {mariposaSide} from './manzanitaWalk.js'

// Viewed from Mariposa the path is at the left. The car passes the
// tree in the front bed and turns in behind the south end of the house.
const trim=0xf3ecde,oak=0x996649,brick=0xa25f46,deck=.491,door=2.273,front=1.367
/** @type {import('../types/geometry.js').PlanPoint[]} */
const garden=[[door,2.166],[2.342,5.673],[2.291,7.812]]

/** @satisfies {Record<number,HomePlan>} */
export const manzanitaMariposa={
 49919:{
  base:deck,ceiling:2.773,side:M.STUCCO,color:0xd1bfa3,trim,shingles:0x454244,
  inset:[-4.566,3.391,1.713],deck:oak,deckMaterial:M.PLANK,openDeck:true,
  skirt:0xaf9b87,walkable:true,curved:true,walk:brick,walkMaterial:M.BRICKWALK,
  step:[door,1.514,2,.363],landing:front,treads:oak,stepMaterial:M.PLANK,nosingMaterial:M.PLANK,
  streetDrive:[-4.882,15.91,3.179],driveHead:[-8.28,-4.891,16.536,0xc5b8a6],
  fenceGaps:[1],detail:porch
 }
}

// The upper wall is a face of the roof, behind the deck. Follow the
// measured rake to the peak 1.86 m behind the lower wall.
/** @param {Frame} f @param {Detail} l */
function upperStorey(f,l){
 const q=f.sub(0,-1.778)
 for(const x of [-2.626,2.079]){
  sash(q,x,4.793,.047,1.61,1.287,2,trim,l,3,0x788685)
  for(const s of [-1,1]){
   const X=x+1.089*s
   q.box(X,4.793,.034,.374,1.444,.072,0xe4dece,M.PLANK)
   if(l===2)for(let j=0;j<16;j++)
    q.box(X,4.172+j*.0825,.086,.297,.027,.053,trim,M.PLANK)
  }
 }
 if(!l)return
 for(const [x,y] of [[-4.89,6.028],[4.569,6.075]]){
  q.beam([x,y-.104,.011],[.007,7.421,-.022],.167,.241,trim,M.PLANK)
  q.beam([x,y-.023,.049],[.007,7.514,.013],.056,.312,0x554e48,M.METAL)
 }
}

/** @type {PorchDetail} */
function porch(frame,o,l,nav,r){
 mariposaSide(frame.f.b,l,nav,r)
 if(nav){
  for(const x of [-4.342,-.924,1.156,3.21])nav.post(frame.f,x,-.039,.092)
  nav.post(frame.f,.988,.716,.203)
  nav.post(frame.f,.498,.931,.151)
  registerYard(nav,frame.f,[-2.217,0,3.391,front],()=>deck+.007)
  registerYard(nav,frame.f,[-4.891,-15.875,-2.147,-13.364],()=>.13)
  nav.rect(frame.f,-2.216,front/2,.038,front,.021)
  nav.rect(frame.f,-.346,front,3.74,.038,.021)
  nav.rect(frame.f,3.39,front/2,.038,front,.021)
  registerGardenWalk(nav,frame.f,garden,1.39)
  return
 }
 if(!('rear'in frame))return
 const {f,rear}=frame
 upperStorey(f,l)
 doorLight(rear,door,deck,0x4f5647,trim,l,4)
 sconce(rear,1.387,2.043,.056,l)
 for(const x of [-2.718,.107])sash(rear,x,1.766,.037,x<0?2.308:1.224,1.557,2,trim,l,2,0x7a8887)
 for(const x of [-4.342,-.924,1.156,3.21])squarePost(f,x,-.039,deck,2.689,.149,trim,l)
 // The uncovered end of the deck projects past the porch eave.
 f.box(.587,.279,.697,5.607,.438,1.379,oak,M.PLANK)
 // The apron for the rear building fans out behind the back wall.
 f.flat(-3.519,.13,-14.6195,2.744,2.511,0xc5b8a6,M.CONCRETE)
 if(l)for(let i=1;i<11;i++)f.flat(.587,deck+.01,i*.128,5.607,.009,0x573e31,M.PLANK)
 gardenWalk(f,l||1,garden,1.39,brick,false,M.BRICKWALK)
 if(!l)return
 pots(f,.988,.716,r,l,.754,0xe6babb,deck+.022)
 pots(f,.498,.931,r,l,.538,0xf2cf97,deck+.022)
 f.flat(-.745,.116,4.75,4.267,5.618,0x674b36,M.SOIL)
 f.flat(4.606,.116,4.864,2.981,5.375,0x775237,M.SOIL)
 for(let j=0;j<6;j++){
  const x=j%2?3.721:.812,z=3.343+(j>>1)*1.159
  bush(f,x,.118,z,.483,r.b(.397,.737),0x47653e,r,l,j%3?0xb94a64:0xeaa6a2)
 }
 for(let i=0;i<6;i++){
  const x=-2.691+i*.718
  bush(f,x,.117,2.193,.502,r.b(.402,1.017),0x6e7b36,r,l,i%2?0xe6a44c:0)
  if(l===2)tuft(f,x,.118,2.787,.626,r.b(.457,.744),0x859442,r)
 }
 for(const x of [-4.08,-3.408,3.528,4.972,6.436])
  bush(f,x,.117,2.812,.597,r.b(.603,1.306),0x446037,r,l,0xe5c8ba)
 for(let i=0;i<6;i++)f.flat(-6.585,.132,-14.73+i*2.784,3.341,.016,0x968874,M.STONE)
}
