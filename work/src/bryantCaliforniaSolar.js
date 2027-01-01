// Roofs at 2257. The ridge lines run inland from Bryant. Each array
// sits on its own pitch and the reveals expose the eaves from below.
import {M,hypot,tint} from './palette.js'
import {W,rake} from './bryantNeighborsRoof.js'

const white=0xeeeae1,timber=0xd0b595,edge=0x383737,shingle=0x716453
const rack=0x495459,cells=0x29353c

// The lower story follows the polygon supplied with the parcel. Above
// it, a broad gable faces the street. The narrower rear wing is offset
// toward the California Avenue side.
export const streetRoof={
 x:185.91,X:192.505,z:2478.182,r:4.134,peak:8.186,slope:.332,
 front:186.826,rear:192.083,half:3.192,
 panels:[
  [186.555,189.746,2474.354,2477.893,3,2],
  [186.555,189.746,2478.471,2482.01,3,2]
 ]
}
export const gardenRoof={
 x:191.822,X:203.097,z:2477.162,r:2.954,peak:7.643,slope:.332,
 front:191.94,rear:202.34,half:2.056,
 panels:[
  [194.081,201.813,2474.655,2476.439,7,1],
  [195.794,201.575,2477.854,2479.637,5,1],
  [194.016,195.145,2477.854,2479.637,1,1]
 ]
}

// x is measured along the ridge. a and b are the two z limits on one
// face of the roof. Use the same function for roof, rack and glazing.
function array(f,l,height,x,X,a,b,n,m){
 const point=(x,z,y)=>f.p(x,height(z)+y,z)
 const pane=(a,b,x,X,h,c)=>f.b.quad(point(x,a,h),point(x,b,h),point(X,b,h),point(X,a,h),c,M.GLASS)
 if(!l){
  pane(a,b,x,X,.102,cells)
  return
 }
 f.beam([(x+X)/2,height(a)+.083,a],[(x+X)/2,height(b)+.083,b],.066,X-x,rack,M.METAL)
 const dx=(X-x)/n,dz=(b-a)/m
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  const u=x+i*dx,v=a+j*dz
  pane(v+.014,v+dz-.014,u+.014,u+dx-.014,.128,tint(cells,.96+.027*((i*3+j*7)%5)))
  if(l<2)continue
  for(let k=1;k<4;k++){
   const z=v+dz*k/4
   f.box(u+dx/2,height(z)+.129,z,dx-.029,.007,.008,0x535f66,M.METAL,31)
  }
 }
 for(let z of [a,b])f.box((x+X)/2,height(z)+.104,z,X-x+.029,.065,.031,edge,M.METAL)
}

// The soffit follows the slope. Thin black flashing caps the much
// deeper pale fascia. Extend the gable wall only to the wall corners.
function pitch(f,l,{x,X,z,r,peak,slope,front,rear,half,panels}){
 const height=t=>peak-Math.abs(t-z)*slope
 const p=(x,z,h)=>f.p(x,height(z)+h,z)
 for(let s of [-1,1]){
  const a=s===1?z:z-r,b=a+r,w=X-x,d=hypot(r,r*slope)
  f.b.quad(p(x,a,0),p(x,b,0),p(X,b,0),p(X,a,0),shingle,M.ROOF,null,[0,0,d/2.74,w/2.74])
  f.b.quad(p(x,a,-.138),p(X,a,-.138),p(X,b,-.138),p(x,b,-.138),timber,M.PLANK,null,[0,0,w/1.98,d/1.98])
  for(let u of [x,X]){
   const q=f.sub(u,z,W)
   rake(q,s*r,0,height(z+s*r)-.072,peak-.072,.148,.083,white,M.PLANK)
   if(l)rake(q,s*(r+.017),0,height(z+s*(r+.017))+.002,peak+.002,.041,.104,edge,M.METAL)
  }
  f.box((x+X)/2,height(z+r)-.079,z+s*r,w,.156,.099,white,M.PLANK)
  if(l)f.box((x+X)/2,height(z+r)-.008,z+s*(r+.02),w+.08,.076,.113,edge,M.METAL)
  if(l===2){
   // Tails beyond the stucco wall, and a pair of outriggers under
   // the overhanging rake, leave the boards visible in between.
   const k=Math.round((rear-front)/.59),e=z+s*(half-.03),t=z+s*(r-.021)
   for(let j=0;j<=k;j++){
    const u=front+j*(rear-front)/k
    f.beam([u,height(e)-.181,e],[u,height(t)-.181,t],.116,.057,timber,M.PLANK)
   }
   if(front>x)for(let v of [z+s*r*.33,z+s*r*.84]){
    f.box((x+front)/2,height(v)-.179,v,front-x,.122,.077,timber,M.PLANK,59)
   }
  }
 }
 f.box((x+X)/2,peak-.012,z,X-x+.072,.078,.161,tint(shingle,1.12),M.ROOF)
 for(let [u,s]of [[front,-1],[rear,1]]){
  const base=height(z+half)-.197
  f.b.tri(f.p(u,base,z+s*half),f.p(u,base,z-s*half),f.p(u,peak-.093,z),
   white,M.STUCCO,[s,0,0],[0,0,half,0,half/2,(peak-base)*.5])
 }
 for(const panel of panels)array(f,l,height,...panel)
}

function light(f,l,x,z,y,w,d){
 f.box(x,y-.41,z,w,.82,d,white,M.STUCCO)
 f.box(x,y,z,w+.155,.135,d+.155,edge,M.METAL)
 f.flat(x,y+.072,z,w-.031,d-.031,0x687874,M.GLASS)
 if(l)for(let s of [-1,1])f.box(x,y+.056,z+s*(d+.052)/2,w+.184,.056,.082,0x9e9b90,M.METAL)
}

export function solarGables(f,l){
 for(const a of [gardenRoof,streetRoof]){
  const {front,rear,z,half,peak,slope}=a
  const base=peak-slope*half-.197
  f.box((front+rear)/2,(base+3.873)/2,z,rear-front,base-3.873,half*2,white,M.STUCCO,31)
  pitch(f,l,a)
 }
 // Low rectangular curbs stand proud of the rear roof and cast short
 // shadows on the shingles. Their dark glazing is visible from above.
 light(f,l,193.29,2475.702,7.868,1.178,1.051)
 light(f,l,192.674,2478.944,7.912,.572,1.192)
 light(f,l,202.437,2475.991,7.533,1.054,.638)
 light(f,l,202.167,2478.75,7.552,.611,.663)
}
