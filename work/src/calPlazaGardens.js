// Narrow planting beds on the curved passenger loop. The four cuts
// around the fountain open towards the crossings. The two lower beds
// along the ramp stop short of the walk from the station.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {inside} from './mesh.js'
import {ash} from './calAshPlan.js'
import {parkY} from './calUnderPlan.js'
import {curb,flax,calTreeGrate} from './calBirchGardens.js'
import {bikeRack} from './calAshPatios.js'
import {bush,tuft} from './garden.js'

const beds=[
 [325.819,2.442,326.719,1.374,327.265,1.521,327.036,2.659,326.332,3.241,325.925,3.089],
 [328.927,1.162,330.617,.263,334.615,-.327,334.74,.734,331.132,1.697,330.464,2.746,329.167,2.926,328.693,2.289],
 [336.273,-.187,338.137,-.584,341.143,.623,341.461,1.456,340.569,2.621,339.026,2.308,338.279,1.325,336.563,.798],
 [331.724,10.967,332.708,10.703,334.474,11.275,334.911,11.69,336.16,11.215,338.063,11.597,338.639,12.849,337.216,13.221,335.134,13.087,332.44,12.227],
 [342.831,14.857,345.113,15.724,345.934,16.127,346.174,17.219,345.282,17.098,343.714,16.594],
 [349.108,13.453,351.281,12.828,361.651,12.765,367.392,13.071,372.246,12.848,374.156,13.597,374.428,14.119,349.661,14.108],
 [352.356,17.171,356.035,17.199,355.428,17.852,353.063,17.828],
 [363.732,17.232,372.814,17.301,371.001,18.027,369.183,18.755,367.251,18.083,364.349,17.966],
 [354.184,20.137,358.973,20.221,362.651,20.194,365.101,20.668,363.065,21.247,360.418,21.407,356.946,20.913],
 [375.351,2.558,376.247,4.371,376.325,14.02,375.513,13.893,374.313,11.932,374.026,7.031]
]
const trees=[[341.94,6.716,.233],[349.53,6.649,.211],[356.772,6.171,.214],[363.389,6.052,.229]]
const colors=[0x85854d,0x627039,0x7c8037,0x9a9b5c,0x949766,0x534537,0x626837]
const flowers=[0xf0e4bd,0xbf89af,0xb17e67,0xc9caab,0x8988bc]
function plot(b,{p,index,x,z,X,Z},l){
 const f=ash(b),low=index>3&&index!==9,y=parkY+(low?.027:.119)
 curb(f,null,p,parkY,low)
 let j=0
 // Derive coordinates and colours before level-dependent branches.
 const step=index===5?.557:low?.458:.519
 for(let u=x+.187;u<X;u+=step)for(let v=z+.134;v<Z;v+=step){
  const r=rng(63+4381*index+3577*(++j))
  const a=u+r.b(-.191,.132),d=v+r.b(-.116,.187)
  if(!inside(a,d,p)||!inside(a-.134,d,p)||!inside(a+.125,d,p))continue
  const c=r.pick(colors),iris=r(),h=r.b(.31,.54),flower=r()>.629?r.pick(flowers):0
  if(iris>.68||index===0||index===9){
   flax(f.sub(0,0,0,y),l,r,a,d,r.b(.54,index===9?1.4:.897),iris>.856)
  }else{
   bush(f,a,y-.039,d,r.b(.267,.44),h,c,r,l,flower)
  }
  if(l)tuft(f,a-.132,y+.015,d+.161,.386,h*.84,tint(c,1.071),r)
 }
}

// Ochre bands and cool triangular scoring continue under each square
// frame. Keep the joints open to the original concrete slab beneath.
function grove(b,_,l){
 const q=ash(b).sub(0,0,0,parkY)
 const face=(a,c,d,c0)=>b.tri(a,d,c,c0,M.CONCRETE,[0,1,0])
 const tile=(u,v,s,t,seed)=>{
  const p=(x,z)=>q.p(u+x*s*.493,.0035,v+z*t*.493)
  const a=p(-1,-1),c=p(1,-1),d=p(1,1),e=p(-1,1)
  const colors=[0xbaaa92,0xc2b4a1,0xbaa387,0xb9ac99,0xbda995,0xb9a68b,0xc2b39d]
  const warm=[0xb58365,0xba9174,0xc18b6c,0xae7a62]
  const gold=seed%13===1||seed%19===11
  const C=tint(colors[seed%7],1.008-.034*cos(731*seed))
  const D=gold?warm[seed%4]:tint(colors[(seed+29)%7],.981)
  if(seed%3===1){face(a,c,d,C);face(a,d,e,D)}
  else{face(a,c,e,D);face(c,d,e,C)}
 }
 const w=3.501,h=3.148
 for(let i=0;i<8;i++)for(let j=0;j<3;j++)tile(340.78+i*w,3.748+j*h,w,h,73*i+7*j+24)
 for(const [x,z,size]of trees)calTreeGrate(q.sub(x,z,0,.0067),l,1.198,size)
}

function racks(b,_,l){
 const f=ash(b)
 for(let [i,c]of [0x7a4730,0,0x476274].entries()){
  const q=f.sub(356.912+i*2.333,17.469,-pi/65,parkY)
  bikeRack(q,l,c)
 }
}
export function plazaGardens(w,insert){
 const f=ash(null)
 for(let [index,p] of beds.entries()){
  const px=p.filter((v,i)=>!(i%2)),pz=p.filter((v,i)=>i%2)
  const x=Math.min(...px),X=Math.max(...px),z=Math.min(...pz),Z=Math.max(...pz)
  const q=f.sub((x+X)/2,(z+Z)/2)
  curb(f,w.nav,p,parkY,true)
  insert(q.x,q.z,plot,{p,index,x,z,X,Z},Math.hypot(X-x,Z-z)/2+1)
 }
 const court=f.sub(353.016,6.93)
 insert(court.x,court.z,grove,null,15.86)
 for(const t of w.data.t){
  const x=t[0]-f.x,z=t[1]-f.z
  if(x<311||x>387||z< -53||z> -4)continue
  const u=x*f.u+z*f.v,v=z*f.u-x*f.v
  if(trees.some(([a,b])=>Math.hypot(u-a,v-b)<.35)||beds.some(p=>inside(u,v,p)))t[7]=5
 }
 const racksCenter=f.sub(359.245,17.538)
 w.nav.rect(racksCenter,0,0,6.442,.559,.06)
 insert(racksCenter.x,racksCenter.z,racks,null,3.992)
}
