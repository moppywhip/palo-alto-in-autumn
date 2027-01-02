// @ts-check
import {verge} from './calCollegeVerge.js'
// The front door sits behind the jamb of the double garage. A narrow
// sidelight and the chimney separate it from the low living room wing.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {site,solids} from './calAshPlan.js'
import {lowHips} from './calCollege325Roof.js'
import {window,number,spout,vent} from './calCollegeTimber.js'
import {service} from './calAshMasonry.js'
import {bush} from './garden.js'
import {yard325,parked325,drive,garden325,yardBounds} from './calCollege325Yard.js'

const left=-3.997,right=3.964,nook=1.555,front=-.422,flank=7.139,side=-1.817,tail=-9.4,end=-15.632
const linen=0xd5cbb3,white=0xebe3d3,wood=0x7d7462,sage=0x32504c,ash=0xb7ad9e
/** @template {Batch|null} B @param {Frame<B>} f */
const house=f=>f.sub(148.11,-173.376,pi+.001)
/** @param {Frame} q @param {Detail} l */
function garage(q,l){
 const g=q.sub(-1.224,.027)
 g.box(0,1.248,.021,5.147,2.196,.123,wood,M.PLANK,29)
 g.box(.003,1.183,.079,4.796,2.059,.074,0x574d43,M.PLANK,29)
 g.front(0,1.177,.122,4.727,2.007,0xcfc7ba,M.METAL)
 for(const t of [-1.761,-.521]){
  g.front(t,1.771,.134,.642,.435,ash,M.PLANK)
  g.front(t,1.772,.141,.564,.36,0x626865,M.WINDOW)
 }
 if(!l)return
 for(const y of [.694,1.187,1.486,2.053])g.front(0,y,.13,4.732,.014,0x9b9083,M.MATTE)
 for(const x of [-2.417,2.417])g.box(x,1.218,.126,.102,2.136,.062,0x918571,M.PLANK,29)
 g.front(.024,drive+.028,.129,4.687,.046,0x726a60,M.METAL)
 g.box(.016,1.101,.151,.16,.029,.064,0x605849,M.CHROME,29)
 spout(q,l,1.427,.033,2.412,white,.165)
}
/** @param {Frame} q @param {Detail} l */
function entry(q,l){
 const p=q.sub(0,front)
 p.box(2.958,1.333,.032,1.457,2.119,.093,wood,M.PLANK,29)
 p.box(2.883,1.299,.091,.935,2.016,.071,sage,M.PLANK,29)
 p.front(3.496,1.413,.086,.179,1.653,0x767d75,M.WINDOW)
 p.box(3.739,1.291,.133,.183,2.266,.369,white,M.PLANK,29)
 p.box(1.646,1.288,.291,.176,2.269,.192,white,M.PLANK,29)
 p.box(2.669,2.371,.387,2.386,.107,.178,white,M.PLANK,29)
 if(!l)return
 number(p,l,1.964,1.375,.016,'325')
 p.flat(2.863,.309,.741,.899,.468,0x654733,M.MATTE)
 for(const u of [2.701,3.062])for(const [y,h]of [[.837,.758],[1.768,.874]]){
  p.front(u,y,.132,.287,h,0x243f3e,M.PLANK)
  p.front(u,y,.14,.235,h-.063,0x36564f,M.PLANK)
 }
 p.box(3.236,1.26,.157,.069,.253,.047,0x8f8563,M.CHROME)
 p.pipe([3.232,1.256,.168],[3.232,1.256,.24],.038,0xaf9254,M.CHROME,.045,8)
 const r=rng(493251)
 // The dark circular decoration above the address.
 p.ring(1.982,2.018,.072,.148,.154,.092,0x374128,M.MOSS,18,0,2*pi)
 if(l===2)for(let i=0;i<23;i++){
  const a=i*2*pi/23,d=r.b(.154,.23)
  p.disk(1.982+Math.cos(a)*d,2.018+Math.sin(a)*d,.08+.0026*i,.057,.05,r.pick([0x61703e,0x5b5532,0x786432,0x44532d]),M.MOSS,6)
 }
 bush(p,1.978,.29,.504,.303,.537,0x3d5731,r,l)
}
/** @param {Frame} q @param {Detail} l */
function sides(q,l){
 const west=q.sub(flank,0,-pi/2)
 const east=q.sub(left,0,pi/2)
 window(q.sub(0,side),l,5.749,1.449,2.443,1.278,3,wood)
 window(west,l,3.81,1.561,1.957,1.162,2,white)
 window(west,l,7.476,1.627,1.538,.913,2,white,2)
 for(const t of [-8.756,-13.417])window(east,l,t,1.567,1.837,1.05,2,white,2)
 window(q.sub(right,0,-pi/2),l,12.193,1.544,2.339,1.102,3,white)
 window(q.sub(0,tail,pi),l,-5.692,1.715,1.626,.746,2,white,2)
 const rear=q.sub(0,end,pi)
 for(const u of [-2.255,2.348])window(rear,l,u,1.525,2.162,1.141,2,white,2)
 service(rear,l,.048,.027,tint(sage,1.237),1.049,2.086)
 if(!l)return
 for(const t of [2.701,5.612,8.553])vent(west,l,t)
 for(const t of [-3.727,-9.066,-14.456])vent(east,l,t)
 for(const u of [-3.596,3.572])spout(rear,l,u,.059,2.429,ash)
 spout(west,l,2.081,.029,2.455,wood,.214)
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 verge(f,l,325)
 const q=house(f)
 q.box((left+right)/2,1.295,(front+end)/2,right-left,2.421,front-end,linen,M.STUCCO,6)
 q.box((left+nook)/2,1.298,end/2,nook-left,2.425,-end,linen,M.STUCCO,9)
 q.box((right+nook)/2,1.31,front-.018,right-nook,2.443,.036,linen,M.STUCCO,1)
 q.box(nook-.05,1.297,front/2,.1,2.423,-front,linen,M.STUCCO,4)
 q.box((right+flank)/2,1.239,(side+tail)/2,flank-right,2.338,side-tail,linen,M.STUCCO,7)
 q.box((right+flank)/2,2.47,side-.094,flank-right,.124,.188,linen,M.STUCCO,1)
 q.box((flank+right)/2,.289,(side+tail)/2,flank-right+.041,.417,side-tail+.067,ash,M.STUCCO,7)
 garage(q,l)
 entry(q,l)
 sides(q,l)
 lowHips(q,l)
 garden325(f,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 for(const x of [144.219,144.849])g.post(f,x,-183.173,.047)
 const q=house(f)
 solids(g,q,[[left,nook,0,end],[nook,right,front,end],[right,flank,side,tail],[3.633,4.419,-1.509,-2.089]])
 g.post(q,1.652,-.127,.13)
 g.post(q,1.986,.079,.198)
 g.post(q,3.741,-.295,.159)
 yardBounds(f,g)
}
export const hip325={...site(44710,draw,walls,yard325),extra:parked325.park}
