// Use the existing curb tangent at measured commercial entrances. Trim
// the curb, underlying ground and sidewalk together before adding a ramp.
import {atan2,cos,hypot,min,sin} from './palette.js'
import {projectToSegment} from './mesh.js'

function trim(p,loop,x,z,w,depth,u,v){
 const end=loop?p.length:p.length-2
 for(let i=0;i<end;i+=2){
  const j=(i+2)%p.length
  const [X,Z,t]=projectToSegment(x,z,p[i],p[i+1],p[j],p[j+1])
  if(hypot(x-X,z-Z)>.063)continue
  const a=p[j]-p[i],b=p[j+1]-p[i+1],d=hypot(a,b)
  if(min(t,1-t)*d<w+.023)continue
  const h=w*a/d,k=w*b/d
  const A=p.slice(0,i+2).concat(X-h,Z-k)
  const B=[X+h,Z+k,...p.slice(i+2)]
  const dir=a*u+b*v<0?-1:1
  if(!loop)return [A,B,[X,Z,dir*a/d,dir*b/d]]
  const ux=dir*a/d,uz=dir*b/d
  return [...A,x-h-uz*depth,z-k+ux*depth,x+h-uz*depth,z+k+ux*depth,...B]
 }
}
export function surveyAprons(data,cuts,id){
 data.cutcurb??={}
 data.cutwalk??={}
 for(let [x,z,a,w,d,wing] of cuts){
  let u=cos(a),v=sin(a),matched=false
  for(let i=0;i<data.k.length&&!matched;i++){
   const rows=data.cutcurb[i]||[data.k[i]]
   for(let j=0;j<rows.length;j++){
    const s=trim(rows[j],false,x,z,w-.0008,d,u,v)
    if(!s)continue
    data.cutcurb[i]=[...rows.slice(0,j),s[0],s[1],...rows.slice(j+1)]
    ;[x,z,u,v]=s[2]
    matched=true
    break
   }
  }
  if(!matched)continue
  for(let i=0;i<data.s.length;i++){
   if(data.s[i][0]!==0&&data.s[i][0]!==2)continue
   const rows=data.cutwalk[i]||[data.s[i]]
   for(let j=0;j<rows.length;j++){
    const [kind,p,...holes]=rows[j]
    const r=trim(p,true,x,z,w,d+.002,u,v)
    if(!r)continue
    const edits=data.cutwalk[i]||[data.s[i]]
    data.cutwalk[i]=[...edits.slice(0,j),[kind,r,...holes],...edits.slice(j+1)]
   }
  }
  if(!wing)data.diagonal.push([x,z,atan2(v,u),d,0,0])
  else (data.surveyedAprons??=[]).push([x,z,u,v,w,d,wing,id,'apron'])
 }
}
