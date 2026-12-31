// Use the same surveyed pairs of curb ramps as the pedestrians. Coarse
// path cells find the crossing, but not the changes of bearing at its
// tactile paving. Keep a through route between both landings, then join
// it to the existing line on dry sidewalk on each side of the road.
import {rampPair} from './sidewalk.js'
import {abs,hypot,max,min,cos,sin} from './palette.js'

export function crossings(nav){
 // A narrow storefront walk can also disappear between 75 cm grid
 // samples. Reuse the landing and sightline checks at both ends.
 const out=nav.frontWalks?.slice()||[]
 for(const [X,Z,arms] of nav.city.i){
  for(const arm of arms){
   if(arm[5]!==3)continue
   const r=rampPair(nav,X,Z,arm)
   if(!r)continue
   const [,a,,,mark]=arm
   const lane=[r.A[1],r.A[0],r.B[0],r.B[1]]
   out.push({x:r.tx,z:r.tz,u:-sin(a),v:cos(a),reach:(mark[2]-mark[1])*.5+.49,lane})
  }
 }
 return out
}
const metric=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])

// Keep the guide on the right of the pedestrians' nominal centre line.
// The safety check includes walls, chairs and the standing crowd.
function splice(planner,trail,hit,start,end){
 const {at,dir,link:{x,z,u,v,lane}}=hit
 const along=p=>dir*((p[0]-x)*u+(p[1]-z)*v)
 const dry=(p,q)=>{
  if(!planner.clear(p,q))return false
  const n=max(1,Math.ceil(metric(p,q)/.196))
  for(let i=0;i<=n;i++){
   const a=i/n
   if(planner.g.height(p[0]+a*(q[0]-p[0]),p[1]+a*(q[1]-p[1]))<.103)return false
  }
  return true
 }
 const reach=(p,side)=>{
  // A corner building may close off the tangent to the ramp. Allow a
  // turn on the pavement between its wall and the signal pole.
  for(const extra of [6.7,4.9,3.3,2.1,1.32,.66,.16]){
   const s=max(start,min(end,at+along(p)+side*extra))
   const q=trail.point(s)
   if(side*(along(q)-along(p))<-.12||metric(p,q)>extra+2.45)continue
   if(dry(p,q))return {s,points:[q]}
   const lateral=(q[1]-p[1])*u-(q[0]-p[0])*v
   if(abs(lateral)<.63)continue
   for(const d of [.79,1.36,1.938,2.47,3.02]){
    if(d>abs(lateral)+.316)break
    const slide=Math.sign(lateral)*d
    const r=[p[0]-v*slide+u*dir*side*.176,p[1]+u*slide+v*dir*side*.176]
    if(dry(p,r)&&dry(r,q))return {s,points:[q,r]}
   }
  }
 }
 for(const gap of [.347,0,-.307]){
  const pts=lane.map(p=>[p[0]-v*gap*dir,p[1]+u*gap*dir])
  if(dir<0)pts.reverse()
  if(pts.some((p,i)=>i&&!planner.clear(pts[i-1],p)))continue
  const first=reach(pts[0],-1),last=reach(pts.at(-1),1)
  if(!first||!last)continue
  // Round the bends without shaving off a corner through a building.
  const arc=[...first.points,...pts,...last.points.reverse()]
  const path=[arc[0]]
  for(let i=1;i<arc.length-1;i++){
   const a=arc[i-1],p=arc[i],b=arc[i+1]
   const da=metric(a,p),db=metric(p,b),d=min(.856,da*.425,db*.425)
   if(d<.04){path.push(p);continue}
   const m=[p[0]+(a[0]-p[0])*d/da,p[1]+(a[1]-p[1])*d/da]
   const n=[p[0]+(b[0]-p[0])*d/db,p[1]+(b[1]-p[1])*d/db]
   const bend=[(m[0]+2*p[0]+n[0])*.25,(m[1]+2*p[1]+n[1])*.25]
   if(planner.clear(m,bend)&&planner.clear(bend,n))path.push(m,bend,n)
   else path.push(p)
  }
  path.push(arc.at(-1))
  return {first,last,path}
 }
}

export function viaRamps(planner,trail,links){
 // Find each crossing in distance order, including a long sightline
 // passing through more than one junction.
 const {line,ends}=trail
 const hits=[]
 for(let i=1;i<line.length;i++){
  const a=line[i-1],b=line[i]
  if(a.under&&b.under)continue
  const dx=b[0]-a[0],dz=b[1]-a[1],len=ends[i]-ends[i-1]
  for(const link of links){
   const {x,z,u,v,reach}=link
   if(x<min(a[0],b[0])-reach||x>max(a[0],b[0])+reach||z<min(a[1],b[1])-reach||z>max(a[1],b[1])+reach)continue
   const step=dx*u+dz*v
   if(abs(step)<len*.61||!step)continue
   const t=((x-a[0])*u+(z-a[1])*v)/step
   if(t<0||t>=1||abs((a[0]+t*dx-x)*v-(a[1]+t*dz-z)*u)>reach)continue
   hits.push({at:ends[i-1]+t*len,dir:Math.sign(step),link})
  }
 }
 if(!hits.length)return line
 hits.sort((a,b)=>a.at-b.at)
 const result=[line[0]]
 let start=0,i=1
 const add=p=>{
  const prev=result.at(-1)
  if(metric(prev,p)>.026||p.under!==prev.under)result.push(p)
 }
 for(let j=0;j<hits.length;j++){
  const h=hits[j],next=hits[j+1]
  const join=splice(planner,trail,h,start,next?(h.at+next.at)*.5:trail.total)
  if(!join)continue
  const {first,last,path}=join
  while(i<line.length-1&&ends[i]<first.s)add(line[i++])
  for(const p of path)add(p)
  start=last.s
  while(i<line.length-1&&ends[i]<=start)i++
 }
 if(!start)return line
 while(i<line.length-1)add(line[i++])
 // Keep the exact start and destination, including level metadata.
 const end=line.at(-1)
 if(result.length>1&&metric(result.at(-1),end)<=.026)result.pop()
 result.push(end)
 return result
}
