import {M} from '../src/palette.js'

// Navigation is two-dimensional. A bad slope or stray roof can
// therefore block the view at eye height without blocking a path.
export function roofClearance(b,f,minHeight=2.31){
 for(let j=0;j<b.vi;j++){
  const m=b.n[4*j+3]
  if(m!==M.ROOF&&m!==M.TILE&&m!==M.SLATE)continue
  const h=b.v[j*5+1]
  if(h>=minHeight)continue
  const x=b.v[j*5]-f.x,z=b.v[j*5+2]-f.z
  return {x:f.u*x+f.v*z,z:f.u*z-f.v*x,h,m}
 }
 return null
}

// Cast level rays at the door. Check the actual triangles, since a
// wall covering the opening can leave an otherwise valid garden walk.
export function surface(b,f,x,y,far=.36){
 const point=i=>{
  const v=b.v,X=v[5*i]-f.x,Z=v[5*i+2]-f.z
  return [f.u*X+f.v*Z-x,v[5*i+1]-y,f.u*Z-f.v*X]
 }
 let z=-Infinity
 for(let i=0;i<b.ii;i+=3){
  const [a,c,e]=point(b.i[i]),[u,v,h]=point(b.i[i+1]),[p,q,r]=point(b.i[i+2])
  if(Math.max(e,h,r)<z||Math.min(e,h,r)>far)continue
  const s=u*q-v*p,t=c*p-a*q,k=a*v-c*u
  if(Math.min(s,t,k)<0&&Math.max(s,t,k)>0)continue
  if(Math.abs(s+t+k)<1e-9)continue
  const depth=(s*e+t*h+k*r)/(s+t+k)
  if(depth<far+.006)z=Math.max(z,depth)
 }
 return z
}
