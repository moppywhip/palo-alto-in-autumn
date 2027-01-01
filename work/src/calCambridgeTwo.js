// @ts-check
// Public Lot 2. The short row at the back closes the U, between the
// two one-way aisles. Keep the five wells clear of the ends of the rows.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {ParkingRow} from '../types/parking.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {apron,ash,wall} from './calAshPlan.js'
import {curb} from './calBirchGardens.js'
import {ring} from './willowApproachCraft.js'
import {motorCourt} from './calCambridgePublic.js'
import {accessBadge} from './calBirchGaragePark.js'
import {tuft,bush} from './garden.js'
import {lotSigns,signWalls} from './calCambridgeNotices.js'

const f=ash(null),road=.148,soil=.168,white=0xe1dfd0,iron=0xb2b4af
const tan=0x997755,blue=0x417da1
export const pavingTwo=apron()
const {put}=pavingTwo
put(f,[182.581,-109.339,214.302,-109.463,214.303,-136.942,209.917,-137.765,
 207.273,-137.911,204.789,-136.811,204.302,-140.553,184.046,-140.411,
 183.133,-136.276,183.188,-126.743,181.063,-126.744,181.116,-117.537,182.579,-117.547],
 road,0x77726b,M.ROAD)
// Front islands, the narrow spine and the return at the north end.
const islands=[
 [182.58,-109.412,188.081,-109.397,187.713,-111.686,187.143,-111.934,182.57,-111.282],
 [194.316,-109.382,197.002,-109.413,197.176,-111.202,196.953,-111.439,
  194.69,-111.851,194.314,-111.42],
 [198.335,-109.426,203.146,-109.448,203.492,-109.89,203.312,-110.214,
  200.528,-111.906,198.372,-111.822],
 [209.667,-109.453,214.288,-109.445,214.286,-112.754,211.031,-112.144,209.776,-111.477],
 [197.646,-111.814,198.083,-111.794,198.069,-127.786,199.635,-129.235,
  199.524,-129.716,199.199,-129.862,196.858,-128.444,196.615,-127.923,197.649,-126.711],
 [183.261,-128.726,185.461,-129.721,187.402,-129.668,188.472,-131.571,
  188.107,-132.663,183.307,-132.689],
 [202.504,-140.551,203.524,-136.919,203.338,-134.714,204.374,-134.534,205.591,-137.703,204.28,-140.644],
 [207.901,-137.642,208.347,-136.346,208.844,-136.067,213.919,-137.279,214.299,-137.303,209.517,-138.574]
]
for(const [i,edge]of islands.entries())put(f,edge,soil+.002*i,i===3?0x856048:tan,M.SOIL)
put(f,[183.307,-132.669,187.41,-132.612,187.486,-140.427,183.237,-140.72],.183,0x836249,M.SOIL)

/** @type {ParkingRow[]} */
export const rowsTwo=[
 {x:186.173,z:-115.031,a:pi-.59,dz:-3.014,dx:-.058,length:5.672,stop:false,
  park:[0,[3,4],0,[6,9],0]},
 {x:195.152,z:-113.739,a:.637,dz:-3.239,dx:-.013,length:5.384,stop:false,
  park:[[0,0],[10,17],0,[11,10],[1,5]]},
 {x:200.65,z:-113.652,a:pi+.644,dz:-3.218,dx:-.002,length:5.543,stop:false,
  park:[[7,1],[8,8],0,[0,14],[3,0]]},
 {x:210.665,z:-115.681,a:-.577,dz:-3.144,dx:.01,length:5.627,stop:false,
  park:[0,[1,10],[4,1],[10,15],0,[2,4],[11,2]]},
 {x:189.649,z:-137.694,a:pi+.93,dz:-.018,dx:2.894,length:5.312,stop:false,
  park:[[6,19],0,[2,7],[1,2],0]}
]
const spaces=motorCourt(rowsTwo,road)
export const parkingTwo=spaces.park

/** @param {Frame} p @param {Detail} l */
function markings(p,l){
 spaces.draw(p,l)
 for(const [x,z,a]of [[191.137,-111.371,0],[205.985,-111.943,pi]]){
  const t=p.sub(x,z,a,road)
  t.flat(0,.009,-.179,.314,1.982,white,M.WHITELINE)
  t.b.poly([ring(t,[-.741,.748,.739,.748,0,1.933])],road+.011,white,M.WHITELINE)
 }
 for(const i of [0,3]){
  const {x,z,dz,a,length}=rowsTwo[i]
  const k=p.sub(x,z,a-pi/2,road)
  accessBadge(k.sub(0,-1.695),0)
  // The two blue hatches exit on opposite sides. Diagonal bars are
  // clipped to the curb so the openings to the sidewalk remain visible.
  const s=i===0?-1:1,q=p.sub(x,z-dz*.5,a,road)
  q.flat(0,.013,0,length,.098,blue,M.WHITELINE)
  q.flat(0,.014,s*1.475,length,.099,blue,M.WHITELINE)
  for(let j=0;j<7;j++){
   const u=-2.366+j*.78
   q.sub(u,s*.739,-s*.41).flat(0,.017,0,.089,1.594,blue,M.WHITELINE)
  }
  q.flat(length/2,.015,s*.735,.095,1.563,blue,M.WHITELINE)
  q.flat(-length/2,.016,s*.735,.093,1.562,blue,M.WHITELINE)
 }
}
/** @param {Frame} p @param {Detail} l */
function rim(p,l){
 const r=rng(206191)
 for(const [i,points]of islands.entries())curb(p,null,points,soil+.014+.002*i,true)
 for(const [u,v]of [[187.417,-110.716],[186.762,-110.172],[186.005,-110.573],[187.205,-111.473],
  [185.277,-130.34],[184.208,-132.723],[185.752,-135.41],[186.308,-137.71],[203.701,-136.207]]){
  bush(p,u,.182,v,r.b(.395,.833),r.b(.401,.679),r.pick([0x65723c,0x647544,0x5d733d]),r,l)
 }
 if(l)for(const [x,z]of [[186.632,-110.617],[195.632,-110.928],[199.683,-110.93],
  [211.785,-111.439],[186.977,-129.992],[197.476,-128.086],[203.472,-135.404]]){
  for(let j=0;j<12;j++){
   const a=r()*pi*2
   tuft(p,x+.539*Math.cos(a),.197,z+.476*Math.sin(a),r.b(.135,.261),r.b(.14,.237),r.pick([0xb4a672,0x7f883f,0x8b8f4e]),r)
  }
 }
 // Low two-bar guard along the wall of 250 Cambridge.
 const rail=p.sub(213.644,-112.189,-pi/2)
 for(let i=0;i<=11;i++)rail.box(i*2.029,.628,0,.107,1.029,.103,iron,M.METAL,31)
 for(let h of [.627,1.116])rail.box(11.158,h,0,22.491,.092,.112,0xd4d4c7,M.METAL,31)
}
/** @param {Frame} p @param {Detail} l */
export function lotTwo(p,l){
 markings(p,l)
 rim(p,l)
 lotSigns(p,l)
}
/** @param {Placement} p @param {Obstacles} g */
export function twoWalls(p,g){
 spaces.occupy(g)
 signWalls(p,g)
 wall(g,p,213.644,-112.149,213.644,-134.553,.059)
}
