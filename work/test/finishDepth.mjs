import assert from 'node:assert/strict'
import {sub} from '../src/mesh.js'

// Both sides of a triangle can be drawn. Collect distances to the first
// two finishes even when the platform and stair come from different cells.
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const dot=([a,b,c],[x,y,z])=>a*x+b*y+c*z
function hit(o,d,a,b,c){
 const u=sub(b,a),v=sub(c,a),p=cross(d,v),det=dot(p,u)
 if(Math.abs(det)<1e-9)return
 const t=sub(o,a),r=dot(t,p)/det
 if(r<0||r>1)return
 const q=cross(t,u),s=dot(d,q)/det
 if(s>=0&&r+s<=1)return dot(v,q)/det
}

export function sightLines(views){
 return views.map(([o,target,mat])=>({o,d:sub(target,o),mat,hits:[]}))
}

export function traceFinishes(mesh,rays){
 const {i,ii,v,n}=mesh
 const point=k=>[v[k*5],v[k*5+1],v[k*5+2]]
 for(let j=0;j<ii;j+=3){
  const a=point(i[j]),b=point(i[j+1]),c=point(i[j+2])
  const y=Math.min(a[1],b[1],c[1]),Y=Math.max(a[1],b[1],c[1])
  for(const {o,d,hits} of rays){
   if(!d[1]&&(o[1]<y||o[1]>Y))continue
   const t=hit(o,d,a,b,c)
   if(t>0)hits.push({t,mat:n[i[j]*4+3]})
  }
 }
}

export function assertFinish(rays,level){
 for(const {o,d,mat,hits} of rays){
  const [first,second]=hits.sort((a,b)=>a.t-b.t)
  const where=JSON.stringify({level,o,first,second})
  assert(first&&Math.abs(first.t-1)*Math.hypot(...d)<.007,where)
  assert.equal(first.mat,mat,where)
  assert(!second||(second.t-first.t)*Math.hypot(...d)>.001,where)
 }
}
