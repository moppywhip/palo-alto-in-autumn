import {Batch,unit,normal,up,add,mul,sub} from './mesh.js'
import {M,pi,TAU,rng,min,sin,cos,max,round,floor,tint,blend,clamp} from './palette.js'
import {bladeId,bladeBank,widthOf} from './leaf.js'
import {limb} from './botany.js'

const boards=[
 [0x526329,0x4e7036,0x455724,0x5b761e,0x526834,0x646f26],
 [0x285335,0x385839,0x406623,0x30522a,0x416036,0x506724],
 [0x7d845f,0x697f6b,0x707e54,0x586e45,0x738244,0x768a6f],
 [0x475f27,0x315520,0x324d31,0x41632a,0x536730,0x426330]]
const blooms=[0xe6d1a6,0xc63f35,0xededd0,0xdb8090,0xb23f40,0xdcb982]
const blades=[[43,44,38],[38,39,43,44],[34,35,45,46],[43,44,49,39]]
const spin=2.39996323
// Nine contiguous values per instance. Multiple objects in a continuous
// planting share form and leaf colour but have their own rotation and pose.
export function cluster(b,x,y,z,r,h,c,type,flower=0){
 const q=rng(178.371*x+56.58*z+317*y)
 const form=(u,v)=>type*3+clamp(round(1.661*u+.787*v-1.202+q.b(-.229,.228)),0,2)
 if(h>r*2.34&&h>1.15){
  // Avoid stretching a single layer of leaves over a two-metre hedge.
  b.growth.push(x,y,z,r*.968,h*.671,c,form(r,h*.671),q()*TAU,0)
  y+=h*.346;h*=.655;r*=.981
 }
 b.growth.push(x,y,z,r,h,c,form(r,h),q()*TAU,flower)
}

