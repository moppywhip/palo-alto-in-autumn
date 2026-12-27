import {T,Frame,Batch,sub,mul,unit,add,normal,up,dist} from './mesh.js'
import {pi,TAU,cos,sin,atan2,round,floor,hypot,clamp,max,min,rng,M,blend,tint,autumn,mix} from './palette.js'
import {broadleaf,limb,circle,plant,treeHue} from './botany.js'
export {plant,treeHue}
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
 return typ===4||typ===7?evergreen(typ,seed,lod,14,6):broadleaf(typ,seed,lod)
}
export class Grove{
 constructor(view,trees,nav){
  this.trees=trees;this.view=view;this.cache=new Map()
  this.loc=new Map()
  for(let t of trees){
   const [x,z,kind,v,ang,h,R,tint,d,sw,u,w,stem,y,A,B,C,D]=plant(t,nav.height(t[0],t[1]))
   const key=floor(x/64)+','+floor(z/64)
   const o={x,z,kind,v,ang,h:h*14,R,tint,y,crown:[u,w,stem,R],lobes:[A,B,C,D]}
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
  for(let attr of ['crown','lobes'])mesh.geometry.setAttribute(attr,new T.InstancedBufferAttribute(new Float32Array(mesh.instanceMatrix.count*4),4))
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
    let key=lod*1000+t.kind*10+t.v
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(t)
   }
  }
  for(let [k,mesh]of this.cache)mesh.visible=false
  let mat=new T.Matrix4(),s=new T.Vector3(),color=new T.Color()
  for(let [k,group]of groups){
   let mesh=this.cache.get(k)
   if(!mesh||group.length>mesh.instanceMatrix.count){
    mesh=this.build(group[0].kind,k%10,floor(k/1000),group.length,mesh)
    this.cache.set(k,mesh)
   }
   mesh.count=group.length;mesh.visible=true
   group.forEach((tree,i)=>{
    mat.makeRotationY(tree.ang)
    mat.scale(s.set(tree.R,tree.h/14,tree.R)).setPosition(tree.x,tree.y,tree.z)
    mesh.geometry.attributes.crown.setXYZW(i,...tree.crown)
    mesh.geometry.attributes.lobes.setXYZW(i,...tree.lobes)
    mesh.setMatrixAt(i,mat)
    let C=tree.tint
    color.setRGB((C>>16)/255,(C>>8&255)/255,(C&255)/255)
    mesh.setColorAt(i,color)
   })
   mesh.geometry.attributes.crown.needsUpdate=mesh.geometry.attributes.lobes.needsUpdate=true
   mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
  }
 }
}
