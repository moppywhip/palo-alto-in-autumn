// Laser profiles on the two flights. The elevation interpolates through
// the stair nosings. The lower landing turns ninety degrees to the right.
// At the top a low planter keeps the pedestrian area clear of the walk
// below, while the curved parapet projects over De Novo's arched window.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng,clamp,tint} from './palette.js'
import {bush} from './garden.js'

const toe=96.804,first=2.278,left=99.082,right=100.616,top=4.29
const base=.144,level=1.592,bend=36.846,second=4.303,north=35.175
const walk=0xc89976,ivory=0xf3deba,edge=0xf9edd1,plaster=M.STUCCO,bronze=0x41352d
export function plazaHeight(x,z){
 if(x<96.72||x>102.219||z<north||z>42.469)return null
 if(z<bend&&x<left)return base+(level-base)*clamp((x-toe+.074)/first)
 if(x>=left&&x<=right)return level+(top-level)*clamp((z-bend+.074)/second)
 return x>right&&z>=41.394?top:null
}
// The coarse city raster misses the narrow dogleg entirely. Reuse
// the indoor 12.5 cm grid and join the street west of the first riser.
export const galleryGrid=[95.25,34.705,61,68,4+10*61]
export function stairWalls(g){
 // The other two sides are the building's walls. A deeper stone plinth
 // fills the otherwise inaccessible inside elbow under the next flight.
 for(let a of [
  [96.788,36.783,99.106,36.783,.118],
  [99.106,36.783,99.106,41.961,.114],
  [99.106,41.961,99.364,42.331,.127],
  [99.364,42.331,102.225,42.331,.147],
  [96.853,36.892,97.036,37.551,.177],
  [97.036,37.551,99.081,37.857,.212],
  [100.616,41.344,102.207,41.357,.101],
  [102.207,41.357,102.207,42.415,.114]
 ])g.wall(...a)
 g.disc(95.798,33.175,.571)
}
function steps(f,l,N,d,h,w,facade){
 const u=d/N,r=h/N,D=facade?.316:.223
 for(let i=0;i<N;i++){
  const x=u*(i+.5),y=r*(i+1),c=tint(walk,1.043-.114*cos(i*2.1))
  f.box(x,y-.129,0,u,.178,w-.034,c,M.BRICKWALK,31)
  f.box(x,y-.021,0,u-.001,.042,w-.07,c,M.TRAVERTINE,27)
  f.box(x-u*.5+.006,y-.019,0,.041,.034,w-.051,tint(c,.764),M.LIMESTONE)
  if(l===2){
   f.flat(x-u*.5+.041,y+.001,0,.017,w-.089,bronze,M.IRON)
   for(let j=-2;j<=2;j++)f.flat(x+.013,y+.002,j*w/6,u-.045,.006,ivory)
  }
 }
 // A sloping soffit carrying the width of the stair over the glazing.
 f.beam([0,-D*.5,0],[d,h-D*.5,0],D,w-.014,ivory,plaster)
 for(let s of [-1,1]){
  const z=(w/2-.125)*s
  if(s===1){
   // The solid outer parapet follows the pitch of the stair. Ease
   // the railing into both landings with the short horizontal ends.
   const t=w/2-.069
   f.beam([0,.394,t],[d,h+.394,t],1.096,.198,ivory,plaster)
   f.beam([-.037,.989,t],[d+.041,h+.989,t],.088,.218,edge,M.STONE)
   f.beam([-.026,.91,t],[d+.017,h+.91,t],.032,.213,0xd5bc98,plaster)
  }
  if(!l)continue
  const y=.829
  f.pipe([-.073,y,z-s*.065],[d+.096,h+y,z-s*.065],.034,bronze,M.METAL)
  for(let i=0;i<=N;i+=N>10?3:2){
   const x=i*u
   f.pipe([x,y+i*r-.004,z-s*.066],[x,y+i*r-.103,z-s*.066],.014,bronze,M.METAL)
   f.pipe([x,y+i*r-.108,z-s*.066],[x,y+i*r-.108,z+s*.117],.013,bronze,M.METAL)
  }
 }
}
function apron(f,l){
 // Each curved face is swept along the arc of the returned parapet.
 const count=l===2?24:l?16:10
 const p=(j,r,h)=>{
  const a=(1-j/count)*pi*.74+pi*.26
  return f.p(100.731+r*cos(a),h,41.99+r*sin(a))
 }
 for(let i=0;i<count;i++){
  const strips=[
   [1.675,top-.419,1.675,top+.859,ivory],
   [1.675,top+.859,1.7,top+.873,edge],[1.7,top+.873,1.7,top+.943,ivory],
   [1.7,top+.943,1.417,top+.943,edge],[1.417,top+.943,1.417,top+.867,ivory],
   [1.417,top+.867,1.447,top+.858,edge],[1.447,top+.858,1.447,top-.018,ivory]
  ]
  for(let [r,y,R,Y,c]of strips){
   const a=p(i,r,y),b=p(i+1,r,y),u=p(i,R,Y),v=p(i+1,R,Y)
   f.b.quad(a,b,v,u,c,plaster)
  }
  for(let [rad,h]of [[1.675,top-.418],[1.46,top]]){
   let a=p(i,rad,h),b=p(i+1,rad,h),o=f.p(100.731,h,41.99)
   if(rad>1.5)f.b.tri(a,o,b,ivory,plaster)
   else f.b.tri(a,b,o,walk,M.BRICKWALK)
  }
 }
 // Return the solid wall to the entrance pier along the bridge.
 const x=100.731+1.558*cos(.26*pi),z=41.99+1.558*sin(.26*pi)
 f.beam([x,top+.24,z],[102.241,top+.24,43.12],1.325,.223,ivory,plaster)
 f.beam([x,top+.905,z],[102.232,top+.905,43.12],.089,.251,edge,M.STONE)
 f.box(99.171,top+.23,41.543,.23,1.327,.934,ivory,plaster)
 f.box(99.17,top+.907,41.564,.241,.086,.874,edge,M.STONE)
 f.box(100.741,top-.227,41.627,3.035,.447,1.317,ivory,plaster)
 f.box(102.11,top-.324,42.397,.206,.561,.975,ivory,plaster)
 f.box(101.463,top-.232,42.654,1.58,.449,.868,ivory,plaster,39)
 f.flat(100.739,top+.003,41.609,3.021,1.434,walk,M.BRICKWALK)
 f.flat(101.333,top+.004,42.552,1.839,1.012,walk,M.BRICKWALK)
 for(let j=0;j<2;j++){
  const q=f.sub(100.044+j*1.209,42.806,0,top)
  q.box(0,.263,0,1.136,.536,.626,0xb17b5a,M.STONE)
  q.box(0,.536,0,1.182,.073,.684,0xc38c6e,M.STONE)
  q.box(0,.578,0,1.082,.026,.575,0x51321d,M.SOIL)
  if(l)for(let i=0;i<4;i++)bush(q,(i-1.5)*.239,.537,.043*cos(i),.253,.323,i%2?0x56763c:0x446c44,rng(i+j*5+10),l,i%3?0:0xf3bfad)
 }
}
export function galleryStair(b,l){
 const f=new Frame(b)
 steps(f.sub(toe,-.006+(north+bend)/2,0,base),l,8,first,level-base,bend-north,false)
 steps(f.sub((left+right)/2,bend,pi/2,level),l,15,second,top-level,right-left,true)
 f.box((right+left)/2,level/2-.038,(north+bend)/2,right-left,level+.076,bend-north,ivory,plaster)
 f.flat((right+left)/2,level+.002,(north+bend)/2,right-left,bend-north,walk,M.BRICKWALK)
 f.box(96.832,.685,36.767,.203,1.091,.212,ivory,plaster)
 f.box(96.836,1.231,36.767,.221,.061,.233,edge,M.LIMESTONE)
 f.box(97.956,.495,36.844,2.293,.812,.224,ivory,plaster)
 f.b.tri([96.804,.901,36.956],[99.109,.901,36.956],[99.109,1.791,36.956],ivory,plaster)
 // The shallow fan of masonry visible outside the stair cheek.
 f.beam([97.943,.819,36.96],[97.943,.173,37.915],.279,2.289,0xdac6a5,M.STUCCO)
 for(let i=0;i<3;i++)f.box(97.956,.238+i*.211,37.789-i*.302,2.333,.172,.312,0xbb9279,M.LIMESTONE)
 f.box(99.132,1.91,36.802,.232,1.305,.351,ivory,plaster)
 f.box(99.869,.813,36.879,1.533,1.582,.279,ivory,plaster)
 f.box(99.131,2.564,36.795,.256,.093,.359,edge,M.LIMESTONE)
 f.box(99.158,1.017,37.44,.214,1.613,1.197,ivory,plaster)
 apron(f,l)
 // Round planter at the foot of the stair, visible on the city exhibit.
 f.pole(95.798,33.175,.114,.508,.513,ivory,M.TRAVERTINE,.591,18)
 f.pole(95.798,33.175,.615,.091,.627,edge,M.STONE,.637,18)
 f.pole(95.798,33.175,.702,.021,.546,0x59402c,M.SOIL,.546,18)
 if(l){
  const R=rng(1190)
  for(let i=0;i<6;i++)bush(f,95.798+.304*cos(i*pi/3),.708,33.175+.296*sin(i*pi/3),.298,.541,R.pick([0x526c34,0x67824a]),R,l,i%2?0xfecc7a:0xfff5cd)
 }
}

// The cut-out over the glass is concave at its foot, then flattens into
// the underside of the landing. It is separate from the stair stringer.
export function archBelowStair(b,l){
 const n=l===2?22:12
 function point(i,back=false,high=false){
  const t=i/n,z=37.132+4.247*t
  let y=high?1.814+2.527*t:.159+1.948*t**.52+1.711*t
  return [back?100.579:99.043,y,z]
 }
 for(let j=0;j<n;j++){
  const a=point(j),d=point(j+1)
  b.quad(a,d,point(j+1,false,true),point(j,false,true),ivory,plaster)
  b.quad(d,a,point(j,true),point(j+1,true),0xe4cba4,plaster)
 }
 b.quad(point(0),point(0,false,true),point(0,true,true),point(0,true),ivory,plaster)
 const f=new Frame(b)
 f.box(99.186,.953,37.021,.218,1.804,.361,ivory,plaster)
 f.box(99.736,.842,37.018,1.517,1.594,.399,ivory,plaster)
 f.box(99.773,.936,37.767,1.512,1.712,.596,ivory,plaster)
}
