// Ridges run east–west (X) or north–south (Z) in the Bryant survey.
// A hip retreats along its own ridge. A gable ends at the wall plane,
// while the outer bargeboard and soffit continue to the drip line.
import {M,pi,hypot,tint,abs,min,max} from './palette.js'
import {edge} from './mesh.js'

export const both=[-1,1],W=pi/2,E=-pi/2,N=pi,S=0
export const rect=(x,z,X,Z)=>[x,z,x,Z,X,Z,X,z]
export function walls(f,p,top,finish,base=.061){
 const {color,material=M.STUCCO,skirt=0}=finish
 let area=0
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)area+=p[j]*p[i+1]-p[i]*p[j+1]
 for(let i=0;i<p.length/2;i++){
  const {cx,cz,a,w}=edge(p,i)
  const q=f.sub(cx,cz,a+(area>0?pi:0)),y=Array.isArray(top)?top[i]:top
  const bottom=skirt&&base<.12?skirt:base
  if(Array.isArray(y)){
   const [left,right]=area>0?[y[1],y[0]]:y
   q.b.quad(q.p(-w/2,bottom,0),q.p(w/2,bottom,0),q.p(w/2,right,0),q.p(-w/2,left,0),
    color,material,[-q.v,0,q.u],null,[.78,.78,1,1])
  }else q.front(0,(bottom+y)/2,0,w,y-bottom,color,material,null,[.78,.78,1,1])
  if(bottom>base)q.front(0,(base+bottom)/2,0,w,bottom-base,finish.foundation||tint(color,.72),finish.stone||M.CONCRETE)
 }
}

// Keep the texture courses parallel to their own eave, including the
// two triangular faces of a hip. Put a separate timber soffit below.
function panel(q,points,roof,material,trim){
 const [a,b,c]=points
 const ux=b[0]-a[0],uz=b[2]-a[2],width=hypot(ux,uz)
 const run=abs(ux*(c[2]-a[2])-uz*(c[0]-a[0]))/width
 const slope=hypot(run,c[1]-a[1]),unit=material===M.TILE?2.117:2.712
 const v=points.map(p=>q.p(...p))
 const offset=(c[0]-a[0])*ux+(c[2]-a[2])*uz
 const uv=[0,0,width/unit,0,offset/width/unit,slope/unit]
 if(points.length===4){
  const d=points[3]
  uv.push(((d[0]-a[0])*ux+(d[2]-a[2])*uz)/width/unit,slope/unit)
 }
 const shade=tint(trim,.69)
 const slab=(i,j,k)=>{
  const proj=[i,j,k].flatMap(t=>[uv[t*2],uv[t*2+1]])
  q.b.tri(v[i],v[j],v[k],roof,material,null,proj)
 }
 slab(0,1,2)
 if(points.length===4)slab(2,3,0)
 const underside=v.reverse().map(([x,y,z])=>[x,y-.134,z])
 if(points.length===4)q.b.quad(...underside,shade,M.PLANK)
 else q.b.tri(...underside,shade,M.PLANK)
}

// A pair of square-ended sloping beams overlap at their peak. Cut
// the rakes vertically instead, including the metal flashing above.
// x is the signed run from the ridge to the eave in the gable frame.
export function rake(q,x,z,eave,peak,h,d,c,m){
 const thick=h*.5*hypot(x,peak-eave)/abs(x),a=Math.min(x,0),b=Math.max(x,0)
 const y=a===0?peak:eave,Y=b===0?peak:eave
 const point=(u,v,w)=>q.p(u,v,z+w*d*.5)
 const A=point(a,y-thick,1),B=point(b,Y-thick,1),C=point(b,Y+thick,1),D=point(a,y+thick,1)
 const E=point(a,y-thick,-1),F=point(b,Y-thick,-1),G=point(b,Y+thick,-1),H=point(a,y+thick,-1)
 q.b.quad(A,B,C,D,c,m)
 q.b.quad(F,E,H,G,c,m)
 q.b.quad(D,C,G,H,c,m)
 q.b.quad(E,F,B,A,c,m)
 if(x<0)q.b.quad(E,A,D,H,c,m)
 else q.b.quad(B,F,G,C,c,m)
}

