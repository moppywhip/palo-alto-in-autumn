// The survey distinguishes paired transverse lines, wider scored panels
// and longitudinal stripes. Higher brightness values occur on the paint.
// Coordinates below are local to the outgoing arm, +z across the street.
import {M,pi,TAU,abs,floor,sin,cos,hypot,round,min,max,rng,tint,clamp} from './palette.js'
import {parkRise} from './calParkTable.js'
import {grade} from './aprons.js'
import {diagonalSurface} from './diagonal.js'
import {Frame} from './mesh.js'
import {pic,textFit} from './atlas.js'
const white=0xece6d8,cement=0xb8afa1,glue=0x69645d
const street=.028,length=1.496
export function paintCrossing(f,arm,l,ink=white){
 const [name,a,hw,k,data]=arm
 const [style,lo,hi,hold]=data,span=hi-lo,mid=(lo+hi)/2
 const random=rng(f.x*.649+f.z*11.84+a+173)
 if(style===2){
  // Saw cuts in a three-foot concrete grid with a narrower apron at
  // each end. Run the pattern beneath the curb to meet the full curve.
  f.flat(mid,.013,0,span-.02,2*hw+.341,glue,M.ROAD)
  let pitch=(span-.172)/5,step=.918,n=Math.ceil((hw+.15)/step)
  for(let i=0;i<5;i++){
   let x=lo+.085+(i+.5)*pitch
   if(!l){f.flat(x,.016,0,pitch-.01,2*hw+.363,cement,M.AGGREGATE);continue}
   for(let j=-n;j<n;j++){
    let v=j*step,e=v+step
    const z=(v+e)/2,c=tint(i===0||i===4?0xaea89e:cement,random.b(.963,1.039))
    f.flat(x,.016,z,pitch-.008,step-.008,c,M.AGGREGATE,[(x-5)/2.85,(v+1)/2.85,(x+pitch-5)/2.85,(e+1)/2.85])
   }
  }
  for(let side of [-1,1]){
   f.flat(mid+side*(span/2-.474),.018,0,.012,2*hw+.215,0x827a70,M.AGGREGATE)
   if(l===2)for(let i=0;i<11;i++){
    let z=random.b(-hw,hw)
    f.flat(mid+side*(span/2-.176),.019,z,random.b(.047,.291),random.b(.034,.072),0x948b7e,M.AGGREGATE)
   }
  }
 }
 if(style===3){
  let count=max(3,round((hw*2-.664)/1.068))
  let step=(hw*2-.889)/count
  for(let j=0;j<count;j++){
   let z=(j-(count-1)*.5)*step
   f.flat(mid,.025,z,span,.447*step,tint(ink,random.b(.882,1.037)),M.WHITELINE)
  }
 }else{
  const w=style===2?.274:.208
  for(let t of [lo,hi])f.flat(t,.022,0,w,2*hw+.451,ink,M.WHITELINE)
 }
 if(hold){
  const center=style===2?.429:.479
  f.flat(hold,.023,-center*hw,.317,hw*(center*2-.024),white,M.WHITELINE)
 }
}
function incline(t,y){return y+(.147-y)*clamp((t-.076)/(length-.076))}
export function onRamp(k,x,z){
 const [px,pz,u,v,w]=k
 const a=(x-px)*u+(z-pz)*v,b=(z-pz)*u-(x-px)*v
 if(k[8]==='apron')return grade(k,a,b)
 if(k[5])return diagonalSurface(k,a,b)
 if(abs(a)>w||b<-.278||b>length)return null
 const y=incline(b,parkRise(px,pz)??street)
 return y+max(0,(abs(a)-w+.421)/.421)*(.148-y)
}
function curbWord(name){
 return pic('stamp/'+name,240,38,(c,w,h)=>{
  textFit(c,name,121,20,235,33,'Sans',722,'#f2ece1',10)
  textFit(c,name,119,18,235,33,'Sans',722,'#4f514f',10)
 })
}
export function landing(b,r,l){
 const [x,z,a,w,name]=r
 const f=new Frame(b,x,z,a),v=w-.421,start=parkRise(x,z)??street
 const height=t=>incline(t,start)
 // Light brush-finished flares slope across the outer margin and down
 // the walking direction. The lower end overlaps the asphalt skin.
 const pt=(x,z,y=height(z))=>f.p(x,y,z)
 for(let s of [-1,1]){
  const outer0=pt(w*s,-.09,.148),outer1=pt(w*s,length,.148)
  const toe=pt(v*s,-.09,start),top=pt(v*s,length)
  if(s>0)b.quad(top,outer1,outer0,toe,cement,M.AGGREGATE)
  else b.quad(outer1,top,toe,outer0,cement,M.AGGREGATE)
  const A=pt(w*s,-.09,.012),B=pt(v*s,-.09,.012)
  if(s>0)b.quad(toe,outer0,A,B,0x918b83,M.AGGREGATE)
  else b.quad(outer0,toe,B,A,0x918b83,M.AGGREGATE)
  f.flat((v+.214)*s,.15,length+.081,.382,.134,0x968f85,M.AGGREGATE)
 }
 f.flat(0,start+.001,-.064,v*2,.284,0xc8bfae,M.AGGREGATE)
 b.quad(pt(-v,length),pt(v,length),pt(v,.076),pt(-v,.076),0xccc6b8,M.AGGREGATE)
 f.flat(0,.15,length+.067,v*2+.173,.148,0xbcb4a3,M.AGGREGATE)
 // Pale aggregate warning surface, clay soldier course and stamped name
 // follow the downtown pedestrian corners. All dimensions in metres.
 if(!l)return
 const half=v-.022
 // Short isolation joints at the toe and edges of a sloping panel.
 for(let a of [.091,.238,.929,1.348])tile(-v,v,a,a+.009,.007,glue,M.AGGREGATE)
 for(let j=1;j<3;j++)tile(-half,half,.252+.217*j,.259+.217*j,.01,0x807c76,M.AGGREGATE)
 for(let s of [-1,1]){
  let a=half*s
  tile(a-.005,a+.005,.236,.931,.01,0x817b69,M.AGGREGATE)
 }
 function tile(x1,x2,z1,z2,off,c,m,uv){
  const p=(x,z)=>pt(x,z,height(z)+off)
  b.quad(p(x1,z2),p(x2,z2),p(x2,z1),p(x1,z1),c,m,null,uv)
 }
 tile(-half,half,.259,.908,.008,name?0xaba7a0:0xd9ae54,M.AGGREGATE)
 if(l===2){
  for(let i=-floor((half-.022)/.062);i<=floor((half-.022)/.062);i++)for(let j=0;j<10;j++){
   const x=i*.062,z=.296+j*.063
   const y=height(z)+.011
   f.pole(x,z,y,.006,.014,name?0xe7dfd4:0xeec05c,M.MATTE,.011,5)
  }
 }
 if(!name)return
 for(let s of [-1,1]){
  const point=(m,k,h)=>{
   const hi=height(k)
   return pt((v+.421*m)*s,k,hi+(.148-hi)*m+h)
  }
  for(let j=0;j<3;j++)for(let d=0;d<2;d++){
   const t=.122+j*.133,T=t+.125,g=.018+d*.479,G=g+.461
   let row=[point(g,T,.006),point(G,T,.006),point(G,t,.006),point(g,t,.006)]
   if(s<0)row.reverse()
   b.quad(...row,j%2?0xad795f:0xbe8e72,M.AGGREGATE)
  }
 }
 tile(-v,v,.109,.228,.008,0xbbb4a7,M.AGGREGATE)
 tile(-.433,.433,.119,.219,.012,0xefdfca,M.SIGN,curbWord(name))
}


