// The four signals at the transition from Embarcadero to Galvez.
// Looking at the front of a mast, positive local Z faces traffic.
import {M,pi,mix,hypot,atan2,round,ceil} from './palette.js'
import {Frame,up,segment} from './mesh.js'
import {pic,textFit,sign} from './atlas.js'
import {connected} from './campusBoundary.js'
import {pathLevel} from './pathPaving.js'
import {crossings,galvezKerbs} from './galvezPlan.js'
import {pedestrian,head} from './junctions.js'
import {signalMast,signalBase} from './palySignal.js'
import {arrow,grate} from './macArthurPaving.js'

const steel=0xa9aaa3,back=0x35352f,edge=0xc9ccc7
const white=0xece6d9,gold=0xf0b349
const ground=(x,z)=>pathLevel(x,z)?.y??0
const approach=.558,real=.158
const arms=[
 [-512.334,694.183,-pi+real,15.681,false,'Embarcadero','Rd'],
 [-477.516,680.696,real,12.762,false,'Galvez','St'],
 [-474.917,718.433,pi/2+approach,13.271,true,'El Camino Real',''],
 [-510.586,667.018,-pi/2+approach,11.101,true,'El Camino Real','']
]
const posts=[
 [-479.482,685.68,0,false],[-512.226,668.287,0,true],
 [-477.958,716.571,1,false],[-514.887,694.379,1,true],
 [-478.694,691.357,4,true],[-476.938,715.892,4,false],
 [-519.042,666.493,5,true],[-515.852,693.266,5,false]
]
function mast(b,[x,z,a,L,axis,street,suffix],l){
 const q=new Frame(b,x,z,a,ground(x,z))
 signalMast(q,l,L,axis,true)
 // A third head above the inside through lane, and the green
 // overhead street name on a pair of stainless saddles.
 const w=street==='Galvez'?2.367:3.516,h=.558,u=-L*.337
 const add=q.sub(-L*.72,0,0,5.872)
 add.box(0,0,-.026,.718,1.436,.079,back,M.METAL)
 head(add,l,axis)
 if(l){
  add.box(0,0,-.081,.105,1.014,.081,0x4b4a43,M.METAL)
  for(let side of [-1,1])add.box(0,.392*side,-.105,.423,.069,.071,steel,M.METAL)
 }
 const shade=0x1e553f
 q.box(u,5.291,.235,w+.057,h+.058,.073,edge,M.METAL)
 q.front(u,5.291,.276,w,h,shade)
 q.front(u,5.291,.279,w-.052,h-.052,0xf4f3dc)
 q.front(u,5.291,.283,w-.083,h-.083,shade)
 if(l){
  for(let s of [-1,1]){
   const j=u+s*w*.333
   q.box(j,5.322,.136,.087,.861,.103,steel,M.METAL)
   q.box(j,5.552,.027,.095,.279,.231,steel,M.METAL)
  }
  const face=pic('galvez blade '+street,512,85,c=>{
   textFit(c,street,suffix?216:256,43,suffix?386:479,57,'Narrow',630,'#fff',1)
   if(suffix)textFit(c,suffix,452,37,65,34,'Narrow',620,'#fff',1)
  })
  sign(q,u,5.291,.287,w-.139,h-.088,face,0xfffff1)
  for(let s of [-1,1]){
   q.box(u,5.29+.168*s,.17,w-.048,.036,.056,steel,M.METAL)
   q.box(u+s*w*.452,5.29,.168,.06,.52,.042,steel,M.METAL)
  }
 }
}
function walk(b,[x,z,index,first],l){
 const [a,c]=crossings[index],dest=first?c:a
 const q=new Frame(b,x,z,atan2(x-dest[0],dest[1]-z),ground(x,z))
 signalBase(q,l,3.166)
 pedestrian(q,l,index<2)
}
function kerb(b,[[x,z,h],[X,Z,H]],l){
 const d=hypot(X-x,Z-z),n=ceil(d/2.171)
 const q=segment(b,x,z,X,Z)
 const pt=(u,r,offset=0)=>q.p((u-.5)*d,mix(h,H,u)+offset,r)
 const y=(u,w)=>q.p((u-.5)*d,-.041,w)
 // Face each return both ways. Curbs cross a small change of
 // datum between El Camino and Galvez, and taper at the drops.
 const rim=0xb3aba1
 for(let side of [-1,1]){
  const a=side<0?0:1,v=1-a
  b.quad(y(a,0),y(v,0),pt(v,0),pt(a,0),rim,M.CONCRETE)
 }
 for(let j=0;j<n;j++){
  const a=(j+.006)/n,v=(j+.994)/n
  b.quad(pt(a,.082,.007),pt(v,.082,.007),pt(v,-.077,.007),pt(a,-.077,.007),0xc2b9ab,M.CONCRETE,up)
 }
 // Recessed steel drains on the four long approaches. Use the same
 // fall as the roadway for both the concrete collar and the grate.
 if(d>13&&(x> -485||x< -495)&&l){
  let s=x< -495?-1:1
  const a=q.sub((x> -468?1:-1)*(d*.5-2.338),s*.314)
  const surface=pathLevel(a.x,a.z)
  if(surface?.q.skin===1){
   a.y=surface.y-.118
   a.flat(0,.124,0,.806,.548,0x8b867c,M.CONCRETE)
   grate(a,l===2)
   for(let side of [-1,1])a.flat(side*.358,.127,0,.021,.513,0x575550,M.METAL)
  }
 }
 if(l===2&&n>2){
  for(let i=1;i<n;i++){
   const u=i/n,t=.016/d
   b.quad(pt(u-t,.081,.009),pt(u+t,.081,.009),pt(u+t,-.077,.009),pt(u-t,-.077,.009),0x736e64,M.CONCRETE,up)
  }
 }
}

