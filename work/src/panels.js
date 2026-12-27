// A pier, wall infill, cornice or foundation may share part of a plane.
// Depth alone cannot order those surfaces as the viewpoint changes.
// Give the applied face a small physical reveal once, in building space.
// Do not change the silhouette of an adjacent, non-overlapping panel.
const {abs,min,max,floor}=Math
const tolerance=.000165
function finish(m){
 if(m===21||m===22||m===45||m===73||m===74||m===81)return 2
 if(m===16||m===23||m===24||m===41||m>=50&&m<=57)return 1
 return 0
}
export function separatePanels(b){
 const v=b.v,i=b.i,n=b.n,stacks=new Map(),above=new Map()
 // Two triangles of a Batch quad have four independent vertices. Never
 // displace a triangle fan, a shared roof ridge, or a hinged mesh.
 for(let z=0;z+5<b.ii;z+=3){
  const k=i[z],j=k*5,c=k*4
  if(i[z+1]!==k+1||i[z+2]!==k+2||i[z+3]!==k||i[z+4]!==k+2||i[z+5]!==k+3)continue
  z+=3
  if(n[c+1]||n[c+3]===78||v[j+4]>2048&&abs(v[j+3])>2048)continue
  if(v[j+1]!==v[j+6]||v[j+11]!==v[j+16]||v[j]!==v[j+15]||v[j+2]!==v[j+17]||v[j+5]!==v[j+10]||v[j+7]!==v[j+12])continue
  const y=v[j+1],Y=v[j+16],h=Y-y
  if(h<.003)continue
  // Express the face as d(t)=d0+gradient*(t-lo) along its longer
  // horizontal axis. Check separation at *both* ends of the overlap.
  const nx=n[c],nz=n[c+2],axis=abs(nx)>abs(nz)?0:2,across=2-axis
  const orientation=n[c+axis]
  if(!orientation)continue
  const a=v[j+across],e=v[j+5+across],l=e-a
  if(abs(l)<.003||abs(l*h)<.0014)continue
  const lo=min(a,e),hi=max(a,e),bottom=v[j+axis],top=v[j+5+axis]
  const d0=l>0?bottom:top,g=(top-bottom)/l
  const ratio=n[c+across]/orientation
  if(abs(g+ratio)>.079)continue
  const p=bottom+ratio*a,q=top+ratio*e
  const first=floor((min(p,q)-tolerance)*6),last=floor((max(p,q)+tolerance)*6)
  const dir=orientation>0?1:-1
  const group=(n[c+across]*dir+axis*150)*65536
  const panel={k,lo,hi,d0,g,y,Y,first,area:abs(l*h),finish:finish(n[c+3])}
  for(let s=first;s<=last;s++){
   const id=group+s
   let near=stacks.get(id)
   if(!near){stacks.set(id,[panel]);continue}
   for(let other of near){
    if(s!==max(first,other.first)||y>=other.Y-.0005||Y<=other.y+.0005)continue
    const x=max(lo,other.lo),X=min(hi,other.hi)
    if(X-x<.0005)continue
    const gap=d0+(x-lo)*g-other.d0-(x-other.lo)*other.g
    if(abs(gap)>tolerance||abs(gap+(X-x)*(g-other.g))>tolerance)continue
    // Applied glazing and lettering precede trim. For equal material
    // classes, smaller panels sit over larger ones, with a stable tie.
    const newer=panel.finish!==other.finish?panel.finish>other.finish:panel.area<=other.area
    const front=newer?k:other.k,back=newer?other.k:k
    let list=above.get(front)
    if(list)list.push(back)
    else above.set(front,[back])
   }
   near.push(panel)
  }
 }
 // Chained overlaps are uncommon but a single offset would leave
 // e.g. the metal sill and the lower rebate coincident over the wall.
 const tiers=new Map()
 const level=k=>{
  if(!above.has(k))return 0
  let depth=tiers.get(k)
  if(depth)return depth
  depth=1
  for(let other of above.get(k))depth=max(depth,1+level(other))
  tiers.set(k,depth)
  return depth
 }
 for(let k of above.keys()){
  let d=level(k)*.000663/126
  const dx=n[k*4]*d,dz=n[k*4+2]*d
  for(let j=k*5;j<k*5+20;j+=5){v[j]+=dx;v[j+2]+=dz}
 }
 return tiers.size
}

