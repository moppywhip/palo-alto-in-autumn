import {avenueTree} from './avenueWood.js'
import {firstMeasured} from './avenueSurvey.js'
import {T} from './mesh.js'
import {floor,hypot,max} from './palette.js'
import {sequoia} from './sequoia.js'
import {palm} from './palms.js'
import {broadleaf,plant,treeHue} from './botany.js'
export {plant,treeHue}
export function sprout(typ,variant,lod){
 if(variant>=firstMeasured)return avenueTree(variant,lod)
 const seed=11027+variant*219+typ*7
 return typ===4?sequoia(seed,lod,variant===3,variant===4):typ===7?palm(variant,seed,lod):broadleaf(typ,seed,lod)
}
export class Grove{
 constructor(view,trees,nav){
  this.trees=trees;this.view=view;this.cache=new Map()
  this.loc=new Map()
  for(let t of trees){
   const [x,z,kind,v,ang,h,R,tint,d,sw,u,w,stem,y,A,B,C,D]=plant(t,nav.height(t[0],t[1]))
   const key=floor(x/64)+','+floor(z/64)
   const size=v>=firstMeasured?1:R
   const o={x,z,kind,v,ang,h:v>=firstMeasured?14:h*14,R:size,tint,y,crown:[u,w,stem,size],lobes:[A,B,C,D]}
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
    mesh=this.build(group[0].kind,group[0].v,floor(k/1000),group.length,mesh)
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
