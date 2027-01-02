// @ts-check
// Both the ramp and the dogleg in the paving are in the new wall frame.
// All heights here are above the road surface.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Drive} from '../types/approaches.js' */
/** @import {Obstacles} from './obstacles.js' */
import {inside} from './mesh.js'
import {M,rng} from './palette.js'
import {screen} from './southgateScreens.js'
import {registerYard} from './stoops.js'
import {connection} from './aprons.js'
import {span,ring} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'

export const garage={x:6.621,z:-9.085,w:3.267,d:6.435}
/** @satisfies {Drive} */
export const westDrive=[6.86,-garage.z,3.317,[12.211,8.907,0,9.273]]
const approach=[-.529,1.305,.983,1.305,.983,3.212,1.712,4.084,1.712,5.136,
 .68,6.54,.68,7.322,1.61,8.921,.022,8.921,-.812,7.536,-.812,6.046,
 .236,4.685,.236,4.563,-.529,3.709]
const stoop=[
 [-.96,-1.169,1.415,1.013,.392],
 [-.912,1.013,1.358,1.305,.271]
]
const concrete=0xb9b2a5,stone=0xc6b79f,cedar=0x8c694e
const driveTop=.134
function driveEnd(){
 const [a,,,b]=westDrive[3]
 return a-(connection(westDrive)??a-b)
}
// The front return projects into the line between the curb and the
// garage. Bend north to clear its foundation and then back to the sill.
const bend=7.17,knee=1.28,straight=-6.32
/** @param {number} z */
function centre(z){
 if(z<straight)return garage.x+(bend-garage.x)*(z-garage.z)/(straight-garage.z)
 if(z<knee)return bend
 return bend+(westDrive[0]-bend)*(z-knee)/(driveEnd()-knee)
}

/** @param {Frame|Frame<null>} f @param {Detail} l @param {Obstacles|null} g */
function boundaries(f,l,g){
 const r=rng(4035)
 screen(f,l,g,r,-8.981,-5.513,-5.394,-5.513,1.838,cedar,[1.256,1.163])
 screen(f,l,g,r,-8.866,5.166,-8.848,-.535,1.143,0x475c31,null,.615)
 screen(f,l,g,r,-9.065,-.588,-9.065,-23.595,1.79,0x88624b)
 screen(f,l,g,r,-9.104,-23.634,9.146,-23.634,1.76,0x80624d)
 // The far side on the north already belongs to the neighboring court.
 screen(f,l,g,r,3.921,-8.673,5.044,-8.673,1.702,cedar,[.082,.943])
}

/** @param {Frame<null>} f @param {Obstacles} nav */
export function westYard(f,nav){
 boundaries(f,0,nav)
 registerYard(nav,f,[-1.05,-1.21,1.76,8.936],(x,z)=>{
  for(const [a,b,c,d,y] of stoop)if(x>=a&&x<c&&z>=b&&z<d)return y
  return inside(x,z,approach)?.148:null
 })
 registerYard(nav,f,[4.864,-9.11,8.91,10.46],(x,z)=>
  z<=driveEnd()&&Math.abs(x-centre(z))<=westDrive[2]*.5?driveTop:null)
}

/** @param {Frame} f @param {Detail} l */
export function westWalk(f,l){
 boundaries(f,l,null)
 const w=westDrive[2]*.5
 const end=driveEnd()
 for(const [a,b] of [[garage.z,straight],[straight,knee],[knee,end]]){
  const x=centre(a),X=centre(b)
  f.b.quad(f.p(X-w,driveTop,b),f.p(X+w,driveTop,b),
   f.p(x+w,driveTop,a),f.p(x-w,driveTop,a),0xb4ada3,M.CONCRETE,null,[0,0,1,(b-a)/3.317])
 }
 f.b.poly([ring(f,approach)],.148,concrete,M.CONCRETE)
 for(const [x,z,X,Z,h] of stoop){
  f.box((X+x)/2,(h+.106)/2,(Z+z)/2,X-x,h-.106,Z-z,stone,M.STONE)
 }
 if(!l)return
 for(const [x,z,X,Z,h] of stoop)f.box((x+X)/2,h-.019,Z+.013,X-x+.034,.046,.069,0xd2c6b3,M.STONE)
 for(let i=0;i<6;i++){
  const z=-6.817+i*2.834
  f.flat(centre(z),driveTop+.004,z,w*2,.016,0x817566,M.MATTE)
 }
 for(let i=0,j=approach.length-2;i<approach.length;j=i,i+=2){
  if(j===0||j===14)continue
  const q=span(f,approach[j],approach[j+1],approach[i],approach[i+1])
  q.box(0,.125,0,q.len,.052,.05,0x9d9080,M.CONCRETE)
 }
 // Low planted borders flank the entry. Keep the central lawn, the
 // porch, and the long sight line from the street to the garage open.
 const r=rng(90185)
 for(const [a,b,z,d] of [[-5.654,-1.209,1.124,1.99],[1.796,4.791,1.079,1.86],
  [-8.579,-6.516,1.937,4.382],[3.521,4.937,4.366,3.835]]){
  f.flat((a+b)/2,.115,z,b-a,d,0x725544,M.SOIL)
  for(let x=a+.327;x<b-.19;x+=.614){
   bush(f,x,.121,z+r.b(-.217,.178),r.b(.44,.708),r.b(.45,.871),r.pick([0x677738,0x38492b,0x8f9945,0x54673a]),r,l)
   if(l===2)tuft(f,x-.081,.117,z+d*.378,.463,.429,0x91a455,r)
  }
 }
 for(let i=0;i<11;i++)
  bush(f,8.961,.121,7.611-1.429*i,.204,.478,i%2?0x646f43:0x495735,r,l)
}