// Irrigated borders stand slightly above the lawn. Vary the edge within
// the clearance of the fitted bed. World UVs keep the chips continuous
// where neighbouring plants share the same patch of soil.
function mulch(b,x,z,r,h,l){
 let R=rng(671*x+723*z),hue=R.pick([0x886343,0x6f4c32,0x6d4a33,0x775439,0x916947])
 const segments=l===2?13:7,offset=R()*TAU
 let center=[x,.119,z],previous,first
 b.space(segments+1,3*segments)
 const root=b.vert(center,up,hue,M.SOIL,x/3.4,-z/3.4,.541)
 for(let k=0;k<segments;k++){
  let angle=k*TAU/segments+offset
  let far=r*R.b(.836,1.147)
  let X=x+cos(angle)*far,Z=z+sin(angle)*far
  const j=b.vert([X,.108,Z],up,hue,M.SOIL,X/3.4,-Z/3.4,R.b(.877,1))
  if(k)b.idx(root,j,previous)
  else first=j
  previous=j
 }
 b.idx(root,first,previous)
}
export function plantBed(b,bed,lod){
 if(!b.growth)return
 for(let j=0;j<bed.length;j+=7){
  if(!lod&&bed[j+3]<.653)continue
  if(lod)mulch(b,bed[j],bed[j+1],bed[j+2],bed[j+3],lod)
  cluster(b,bed[j],.106,bed[j+1],bed[j+2],bed[j+3],bed[j+4],bed[j+5],bed[j+6])
 }
}
// One set of placements per streaming cell. Painting, fall colour and
// botanical form are inferred. Position, crown size and height come from
// the calibrated low returns, clipped against the actual walkable mesh.
export function understory(data,insert){
 if(!data.shrub)return
 let groups=new Map()
 const q=data.shrub
 for(let i=0;i<q.length;i+=3){
  const x=q[i]/8,z=q[i+1]/8,rad=floor(q[i+2]/1000)*.01,h=(q[i+2]%1000)*.01
  const key=floor(x/45)*1000+floor(z/45)
  const choose=rng(floor((x+3)/11.57)*87.17+floor((z+6)/10.9)*712.232)
  const one=rng(x*2.804-z*2.535)
  // Smaller plants interspersed with the hedges have a more silvery,
  // fine-textured appearance than the larger evergreen background species.
  let type=h>1.86?choose.pick([0,1,1,3,3]):h<.61?choose.pick([0,0,1,2,2,2,3]):choose.pick([0,0,1,1,2,3])
  let c=choose.pick(boards[type])
  const flower=(choose()<.091&&h<1.62)?choose.pick(blooms):0
  if(h>1.17&&one()<.116)c=blend(c,one.pick([0x732921,0xa0572d,0x8d472c]),.788)
  let list=groups.get(key)
  if(!list){groups.set(key,list=[]);insert(x,z,plantBed,list)}
  list.push(x,z,rad,h,tint(c,one.b(.907,1.163)),type,flower)
 }
}
const gray=(k)=>tint(0xffffff,k)
function sprig(b,p,axis,w,h,r,col,bank,normal,shade){
 const angle=r.b(-pi,pi)
 const side=unit(...add(mul([cos(angle),0,sin(angle)],.73),normal))
 const X=mul(unit(...cross(axis,side)),w*.5),Y=mul(axis,h*.5)
 const t=(bank+1)*2
 b.quad(sub(sub(p,X),Y),add(sub(p,Y),X),add(add(p,X),Y),add(sub(p,X),Y),
  col,M.SHRUB,normal,[t,0,t+1,1],[shade*.687,shade*.793,shade,shade])
}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
// Tiny bracts over a short stem. RGB comes from the instance on the Mac.
// Material 18 is restricted to petals in these plant meshes.
function floret(b,p,azimuth,r,l){
 const N=unit(cos(azimuth),r.b(.47,1.69),sin(azimuth))
 const I=normal(N,up),J=normal(N,I),radius=r.b(.023,.05)
 const scale=max(3,l+2)
 for(let j=0;j<scale;j++){
  let a=j*TAU/scale,u=add(mul(I,radius*cos(a)),mul(J,radius*sin(a)))
  let v=mul(normal(N,u),radius*.487)
  let c=add(add(p,u),mul(N,radius*.517)),n=unit(...sub(N,mul(u,12)))
  b.quad(p,sub(c,v),add(c,mul(u,.224)),add(c,v),gray(r.b(.751,1)),M.MATTE,n,null,[.611,.925,1,.953])
 }
 b.ball(add(p,mul(N,.006)),.014,.012,.014,0xe6ad37,M.STUCCO,5,2,.833)
}
function blade(b,p,D,a,side,L,id,light,r,young,R,Y){
 const U=unit(...add(D,mul(side,a))),V=normal(U,side)
 const dir=unit(U[0]+V[0]*.122,U[1]*.543+V[1]*.21+r.b(-.373,.324),U[2]+V[2]*.122)
 const lateral=normal(dir,up),lift=normal(lateral,dir),twist=r.b(-.972,1.074)
 const binormal=unit(...add(mul(lateral,cos(twist)),mul(lift,sin(twist))))
 let width=widthOf(id)*L*r.b(.853,1.098)
 const tiny=mul(binormal,width*.5)
 // Alternate leaves clasp the shoot at their narrow end. A bend in
 // each lamina catches a separate highlight along the main vein.
 const n=normal(tiny,dir),mid=add(mul(dir,L*.472),mul(n,r.b(-.003,.084)*L))
 const q=mul(dir,L)
 const bank=bladeBank(id),m=bladeId(id)
 const c=young?0xffea97:gray(r.b(.866,1.042))
 const A=mul(tiny,.971)
 b.space(6,12)
 for(let j=0;j<3;j++){
  let Q=j===0?[0,0,0]:j===1?mid:q
  const N=unit(...add(n,mul(dir,.21*(j-1))))
  const NN=unit(N[0]*R,N[1]*Y,N[2]*R)
  for(let k of [-1,1]){
   const a=add(Q,mul(A,k))
   b.vert([p[0]+a[0]/R,p[1]+a[1]/Y,p[2]+a[2]/R],NN,c,m,bank+(k+1)*.5,j*.5,light*(.757+.119*j))
  }
  let t=b.vi-1
  if(j){b.idx(t-3,t-2,t);b.idx(t-3,t,t-1)}
 }
}
const radial=[.461,.754,1.096],vertical=[.696,1.087,1.67]
function shoot(b,id,family,parent,origin,W,h,azimuth,r,sun,size,l,blossom){
 const rear=add(origin,mul(W,-h))
 const v=unit(cos(azimuth),r.b(-.374,.761),sin(azimuth))
 const side=normal(W,v)
 const k=r.pick([0x726244,0x604d32,0x827648,0x655841])
 b.tube(parent,rear,.008,.0044,k,125,3,false)
 b.tube(rear,origin,.0047,.0017,k,125,3,false)
 const slots=family===2?7:family===0?6:5
 const stem=unit(W[0]*radial[id],W[1]*vertical[id],W[2]*radial[id])
 let turn=r()*2.517
 let one=r.pick(blades[family])
 for(let j=0;j<slots;j++){
  let p=add(rear,mul(W,h*(.276+.724*j/(slots-1))))
  let x=turn+j*(family===0?pi*.477:spin)
  let e=unit(...add(mul(side,cos(x)),mul(normal(W,side),sin(x))))
  for(let a of [-1,1]){
   let len=size*r.b(.81,1.11)*(1-.19*j/slots)
   blade(b,p,stem,r.b(1.17,2.13)*a,e,len,one,sun,r,j===slots-1&&r()<.34,radial[id],vertical[id])
  }
 }
 if(blossom&&l>=2)floret(b,origin,azimuth,r,l)
}
export function shrubModel(model,l){
 if(model>=ornamentalStart&&model<gardenModels)return ornamental(model,l)
 if(model>=12&&model<ornamentalStart)return hedgeModel(model,l)
 const type=floor(model/3),variant=model%3,r=rng(531.4+model*178.529)
 const b=new Batch(2800)
 const compact=type===0,low=type===2
 const shape=compact?.769:low?1.291:1.017
 const stem=low?0x574932:0x564229
 let buds=[]
 for(let j=0;j<19;j++){
  let a=spin*j,az=r.b(-.26,.26)+a
  let h=(j+.413)/19,t=pow(1-h*h,shape*.586)
  const x=cos(az),z=sin(az)
  let t0=r.b(.799,1.026)*t
  const start=[x*.094,.024,z*.103]
  const elbow=[x*t0*.44,.148+h*.34,z*t0*.44]
  let point=[x*t0*.877,.255+h*.644,z*t0*.877]
  buds.push([point,h,az])
  if(l>0){
   b.tube(start,elbow,.026,.017,stem,125,l>2?5:3,false)
   b.tube(elbow,point,.017,.009,stem,125,l>2?4:3,false)
  }
 }
 // A dark half-height layer gives the plant volume. It is made of
 // individual sprays so rays can pass between separate stems.
 const inside=rng(65232+model*11.313)
 for(let j=0;j<(l===0?10:l===1?27:41);j++){
  let a=j*spin+inside.b(-.41,.41)
  let h=inside.b(.247,.649),t=inside.b(.211,.51)
  let c=cos(a),s=sin(a),N=unit(c*1.194,(h-.39)*3.4,s*1.194)
  const p=[t*c,h,t*s]
  const dir=unit(c*.542,1,s*.542)
  const w=l===0?1.421:l===1?.894:l===2?.733:.587
  sprig(b,p,dir,w,inside.b(.84,1.18)*w*.692,inside,gray(l===0?.873:.638),type*2+j%2,N,.726)
 }
 const ends=l===0?0:l===1?2:4
 for(let [index,[center,h,a]]of buds.entries()){
  for(let k=0;k<ends;k++){
   const m=rng(379.311+875*model+index*347.162+k*753.285)
   let angle=a+k*spin
   let N=unit(cos(a)*(.89-h*.347),h*1.461-.53,sin(a)*(.89-h*.347))
   let tip=add(center,[(cos(angle)*m.b(.063,.188)),m.b(-.084,.092),sin(angle)*m.b(.064,.19)])
   let W=unit(.412*cos(a)+cos(angle)*.341,.591+h*.547,.412*sin(a)+sin(angle)*.341)
   const bank=type*2+(k+index)%2
   let short=low?.866:1
   const wide=m.b(.412,.594)*(l===1?1.266:1)*short
   const L=m.b(.447,.626)*(l===1?1:.887)
   let c=gray(m.b(.801,1.041))
   let light=.725+h*.339
   const sink=l<2?0:l===2?.094:.208
   const extent=l<2?1:l===2?.837:.663
   const inset=add(tip,mul(N,-sink))
   // Keep the colour and mass inside the crown. Reserve all terminal
   // shoots for geometry with individual leaf normals at sidewalk range.
   if(l<3||k<3)sprig(b,inset,W,wide*extent,L*extent,m,tint(c,l<=2?1:.861),bank,N,light)
   if(l>=2){
    const sprays=l===2?1:l===3?2+variant:3+variant*2
    const size=type===0?.064:type===1?.091:type===2?.102:.096
    for(let i=0;i<sprays;i++){
     let u=angle+spin*i
     let y=add(tip,[cos(u)*.141,m.b(.04,.143),sin(u)*.141])
     let dir=unit(.41*W[0]+cos(u)*.53,.383+h*.183,.41*W[2]+sin(u)*.53)
     shoot(b,variant,type,center,y,dir,m.b(.163,.283),u,m,light*1.018,size,l,i===0&&m()<.33)
    }
   }
  }
 }
 return b
}
const pow=Math.pow


