// California Avenue, measured in the same frame as the Ash–Birch shops.
// The wall solids are drawn twice, once into the mesh and once into the
// walking map. This leaves actual space under the colonnades and canopies.
import {Frame} from './mesh.js'
import {M,pi,cos,sin,tint} from './palette.js'

export const X=-582.92351731,Z=2510.29289510,angle=-.0885746164359
export const cal=b=>new Frame(b,X,Z,angle)
export const walk=.139,deck=.151
export const west=pi/2,east=-pi/2,south=pi
export function point(f,u,v){
 const [x,,z]=f.p(u,0,v)
 return [x,z]
}
export function worldRing(f,p){
 const q=[]
 for(let i=0;i<p.length;i+=2)q.push(...point(f,p[i],p[i+1]))
 return q
}
export function local(x,z){
 return [(x-X)*cos(angle)+(z-Z)*sin(angle),(z-Z)*cos(angle)-(x-X)*sin(angle)]
}
export function solid(f,g,x,z,X,Z,h,c,m=M.STUCCO,base=.015,faces=31){
 const u=(x+X)/2,v=(z+Z)/2,w=X-x,d=Z-z
 if(g){
  if(base<1.94)g.rect(f,u,v,w,d,.056)
 }else f.box(u,(h+base)/2,v,w,h-base,d,c,m,faces)
}
export function floor(f,p,h,c,m=M.CONCRETE){
 f.b.poly([worldRing(f,p)],f.y+h,c,m)
}
export function prism(f,g,p,h,c,m=M.STUCCO,base=.016,top=c,roof=m){
 const q=worldRing(f,p)
 if(g){
  if(base<1.94)g.poly(q,.056)
  return
 }
 // Each segment faces outward along its positive local z axis.
 f.b.poly([q],f.y+h,top,roof)
 for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
  const x=p[j],z=p[j+1],X=p[i],Z=p[i+1]
  f.b.quad(f.p(x,base,z),f.p(X,base,Z),f.p(X,h,Z),f.p(x,h,z),c,m,null,null,[.68,.68,.99,.99])
 }
}

// A mitred strip follows a run of glass or plaster. One intersection is
// shared by both neighbors so the mitre stays flush through every turn.
export function trimRun(f,path,closed=false){
 const n=path.length,count=closed?n:n-1
 const normals=[]
 for(let i=0;i<count;i++){
  const [x,z]=path[i],[X,Z]=path[(i+1)%n],d=Math.hypot(X-x,Z-z)
  normals.push([(z-Z)/d,(X-x)/d])
 }
 const mitre=path.map(([x,z],i)=>{
  const [a,b]=normals[(i+n-1)%n]??normals[0]
  const [c,d]=normals[i]??normals[count-1]
  const k=1/(1+a*c+b*d)
  const s=closed?0:i===0?-1:i===n-1?1:0
  return (y,r,e)=>f.p(x+k*r*(a+c)+s*b*e,y,z+k*r*(b+d)-s*a*e)
 })
 return (y,z,h,d,color,m,overhang=0)=>{
  const corners=mitre.map(p=>[p(y-h/2,z+d/2,overhang),p(y+h/2,z+d/2,overhang),p(y+h/2,z-d/2,overhang),p(y-h/2,z-d/2,overhang)])
  for(let i=0;i<count;i++){
   const [a,b,c,e]=corners[i],[A,B,C,E]=corners[(i+1)%n]
   f.b.quad(a,A,B,b,color,m)
   f.b.quad(b,B,C,c,color,m)
   f.b.quad(c,C,E,e,color,m)
   f.b.quad(e,E,A,a,color,m)
   if(!closed&&i===0)f.b.quad(e,a,b,c,color,m)
   if(!closed&&i===count-1)f.b.quad(A,E,C,B,color,m)
  }
 }
}

// A projecting sill and inset reveals leave the window plane behind the trim.
// Locate each mullion explicitly for the mixed fixed and opening lights.
export function glass(f,l,x,y,z,w,h,n,trim,glass=0x969f9e,m=M.WINDOW,r=.058,cross=null){
 const t=f.sub(x,z)
 t.front(0,y,.006,w+.044,h+.048,tint(trim,.63),M.METAL)
 const d=w/n
 for(let j=0;j<n;j++){
  const u=(j+.5-n/2)*d
  t.front(u,y,.013,d-r*.78,h-r*.8,tint(glass,1-(j%3===1?.056:0)),m)
 }
 if(!l)return
 for(let j=0;j<=n;j++)t.box((j-n/2)*d,y,.052,r,h,.096,trim,M.METAL,29)
 for(let Y of [y-h/2,y+h/2])t.box(0,Y,.06,w+r+.019,r*1.13,.113,trim,M.METAL)
 if(cross!=null)t.box(0,cross,.071,w+.008,r,.092,trim,M.METAL,29)
 if(l===2)t.box(0,y-h/2-r*.565-.018,.081,w+r+.044,.042,.164,tint(trim,1.095),M.METAL,29)
}
export function plantBox(f,g,l,x,z,w,d,h,color,r=.07){
 if(g){g.rect(f,x,z,w,d,r);return}
 f.box(x,walk+h/2-.008,z,w-.046,h+.02,d-.044,color,M.CONCRETE,15)
 f.flat(x,walk+h-.013,z,w-.073,d-.072,0x675441,M.SOIL)
 const e=.066
 for(const s of [-1,1]){
  f.box(x,walk+h,z+s*(d-e)/2,w,e,e,tint(color,1.065),M.CONCRETE)
  f.box(x+s*(w-e)/2,walk+h,z,e,e,d-e*2,tint(color,1.065),M.CONCRETE,60)
 }
}

// Large ventilation units and parapet screens sit at measured roof
// returns. Keep the louvers and fan guards near the camera only.
export function plant(f,l,x,z,y,w,d,h,c=0xb2aba0){
 const q=f.sub(x,z,0,y)
 q.box(0,h/2,0,w,h,d,c,M.METAL,31)
 q.box(0,h+.022,0,w+.095,.064,d+.095,tint(c,1.12),M.METAL,31)
 if(!l)return
 q.front(0,h*.54,d/2+.008,w*.83,h*.58,0x555555,M.METAL)
 const r=Math.min(w,d)*.33
 q.pole(0,0,h+.047,.041,r,0x494644,M.METAL,r,l===2?11:7)
 if(l===2)for(let j=1;j<5;j++)q.front(0,h*(.24+.12*j),d/2+.013,w*.84,h*.03,tint(c,.88),M.METAL)
}

export function site(id,height,model,other={}){
 return {
  id,
  prepare(data,rec){
   rec[1]=3
   rec[2]=height
   rec[3]=0
   rec[9]=rec[10]=rec[11]=null
   other.prepare?.(data,rec)
  },
  draw(b,rec,l){model(cal(b),l,null)},
  walls(g){model(cal(null),0,g)},
  extra:other.extra,
  grade:other.grade,extent:other.extent,radius:other.radius
 }
}

export function extent(u,v,U,V){
 const f=cal(null),[x,z]=point(f,u,v),[X,Z]=point(f,U,V)
 return [x,point(f,U,v)[1],X,point(f,u,V)[1]]
}
