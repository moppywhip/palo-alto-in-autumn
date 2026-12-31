// California Avenue pedestrian subway. The 2012 Palo Alto Bike and
// Pedestrian Plan, p. 60, documents the walk-bike mazes and painted
// descent. The present blue passage is a community marine mural.
// https://morganmurals.com/california-avenue-underpass-mural-renovation-project/
import {Frame,up,down} from './mesh.js'
import {M,pi,ceil,abs,max,min,clamp,cos,sin,mix,tint} from './palette.js'
import {angle,half,run,point,parkMouth,almaMouth,parkHead,almaHead} from './calUnderCuts.js'
import {sections,depth,maze,parkY} from './calUnderPlan.js'
import {fence,drain,bulkhead,handrail,warnings,steel,zinc,iron,stone} from './calUnderDetail.js'
import {ocean} from './calUnderOcean.js'

const wallBlue=0x4798b9,azure=0x6bb3c9,coping=.247,H=2.536
const origin=point(parkMouth),span=(almaMouth-parkMouth)/run
const along=x=>(x-parkMouth)/run
const height=u=>depth(parkMouth+u*run)

function seam(f,u,y,l){
 if(!l)return
 f.flat(u,y+.005,0,.014,half*2,0x777872,M.STONE)
 for(let side of [-1,1]){
  f.flat(u-side*.029,y+.005,side*1.101,.026,.123,0x8b887d,M.STONE)
 }
}
// Six distinct printed panels fill the bore. On the incline, the coping
// cuts off the image at street grade instead of squashing the sea life.
function paintedWall(f,s,u,U,v,V,id,a,b,l){
 const y=height(u),Y=height(U),z=s*half
 const A=f.p(u,y-.009,z),B=f.p(U,Y-.009,z),C=f.p(U,V,z),D=f.p(u,v,z)
 const n=[s*f.v,0,-s*f.u]
 if(!l){
  f.b.quad(A,B,C,D,wallBlue,M.STUCCO,n)
  return
 }
 const [left,bottom,right,top]=ocean(id)
 const uv=t=>mix(left,right,s<0?t:1-t)
 const scale=max(H,V-Y,v-y)
 const vertices=[
  [A,uv(a),bottom,.744],[B,uv(b),bottom,.744],
  [C,uv(b),mix(bottom,top,clamp((V-Y)/scale)),1],
  [D,uv(a),mix(bottom,top,clamp((v-y)/scale)),1]
 ]
 const mesh=f.b,j=mesh.vi
 mesh.space(4,6)
 for(const i of s<0?[0,1,2,3]:[1,0,3,2]){
  const [p,x,y,c]=vertices[i]
  mesh.vert(p,n,0xffffff,M.SIGN,x,y,c)
 }
 mesh.idx(j,j+1,j+2);mesh.idx(j,j+2,j+3)
 // A rubbed grey toe on the cast wall, rising with the pavement.
 const edge=s*(half-.008)
 mesh.quad(f.p(u,y-.01,edge),f.p(U,Y-.01,edge),f.p(U,Y+.053,edge),f.p(u,y+.053,edge),
  0x939691,M.CONCRETE,n,null,[.63,.63,.91,.91])
}
function header(f,u,s,l){
 const q=f.sub(u,0,-s*pi/2),soffit=height(u)+H
 const h=coping-soffit
 q.box(0,soffit+h/2,-.102,half*2+.352,h,.239,wallBlue,M.STUCCO)
 q.box(0,coping,-.08,half*2+.452,.062,.321,0xc1b89e,M.CONCRETE)
 q.box(0,soffit+.023,.018,half*2+.21,.042,.046,0x427a91,M.METAL)
 warnings(q,soffit+.252,l)
 fence(q.sub(0,-.112),half*2+.286,coping+.018,l,0x687576)
}
function chicane(f,[x,d,n],l){
 const u=along(x),y=height(u),q=f.sub(u,0,-d*pi/2,y)
 const a=-half+.082,b=-n,H=1.001,steelBlue=0x526d73
 for(const p of [a,b]){
  q.pole(p,0,.001,.033,.093,iron,M.METAL,.095,l===2?12:6)
  q.pole(p,0,.026,H-.111,.039,steelBlue,M.METAL,.039,l===2?10:6,false)
  if(l){
   for(const h of [.303,.721,.826])q.pole(p,0,h,.058,.04,0xf1c965,M.MATTE,.04,9)
   for(let d of [-1,1])q.pole(p,.069*d,.031,.012,.012,zinc,M.METAL,.012,6)
  }
 }
 const r=.086
 for(let s of [-1,1]){
  const at=s<0?a+r:b-r
  for(let j=0;j<4;j++){
   const p=i=>[at+s*r*cos(i*pi/8),H-r+r*sin(i*pi/8),0]
   q.pipe(p(j),p(j+1),.039,steelBlue,M.METAL,.039,7,false)
  }
 }
 q.pipe([a+r,H,0],[b-r,H,0],.039,steelBlue,M.METAL,.039,8,false)
 for(const h of [.217,.663])q.pipe([a,h,0],[b,h,0],.028,steelBlue,M.METAL,.028,6,false)
 if(!l)return
 const w=(b-a-.102)/6
 for(let j=0;j<6;j++){
  const c=j%2?0xf4f1d6:0xc34a34
  q.box(a+.051+(j+.5)*w,.673,0,w,.091,.066,c,M.METAL)
 }
 for(let j=1;j<4;j++)q.box(mix(a,b,j/4),.432,0,.02,.446,.022,0x506064,M.METAL,15)
}
function bore(b,p,l){
 const f=new Frame(b,...origin,angle)
 const delta=span/12
 for(let i=0;i<6;i++){
  const u=delta*i*2,U=u+delta*2
  const y=height(u)+H,h=height(U)+H
  for(let s of [-1,1]){
   const id=s<0?i:[4,3,5,0,1,2][i]
   paintedWall(f,s,u,U,y,h,id,0,1,l)
  }
  b.quad(f.p(u,y,-half-.018),f.p(U,h,-half-.018),f.p(U,h,half+.018),f.p(u,y,half+.018),
   0xaca899,M.CONCRETE,down,null,.849)
  if(l){
   for(let d of [-1,1]){
    const z=d*(half-.061)
    f.beam([u,y-.029,z],[U,h-.029,z],.051,.129,0x568a9a,M.METAL)
   }
   f.pipe([u,y-.019,0],[U,h-.019,0],.017,steel,M.METAL,.017,6,false)
   if(i>0)for(let d of [-1,1]){
    f.box(u,y-H/2,d*(half-.004),.014,H,.016,0x367089,M.STONE,15)
   }
  }
 }
 for(let i=0;i<12;i++){
  const u=(i+.5)*delta,y=height(u)+H
  bulkhead(f.sub(u,0,0,y-.024),l)
  if(l){
   f.box(u-delta/2,y-.027,0,.014,.018,half*2,0x746c60,M.STONE)
   seam(f,u-delta/2,height(u-delta/2),l)
  }
 }
 for(const rail of maze)chicane(f,rail,l)
 for(let u of [.259,span-.259])drain(f.sub(u,0,pi/2,height(u)),2*half-.012,l)
 header(f,0,-1,l)
 header(f,span,1,l)
}
function descent(b,west,l){
 const f=new Frame(b,...origin,angle)
 const start=along(west?parkHead:almaMouth),end=along(west?parkMouth:almaHead)
 const length=end-start
 const panel=length/3
 const cuts=[...sections.map(([x])=>along(x)).filter(u=>u>start+.001&&u<end-.001),
  start,start+panel,start+2*panel,end].sort((a,b)=>a-b)
 for(const s of [-1,1]){
  const z=s*half
  for(let i=1;i<cuts.length;i++){
   const u=cuts[i-1],U=cuts[i],panelIndex=Math.floor(((u+U)*.5-start)/panel)
   const id=(west?[3,5,2]:[1,0,4])[panelIndex]
   paintedWall(f,s,u,U,coping-.017,coping-.017,(id+(s>0?3:0))%6,
    (u-start)/panel-panelIndex,(U-start)/panel-panelIndex,l)
   const outer=z+s*.212
   const y=height(u),Y=height(U)
   const n=[-s*f.v,0,s*f.u]
   b.quad(f.p(u,y-.08,outer),f.p(U,Y-.08,outer),f.p(U,coping,outer),f.p(u,coping,outer),stone,M.CONCRETE,n)
  }
  const q=f.sub((start+end)/2,z+s*.103)
  q.box(0,coping-.032,0,length,.068,.234,0xbeb7a6,M.CONCRETE,31)
  q.box(0,.146,s*.097,length,.144,.049,0xafac9f,M.CONCRETE,31)
  fence(q,length,coping,l,0x778789)
  // Steel handrail, set in from the wall, starts where the depth can
  // accommodate it. A short right-angle return closes off both ends.
  const lo=west?start+7.97:start,hi=west?end:end-9.28
  const h=(u)=>height(u)+.881
  const hand=f.sub((lo+hi)/2,z)
  handrail(hand,hi-lo,h(lo),h(hi),-s*.109,l)
  for(const u of [lo,hi])f.pipe([u,h(u),z],[u,h(u),z-s*.109],.024,zinc,M.METAL,.024,6,false)
 }
 if(l){
  for(let j=1;j<9;j++){
   const u=mix(start,end,j/9)
   seam(f,u,height(u),l)
  }
 }
}
export function tunnelSite(insert){
 insert(...point((parkMouth+almaMouth)/2),bore,null,25)
 insert(...point((parkMouth+parkHead)/2),descent,true,16)
 insert(...point((almaMouth+almaHead)/2),descent,false,16)
}
