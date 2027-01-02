// @ts-check
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,PlanPoint} from '../types/geometry.js' */
/** @import {RoofRow} from '../types/homes.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Hip} from './standingSeam.js' */
import {facing} from './porchFrame.js'
import {pi,M,tint} from './palette.js'
import {standingHip} from './standingSeam.js'
import {vault} from './mission.js'
import {sconce} from './woodwork.js'
import {plaster,trim,iron,zinc,light,hood,grille,oakDoor} from './bryantMetalTrim.js'
import {court,courtWalls,axis,porch,garage} from './bryantMetalCourt.js'

// 1536 Bryant. The old single storey roof scan predates the footprint.
// The survey steps down at the left salon and at the garage. The centre
// ridge runs through both transverse ridges, with its end over the entry.
// All dimensions below are local metres from the long Bryant frontage.
/** @type {Hip[]} */
const roofs=[
 [-12.414,-20.84,-3.708,-10.502,3.423,5.197],
 [-14.277,-14.799,4.199,-2.557,3.462,4.868],
 [2.601,-12.72,9.846,-4.648,3.348,4.758],
 [-12.315,-6.529,-3.774,.764,3.938,5.192],
 [6.398,-9.565,12.176,.611,3.668,4.895],
 [-11.514,-10.801,1.433,-3.456,6.156,7.776],
 [2.861,-9.952,7.728,-4.04,6.07,7.574],
 [-3.331,-8.152,10.894,-2.435,6.092,7.473],
 [-4.654,-12.891,1.498,1.007,6.308,7.907],
 [-2.714,-5.416,7.244,.572,6.381,7.592],
]
const inset=-1.269,bay=1.452
/** @type {PlanPoint[]} */
const base=[
 [-11.646,0],[-3.979,0],[-3.979,-.477],[axis-bay,-.477],
 [axis-bay,inset],[axis+bay,inset],[axis+bay,-.354],[.093,-.354],
 [.093,.026],[6.753,.026],[6.753,-.182],[garage-1.64,-.182],
 [garage-1.64,-.534],[garage+1.64,-.534],[garage+1.64,-.182],
 [11.633,-.182],[11.427,-8.98],[9.646,-9.034],[9.351,-12.361],
 [3.664,-12.115],[3.502,-14.493],[-4.185,-14.211],[-4.587,-20.436],
 [-12.081,-19.926],[-11.593,-14.062],[-13.802,-13.933],
 [-13.688,-3.113],[-11.624,-2.861],
]
/** @type {PlanPoint[]} */
const upper=[
 [-10.79,-4.133],[-4.033,-4.133],[-4.033,-.097],[-.224,-.097],
 [-.224,-.524],[.109,-.524],[.109,-.347],[6.641,-.347],
 [6.641,-3.096],[10.192,-3.096],[10.192,-7.514],[7.023,-7.514],
 [7.023,-9.298],[3.482,-9.298],[3.482,-7.414],[.849,-7.414],
 [.849,-12.322],[-4.073,-12.322],[-4.073,-10.153],[-10.79,-10.153],
]

/** @param {Frame} f @param {PlanPoint[]} ring @param {number} low @param {number} high */
function walls(f,ring,low,high){
 for(let i=0;i<ring.length;i++){
  const [x,z]=ring[i],[X,Z]=ring[(i+1)%ring.length]
  let top=high
  if(ring===base){
   if(i<2||i===27)top=3.803
   else if(i<=15)top=3.527
  }else if(i>0&&i<8)top=6.265
  f.b.quad(f.p(x,low,z),f.p(X,low,Z),f.p(X,top,Z),f.p(x,top,z),plaster,M.STUCCO)
 }
}

/** @param {Frame} f @param {Detail} l */
function salon(f,l){
 // Three tall arched lights on the low wing, under three separate hoods.
 for(const x of [-9.859,-7.812,-5.765]){
  light(f.sub(x,0,0,.416),l,1.493,2.56,.183,2)
  hood(f.sub(x,0),l,1.94,.291,4.064,.821)
 }
 f.box(-7.812,.326,.082,5.952,.141,.251,trim,M.LIMESTONE)
 for(const x of [-8.364,-5.693]){
  light(f.sub(x,-4.133,0,5.015),l,.748,.836,0)
  hood(f.sub(x,-4.133),l,1.293,.232,6.243,.756)
 }
 // A pale capped chimney sits behind the hip, visible over the left return.
 f.box(-11.363,3.361,-5.641,1.234,6.476,.934,plaster,M.STUCCO)
 f.box(-11.363,6.588,-5.641,1.422,.153,1.118,trim,M.LIMESTONE)
 f.box(-11.363,6.753,-5.641,1.241,.197,.983,iron,M.METAL)
 f.box(-11.363,6.913,-5.641,1.463,.124,1.155,trim,M.LIMESTONE)
}