export function ridge(q,l,s,w,start,end,eave,peak,a,b,hipA=0,hipB=0){
 const {roof,finish=M.ROOF,trim}=s
 const tiled=finish===M.TILE
 const cap=tint(roof,tiled?1.15:1.087),shadow=tint(roof,.827)
 const A=[0,peak,start+hipA],B=[0,peak,end-hipB]
 function cover(u,v){
  if(tiled)q.pipe(u,v,.083,cap,finish,.083,7,false)
  else q.beam(u,v,.056,.149,cap,finish)
 }
 if(B[2]-A[2]>.008)cover(A,B)
 for(const side of both){
  const x=w*side,lo=[x,eave,start],hi=[x,eave,end]
  const pts=side>0?[hi,lo,A]:[lo,hi,B]
  if(B[2]-A[2]>.008)pts.push(side>0?B:A)
  panel(q,pts,roof,finish,trim)
  const front=hipA?.0585:0,back=hipB?.0585:0
  q.box(x,eave-.093,(start+end+front-back)/2,.112,.188,end-start-front-back,trim,M.PLANK,
   63-(hipA?2:0)-(hipB?1:0))
  if(l)q.box(x+side*.054,eave-.04,(start+end)/2,.104,.086,end-start+.087,
   s.gutter||tint(trim,.843),M.METAL)
 }
 for(const [side,z,H,Z,t] of [[-1,start,A,a,hipA],[1,end,B,b,hipB]]){
  const P=[-side*w,eave,z],Q=[side*w,eave,z]
  if(t){
   panel(q,[P,Q,H],roof,finish,trim)
   for(const tip of [P,Q])cover(tip,H)
   q.box(0,eave-.093,z,2*w+.112,.188,.117,trim,M.PLANK)
   if(l)q.box(0,eave-.039,z+side*.054,2*w+.182,.086,.104,s.gutter||tint(trim,.843),M.METAL)
   continue
  }
  if(Z!=null){
   const g=q.sub(0,Z+side*.002,side===1?0:pi)
   const y=eave-.129,Y=peak-.126
   const c=s.gable||s.color,m=s.cladding||s.material||M.STUCCO
   const r=s.inset??min(.26,w*.1)
   const h=(Y-y)*r/w,D=s.spring??(y+h)
   g.b.tri(g.p(r-w,y+h,0),g.p(w-r,y+h,0),g.p(0,Y,0),c,m,
    [-g.v,0,g.u],[0,0,(w-r)/1.27,0,(w-r)/2.54,(Y-y-h)/2.54])
   if(D<y+h-.0003)g.front(0,(D+y+h)/2,0,2*(w-r),y+h-D,c,m)
  }
  for(const p of [P,Q]){
   const x=p[0]
   rake(q,x,z,eave-.085,peak-.085,.178,.117,trim,M.PLANK)
   if(l)rake(q,x+Math.sign(x)*.016,z,eave+.003-.016*(peak-eave)/w,peak+.003,.048,.16,shadow,M.METAL)
   if(tiled&&l===2){
    const n=Math.ceil(w/.209)
    for(let i=0;i<n;i++){
     const u=(i+.5)/n,d=z+side*.093,Y=peak+(eave-peak)*u
     q.pipe([u*x,Y,d],[u*x,Y,z-side*.186],.071,cap,M.TILE,.075,6,'start')
    }
   }
  }
 }
}
export function gableX(f,l,s,x,z,X,Z,eave,peak,a,b){
 ridge(f.sub(0,(z+Z)/2,E),l,s,(Z-z)/2,x,X,eave,peak,a,b)
}
export function gableZ(f,l,s,x,z,X,Z,eave,peak,a,b){
 ridge(f.sub((x+X)/2,0),l,s,(X-x)/2,z,Z,eave,peak,a,b)
}
export function hipX(f,l,s,x,z,X,Z,eave,peak,a,b){
 const r=min((Z-z)/2,(X-x)/2)
 ridge(f.sub(0,(z+Z)/2,E),l,s,(Z-z)/2,x,X,eave,peak,null,null,a??r,b??r)
}
export function hipZ(f,l,s,x,z,X,Z,eave,peak,a,b){
 const r=min((X-x)/2,(Z-z)/2)
 ridge(f.sub((x+X)/2,0),l,s,(X-x)/2,z,Z,eave,peak,null,null,a??r,b??r)
}
export function shed(q,l,s,w,d,eave,peak){
 panel(q,[[-w/2,eave,0],[w/2,eave,0],[w/2,peak,-d],[-w/2,peak,-d]],
  s.roof,s.finish||M.ROOF,s.trim)
 q.box(0,eave-.089,0,w+.06,.18,.124,s.trim,M.PLANK)
 if(l)q.box(0,eave-.049,.08,w+.119,.095,.115,s.gutter||tint(s.trim,.87),M.METAL)
 for(const side of both)q.beam([side*w/2,eave-.09,0],[side*w/2,peak-.09,-d],.173,.114,s.trim,M.PLANK)
}
/** @param {import('../types/geometry.js').Material} [material] */
export function chimney(f,l,x,z,w,d,top,color=0x995744,material=M.BRICK,base=.127){
 const stone=tint(color,1.037),h=top-.314
 f.box(x,(base+h)/2,z,w,h-base,d,color,material,15)
 f.box(x,h-.048,z,w+.105,.153,d+.105,stone,material,31)
 f.box(x,h+.053,z,w+.16,.06,d+.16,0xae9d84,M.CONCRETE,31)
 if(!l){f.box(x,h+.2,z,w*.68,.22,d*.68,0x534c45,M.METAL,31);return}
 const n=max(1,Math.round(w/.529)),cap=min(.31,d*.73,w/n*.72)
 for(let j=0;j<n;j++){
  const u=x+w*((j+.5)/n-.5)
  f.box(u,h+.17,z,cap,.169,cap,0x474747,M.IRON,15)
  f.box(u,h+.277,z,cap+.064,.063,cap+.064,0x635949,M.METAL)
 }
}

