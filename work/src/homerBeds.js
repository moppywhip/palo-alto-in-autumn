import {M,min,max,mix,clamp,smooth} from './palette.js'
import {position,ribbon,buildPatch} from './pathPaving.js'
import {T} from './mesh.js'
import {polar,ramps,flights,westApproach} from './homerPlan.js'
import {trailX,trailWidth} from './trackWalk.js'

// Two planting levels occupy the gaps between the ramps, tracks and
// stair fans. Keep soil and grade breaks in the same plan as the paving
// so that the replacement terrain stops at each lower planter.
export const beds=[]
const bedsAt=(ramp,inner)=>{
 const {s,rows,west,p}=ramp,d=(inner?1:-1)*(-p.side)
 const row=[],limit=(west?rows.length: s<0?6:7)
 for(let j=0;j<=limit;j++){
  const a=rows[min(rows.length-1,j)]
  const last=j===rows.length
  let [u,y]=[last?(inner?a.C:a.D):inner?a.B:a.A,last?a.H:a.G]
  let z=u[1],x=u[0]
  let shade=west?westApproach(z):.139
  let back=west?(inner?(s<0?-210.273+(z-411.658)*.089:-210.808+.054*(z-420)):trailX(z)+trailWidth+.38):
   inner?(s<0?-190.816:-191.013):-182.231
  const entrance=inner?smooth(0,3,j):smooth(0,2,j)
  const space=clamp((back-x)*d-.137,0,8)
  let w=min(1.454,space*.548)*entrance
  if(!inner)w=min(w,(west?.712:.343)*j)
  if(!west&&inner&&s>0)w=min(w,(z-423.062)*.349)
  if(west&&!inner&&s<0&&j<4)w=[0,0,.201,.895][j]
  const v=[x+w*d,z],r=[x+max(w,space)*d,z]
  let t=j/rows.length
  const low=inner?y+.544:mix(y+.421+.226*(1-t),shade+.11,clamp((1-t)*1.6)*.24)-.106
  const cap=inner?mix(west?1.574:1.106,west?1.217:.709,t):shade+(west?.065:.119)
  const corner=west&&!inner
  const high=max(low+.033,corner?mix(.454,cap-.091,smooth(s<0?2:1,4,j)):cap-.091)
  row.push({u,y:low,v,Y:high,w,r})
 }
 for(let j=1;j<row.length;j++){
  let {u,y,v,Y,w,r}=row[j-1],{u:b,y:h,v:c,Y:H,w:W,r:q}=row[j]
  if(max(w,W)<.133)continue
  ribbon(u,v,c,b,y,h,'lower terrace',0x69503a,M.SOIL,-1,{cut:true})
  if(inner)ribbon(v,r,q,c,Y,H,'upper terrace',0x79523b,M.SOIL,-1,{cut:true})
 }
 beds.push({row,s,inner,west,d})
}
for(let ramp of ramps){
 bedsAt(ramp,true);bedsAt(ramp,false)
}
// The narrow tree beds against the rail face are closed at the top.
// At the stair side a wider bed runs up to the edge of the high path.
for(let {west,s,row,inner}of beds){
 if(!west||inner)continue
 const z0=polar(flights[0].p,flights[0].top,flights[0].a*s)[1]
 const {p,rows,a,top}=flights[0]
 const lot=[]
 const push=(p,y)=>lot.push(position(p,y))
 for(let j=1;j<=4;j++)push(row[j].v,row[j].Y-.031)
 const z=row[4].v[1]
 push([trailX(z)+1.691,z],row[4].Y-.031)
 push([trailX(z0)+1.691,z0],p.top-.086)
 push(polar(p,top,a*s),p.top-.086)
 push(polar(p,rows[8].r,a*s),rows[8].y+.372)
 for(let i=1;i<=6;i++)push(polar(p,rows[8].r,mix(a,p.opening,i/6)*s),rows[8].y+.372)
 // Join the high path to the radial return and the top of the narrow
 // sloping planter. Triangulate the actual concave gap at the landing.
 for(let tri of T.ShapeUtils.triangulateShape(lot.map(q=>new T.Vector2(q[0],q[2])),[]))
  buildPatch(tri.map(j=>lot[j]),'mulch',0x6b4e36,M.SOIL,-1)
 for(let j=4;j<row.length-1;j++){
  const {v,Y}=row[j],{v:u,Y:h}=row[j+1]
  const z=s>0?max(v[1],z0):min(v[1],z0),Z=s>0?max(u[1],z0):min(u[1],z0)
  const t=[min(trailX(z)+1.691,v[0]),z],T=[min(trailX(Z)+1.691,u[0]),Z]
  if(s*(Z-z0)<.034||j===0)continue
  ribbon(v,t,T,u,Y-.031,h-.031,'mulch',0x72513a,M.SOIL,-1)
 }
}
