// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {Frame,segment} from './mesh.js'
import {M} from './palette.js'

const x=854.001,z=1685.198
/** @param {number} a @param {number} b */
export const atLowell=(a,b)=>Math.abs(a-x)<.21&&Math.abs(b-z)<.21
export const lowellPost=[843.82,1691.13]

// Narrow repair seams visible between the word and the broken limit line.
// Survey positions in metres, south of the centre of Lowell.
const repairs=[
 [839.028,1689.133,839.549,1689.209,840.197,1689.086,840.374,1689.14,
  841.176,1688.949,841.92,1688.751,842.328,1688.644,842.636,1688.659,
  843.162,1688.361,843.638,1688.257,843.927,1688.194,844.467,1688.143],
 [843.658,1688.241,843.691,1687.74,843.599,1687.476,843.42,1687.349,
  843.373,1687.119,843.401,1687.049,843.276,1686.91,843.289,1686.775,
  843.151,1686.604,843.266,1686.284,843.276,1685.861],
 [842.962,1690.57,843.107,1690.145,843.041,1689.989,842.939,1689.514,
  842.965,1689.386,842.725,1688.941,842.723,1688.627],
 [838.752,1686.669,839.187,1686.394,840.31,1686.253,841.762,1686.027,
  842.999,1685.947,843.497,1685.853]
]
/** @param {Batch} b @param {Detail} l */
export function lowellLimit(b,l){
 const f=new Frame(b,x,z,-3.1393)
 // Only the west arm stops. There is no marked pedestrian crossing.
 for(const [a,c,w,t] of [[.169,1.26,.272,0xd9d6cc],[1.268,2.969,.288,0xe8e0cf],
  [2.992,3.529,.276,0xdcd9cf],[3.538,5.111,.289,0xe8e1d3]])
  f.flat(10.34,.026,-(a+c)*.5,w,c-a,t,M.WHITELINE)
 if(!l)return
 for(const [n,p] of repairs.entries()){
  for(let j=2;j<p.length;j+=2){
   const q=segment(b,p[j-2],p[j-1],p[j],p[j+1])
   const width=.013+((j*7+n*3)%9)*.0018
   q.flat(0,.029+(j%4)*.00075,0,q.len+.008,width,0x342e2c,M.ROAD)
   if(l===2&&n===0)q.flat(0,.024,.006,q.len,.061,0x5c5550,M.ROAD)
  }
 }
}
