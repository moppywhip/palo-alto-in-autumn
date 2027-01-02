// @ts-check
/** @import {Point, Vector, Outline, Bounds, UV, TriangleUV, Occlusion, Caps, Material, VertexMaterial} from '../types/geometry.js' */
import {Path,ShapeUtils,Vector2} from '../vendor/package/build/three.core.min.js'
import {M,cos,sin,TAU,pi,hypot,atan2,max,min,clamp,round,sqrt,tint} from './palette.js'
import {paneCorners,sashOffset} from './sashLight.js'
export const T={Path,ShapeUtils,Vector2}
export const scales=[1,2.4,6.2,6,5.5,2.1,2.34,2.22,2.38,3.05,1.86,2.2,2.3,3.6,3.2,1.5,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2.9,2.5,1,1,1,1,1,3.4,1,1,1.75]
/** @param {Vector} p @param {Vector} q @returns {Point} */
export const add=(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]]
/** @param {Vector} p @param {Vector} q @returns {Point} */
export const sub=(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]]
/** @param {Vector} p @param {number} s @returns {Point} */
export const mul=(p,s)=>[p[0]*s,p[1]*s,p[2]*s]
/** @param {number} x @param {number} y @param {number} z @returns {Point} */
export const unit=(x,y,z)=>{let k=1/(hypot(x,y,z)||1);return[x*k,y*k,z*k]}
/** @param {Vector} v1 @param {Vector} v2 @returns {Point} */
export const normal=(v1,v2)=>unit(v1[1]*v2[2]-v1[2]*v2[1],v1[2]*v2[0]-v1[0]*v2[2],v1[0]*v2[1]-v1[1]*v2[0])
/** @type {Vector} */
export const up=[0,1,0]
/** @type {Vector} */
export const down=[0,-1,0]
/** @param {Vector} a @param {Vector} b */
export const dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])
/**
 * @param {number} x @param {number} z @param {number} ax @param {number} az @param {number} bx
 * @param {number} bz @returns {[x:number,z:number,t:number]}
 */