// Scored cast concrete and radial soldier courses between the two ramps.
// Preserve the measured curb endpoints and ease the section between
// them through the survey's mid-angle control point.
export function curvedCorner(b,pts,l){
 if(pts.length!==10||abs(abs(pts[4])-7.19)>.03||abs(abs(pts[5])-7.89)>.09)return false
 const A=pts.slice(0,2),B=pts.slice(-2)
 // The adjacent ramp's edge is tangent to these outer curb segments.
 const dir=(j,k)=>{
  let dx=pts[k]-pts[j],dz=pts[k+1]-pts[j+1]
  let w=hypot(dx,dz)
  return [dx/w,dz/w]
 }
 const a=dir(0,2),c=dir(6,8),w=hypot(A[0]-B[0],A[1]-B[1])
 const arm=w*1.039
 const edge=(t,y,z)=>{
  let s=1-t,p=s*s*(1+2*t),q=t*t*(3-2*t)
  const calc=i=>p*A[i]+q*B[i]+arm*t*s*(s*a[i]-t*c[i])
  const tan=i=>6*s*t*(B[i]-A[i])+arm*(s*(1-3*t)*a[i]+t*(3*t-2)*c[i])
  let dx=tan(0),dz=tan(1),k=z/hypot(dx,dz)
  return [calc(0)-dz*k,y,calc(1)+dx*k]
 }
 const band=(u,v,h,z,Z,col,mat=M.AGGREGATE)=>{
  b.quad(edge(u,h,Z),edge(v,h,Z),edge(v,h,z),edge(u,h,z),col,mat)
 }
 const n=l===2?28:l?14:5
 const rand=rng(A[0]+B[1]*3.721)
 for(let j=0;j<n;j++){
  let u=j/n,v=(j+1)/n
  band(u,v,.008,-.384,.107,0x999288)
  band(u,v,.157,-.097,.697,0xbdb6a9)
  band(u,v,.158,.112,.542,l?0x756054:0xb5816c)
  b.quad(edge(v,.012,-.097),edge(u,.012,-.097),edge(u,.157,-.097),edge(v,.157,-.097),0x938e87,M.AGGREGATE)
  if(l===2&&j%7===0)band(u,u+.002,.16,-.097,.107,0x80786b)
 }
 if(l){
  for(let size of [0,1]){
   let N=43+size*2
   for(let j=0;j<N;j++){
    let u=(j+.039)/N,v=(j+.961)/N,z=.12+size*.21
    const c=tint(rand.pick([0xa57962,0xb48a70,0xbe896a,0xa57763,0xb8876e]),rand.b(.946,1.093))
    band(u,v,.162,z,z+.202,c)
    if(l===2){
     band(u+.00031,v-.00031,.163,z+.006,z+.199,tint(c,1.061))
     if(rand()<.23)band(u+.005,u+.007,.164,z+.089,z+.122,tint(c,.8))
    }
   }
  }
 }
 return true
}

