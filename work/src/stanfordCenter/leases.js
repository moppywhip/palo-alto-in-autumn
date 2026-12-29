// A storefront is a surveyed edge of the plan, not necessarily the
// entire front of the suite. The room can turn a corner behind it.
import {site,along,room,footprint,point} from '../stanfordMall/axis.js'
import {pi} from '../palette.js'

export const appleFrame=(b,y=.162)=>site(b,y).sub(-303.302,57.456,-.79735)
export function boutique(name,number,path,door,w,reach,entry=-1.65,k=0){
 const [a,b]=path
 const frame=(batch,y=.162)=>{
  const p=along(site(batch,y),a,b)
  return p.sub(-p.len/2,0)
 }
 let q=frame(null),x=q.x,z=q.z
 const p=footprint(site(null),path)
 const points=[]
 for(let j=0;j<p.length;j+=2)
  points.push([(p[j]-x)*q.u+(p[j+1]-z)*q.v,(p[j+1]-z)*q.u-(p[j]-x)*q.v])
 const front=edge(q,points,k)
 const r=room(name,p,point(front,door,entry),q.y)
 r.address=number+' Stanford Shopping Center'
 r.arrival=[...point(front,door,reach),front.a-pi/2]
 return {name,number,q,frame,r,path,p:points,w:points[1][0],main:k,entry:door,width:w}
}

export function edge(q,p,i=0){
 const e=along(q,p[i],p[(i+1)%p.length]),f=e.sub(-e.len/2,0)
 f.len=e.len
 return f
}
