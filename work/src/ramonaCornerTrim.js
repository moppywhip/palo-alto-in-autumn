// At the corner of Ramona and Addison the two houses have slightly
// different bearings. Keep measurements in the local street grid, then
// rotate each set around its own roof intersection.
import {Frame} from './mesh.js'
import {M,pi,sin,cos,tint} from './palette.js'
import {roof} from './roof.js'
import {stairRun} from './woodwork.js'
import {sign} from './atlas.js'

export const chalk=0xeae4d4,white=0xf1ebdf,glass=0x859698,ink=0x45423a
export const both=[-1,1],A=pi/2
export function axis(b,x,z,a){
 return new Frame(b,x*(1-cos(a))+z*sin(a),z*(1-cos(a))-x*sin(a),a)
}
export function groundPlan(q,p){
 return p.flatMap(([x,z])=>{
  const [u,,v]=q.p(x,0,z)
  return [u,v]
 })
}

// The pitch faces share ridge and valley vertices. The edge order
// also defines the continuous eave returned by the roof renderer.
export function roofing(q,l,pts,panels,edges,shingles,trim){
 const X=pts[0][0],Z=pts[0][1]
 const v=pts.flatMap(([x,z,h])=>[(x-X)*1000,(z-Z)*1000,h*1000])
 const p=panels.map(([dx,dz,...ids])=>[dx*1000,dz*1000,ids])
 const [x,,z]=q.p(X,0,Z)
 roof(q.b,{1:1,9:[q.a],10:[x,z,v,p,[],edges]},l,
  {shingles,finish:M.ROOF,trim,chimney:false})
}
export function gable(q,x,w,eave,peak,c,m){
 const y=eave-.069
 q.b.tri(q.p(x-w/2,y,.004),q.p(x+w/2,y,.004),q.p(x,peak,.004),c,m,[-q.v,0,q.u],
  [0,0,w/2.3,0,w/4.6,(peak-y)/2.3])
}
export function sill(q,x,y,w,c,l){
 q.box(x,y,.064,w,.094,.122,c,M.PLANK,31)
 if(l)q.box(x,y+.041,.097,w+.06,.049,.189,tint(c,1.058),M.PLANK,31)
}
export function address(q,x,y,z,label){
 for(let j=0;j<label.length;j++)sign(q,x,y-j*.107,z,.089,.115,label[j],ink,'Serif',640,0)
}

// Landing and treads share a door frame. The first tread overlaps the
// landing by its nosing, as in the common stairRun mesh.
export function entry(q,w,base,d,h,stairWidth=0,count=0,run=0,c=0,edge=0,side=false){
 const near=base+d,far=near+count*run
 return {
  grade(x,z){
   const u=x-q.x,v=z-q.z,s=u*q.u+v*q.v,t=v*q.u-u*q.v
   if(t<base||t>far+.002)return null
   if(t<=near)return Math.abs(s)<=w*.5?h:null
   if(!count||Math.abs(s)>stairWidth*.5)return null
   return h-Math.min(count-1,Math.floor((t-near)/run))*(h-.133)/count
  },
  draw(b,l){
   if(!count)return
   const f=new Frame(b,q.x,q.z,q.a)
   stairRun(f.sub(0,near),stairWidth,h,count,run,c,edge,l,false,side)
  },
  walls(g){
   if(side)for(const j of both)g.rect(q,j*(stairWidth/2+.114),(near+far)/2,.207,far-near,.034)
  }
 }
}
