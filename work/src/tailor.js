import {unit,normal,sub} from './mesh.js'
import {pi,TAU,cos,sin,min,max,abs,floor,mix,clamp,smooth,rng,tint} from './palette.js'
// Continuous cross sections. Profiles are [station, ...channels]. Use the
// physical spacing to keep tangents continuous through tight curves.
export function curve(sections,y){
 let i=0
 while(i+2<sections.length&&y>sections[i+1][0])i++
 const a=sections[max(0,i-1)],b=sections[i],c=sections[i+1],d=sections[min(i+2,sections.length-1)]
 const h=c[0]-b[0],u=clamp((y-b[0])/h),out=[]
 for(let j=1;j<b.length;j++){
  const s=h*(c[j]-a[j])/(c[0]-a[0]),t=h*(d[j]-b[j])/(d[0]-b[0])
  out.push(b[j]+u*(s+u*(3*(c[j]-b[j])-s-s-t+u*(2*(b[j]-c[j])+s+t))))
 }
 return out
}
// A closed grid around a limb or an open patch. Normals follow the
// finished surface including the small folds and seam depressions.
export function patch(b,columns,rows,fn,closed=true,flip=false){
 const stride=columns+(closed?0:1),p=[],first=b.vi
 b.space((rows+1)*stride,rows*columns*6)
 for(let j=0;j<=rows;j++)for(let i=0;i<stride;i++)p.push(fn(i/columns,j/rows,i,j))
 for(let j=0;j<=rows;j++){
  for(let i=0;i<stride;i++){
   const u=j*stride+i,[q,c,m,o]=p[u]
   const a=p[j*stride+(i===0?(closed?stride-1:0):i-1)][0]
   const h=p[j*stride+(i===stride-1?(closed?0:i):i+1)][0]
   const v=sub(p[min(rows,j+1)*stride+i][0],p[max(0,j-1)*stride+i][0])
   const n=normal(v,flip?sub(a,h):sub(h,a))
   b.vert(q,n,c,m,0,0,o??1)
   if(j&&i<columns){
    const l=u+first,r=i===stride-1?l+1-stride:l+1
    if(flip){b.idx(l-stride,r,l);b.idx(r,l-stride,r-stride)}
    else{b.idx(l-stride,l,r);b.idx(r,r-stride,l-stride)}
   }
  }
 }
}
export function thread(b,points,r,c,m=77,sides=7,closed=false){
 for(let j=0;j<points.length-(closed?0:1);j++){
  const k=(j+1)%points.length
  b.tube(points[j],points[k],Array.isArray(r)?r[j]:r,Array.isArray(r)?r[k]:r,c,m,sides,false)
 }
}
export function lineOf(n,f){return Array.from({length:n},(_,j)=>f(j/(n-1),j))}
export const bell=(t,width=1)=>Math.exp(-(t*t)/(width*width))

