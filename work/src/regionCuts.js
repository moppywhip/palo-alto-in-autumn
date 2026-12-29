import {bounds,inside} from './mesh.js'

export function cutRegion(ring,publicRoads=new Set()){
 const perimeterBounds=bounds(ring)

 // The city's curb/ground tables also drive driveway openings elsewhere.
 // Publish pieces in the existing cut tables without renumbering any entry.
 const [left,top,right,bottom]=perimeterBounds
 const prepared=new WeakSet()
 function contains(x,z){
  return x>=left&&x<=right&&z>=top&&z<=bottom&&inside(x,z,ring)
 }
 const outside=([x,z,X,Z])=>X<left||x>right||Z<top||z>bottom
 function segments(rings){
  const lines=[]
  for(let p of rings){
   for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
    const x=p[j],z=p[j+1],dx=p[i]-x,dz=p[i+1]-z
    if(dx||dz)lines.push({x,z,dx,dz,l:Math.min(x,x+dx),r:Math.max(x,x+dx),t:Math.min(z,z+dz),b:Math.max(z,z+dz)})
   }
  }
  return lines
 }
 const outline=segments([ring])
 function intersections(x,z,dx,dz,perimeter,cross){
  for(let s of perimeter){
   const det=dx*s.dz-dz*s.dx
   if(Math.abs(det)<1e-10)continue
   const X=s.x-x,Z=s.z-z,t=(X*s.dz-Z*s.dx)/det,u=(X*dz-Z*dx)/det
   if(u>=-1e-9&&u<=1+1e-9&&t>1e-9&&t<1-1e-9)cross(t)
  }
 }
 function outsideLengths(p){
  if(outside(bounds(p)))return [p]
  const rows=[]
  let v=null
  for(let i=2;i<p.length;i+=2){
   const x=p[i-2],z=p[i-1],dx=p[i]-x,dz=p[i+1]-z
   const times=[0,1]
   intersections(x,z,dx,dz,outline,t=>times.push(t))
   times.sort((a,b)=>a-b)
   for(let j=1;j<times.length;j++){
    const a=times[j-1],b=times[j],m=(a+b)*.5
    if(b-a<1e-8)continue
    if(contains(x+m*dx,z+m*dz)){v=null;continue}
    if(!v){v=[x+a*dx,z+a*dz];rows.push(v)}
    v.push(x+b*dx,z+b*dz)
   }
  }
  return rows
 }
 // Split only tiles actually straddling the perimeter. In each vertical
 // slab the order of edges stays fixed, including at islands and holes.
 function outsideTiles(rec){
  const [kind,p]=rec
  const box=bounds(p)
  if(outside(box))return [rec]
  const [x,z,X,Z]=box
  const perimeter=outline.filter(s=>s.l<X&&s.r>x&&s.t<Z&&s.b>z)
  if(!perimeter.length)return contains((x+X)*.5,(z+Z)*.5)?[]:[rec]
  const source=segments(rec.slice(1))
  const cuts=[x,X]
  for(let s of source){
   cuts.push(s.x)
   intersections(s.x,s.z,s.dx,s.dz,perimeter,t=>cuts.push(s.x+t*s.dx))
  }
  for(let s of perimeter)for(let a of [s.l,s.r])if(a>x&&a<X)cuts.push(a)
  const rows=[],all=source.concat(perimeter)
  cuts.sort((a,b)=>a-b)
  const at=(s,u)=>s.z+(u-s.x)*s.dz/s.dx
  let changed=false
  for(let i=1;i<cuts.length;i++){
   const a=cuts[i-1],b=cuts[i],u=(a+b)*.5
   if(b-a<1e-8)continue
   const edges=all.filter(s=>s.l<u&&s.r>u).sort((r,s)=>at(r,u)-at(s,u))
   for(let j=1;j<edges.length;j++){
    const r=edges[j-1],s=edges[j],lo=at(r,u),hi=at(s,u),v=(lo+hi)*.5
    if(hi-lo<1e-8||v<z||v>Z||!inside(u,v,p))continue
    let voided=false
    for(let k=2;k<rec.length;k++)if(inside(u,v,rec[k])){voided=true;break}
    if(voided)continue
    if(contains(u,v)){changed=true;continue}
    const q=[a,at(r,a),b,at(r,b)]
    if(at(s,b)-at(r,b)>1e-7)q.push(b,at(s,b))
    if(at(s,a)-at(r,a)>1e-7)q.push(a,at(s,a))
    if(q.length>=6)rows.push([kind,q])
   }
  }
  return changed?rows:[rec]
 }
 function prune(list,edits,split,contour){
  for(let i=0;i<list.length;i++){
   if(outside(bounds(contour(list[i]))))continue
   const pieces=edits[i]||[list[i]],next=pieces.flatMap(split)
   if(next.length!==pieces.length||next.some((q,k)=>q!==pieces[k]))edits[i]=next
  }
 }
 function centered(p){
  const [x,z,X,Z]=bounds(p)
  return contains((x+X)/2,(z+Z)/2)
 }
 function privateDrive([name,,,,,,p]){
  if(publicRoads.has(name))return false
  for(let i=2;i<p.length;i+=2){
   if(contains((p[i-2]+p[i])*.5,(p[i-1]+p[i+1])*.5))return true
  }
  return false
 }
 function trimOldSurvey(d){
  if(prepared.has(d))return false
  prepared.add(d)
  const exterior=([x,z])=>!contains(x,z)
  d.b=d.b.filter(row=>!centered(row[4]))
  d.t=d.t.filter(exterior)
  // Street centre lines and sidewalk junctions remain public.
  d.r=d.r.filter(row=>!privateDrive(row))
  for(const k of ['i','diagonal','ramps','shops'])if(d[k])d[k]=d[k].filter(exterior)
  if(d.lots)d.lots=d.lots.filter(([,p])=>!centered(p))
  if(d.features)for(let k of Object.keys(d.features))if(k!=='bus_stop')d.features[k]=d.features[k].filter(exterior)
  if(d.shrub){
   const s=d.shrub
   let n=0
   for(let i=0;i<s.length;i+=3)if(!contains(s[i]*.125,s[i+1]*.125)){
    s[n++]=s[i];s[n++]=s[i+1];s[n++]=s[i+2]
   }
   s.length=n
  }
  prune(d.s,d.cutwalk??={},outsideTiles,q=>q[1])
  prune(d.k,d.cutcurb??={},outsideLengths,q=>q)
  return true
 }
 return {contains,trimOldSurvey,outsideLengths,outsideTiles}
}