// Individual lengths of clipped hedge. Four cuts give each section
// different stems, individual protruding shoots and interlocking ends.
// The xz dimensions scale together. Y follows the measured shearing line.
export const gardenModels=28
export function clippedBed(f,x,z,w,h,tone,l,width=1,seed=0,base=.112){
 const b=f.b,r=rng(seed+f.x*8+f.z*181.2)
 if(!b.growth){
  const n=Math.ceil(w/(width*.48))
  for(let j=0;j<n;j++){
   const p=f.sub(x+w*((j+.5)/n-.5),z)
   p.box(0,base+h*.531,0,w/n+.01,h*.866,width*.786,tint(tone,r.b(.785,.93)),M.MOSS)
   if(l){
    const top=tint(tone,r.b(.933,1.01))
    for(let s of [-1,1])b.spray(p.p(0,base+h*.535,width*s*.386),p.a,.012,width*1.11,h*1.16,r.b(-.08,.08),top,M.SHRUB,[-f.v*s,.18,f.u*s],.91)
   }
  }
  return
 }
 let n=max(1,round(w/(1.148*width))),block=w/n,scale=block/1.144
 // Alternate narrow hedge runs and the lower, softly sheared forms.
 for(let j=0;j<n;j++){
  let u=block*(j+.5)-w/2
  let q=f.sub(x+u,z+r.b(-.014,.014))
  const k=12+4*(h>1.747*scale?1:0)+floor(3.99999*r())
  b.growth.push(q.x,base+f.y,q.z,scale,h+r.b(-.027,.029),tint(tone,r.b(.938,1.046)),
   k,-q.a+r.b(-.022,.022)+(r()<.5?0:pi),0)
 }
}
// Author the sprays in metres, then convert the complete basis to
// the unit-height instance frame. Scaling the stem alone stretches
// diagonal leaves to two or three times their width in a deep hedge.
function screenSpray(b,p,N,w,h,H,r,col,bank,shade){
 const t=(bank+1)*2,roll=r.b(-.839,.855)
 let U=normal(N,unit(r.b(-.187,.238),1,r.b(-.19,.184)))
 let V=normal(U,N)
 function column(vec,k){return [vec[0]*k,vec[1]*k/H,vec[2]*k]}
 const X=column(add(mul(U,cos(roll)),mul(V,sin(roll))),w*.5)
 const Y=column(add(mul(V,cos(roll)),mul(U,-sin(roll))),h*.5)
 const NN=unit(N[0],N[1]*H,N[2])
 b.quad(sub(sub(p,X),Y),add(sub(p,Y),X),add(add(p,X),Y),add(sub(p,X),Y),
  col,M.SHRUB,NN,[t,0,t+1,1],[shade*.799,shade*.763,shade,shade])
}
function hedgeModel(model,l){
 const b=new Batch(3000),tall=model>=16,id=model%4,H=tall?2.49:1.169
 const r=rng(3109+id*157)
 const timber=[0x574b34,0x776151,0x685133],species=[38,39,43,44]
 // Main growth is trained along the length of the run. Branches split
 // below the first leaf, leaving interrupted views through the bottom.
 function leader(x,r){
  let tx=x+r.b(-.067,.067),z=r.b(-.081,.081),h=r.b(.593,.885),mid=[tx,.331,z],tip=[x,h,z+.039]
  if(l>=1){
   let wood=r.pick(timber)
   b.tube([x,0,0],mid,.038,.019,wood,125,6,false)
   b.tube(mid,tip,.02,.007,wood,125,6,false)
   for(let i=0;i<13;i++){
    const y=.096+i/13*.57
    const p=[tx,y,z],t=[tx+r.b(-.241,.241),y+r.b(.086,.314),r.b(-.342,.342)]
    b.tube(p,t,.0081,.0035,wood,125,4,false)
   }
  }
 }
 for(let s of [-1,1])leader(s*.305,rng(id*78+s))
 // Shadow masses are sprays of real leaves, each seen from both sides.
 // Adjacent lengths overlap by only the depth of the outermost shoots.
 const rows=tall?9:5
 for(let side of [-1,1])for(let j=0;j<rows;j++)for(let a=0;a<4;a++){
  let h=.101+(j/(rows-1))*.792+r.b(-.028,.032)
  const n=unit(r.b(-.411,.411),h*.546+r.b(-.187,.193),side)
  const p=[(a-1.5)*.297+r.b(-.075,.069),h,r.b(.178,.293)*side]
  let u=r.b(.614,.762),v=r.b(.56,.734)
  screenSpray(b,p,n,u,v,H,r,gray(r.b(.409,.713)),2+(a+j+id)%2,.671+.26*h)
 }
 // The canopy is sheared to a near prism. Project young twigs onto
 // its two long faces, ends, and crown. Replace the fine leaves with
 // paired sprigs of the same tint and orientation at distance.
 const clips=[0,82,131,257,367],count=clips[l]
 for(let j=0;j<count;j++){
  const q=rng(992*j+model*583+43)
  let u=(1+j*.754877666+q.b(-.033,.033))%1
  let v=(1+j*.569840296+q.b(-.042,.042))%1
  let x=(u-.5)*1.133,z=0,y=.062+.893*v,s=j&1?1:-1
  const k=(j*13)%30
  let n
  if(k<5){
   z=(v-.5)*.814
   y=.969+q.b(-.012,.008)
   n=unit(q.b(-.411,.411),1,q.b(-.486,.486))
  }else if(k<9){
   z=(u-.5)*.811
   x=s*.55
   n=unit(s,q.b(.049,.684),q.b(-.315,.315))
  }else{
   z=s*(.443-.028*(1-y)**3)
   n=unit(q.b(-.365,.355),q.b(.087,.571),s)
  }
  const light=.852+y*.307+q.b(-.109,.093)
  const W=unit(n[0]+q.b(-.572,.522),n[1]+q.b(.021,.677),n[2]+q.b(-.452,.496))
  const position=[x,y,z]
  let p=sub(position,mul([W[0],W[1]/H,W[2]],q.b(.053,.144)))
  if(j<131){
   const w=(l<2?.497:.427)*q.b(.842,1.238)
   let cp=add(p,mul([n[0],n[1]*.6,n[2]],l<2?-.018:-.069))
   screenSpray(b,cp,n,w*1.061,w*1.231,H,q,gray(q.b(.793,1.071)),2+j%2,light)
  }
  if(l<2||l===2&&j%2)continue
  const rear=sub(p,mul([W[0],W[1]/H,W[2]],q.b(.133,.237)))
  const side=normal(W,unit(q.b(-.4,.426),.744,q.b(-.731,.693)))
  const other=normal(W,side),az=q()*TAU,m=q.pick(species)
  const h=q.b(.163,.235)
  b.tube(rear,p,.0041,.0023,q.pick(timber),125,3,false)
  let pairs=l===2?4:6
  for(let i=0;i<pairs;i++){
   let a=az+1.46*i
   let radial=add(mul(side,cos(a)),mul(other,sin(a)))
   let top=add(p,mul([W[0],W[1]/H,W[2]],h*((i+.5)/pairs-.587)))
   const len=q.b(.073,.125)*((i+1)===pairs?.764:1)
   for(let j of [-1,1]){
    const spring=(i+1)===pairs&&q()<.207
    blade(b,top,W,q.b(1.041,2.242)*j,radial,len,m,light,q,spring,1,H)
   }
  }
 }
 // Long leaves underneath the sheared crown bend to the light along
 // the upper surface. Keep a few cm of the greenest growth above it.
 for(let i=0;i<b.vi;i++){
  const j=5*i,y=b.v[j+1],z=b.v[j+2]
  const e=.975+.005*sin(b.v[j]*19+id)+.005*sin(z*17+model)
  if(y>e)b.v[j+1]=e+Math.atan((y-e)*31)*.018
  if(y<.049&&b.n[4*i+3]!==125)b.v[j+1]=.049-.028*Math.atan((.049-y)*18)
  if(Math.abs(z)>.494)b.v[j+2]=Math.sign(z)*(.494+.047*Math.atan((Math.abs(z)-.494)*13))
 }
 return b
}