/** @param {Frame} f @param {Detail} l */
function balcony(f,l){
 // The two balcony slabs step forward independently of the sash behind.
 for(const [x,z,w,d] of [[axis,.919,3.817,1.052],[3.369,.744,6.612,1.132]]){
  f.box(x,3.547,z-d/2,w,.246,d,plaster,M.STUCCO)
  f.box(x,3.65,z-d/2,w+.089,.066,d+.095,trim,M.LIMESTONE)
  grille(f.sub(x,z-.046,0,3.676),l,w-.132,.817)
  for(const s of [-1,1])grille(f.sub(x+s*(w/2-.066),z-d/2,-s*pi/2,3.683),l,d-.082,.817)
 }
 // Pair of French doors over the little loggia. Three separate steel
 // windows to their right above the four-light picture window.
 light(f.sub(axis,-.097,0,3.773),l,1.843,2.08,.214,2)
 for(const x of [1.541,3.358,5.175]){
  const q=f.sub(x,-.347)
  hood(q,l,1.531,.295,6.464,1.016)
  light(q.sub(0,0,0,3.959),l,.862,2.033,0)
 }
 for(let i=0;i<4;i++){
  const x=3.371+(i-1.5)*1.122
  light(f.sub(x,.026,0,.48),l,.999,2.318,0)
 }
 f.box(3.371,.394,.108,4.764,.157,.235,trim,M.LIMESTONE)
 // The high entrance cut is real. The player can walk through it to the door.
 const q=f.sub(axis,0),stem=.443
 for(const s of [-1,1]){
  q.box(s*(bay+stem/2),(porch+2.651)/2,.048,stem,2.651-porch,1.06,plaster,M.STUCCO)
  q.box(s*(bay+stem/2),.546,.048,stem+.087,.488,1.119,trim,M.LIMESTONE)
  q.box(s*(bay+stem/2),2.582,.048,stem+.068,.162,1.146,trim,M.LIMESTONE)
  sconce(q,s*(bay+stem/2),2.018,.585,l)
 }
 vault(q,0,2.651,.578,2*bay,.787,1.062,plaster,l===2?20:12,.372)
 q.box(0,3.252,-.358,2*bay,.416,1.845,plaster,M.STUCCO,50)
 light(q.sub(0,inset,0,porch+.091),l,1.816,2.19,.274,2)
 if(l===2)for(const s of [-1,1]){
  q.box(s*.456,porch+.239,inset+.111,.85,.269,.083,iron,M.METAL)
  q.pipe([s*.106,1.221,inset+.17],[s*.106,1.624,inset+.17],.016,0xac8450,M.METAL)
 }
}

/** @param {Frame} f @param {Detail} l */
function returns(f,l){
 const north=f.sub(11.633,-.182,-pi/2-.0234),south=f.sub(-13.688,-3.113,pi/2-.0105)
 for(const x of [2.129,5.26,7.193])light(north.sub(x,0,0,1.708),l,.672,1.043,0)
 for(const x of [-2.345,-4.81,-8.066])light(south.sub(x,0,0,.86),l,1.392,1.891,.141,2)
 light(f.sub(8.421,-3.096,0,4.862),l,.731,.938,0)
 for(const x of [-6.492,-9.132])light(f.sub(x,-10.153,pi,4.586),l,1.071,1.226,0)
 for(const x of [-2.544,-.681])light(f.sub(x,-12.322,pi,4.19),l,.96,1.668,0)
 for(const z of [-5.151,-6.993,-8.941])light(f.sub(-10.79,z,pi/2,4.102),l,.958,1.759,0)
 for(const z of [-4.26,-6.281])light(f.sub(10.192,z,-pi/2,4.168),l,.973,1.682,0)
 const rear=f.sub(-4.587,-20.436,pi-.068)
 for(const x of [1.784,3.751,5.718])light(rear.sub(x,0,0,.498),l,1.347,2.191,.177,2)
}

export const bryantMetal={
 id:66886,radius:37,
 /** @param {unknown} _ @param {{11:unknown}} row */
 prepare(_,row){row[11]=null},
 /** @param {Batch} b @param {RoofRow} row @param {Detail} l */
 draw(b,row,l){
  const f=facing(b,row)
  walls(f,base,.083,3.322)
  walls(f,upper,3.312,5.998)
  for(const [i,r] of roofs.entries())standingHip(f,l,r,zinc,trim,.452,i>=3)
  salon(f,l)
  balcony(f,l)
  oakDoor(f,l,garage,-.534)
  if(l)returns(f,l)
  if(l===2)for(const [x,z,y] of [[-11.512,.079,3.946],[-4.375,.083,3.936],
     [6.936,-.113,3.638],[11.426,-.102,3.664],[.321,-.279,6.348],[6.482,-.281,6.35]]){
   const copper=tint(iron,1.236)
   const y0=y>6?3.687:.215
   f.pole(x,z,y0,y-y0-.265,.04,copper,M.METAL)
   f.pipe([x,y-.31,z],[x,y-.12,z+.446],.044,copper,M.METAL)
   for(let t=y0+.582;t<y-.446;t+=1.816)f.pole(x,z,t,.051,.052,copper,M.METAL)
  }
  court(f,l)
 },
 /** @param {Obstacles} nav @param {RoofRow} row */
 walls(nav,row){
  const f=facing(null,row)
  nav.poly(base.flatMap(([a,b])=>{const [x,,z]=f.p(a,0,b);return [x,z]}),.056)
  for(const s of [-1,1])nav.rect(f,axis+s*(bay+.222),.048,.53,1.119,.036)
  courtWalls(f,nav)
 },
}