// Lines over the short approach follow the incline all the way to
// campus. The bright curb lips and tactile pads sit in the same frame.
function line(b,a,c,width=.105,ink=white,lift=.012){
 const q=segment(b,...a,...c),n=q.x< -515?ceil(q.len/.285):1
 const pt=(i,s)=>{
  const [x,,z]=q.p((i/n-.5)*q.len,0,s*width*.5)
  const hit=pathLevel(x,z)
  return [x,lift+(hit?.q.skin===1?hit.y:0),z]
 }
 for(let i=0;i<n;i++)b.quad(pt(i,1),pt(i+1,1),pt(i+1,-1),pt(i,-1),ink,M.WHITELINE,up)
}
function crossing(b,[a,c]){
 const len=hypot(c[0]-a[0],c[1]-a[1]),u=(c[0]-a[0])/len,v=(c[1]-a[1])/len
 for(let side of [-1,1]){
  const x=-1.418*v*side,z=1.418*u*side
  line(b,[a[0]+x+u*.21,a[1]+z+v*.21],[c[0]+x-u*.21,c[1]+z-v*.21],.149,white,.021)
 }
}
const ramps=[
 [-478.274,683.148,-1.266,1.877],[-514.637,669.361,-.05,1.834],
 [-480.311,715.657,pi/2,1.597],[-511.854,698.144,-1.132,1.641],
 [-514.612,697.593,.605,1.215],[-519.571,699.477,.753,1.384],
 [-476.579,723.925,-.426,1.563],[-473.839,731.384,-.519,1.799],
 [-477.067,694.537,1.06,1.791],[-478.783,713.425,.336,1.736]
]
function texture(b,[x,z,a,w],l){
 const q=new Frame(b,x,z,a)
 const p=(u,v,h)=>{
  const [x,,z]=q.p(u,0,v)
  return [x,ground(x,z)+h,z]
 }
 for(let j=0;j<10;j++)for(let k=0;k<4;k++){
  const x=w*(j/10-.5),z=.153*k-.306,X=x+.1*w,Z=z+.153
  b.quad(p(x,Z,.014),p(X,Z,.014),p(X,z,.014),p(x,z,.014),0xe7aa27,M.METAL,up)
 }
 if(l===2){
  const nx=round(w/.065),step=w/nx
  for(let i=0;i<nx;i++)for(let j=0;j<9;j++){
   const [u,y,v]=p((i+.5-nx*.5)*step,(j-4)*.064,.014)
   new Frame(b,u,v).pole(0,0,y,.0087,.0154,0xedb741,M.METAL,.011,5)
  }
 }
}
function striped(b,_,l){
 // Both El Camino stop bars end before the skewed crosswalks.
 for(const [a,c]of [
  [[-504.476,670.076],[-490.547,672.289]],
  [[-498.881,721.592],[-483.317,723.857]],
  [[-476.364,711.988],[-472.605,705.937]],
  [[-519.617,684.377],[-520.813,690.569]]
 ])line(b,a,c,.318,white,.022)
 // Tapering center turn lanes along El Camino. Short skips in the
 // bike lane at the two merges differ from the pocket stripes.
 const strip=(a,c,width,ink,n=0,f=.418)=>{
  if(!n)return line(b,a,c,width,ink)
  const xy=t=>[mix(a[0],c[0],t),mix(a[1],c[1],t)]
  for(let j=0;j<n;j++)line(b,xy((j+.036)/n),xy((j+.036+f)/n),width,ink)
 }
 for(let s of [-.118,.118]){
  strip([-476.039,710.097+s],[-443.652,730.018+s],.092,gold)
 }
 strip([-488.791,644.04],[-493.048,670.878],.114,white)
 strip([-495.012,721.936],[-501.341,757.998],.111,white)
 for(let s of [-1,1])strip([-476.761-1.79*s,710.654+2.879*s],[-445.734-1.79*s,730.064+2.879*s],.1,white,5)
 strip([-499.786,666.546],[-495.991,644.038],.114,white)
 strip([-491.256,757.902],[-485.928,725.639],.123,white)
 strip([-480.289,724.671],[-469.125,720.639],.114,white)
 strip([-480.331,726.539],[-476.577,724.314],.164,white)
 strip([-484.071,741.524],[-480.746,729.682],.113,white,4)
 strip([-520.849,680.621],[-517.089,682.163],.114,white)
 strip([-522.186,683.754],[-517.114,684.682],.114,gold)
 strip([-522.968,688.664],[-520.846,688.98],.095,white)
 arrow(new Frame(b,-490.231,663.76,pi+real),-1,.019)
 arrow(new Frame(b,-498.757,732.613,real),-1,.019)
 if(!l)return
 for(let [x,z,a] of [[-493.214,664.337,pi+real],[-492.177,731.63,real],[-466.314,714.646,-pi*.5+approach]]){
  const q=new Frame(b,x,z,a)
  for(let k of [-1,1]){
   q.flat(k*.936,.008,0,.023,2.124,0x3c3c3e,M.ROAD)
   q.flat(0,.008,k*1.05,1.881,.024,0x39383a,M.ROAD)
  }
 }
}

export function galvez(world,insert){
 if(!connected)return
 const item=([x,z,...rest],fn,radius,foot)=>{
  insert(x,z,fn,[x,z,...rest],radius)
  if(foot)world.nav.disc(x,z,foot)
 }
 const ribbon=([a,c],fn)=>{
  const d=hypot(c[0]-a[0],c[1]-a[1])
  insert((a[0]+c[0])/2,(a[1]+c[1])/2,fn,[a,c],d/2+2.34)
 }
 for(let p of galvezKerbs)ribbon(p,kerb)
 for(let p of crossings)ribbon(p,crossing)
 for(let p of ramps)item(p,texture,3)
 for(let p of arms){
  item(p,mast,21,.242)
  world.light.add(p[0],p[1],8.76,.656)
 }
 for(let p of posts)item(p,walk,4,.185)
 insert(-491,699,striped,null,85)
}
