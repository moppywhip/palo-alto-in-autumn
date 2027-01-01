// @ts-check
/** @import {Obstacles} from './obstacles.js' */
/** @import {Placement,Detail,Material} from '../types/geometry.js' */
// Enclosed yard behind the gate. The canopy and side boundaries are
// surveyed. Trees shade most of the terrace in the overhead view.
import {requireMesh} from './mesh.js'
import {M,pi,rng} from './palette.js'
import {gardenTree,bush,tuft} from './garden.js'
import {plot,paths} from './lowell658Plan.js'
import {fence} from './calYaleEastBlockDetail.js'
import {hedge} from './calYaleLots.js'

const bare=plot(null),buff=0xbfb198
/**
 * @param {number} x @param {number} z @param {number} X @param {number} Z @param {number} h @param {number} c
 * @param {Material} m
 */
const slab=(x,z,X,Z,h,c,m,b=.053)=>paths.put(bare,[x,z,x,Z,X,Z,X,z],h,c,m,b)
slab(-1.362,.09,.968,24.866,.123,0x6c553f,M.SOIL)
slab(8.865,18.36,12.319,25.116,.143,0x99846d,M.AGGREGATE)
slab(.759,20.132,9.813,24.884,.343,0xc3ae8f,M.TRAVERTINE)
slab(.691,24.824,9.881,25.259,.251,0xcebca4,M.TRAVERTINE)
slab(.523,25.151,10.124,37.281,.168,0xb3a080,M.TRAVERTINE)
slab(10.543,20.513,13.571,38.617,.137,0x6c542f,M.SOIL)
slab(-1.331,37.161,13.498,39.627,.142,0x554934,M.SOIL)

/** @param {Placement} q @param {Obstacles|null} g @param {Detail} l */
function enclosure(q,g,l){
 /**
  * @param {number} x @param {number} z @param {number} X @param {number} Z @param {number} h @param {number} c
  * @param {number} base
  */
 const slats=(x,z,X,Z,h,c,base)=>fence(q,l,g,x,z,X,Z,h,c,base,.011)
 slats(7.424,-.473,7.183,1.173,1.115,0x523a27,.153)
 slats(12.621,-.331,13.603,-.328,1.476,0x59422d,.149)
 slats(13.607,-5.337,13.595,39.472,1.805,0x6b503a,.091)
 slats(-1.316,39.501,-1.337,-5.901,1.884,0x7a6248,.097)
 slats(13.634,39.461,-1.302,39.463,1.911,0x70533e,.08)
 hedge(q,g,l,13.124,12.234,12.958,24.429,1.012,2.481,.112)
 hedge(q,g,l,-.795,2.317,-.771,22.613,.917,2.712,.108)
 hedge(q,g,l,-.514,25.374,-.547,37.259,1.094,1.714,.105)
 hedge(q,g,l,.065,38.519,12.731,38.405,1.43,2.03,.139)
 hedge(q,g,l,12.068,25.422,12.204,37.447,1.685,1.008,.122)
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
function perimeter(f,l,g){
 // The little turf cutout between porch and gate is planted as a clump
 // of light-barked stems. Set the crown above the front roof line.
 const trees=[
  [7.654,-1.991,4.134,1.017,0xa65030,8051],
  [-.864,-1.603,4.857,1.315,0x926432,3881],
  [12.212,22.633,5.731,1.663,0x526530,3114],
  [10.863,30.571,5.717,1.914,0x926633,2157],
  [8.486,37.472,6.534,2.311,0x767036,6774]
 ]
 for(let [x,z,h,r,c,s] of trees){
  if(g)g.post(f,x,z,.118)
  else{
   requireMesh(f)
   gardenTree(f,x,z,h,r,c,s,l,0,true)
  }
 }
 if(g)return
 requireMesh(f)
 const R=rng(25964)
 for(let i=0;i<9;i++){
  const x=R.b(6.83,8.149),z=R.b(-3.17,-1.049)
  bush(f,x,.149,z,.319,R.b(.225,.408),R.pick([0x6f8428,0x617d40,0x636733]),R,l)
 }
 if(!l)return
 for(let [x,z]of [[-.665,2.313],[7.964,-2.651],[7.986,-2.209],[6.892,-1.316]]){
  for(let j=0;j<4;j++)
   tuft(f,x+R.b(-.284,.251),.132,z+R.b(-.203,.331),.345,R.b(.217,.489),0x815432,R)
 }
}
// The small pool and counter are only faintly visible past the eaves.
// Keep these fixtures simple, well inside the parcel and behind the gate.
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
function water(f,l,g){
 const q=f.sub(4.256,31.692),w=4.356,d=8.438
 if(g){
  g.rect(q,0,0,w+.265,d+.273,.031)
  g.rect(f,9.279,22.369,.763,2.836,.034)
  return
 }
 requireMesh(q)
 requireMesh(f)
 q.flat(0,.191,0,w,d,0x378d90,M.MILLPOND)
 for(let s of [-1,1]){
  q.box((w*.5+.098)*s,.163,0,.221,.156,d+.396,buff,M.CUT_STONE,31)
  q.box(0,.164,s*(d*.5+.096),w-.027,.154,.223,buff,M.CUT_STONE,31)
  if(l)for(let i=-3;i<=3;i++)q.flat(s*(w*.5+.098),.244,i*1.021,.221,.012,0x87735b,M.TILE)
 }
 const a=f.sub(9.279,22.369,pi/2)
 a.box(0,.741,0,2.781,.894,.727,0x8c775d,M.CUT_STONE,15)
 a.box(0,1.186,0,2.839,.099,.766,0x473a30,M.STONE,31)
 if(!l)return
 for(let i=-1;i<=1;i++)a.box(.835*i,.8,.369,.794,.642,.036,0x6e6456,M.METAL,61)
 a.box(.516,1.409,.053,.875,.362,.614,0x968e83,M.METAL,31)
 a.box(.518,1.458,.408,.638,.038,.087,0x504d49,M.METAL)
}
/** @param {Placement} f @param {Detail} l @param {Obstacles|null} g */
export function garden(f,l,g){
 enclosure(f,g,l)
 perimeter(f,l,g)
 water(f,l,g)
}