// Small trees between the lawn and the eaves. Their low fork, smooth
// stems and open crown are very different from mature street trees.
// The skeleton and the length of each shoot stay constant across the
// five distances. At curb range the terminal pairs have their own
// leaf shapes, tangents and lighting, including the undersides.
export const ornamentalStart=20
export function smallTree(f,x,z,h,r,c,seed,bloom,sparse){
 const u=rng(seed*47.731+x*6.13+z),p=f.p(x,.094,z)
 const variant=sparse?6+floor(u()*2):(h>2.3*r?0:3)+floor(u()*3)
 f.b.growth.push(...p,r,h,c,ornamentalStart+variant,u()*TAU+f.a,bloom)
}
function ornamental(model,l){
 const variant=model-ornamentalStart
 const r=rng(537+variant*7.391),b=new Batch(2400)
 const broad=variant>=3&&variant<6,open=variant>=6,multi=(variant%3===1)||open
 const R=open?1.286:broad?2.286:1.577,H=broad?3.558:4.304
 const tone=r.pick([0x715844,0x795d46,0x87715b,0x7d6750])
 const parts=l===0?4:l===1?5:l<4?7:10,root=multi?.023:.057
 const barkR=rng(7213+variant)
 // Follow the tangent at each fork. In a unit-height instance the
 // branch would otherwise have a fat, elliptical section when level.
 const trunkPath=(controls,widths,color,mat,detail)=>{
  const Y=H/R,count=controls.length
  const P=controls.map(([x,y,z])=>[x,y*Y,z])
  const at=(i)=>P[clamp(i,0,count-1)]
  const first=b.vi,steps=l<2?1:l===2?2:3,points=[],radii=[]
  for(let j=0;j<count-1;j++)for(let k=0;k<steps;k++){
   let t=k/steps,u=1-t
   const d=mul(sub(at(j+1),at(j-1)),.44)
   const e=mul(sub(at(j+2),at(j)),.44)
   let p=add(add(mul(at(j),u*u*(1+2*t)),mul(at(j+1),t*t*(1+2*u))),sub(mul(d,t*u*u),mul(e,t*t*u)))
   if(k)p[0]+=widths[j]*.108*sin(1.39*j+k+variant)
   points.push(p);radii.push(u*widths[j]+t*widths[j+1])
  }
  points.push(P[count-1]);radii.push(widths[count-1])
  limb(b,points,radii,color,mat,detail,barkR)
  for(let i=first;i<b.vi;i++){
   b.v[i*5+1]/=Y
   let j=i*4,n=unit(b.n[j],b.n[j+1]*Y,b.n[j+2])
   for(let k=0;k<3;k++)b.n[j+k]=round(n[k]*126)
  }
 }
 const trunk=[0,-.026,0],fork=[r.b(-.04,.04),multi?.056:.209,r.b(-.047,.053)]
 b.tube(trunk,fork,root*1.288,root,tone,M.BARK,parts+2,false,.681)
 // The lowest branches start above the grasses, even on the shortest
 // forms. Include an independent, tapering leader at the centre.
 const buds=[],sides=multi?6:5
 for(let j=0;j<sides;j++){
  const a=j*spin+r.b(-.311,.236),radius=j===0?.067:r.b(.4,.568),high=j===0?.926:r.b(.612,.839)
  const at=(d,y,angle=a)=>[d*cos(angle),y,d*sin(angle)]
  let p=multi?at(.052,j*.001):fork
  let bend=at(radius*.174,.306,a+r.b(-.431,.49))
  let mid=at(radius*.521,.446+(high-.6)*.203,a-.11)
  let tip=at(radius,.563+(high-.6)*.614,a+r.b(-.214,.172))
  let tone1=tint(tone,r.b(.88,1.131)),width=j===0?.032:r.b(.018,.029)
  trunkPath([p,bend,mid,tip],[(multi?1.15:1)*width,.861*width,.631*width,.334*width],tone1,M.BARK,parts)
  for(let k=0;k<4;k++){
   let angle=a+(k-.5)*spin
   let base=k===0?mid:tip
   let reach=k===0?.437:r.b(.175,.382)
   const end=add(base,at(reach,k===0?r.b(.062,.193):(high-base[1])+r.b(-.059,.073),angle))
   const elbow=add(add(mul(base,.487),mul(end,.513)),at(.064,r.b(-.054,.063),angle-.75))
   trunkPath([base,elbow,end],[.012,.0075,.0033],tone1,125,max(3,parts-2))
   for(let s=0;s<5;s++){
    let a=angle+s*spin+r.b(-.217,.211)
    let u=s===0||s===1?elbow:end
    let target=add(u,at(r.b(.099,.182),min(.987-u[1],r.b(.01,.121)),a))
    buds.push([u,target,a,r.b(.81,1.081)])
   }
  }
 }
 for(let j=0;j<buds.length;j++){
  const [u,p,a,scale]=buds[j],v=sub(p,u),N=unit(p[0],(p[1]-.681)*1.423,p[2])
  let axis=unit(v[0]*.684,.042+v[1],v[2]*.684)
  let g=rng(11.14+84.16*j+3.76*variant)
  let c=tint(tone,g.b(.706,1.164)),exposure=min(1,(.52+p[1]*.48)*scale)
  if(l)b.tube(u,p,.0043,.0021,c,125,3,false,.794)
  const bank=(variant%3)*2+(j&1)
  // A few dead tips and the old seed capsules persist past leaf fall.
  if(open&&g()<.446){
   if(l>=2){
    const a=add(p,[.021,.038,.012])
    b.tube(p,a,.0015,.0011,c,125,3,false,.888)
    b.ball(a,.0062,.0029,.0062,0x72472b,M.STUCCO,4,2,.81)
   }
   continue
  }
  const cover=[1.14,.99,.842,.691,.536][l]*(open?.62:1)
  if(!open||l<3||j%3===0){
   const p0=add(p,mul(v,-.267))
   for(let i=0;i<(l>=3?2:3);i++){
    const n=unit(N[0]+.193*sin(i*spin),N[1]+.197,N[2]+.163*cos(i*spin))
    sprig(b,p0,axis,.39*cover*scale,.202*cover*scale,g,gray(g.b(.719,.941)),bank,n,exposure)
   }
  }
  if(l<2)continue
  const stems=open?l:l===2?2:l===3?4:6
  for(let k=0;k<stems;k++){
   let t=rng(9931*variant+613.71*j+k*12.828)
   let q=a+spin*k+t.b(-.57,.57),length=t.b(.146,.247)
   let d=unit(cos(q)+N[0]*.57,t.b(-.437,.83)+.29,sin(q)+N[2]*.42)
   let shoot=add(p,[d[0]*length,d[1]*length*R/H,d[2]*length])
   b.tube(p,shoot,.00196,.00071,c,125,3,false,.922)
   const side=normal(d,up),across=normal(d,side)
   const id=t.pick(open?[45,46,39]:variant%3===0?[38,39,44]:variant%3===1?[45,46,43]:[18,19,21])
   for(let i=0;i<8;i++){
    const w=i*spin+t.b(-.286,.247),e=unit(...add(mul(side,cos(w)),mul(across,sin(w))))
    const attachment=add(p,mul(sub(shoot,p),.197+.803*i/7))
    const size=t.b(.092,.147)*(open?.747:1.072)*(1-i*.024)
    blade(b,attachment,d,t.b(1.1,2.392)*(i%2?1:-1),e,size,id,exposure,t,i===7&&t()<.29,R,H)
   }
   if(k<2&&t()<.411){
    const n=unit(d[0],d[1]+.38,d[2]),p0=normal(n,up),p1=normal(p0,n)
    for(let i=0;i<5;i++){
     let a=TAU*i/5
     let u=mul(add(mul(p0,cos(a)),mul(p1,sin(a))),.023)
     let v=mul(normal(n,u),.012)
     let end=add(add(shoot,u),mul(n,.006))
     b.quad(shoot,sub(end,v),add(end,mul(u,.234)),add(end,v),gray(t.b(.81,1.063)),M.MATTE,n,null,[.641,.842,1,.898])
    }
    b.ball(shoot,.008,.004,.008,0xe7c685,M.STUCCO,4,2,.938)
   }
  }
 }
 return b
}

