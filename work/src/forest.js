import {T,Frame,Batch,sub,mul,unit,add,normal,up,dist} from './mesh.js'
import {pi,TAU,cos,sin,atan2,round,floor,hypot,clamp,max,min,rng,M,blend,tint,autumn,mix} from './palette.js'
export const treeHue=t=>rng(t[0]*5.12+t[1]*.36+603).pick(autumn[t[2]])
const circle=(a,r,y)=>[cos(a)*r,y,sin(a)*r]
function limb(b,p,radii,c,m,n,r){
 if(n<=4){for(let j=1;j<p.length;j++)b.tube(p[j-1],p[j],radii[j-1],radii[j],c,m,n,false);return}
 const barkW=TAU*radii[0]/1.5
 const bump=Array.from({length:n},()=>r.b(.87,1.12))
 const base=r.b(0,2)
 let v=base,d
 b.space((n+1)*p.length,n*6*(p.length-1))
 for(let i=0;i<p.length;i++){
  let axis=unit(...sub(p[min(i+1,p.length-1)],p[max(0,i-1)]))
  if(!d)d=normal(axis,[1,0,0])
  let l=normal(axis,d)
  d=normal(l,axis)
  if(i)v+=dist(p[i-1],p[i])/1.72
  for(let k=0;k<=n;k++){
   let a=k*TAU/n,S=add(mul(d,cos(a)),mul(l,sin(a)))
   let X=add(p[i],mul(S,radii[i]*bump[k%n]))
   let h=b.vert(X,S,c,m,k/n*barkW,v,clamp(.73+X[1]*.29,.42,1))
   if(i&&k){b.idx(h-n-2,h-n-1,h);b.idx(h-n-2,h,h-1)}
  }
 }
}
// Build trees in a twelve-to-fifteen metre reference frame. Fork structure is
// deterministic across detail levels, so stems and branch silhouettes stay put.
function deciduous(typ,seed,lod,baseH,baseR){
 const b=new Batch(),r=rng(seed+typ*71),rnd=rng(seed+501),oak=typ===3||typ===5,plane=typ===0
 const H=baseH,R=baseR,frond=oak?M.OAK:typ===6||typ===1?M.ORANGE:M.LEAF
 const bark=plane?M.PLANE:M.BARK
 const c=plane?r.pick([0x9a8973,0x867361,0x927c6d,0x948473]):oak?0x665445:0x74604e
 const org=[0,.08,0],lean=r.b(.35,.93),ori=r.b(0,TAU)
 const bole=oak?3.71:plane?4.61:4.03
 let p=[org,circle(ori,.03,.48),circle(ori,lean*.16,1.57),circle(ori+.33,lean*.42,bole*.82),circle(ori+.3,lean*.56,bole*1.14),circle(ori+.48,lean*.82,bole+2.13),circle(ori-.04,lean*1.33,7.68),circle(ori-.68,lean*1.15,10)]
 let width=oak?.297:plane?.241:.226
 limb(b,p,[width*1.65,width*1.17,width,width*.975,width*.908,width*.78,width*.42,width*.24],c,bark,[4,7,12][lod],rnd)
 if(lod===2){
  for(let i=0;i<8;i++){
   let a=TAU*i/8+rnd.b(-.23,.23)
   limb(b,[circle(a,width*.5,.87),circle(a+.15,width*1.1,.256),circle(a+.25,width*rnd.b(2.05,3.15),.085)],[width*.34,width*.4,.025],c,bark,5,rnd)
  }
 }
 const clusters=[]
 const branches=(plane?11:oak?12:11)
 for(let j=0;j<branches;j++){
  const f=j/(branches-1)
  let a=ori+2.39996*j+r.b(-.35,.35)
  let start=p[min(6,3+floor(f*3.72))]
  let range=(oak?.872:.948)*R*(1-.74*f*f)*r.b(.76,1.06)
  let height=H*((oak?.411:.435)+f*(oak?.463:.485))+r.b(-.54,.57)
  let knee=add(start,circle(a-.09,range*.28,(height-start[1])*.275))
  let elbow=add(start,circle(a+r.b(-.2,.2),range*.549,(height-start[1])*.639))
  let end=add(start,circle(a,range*.78,height-start[1]-.17))
  let rad=r.b(.094,.151)*(1-.59*f)
  if(lod>0||f<.67)limb(b,[start,knee,elbow,end],[rad*1.25,rad,rad*.72,rad*.352],c,bark,[3,5,8][lod],rnd)
  const arms=4
  for(let i=0;i<arms;i++){
   let o=i===0?knee:i===1?elbow:end
   let angle=a+(i%2?1:-1)*r.b(.39,1.33)
   let top=add(o,circle(angle,r.b(.98,1.86)*(1-f*.42),r.b(.83,2.0)))
   if(top[1]>H-.57)top[1]=H-.57
   let mid=add(mul(add(o,top),.5),circle(angle+.85,r.b(.17,.5),-.36))
   if(lod>=1)limb(b,[o,mid,top],[rad*.57,rad*.29,.015],c,bark,lod===2?5:3,rnd)
   let core=r.b(1.11,1.79)
   if(i===0)core*=.82
   for(let t=0;t<3;t++){
    let arm=angle+(t-1)*2.094+r.b(-.45,.45)
    let tip=add(top,circle(arm,core*r.b(.39,.87),r.b(-.66,.63)))
    if(lod>=2)limb(b,[mid,add(mul(add(tip,mid),.5),circle(arm,.22,-.13)),tip],[.022,.017,.004],c,bark,3,rnd)
    clusters.push([tip,core*(t===2?.88:1),r.b(.88,1.09),r.b(-.06,.06),r.b(-.13,.13)])
   }
  }
 }
 // Each twig terminates in several tilted sprays. Avoid facing the camera.
 for(let j=0;j<clusters.length;j++){
  const [tip,sz,hue,amber,sat]=clusters[j]
  const m=rng(seed*621+j*107),num=lod===0?2:lod===1?4:9
  let v0=tip[1]/H
  let outward=unit(tip[0]*.85,tip[1]-H*.61,tip[2]*.85)
  const U=clamp((v0-.28)*1.6)
  const s=clamp(.688+v0*.32+Math.hypot(tip[0],tip[2])*.022,.6,1.11)
  const hueBase=blend(oak?0xc9ddab:0xecad85,oak?0xf0fbd6:0xfffadc,clamp(U+sat+.2))
  for(let k=0;k<num;k++){
   let a=m()*TAU,el=m.b(-.94,1)
   let side=sqrtFn(1-el*el)
   let q=circle(a,side,el)
   let origin=add(tip,mul(q,sz*m.b(.18,.87)))
   let width=sz*m.b(.93,1.436)*[1.91,1.371,.963][lod]
   origin[1]=max(origin[1],3.63+width*.42)
   let N=unit(...add(mul(outward,.94),mul(q,.82)))
   let col=blend(hueBase,0xfffcea,clamp(m()+amber))
   let sf=s*hue*m.b(.85,1.14)
   if(el<-.54)sf*=.947
   // Ambient variation baked into a fourth channel independent of leaf color
   b.spray(origin,a+m.b(-.98,.93),m.b(-1.43,1.36),width,width*m.b(.82,1.2),m.b(-pi,pi),col,frond,N,sf,m()>.5)
  }
 }
 return b
}
const sqrtFn=Math.sqrt
function evergreen(typ,seed,lod,H,R){
 const b=new Batch(),r=rng(seed*13+typ),f=new Frame(b),palm=typ===7
 const v=TAU*r(),o=circle(v,.41,H)
 limb(b,[[0,.07,0],circle(v,.065,H*.14),circle(v-.27,.27,H*.5),o],[.53,.364,.262,palm?.26:.077],palm?0x95836a:0x735039,M.BARK,lod===2?10:6,r)
 if(palm){
  for(let j=0;j<34;j++){
   let a=j*2.399,ang=-.56+j*.061
   let end=add(o,circle(a,R*cos(ang),R*sin(ang)))
   let mid=add(mul(add(o,end),.5),[0,.51,0])
   b.tube(o,mid,.09,.062,0x828348,M.BARK,4,false);b.tube(mid,end,.065,.01,0x828348,M.BARK,4,false)
   b.spray(mid,a-pi/2,pi/2-ang,R*.69,R*1.38,r.b(-.13,.13),0xfffee8,M.PALM,unit(cos(a),.78,sin(a)),.7+j*.012)
  }
 }else{
  const nr=lod===0?78:121
  for(let j=0;j<nr;j++){
   const t=(j+.5)/nr,m=rng(seed+j*183.3)
   let y=H*(.223+.751*t),a=j*2.39996+r.b(-.27,.27)
   const x=circle(v,.41*y/H,y),len=R*Math.pow(1-t,.62)*r.b(.57,1.06)+.17
   const pitch=r.b(-.33,-.056)+t*.596
   const tip=add(x,circle(a,len,max(2.66-y,pitch*len)))
   const mid=add(mul(add(x,tip),.5),circle(a+1.544,m.b(-.26,.27),-.034*len))
   let r0=.06*(1-t)+.016
   if(lod>0)limb(b,[x,mid,tip],[r0,.642*r0,.006],0x72513c,M.BARK,lod===2?5:3,m)
   function frond(x,e,width,tilt,N,brightness){
    const dir=sub(e,x),axis=unit(...dir),across=normal(axis,up),sky=normal(across,axis)
    const out=add(mul(across,cos(tilt)*width*.5),mul(sky,sin(tilt)*width*.5))
    let A=sub(x,mul(dir,.065)),B=add(e,mul(dir,.095))
    b.quad(sub(A,out),add(A,out),add(B,out),sub(B,out),0xf5ffe9,M.PINE,N,[0,0,1,1],[brightness*.764,brightness*.776,brightness,brightness*1.035])
   }
   let N=unit(.75*cos(a),.52+pitch,sin(a))
   const wide=(1.48+len*.44)*(lod===0?1.461:1)
   frond(x,tip,wide,r.b(-.37,.37),N,m.b(.85,1.09))
   if(lod===0)continue
   frond(x,tip,wide*.83,r.b(.84,1.35),N,m.b(.78,1.008))
   const arms=lod===2?6:2
   for(let k=0;k<arms;k++){
    const i=m.b(.217,.83),w=m.b(.204,.449)*len
    const z=add(x,mul(sub(tip,x),i))
    const a1=a+(k%2?-1:1)*m.b(.669,1.34)
    let v=add(z,circle(a1,w,m.b(-.68,.36)*w+.08))
    v[1]=max(2.612,v[1])
    frond(z,v,w*1.35+.484,m.b(-1.126,1.126),unit(cos(a1),.532,sin(a1)),m.b(.752,1.13))
   }
  }
 }
 return b
}
export function sprout(typ,variant,lod){
 const seed=11027+variant*219+typ*7
 return (typ===4||typ===7?evergreen:deciduous)(typ,seed,lod,14,6)
}
export class Grove{
 constructor(view,trees){
  this.trees=trees;this.view=view;this.cache=new Map()
  this.loc=new Map()
  for(let t of trees){
   const [x,z,kind,h,r,d,sw]=t,key=floor(x/64)+','+floor(z/64)
   const a=rng(x+z*100)
   const o={x,z,kind,h,r,d,sw,tint:treeHue(t),v:floor(a()*(kind===0?6:3)),ang:a()*TAU}
   if(!this.loc.has(key))this.loc.set(key,[])
   this.loc.get(key).push(o)
  }
  this.pivot=[1e5,1e5]
 }
 reset(){this.pivot=[1e5,1e5]}
 build(typ,variant,lod,n,previous){
  const b=sprout(typ,variant,lod)
  let base=b.mesh(this.view.inst)
  const mesh=new T.InstancedMesh(base.geometry,this.view.inst,max(n+12,n*2,24))
  mesh.frustumCulled=false;mesh.count=0
  this.view.scene.add(mesh)
  if(previous){this.view.scene.remove(previous);previous.geometry.dispose();previous.dispose()}
  return mesh
 }
 update(x,z){
  if(hypot(x-this.pivot[0],z-this.pivot[1])<3.5)return
  this.pivot=[x,z]
  const groups=new Map(),q=this.view.quality,far=q===0?155:q===1?205:244
  for(let i=floor((x-far)/64);i<=floor((x+far)/64);i++)for(let j=floor((z-far)/64);j<=floor((z+far)/64);j++){
   let l=this.loc.get(i+','+j)
   if(l)for(let t of l){
    let dist=hypot(x-t.x,z-t.z)
    if(dist>far || (dist>132&&t.h<7))continue
    let lod=dist<(q===0?25:q===1?46:58)?2:dist<(q===0?61:q===1?87:113)?1:0
    let key=lod*100+t.kind*10+t.v
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(t)
   }
  }
  for(let [k,mesh]of this.cache)mesh.visible=false
  let mat=new T.Matrix4(),s=new T.Vector3(),color=new T.Color()
  for(let [k,group]of groups){
   let mesh=this.cache.get(k)
   if(!mesh||group.length>mesh.instanceMatrix.count){
    mesh=this.build(group[0].kind,k%10,floor(k/100),group.length,mesh)
    this.cache.set(k,mesh)
   }
   mesh.count=group.length;mesh.visible=true
   group.forEach((tree,i)=>{
    mat.makeRotationY(tree.ang)
    const R=tree.r/6*(tree.kind===0?(tree.sw===2?1.116:1.034):1)
    const h=max(tree.h,tree.sw?(tree.kind===4?10:7.75):6)
    mat.scale(s.set(R,h/14,R)).setPosition(tree.x,.067,tree.z)
    mesh.setMatrixAt(i,mat)
    let C=tree.tint
    color.setRGB((C>>16)/255,(C>>8&255)/255,(C&255)/255)
    mesh.setColorAt(i,color)
   })
   mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
  }
 }
}
