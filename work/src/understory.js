import {Batch,unit,normal,up,add,mul,sub} from './mesh.js'
import {M,pi,TAU,rng,sin,cos,max,round,floor,tint,blend,clamp} from './palette.js'
import {bladeId,bladeBank,widthOf} from './leaf.js'

const boards=[
 [0x526329,0x4e7036,0x455724,0x5b761e,0x526834,0x646f26],
 [0x285335,0x385839,0x406623,0x30522a,0x416036,0x506724],
 [0x7d845f,0x697f6b,0x707e54,0x586e45,0x738244,0x768a6f],
 [0x475f27,0x315520,0x324d31,0x41632a,0x536730,0x426330]]
const blooms=[0xe6d1a6,0xc63f35,0xededd0,0xdb8090,0xb23f40,0xdcb982]
const blades=[[43,44,38],[38,39,43,44],[34,35,45,46],[43,44,49,39]]
const spin=2.39996323
// Eight contiguous values per instance. Multiple objects in a continuous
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