export function projectToSegment(x,z,ax,az,bx,bz){
 const dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1))
 return [ax+t*dx,az+t*dz,t]
}
/** @param {number} x @param {number} z @param {Outline} p */
export const inside=(x,z,p)=>{
 let yes=false
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
  if((p[i+1]>z)!=(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])yes=!yes
 }
 return yes
}
/** @param {Outline} p @returns {Bounds} */
export const bounds=p=>{
 let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity
 for(let i=0;i<p.length;i+=2){x=min(p[i],x);X=max(p[i],X);z=min(p[i+1],z);Z=max(p[i+1],Z)}
 return [x,z,X,Z]
}
/** @param {Outline} p @param {number} i */
export const edge=(p,i)=>{
 const j=(i*2+2)%p.length,x=p[i*2],z=p[i*2+1],dx=p[j]-x,dz=p[j+1]-z
 return {x,z,dx,dz,cx:x+dx/2,cz:z+dz/2,a:atan2(dz,dx),w:hypot(dx,dz)}
}
// Geometry is authored in local metres, batched by block, and packed only once.
// Seven floats per vertex including two 4-byte color + normal/material attributes.
// Sign materials sample the shared lettering pages. Metre-scaled
// coordinates on a plain light would pick up arbitrary printed text.
/** @param {Material} m @returns {never} */
function missingPrint(m){
 throw Error((m===M.LIT?'Backlit':'Printed')+' sign needs artwork coordinates. Use M.GLOW for a lamp.')
}
export class Batch{
 // An offline survey can collect actual door planes, including detached
 // garages drawn on a different parcel from the entrance across the curb.
 /** @type {((face:Frame, width:number)=>void)|undefined} */
 observeGarage
 // The native scene and the lighting pass enable instanced shrubs.
 // A standalone mesh can instead bake the leaves into its vertex buffer.
 /** @type {number[]|undefined} */
 growth
 /** @type {boolean|undefined} */
 expandGarden
 constructor(n=1024){this.vi=0;this.ii=0;this.v=new Float32Array(n*5);this.c=new Uint8Array(n*4);this.n=new Int8Array(n*4);this.i=new Uint32Array(n*2)}
 /** @param {number} num @param {number} indices */
 space(num,indices){
  let n=this.vi+num
  if(n*5>this.v.length){
   const k=max(n,this.v.length*2/5|0)
   let v=new Float32Array(k*5);v.set(this.v);this.v=v
   let c=new Uint8Array(k*4);c.set(this.c);this.c=c
   let s=new Int8Array(k*4);s.set(this.n);this.n=s
  }
  if(this.ii+indices>this.i.length){let i=new Uint32Array(max(this.ii+indices,this.i.length*2));i.set(this.i);this.i=i}
 }
 /** @param {Vector} p @param {Vector} n @param {number} c @param {VertexMaterial} m @param {number} u @param {number} v */
 vert(p,n,c,m,u,v,o=1){
  let j=this.vi++,i=j*5,k=j*4,t=this.v,a=this.c,b=this.n
  t[i]=p[0];t[i+1]=p[1];t[i+2]=p[2];t[i+3]=u;t[i+4]=v
  a[k]=c>>16;a[k+1]=c>>8;a[k+2]=c;a[k+3]=min(255,max(0,round(o*222)))
  b[k]=round(n[0]*126);b[k+1]=round(n[1]*126);b[k+2]=round(n[2]*126);b[k+3]=m
  return j
 }
 /** @param {number} a @param {number} b @param {number} c */
 idx(a,b,c){let j=this.ii;this.i[j]=a;this.i[j+1]=b;this.i[j+2]=c;this.ii=j+3}
 /**
  * @param {Vector} a @param {Vector} b @param {Vector} c @param {number} col @param {Material} [m]
  * @param {Vector|null} [n] @param {TriangleUV|null} [uv]
  */
 tri(a,b,c,col,m=0,n,uv,o=1){
  if(!uv&&(m===M.LIT||m===M.SIGN))missingPrint(m)
  this.space(3,3);let j=this.vi
  n=n||normal(sub(b,a),sub(c,a))
  if(!uv){let s=scales[m]||1;uv=[0,0,dist(a,b)/s,0,0,dist(a,c)/s]}
  this.vert(a,n,col,m,uv[0],uv[1],o)
  this.vert(b,n,col,m,uv[2],uv[3],o)
  this.vert(c,n,col,m,uv[4],uv[5],o)
  this.idx(j,j+1,j+2)
 }
 // Points in lower-left, lower-right, upper-right, upper-left order.
 /**
  * @param {Vector} a @param {Vector} b @param {Vector} c @param {Vector} d @param {number} col
  * @param {VertexMaterial} [m] @param {Vector|null} [n] @param {UV|null} [uv] @param {Occlusion} [o]
  */
 quad(a,b,c,d,col,m=0,n,uv,o=1){
  if(!uv&&(m===M.LIT||m===M.SIGN))missingPrint(m)
  this.space(4,6);let j=this.vi
  n=n||normal(sub(b,a),sub(d,a))
  if((m===M.WINDOW||m===M.BLINDS)&&(!uv||uv[0]>=0)&&Math.abs(n[1])<.01&&d[1]>a[1]){
   /** @type {Point} */
   const center=[(a[0]+c[0])*.5,(a[1]+c[1])*.5,(a[2]+c[2])*.5]
   uv=paneCorners(center,dist(a,b),d[1]-a[1],uv)
  }
  const s=scales[m]||1,U=uv?uv[0]:0,V=uv?uv[1]:0,X=uv?uv[2]:dist(a,b)/s,Y=uv?uv[3]:dist(a,d)/s
  const multi=typeof o!=='number'
  this.vert(a,n,col,m,U,V,multi?o[0]:o)
  this.vert(b,n,col,m,X,V,multi?o[1]:o)
  this.vert(c,n,col,m,X,Y,multi?o[2]:o)
  this.vert(d,n,col,m,U,Y,multi?o[3]:o)
  this.idx(j,j+1,j+2);this.idx(j,j+2,j+3)
 }
 /** @param {readonly Outline[]} contours @param {number} y @param {number} col @param {Material} [m] */
 poly(contours,y,col,m=0,o=1,sz=0){
  const rings=contours.map(p=>{
   let a=[];for(let i=0;i<p.length;i+=2)a.push(new T.Vector2(p[i],p[i+1]))
   return a
  })
  const tris=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1))
  const j=this.vi,s=sz||scales[m]||1
  this.space(rings.reduce((a,b)=>a+b.length,0),tris.length*3)
  for(let ring of rings)for(let p of ring)this.vert([p.x,y,p.y],up,col,m,p.x/s,-p.y/s,o)
  for(let tr of tris)this.idx(j+tr[2],j+tr[1],j+tr[0])
 }
 /**
  * @param {Vector} a @param {Vector} b @param {number} r @param {number} R @param {number} c
  * @param {Material} [m] @param {number} [N] @param {Caps} [caps]
  */
 tube(a,b,r,R,c,m=0,N=8,caps=true,shade=1){
  if(m===M.LIT||m===M.SIGN)missingPrint(m)
  const h=dist(a,b)
  if(h<.0001)return
  const w=mul(sub(b,a),1/h)
  let d=normal(w,Math.abs(w[1])>.97?[0,0,1]:up),l=normal(w,d)
  const j=this.vi,s=scales[m]||1,angle=TAU/N
  // A tapered cylinder's side normal is v + k*w, with v and w
  // perpendicular. Normalize it before storing signed 8-bit components.
  const k=(r-R)/h,inv=1/sqrt(1+k*k),uvW=max(r,R)*TAU/s
  // A pole can share a narrow rim. A broad, shallow disc needs a
  // separate cap normal or the lighting curls all the way to its centre.
  const top=caps&&caps!=='start'&&R>=h&&R>=.045
  const bottom=caps&&caps!=='end'&&r>=h&&r>=.045
  this.space((N+1)*2+(caps?2:0)+(top?N:0)+(bottom?N:0),N*(caps?12:6))
  for(let i=0;i<=N;i++){
   const q=i*angle,v=add(mul(d,cos(q)),mul(l,sin(q)))
   const n=mul(add(v,mul(w,k)),inv),u=i/N*uvW
   this.vert(add(a,mul(v,r)),n,c,m,u,0,shade)
   this.vert(add(b,mul(v,R)),n,c,m,u,h/s,1)
   if(i){
    let p=j+2*i-2
    this.idx(p,p+2,p+3);this.idx(p,p+3,p+1)
   }
  }
  if(caps){
   // A chain of tapered sections only needs discs at its outer ends.
   const start=caps==='end'?-1:this.vert(a,mul(w,-1),c,m,0,0,shade)
   const end=caps==='start'?-1:this.vert(b,w,c,m,0,0)
   const base=this.vi,lid=base+(bottom?N:0)
   if(bottom)this.rim(j,N,r/s,angle,mul(w,-1),c,m,shade)
   if(top)this.rim(j+1,N,R/s,angle,w,c,m,1)
   for(let i=0;i<N;i++){
    const p=j+i*2,next=(i+1)%N
    if(bottom)this.idx(start,base+next,base+i)
    else if(start>=0)this.idx(start,p+2,p)
    if(top)this.idx(end,lid+i,lid+next)
    else if(end>=0)this.idx(end,p+1,p+3)
   }
  }
 }
 /**
  * @param {number} first @param {number} count @param {number} radius @param {number} angle @param {Vector} n
  * @param {number} c @param {Material} m @param {number} o
  */
 rim(first,count,radius,angle,n,c,m,o){
  for(let i=0;i<count;i++){
   // Copy the packed position exactly to keep the two surfaces joined.
   const k=(first+i*2)*5
   /** @type {Point} */
   const p=[this.v[k],this.v[k+1],this.v[k+2]]
   this.vert(p,n,c,m,radius*cos(i*angle),radius*sin(i*angle),o)
  }
 }
 /**
  * @param {Vector} p @param {number} xr @param {number} yr @param {number} zr @param {number} c
  * @param {Material} [m]
  */
 ball(p,xr,yr,zr,c,m=0,N=8,V=5,o=1,u=1,v=0){
  if(m===M.LIT||m===M.SIGN)missingPrint(m)
  this.space((N+1)*(V+1),N*V*6)
  // Both the point and the ellipsoid gradient are expressed in
  // local axes. Apply the inverse radii to the normal before yaw.
  const ix=1/max(abs(xr),1e-8),iy=1/max(abs(yr),1e-8),iz=1/max(abs(zr),1e-8)
  for(let y=0;y<=V;y++){
   const lat=(y/V-.5)*pi,r=cos(lat),Y=sin(lat)
   for(let i=0;i<=N;i++){
    const lon=i*TAU/N,X=r*cos(lon),Z=r*sin(lon)
    const n=unit(u*X*ix-v*Z*iz,Y*iy,v*X*ix+u*Z*iz)
    let k=this.vert([p[0]+u*X*xr-v*Z*zr,p[1]+Y*yr,p[2]+v*X*xr+u*Z*zr],n,c,m,i/N,y/V,o)
    // Each strip at a pole is a fan. The other half of each quad
    // collapses to a line at the pole, including on small facial details.
    if(y&&i){
     if(y<V)this.idx(k-N-2,k-1,k)
     if(y>1)this.idx(k-N-2,k,k-N-1)
    }
   }
  }
 }
 // Elliptical leaf spray. The perturbed canopy normal is independent of the card's plane.
 /**
  * @param {Vector} p @param {number} a @param {number} h @param {number} w @param {number} l @param {number} roll
  * @param {number} c @param {Material} m @param {Vector} n
  */
 spray(p,a,h,w,l,roll,c,m,n,ao=1,flip=false){
  /** @type {Vector} */
  const R=[cos(a),0,sin(a)]
  /** @type {Vector} */
  const U=[-sin(a)*sin(h),cos(h),cos(a)*sin(h)]
  const A=mul(add(mul(R,cos(roll)),mul(U,sin(roll))),w*.5)
  const B=mul(sub(mul(U,cos(roll)),mul(R,sin(roll))),l*.5)
  this.quad(sub(sub(p,A),B),add(sub(p,B),A),add(add(p,A),B),add(sub(p,A),B),c,m,n,flip?[1,0,0,1]:[0,0,1,1],ao)
 }
}
// Geometry and navigation share the same local coordinates. Only a
// frame constructed with a batch can emit triangles. A subframe inherits
// its parent's target, including null for a transform-only frame.
/** @template {Batch | null} [B=Batch] */
export class Frame{
 /** @param {B} b */
 constructor(b,x=0,z=0,a=0,y=0){this.b=b;this.x=x;this.y=y;this.z=z;this.a=a;this.u=cos(a);this.v=sin(a)}
 /** @param {number} x @param {number} y @param {number} z @returns {Point} */
 p(x,y,z){return [this.x+this.u*x-this.v*z,this.y+y,this.z+this.v*x+this.u*z]}
 /** @param {number} x @param {number} z @returns {Frame<B>} */
 sub(x,z,a=0,y=0){let v=this.p(x,y,z);return new Frame(this.b,v[0],v[2],this.a+a,v[1])}
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h @param {number} c
  * @param {Material} [m] @param {UV|null} [uv] @param {Occlusion} [o]
  */
 front(x,y,z,w,h,c,m=0,uv,o=1){
  let l=x-w*.5,r=x+w*.5,b=y-h*.5,t=y+h*.5
  this.b.quad(this.p(l,b,z),this.p(r,b,z),this.p(r,t,z),this.p(l,t,z),c,m,[-this.v,0,this.u],uv,o)
 }
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} y @param {number} z @param {number} w @param {number} d @param {number} c
  * @param {Material} [m] @param {UV|null} [uv] @param {Occlusion} [o]
  */
 flat(x,y,z,w,d,c,m=0,uv,o=1){
  w*=.5;d*=.5
  this.b.quad(this.p(x-w,y,z+d),this.p(x+w,y,z+d),this.p(x+w,y,z-d),this.p(x-w,y,z-d),c,m,up,uv,o)
 }
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h @param {number} d
  * @param {number} c @param {Material} [m] @param {number} [faces] @param {Occlusion} [o]
  */
 box(x,y,z,w,h,d,c,m=0,faces=63,o=1){
  let l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z+d/2,k=z-d/2
  let A=this.p(l,b,f),B=this.p(r,b,f),C=this.p(r,t,f),D=this.p(l,t,f),E=this.p(l,b,k),F=this.p(r,b,k),G=this.p(r,t,k),H=this.p(l,t,k)
  let s=this.b
  if(faces&1)s.quad(A,B,C,D,c,m,[-this.v,0,this.u],null,o)
  if(faces&2)s.quad(F,E,H,G,c,m,[this.v,0,-this.u],null,o)
  if(faces&4)s.quad(B,F,G,C,c,m,[this.u,0,this.v],null,o)
  if(faces&8)s.quad(E,A,D,H,c,m,[-this.u,0,-this.v],null,o)
  if(faces&16)s.quad(D,C,G,H,c,m,up,null,typeof o==='number'?o:1)
  if(faces&32)s.quad(E,F,B,A,c,m,down,null,typeof o==='number'?o:o[0])
 }
 /** @this {Frame<Batch>}
  * @param {Vector} a @param {Vector} b @param {number} w @param {number} d @param {number} c
  * @param {Material} [m]
  */
 beam(a,b,w,d,c,m=0){
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2]
  if(hypot(dx,dz)<.0002)return this.box(a[0],(a[1]+b[1])/2,a[2],w,abs(dy),d,c,m)
  const f=this.sub(a[0],a[2],atan2(dz,dx),a[1]),H=hypot(dx,dz),l=hypot(H,dy)
  const dh=w*.5*H/l,dr=w*.5*dy/l
  /** @param {number} x @param {number} u @param {number} v */
  const pp=(x,u,v)=>f.p(x*H-dr*u,x*dy+dh*u,v*d/2)
  let A=pp(0,-1,1),B=pp(1,-1,1),C=pp(1,1,1),D=pp(0,1,1),E=pp(0,-1,-1),F=pp(1,-1,-1),G=pp(1,1,-1),I=pp(0,1,-1)
  let s=this.b
  s.quad(A,B,C,D,c,m);s.quad(F,E,I,G,c,m);s.quad(B,F,G,C,c,m);s.quad(E,A,D,I,c,m);s.quad(D,C,G,I,c,m);s.quad(E,F,B,A,c,m)
 }
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} z @param {number} y @param {number} h @param {number} r @param {number} c
  * @param {Material} [m] @param {number} [R] @param {number} [n] @param {Caps} [caps]
  */
 pole(x,z,y,h,r,c,m=0,R=r,n=9,caps=true){this.b.tube(this.p(x,y,z),this.p(x,y+h,z),r,R,c,m,n,caps)}
 /** @this {Frame<Batch>}
  * @param {Vector} a @param {Vector} b @param {number} r @param {number} c @param {Material} [m]
  * @param {number} [R] @param {number} [n] @param {Caps} [caps]
  */
 pipe(a,b,r,c,m=0,R=r,n=7,caps=true){this.b.tube(this.p(...a),this.p(...b),r,R,c,m,n,caps)}
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} y @param {number} z @param {number} r @param {number} c
  * @param {Material} [m]
  */
 ball(x,y,z,r,c,m=0,h=r,d=r,n=8){this.b.ball(this.p(x,y,z),r,h,d,c,m,n,Math.max(4,Math.round(n*.58)),1,this.u,this.v)}
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h @param {number} c
  * @param {Material} [m]
  */
 disk(x,y,z,w,h,c,m=0,n=16){
  let p=this.p(x,y,z),v=this.p(x+w,y,z)
  const pane=m===M.WINDOW||m===M.BLINDS
  let [u,t]=pane?sashOffset(p,w*2,h*2):[0,0]
  for(let i=1;i<=n;i++){
   const a=i*TAU/n,b=(i-1)*TAU/n,q=this.p(x+cos(a)*w,y+sin(a)*h,z)
   /** @type {TriangleUV | null} */
   const uv=pane?[u+.5,t+.5,u+.5+.5*cos(b),t+.5+.5*sin(b),u+.5+.5*cos(a),t+.5+.5*sin(a)]:null
   this.b.tri(p,v,q,c,m,null,uv);v=q
  }
 }
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} y @param {number} z @param {number} w @param {number} h @param {number} c
  * @param {Material} [m]
  */
 arch(x,y,z,w,h,c,m=0,seg=12){
  const r=min(w*.5,h*.95),Y=y+h-r
  const pane=m===M.WINDOW||m===M.BLINDS
  let [u,t]=pane?sashOffset(this.p(x,y+h/2,z),w,h):[0,0]
  const top=pane?t+1-r/h:0
  this.front(x,y+(h-r)/2,z,w,h-r,c,m,pane?[u,t,u+1,top]:null)
  let p=this.p(x,Y,z),v=this.p(x+w/2,Y,z)
  for(let k=1;k<=seg;k++){
   const a=k*pi/seg,b=(k-1)*pi/seg,q=this.p(x+w/2*cos(a),Y+r*sin(a),z)
   /** @type {TriangleUV | null} */
   const uv=pane?[u+.5,top,u+.5+.5*cos(b),top+r/h*sin(b),u+.5+.5*cos(a),top+r/h*sin(a)]:null
   this.b.tri(p,v,q,c,m,null,uv);v=q
  }
 }
 /** @this {Frame<Batch>}
  * @param {number} x @param {number} y @param {number} z @param {number} w @param {number} r @param {number} d
  * @param {number} c @param {Material} [m]
  */
 ring(x,y,z,w,r,d,c,m=0,seg=12,start=0,end=pi){
  /** @param {number} i */
  const p=(i,o=0)=>this.p(x+(w+o)*cos(i),y+(r+o)*sin(i),z)
  for(let j=0;j<seg;j++){
   const i=start+(end-start)*j/seg,k=start+(end-start)*(j+1)/seg
   this.b.quad(p(i),p(i,d),p(k,d),p(k),c,m)
  }
 }
}
/** @template {Batch | null} B @param {B} b @param {number} x1 @param {number} z1 @param {number} x2 @param {number} z2 */
export function segment(b,x1,z1,x2,z2){
 const f=new Frame(b,(x1+x2)/2,(z1+z2)/2,atan2(z2-z1,x2-x1))
 return Object.assign(f,{len:hypot(x2-x1,z2-z1)})
}
// Some site plans share a pass between drawing, collision and crowd
// placement. At the drawing branch, verify the target before emitting.
/** @param {import('../types/geometry.js').Placement} f @returns {asserts f is Frame} */
export function requireMesh(f){
 if(!f.b)throw Error('Drawing needs a frame with a mesh batch')
}
const abs=Math.abs