// A steep cottage roof can flare at one or both eaves. Keep each
// pitch in the survey section, and clip the end wall to its outline.
export function profileZ(f,l,s,z,Z,a,b,x,X,base,section){
 const {trim,roof,color,material=M.STUCCO,finish=M.ROOF}=s
 let peak=section[0]
 for(let i=0;i+1<section.length;i++){
  const [u,h]=section[i],[v,H]=section[i+1]
  if(H>peak[1])peak=section[i+1]
  const p=[u,h,z],q=[u,h,Z],r=[v,H,Z],t=[v,H,z]
  const slope=hypot(v-u,H-h)
  f.b.quad(f.p(...p),f.p(...q),f.p(...r),f.p(...t),roof,finish,null,[0,0,(Z-z)/2.712,slope/2.712])
  f.b.quad(f.p(u,h-.134,z),f.p(v,H-.134,z),f.p(v,H-.134,Z),f.p(u,h-.134,Z),tint(trim,.69),M.PLANK)
  for(const [sw,d,rear] of [[z,a,true],[Z,b,false]]){
   f.beam([u,h-.078,sw],[v,H-.078,sw],.159,.116,trim,M.PLANK)
   if(l)f.beam([u,h-.002,sw],[v,H-.002,sw],.054,.149,tint(roof,.786),M.METAL)
   const left=max(x,u),right=min(X,v)
   if(d==null||left>=right)continue
   const top=p=>h+(H-h)*(p-u)/(v-u)-.125
   const A=[left,base,d],B=[right,base,d],C=[right,top(right),d],D=[left,top(left),d]
   const pts=rear?[B,A,D,C]:[A,B,C,D]
   const t=rear?-1:1
   f.b.quad(...pts.map(p=>f.p(...p)),color,material,[-f.v*t,0,f.u*t])
  }
 }
 f.box(peak[0],peak[1]-.007,(z+Z)/2,.155,.087,Z-z+.049,roof,finish)
 for(const [u,h]of [section[0],section.at(-1)]){
  f.box(u,h-.084,(z+Z)/2,.113,.168,Z-z,trim,M.PLANK)
  if(l)f.box(u+(u===section[0][0]?-.054:.054),h-.058,(z+Z)/2,.096,.099,Z-z+.074,s.gutter||trim,M.METAL)
 }
}

export function profileX(f,l,s,x,X,a,b,z,Z,base,section){
 profileZ(f.sub(0,0,E),l,s,x,X,a,b,-Z,-z,base,section.map(([u,h])=>[-u,h]).reverse())
}
