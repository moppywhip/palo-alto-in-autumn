// California Avenue from Birch to the railway. The planting strips on
// either side of each crossing splay with the curb. Curb tops are separate
// from the asphalt survey, so the reveal can stay narrow at acute corners.
import {abs,max,min,rng,tint,M} from './palette.js'
import {inside} from './mesh.js'
import {ash,sidewalk} from './calAshPlan.js'
import {bush,tuft} from './garden.js'
import {curb,flax,calTreeGrate} from './calBirchGardens.js'

const median=[122.973,.137,123.25,-.293,130.331,-1.463,132.188,-1.484,
 144.93,-.483,145.482,-.219,145.28,.348,133.37,1.428,130.866,1.46,123.61,.697]
const beds=[
 [median,0],
 // End of parallel parking opposite the arcade.
 [[141.082,7.437,145.13,5.316,146.628,4.923,147.493,4.966,
   149.204,6.764,150.619,9.474,140.228,9.474],1],
 // Leave the crossing, drainage grates and the lamp landing uncovered.
 [[168.718,-9.994,175.726,-9.994,175.726,-4.98,174.758,-5.278,169.07,-9.308],2],
 [[180.824,-9.867,188.908,-9.818,190.828,-8.597,190.823,-6.182,189.84,-4.802,
   187.917,-4.675,187.28,-5.819,184.982,-5.819,184.611,-4.638,180.824,-4.647],2],
 [[169.152,5.587,170.082,4.984,175.748,4.984,175.748,8.931,
   169.971,8.931,168.898,6.144],1],
 [[180.878,4.974,185.068,4.974,187.436,9.432,180.878,9.432],1],
 // Small fanned verges west and east of Park Boulevard.
 [[229.063,-9.877,235.109,-9.865,235.109,-4.617,233.234,-4.61,231.824,-5.124],2],
 [[239.109,-8.211,248.71,-8.21,248.71,-4.664,239.109,-4.664],2],
 [[252.687,-9.415,259.708,-9.364,259.619,-6.291,
   258.765,-5.067,257.288,-4.75,252.687,-4.715],2],
 [[224.31,10.73,225.4,8.251,226.202,7.8,227.374,7.623,231.922,7.966,
   233.38,8.769,233.811,10.149,233.203,11.027],1],
 [[262.01,8.047,267.371,10.61,267.684,11.812,262.096,11.759],1],
 [[293.023,-6.006,295.465,-4.556,303.041,-4.58,303.174,-4.987,
   303.526,-6.401,304.425,-8.993,293.023,-8.993],2],
 // Two refuge islands with a gap between them for the station crossing.
 [[303.797,5.805,304.16,5.46,305.414,5.46,305.427,6.207,305.181,6.48,303.788,6.083],1],
 [[307.126,7.184,307.56,6.397,307.64,5.669,309.173,6.173,313.872,7.965,
   315.552,8.98,316.023,9.818,315.633,10.247,314.599,10.127],1]
]
const colors=[0x7e853d,0x706936,0x4a652e,0x626937,0x937542]
function planted(b,{p,kind,seed,box:[x,z,X,Z]},l){
 const q=ash(b)
 curb(q,null,p,sidewalk,true)
 const f=q.sub(0,0,0,sidewalk+.021)
 // Give every clump its own stream. Nearer blades and seed heads must
 // never shift the masses of the shrubs when the detail level changes.
 const step=kind===0?.584:.77
 let i=0
 for(let a=x+.286;a<X;a+=step)for(let d=z+.253;d<Z;d+=step){
  const r=rng(++i*733+seed)
  const u=a+r.b(-.123,.118),v=d+r.b(-.152,.176)
  if(!inside(u,v,p))continue
  if(kind===0){
   if(Math.hypot(u-131.25,v-.189)<.997)continue
   const h=.613+.176*Math.cos((u-134)*.209)
   bush(f,u,0,v,.491,h*r.b(.91,1.14),tint(0x384e25,r.b(.89,1.19)),r,l)
  }else if(kind===1){
   flax(f,l,r,u,v,r.b(.601,.99),r()>.789)
   if(l)tuft(f,u+.163,0,v,.574,r.b(.413,.633),r.pick(colors),r)
  }else{
   const c=r.pick(colors),flowers=r()>.762?r.pick([0x96528b,0xb4a4dc,0xe4cc94]):0
   bush(f,u,0,v,r.b(.398,.618),r.b(.363,.625),c,r,l,flowers)
   if(l)tuft(f,u-.222,0,v+.183,.418,.489,c,r)
  }
 }
 if(!kind){
  // Exposed round tree well with an outer concrete ring.
  const t=f.sub(131.253,.189)
  t.pole(0,0,-.018,.356,1.037,0xb8a783,M.CONCRETE,1.008,l?28:12)
  t.pole(0,0,.335,.007,.879,0x5f4c39,M.SOIL,.882,l?28:12)
  if(l)for(const u of [-.381,.381]){
   t.pole(u,0,.348,1.29,.037,0x8f7558,M.PLANK,.034,7)
   t.pipe([u,1.368,0],[0,1.403,0],.014,0x423832,M.MATTE,.016,6)
  }
 }
}
function well(b,[x,z,w,h],l){
 calTreeGrate(ash(b).sub(x,z,0,sidewalk),l,w,h)
}
export function avenueBeds(w,insert){
 const f=ash(null)
 for(const [j,[p,kind]]of beds.entries()){
  const xs=p.filter((_,i)=>!(i%2)),zs=p.filter((_,i)=>i%2)
  const box=[min(...xs),min(...zs),max(...xs),max(...zs)]
  const [x,z,X,Z]=box,s=f.sub((x+X)/2,(z+Z)/2)
  curb(f,w.nav,p,sidewalk,true)
  insert(s.x,s.z,planted,{p,kind,seed:29168+71*j,box},Math.hypot(X-x,Z-z)/2+1)
 }
 for(const t of w.data.t){
  const [x,z,,,,d]=t
  if(z<2470||z>2543||x< -765||x> -277)continue
  const u=(x-f.x)*f.u+(z-f.z)*f.v,v=(z-f.z)*f.u-(x-f.x)*f.v
  if(u<117||u>307||abs(v)>12.388)continue
  if(beds.some(([p])=>inside(u,v,p))){t[7]=5;continue}
  if(abs(v)<9.8||w.nav.skin(x,z)!==2)continue
  const width=abs(v)<11.062?1.046:1.282
  t[7]=5
  insert(x,z,well,[u,v,width,max(.183,d*.615+.047)],1.32)
 }
}
