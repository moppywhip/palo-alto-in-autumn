// A pier, wall infill, cornice or foundation may share part of a plane.
// Depth alone cannot order those surfaces as the viewpoint changes.
// Give the applied face a small physical reveal once, in building space.
// Do not change the silhouette of an adjacent, non-overlapping panel.
import {M} from './palette.js'
import {flatPanel} from './flatPanels.js'
const {abs,min,max,floor}=Math
const tolerance=.000165,search=.006,reveal=.000663

// Clip a horizontal interval to the portion where one sloping edge
// clears the other. A pair of parallel rakes that touch along one seam
// must not step apart just because their bounding boxes intersect.
function overlaps(a,b,x,X){
 if(!(a.low||a.high||b.low||b.high))return true
 for(let i=0;i<2;i++){
  const u=i?a:b,v=i?b:a
  const slope=u.high-v.low
  const h=u.top+(x-u.lo)*u.high-v.bottom-(x-v.lo)*v.low-.0005
  if(h<=0){
   if(slope<=0)return false
   x-=h/slope
  }else if(slope<0)X=min(X,x-h/slope)
  if(X-x<.0005)return false
 }
 return true
}
function finish(m){
 if(m===21||m===22||m===45||m===73||m===74||m===81)return 2
 if(m===16||m===23||m===41)return 1
 return 0
}
export function separatePanels(b){
 const v=b.v,i=b.i,n=b.n,stacks=new Map(),flat=new Map(),pushes=new Map()
 // Preserve the separation of any previously ordered detail on the
 // face, even a lip lying less than one reveal above the base.
 const follow=(back,front,gap)=>{
  let links=pushes.get(back)
  if(!links)pushes.set(back,links=[])
  links.push({front,gap})
 }
 // Two triangles of a Batch quad have four independent vertices. Never
 // displace a triangle fan, a shared roof ridge, or a hinged mesh.
 for(let z=0;z+5<b.ii;z+=3){
  const k=i[z],j=k*5,c=k*4
  if(i[z+1]!==k+1||i[z+2]!==k+2||i[z+3]!==k||i[z+4]!==k+2||i[z+5]!==k+3)continue
  z+=3
  if(n[c+3]===M.COATED_GLASS||n[c+3]===M.CABLE||v[j+4]>2048&&abs(v[j+3])>2048)continue
  if(n[c+1]){
   flatPanel(b,k,flat,follow)
   continue
  }
  if(v[j]!==v[j+15]||v[j+2]!==v[j+17]||v[j+5]!==v[j+10]||v[j+7]!==v[j+12])continue
  const a0=v[j+1],a1=v[j+6],b0=v[j+16],b1=v[j+11]
  if(a0>b0||a1>b1)continue
  const y=min(a0,a1),Y=max(b0,b1),h=((b0-a0)+(b1-a1))*.5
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
  const first=floor((min(p,q)-search)*6),last=floor((max(p,q)+search)*6)
  const dir=orientation>0?1:-1
  const group=(n[c+across]*dir+axis*150)*65536
  const panel={k,lo,hi,d0,g,y,Y,first,dir,area:abs(l*h),finish:finish(n[c+3]),
   low:(a1-a0)/l,high:(b1-b0)/l,bottom:l>0?a0:a1,top:l>0?b0:b1}
  for(let s=first;s<=last;s++){
   const id=group+s
   let near=stacks.get(id)
   if(!near){stacks.set(id,[panel]);continue}
   for(let other of near){
    if(s!==max(first,other.first)||y>=other.Y-.0005||Y<=other.y+.0005)continue
    const x=max(lo,other.lo),X=min(hi,other.hi)
    if(X-x<.0005)continue
    const gap=d0+(x-lo)*g-other.d0-(x-other.lo)*other.g
    if(abs(gap)>search)continue
    const end=gap+(X-x)*(g-other.g)
    if(abs(end-gap)>2*tolerance||!overlaps(panel,other,x,X))continue
    if(abs(gap)>tolerance||abs(end)>tolerance){
     if(dir===other.dir){
      const distance=abs((gap+end)*.5*orientation)/126
      if((gap+end)*dir>0)follow(other.k,k,distance)
      else follow(k,other.k,distance)
     }
     continue
    }
    // Applied glazing and lettering precede trim. For equal material
    // classes, smaller panels sit over larger ones, with a stable tie.
    const newer=panel.finish!==other.finish?panel.finish>other.finish:panel.area<=other.area
    const front=newer?k:other.k,back=newer?other.k:k
    follow(back,front,0)
   }
   near.push(panel)
  }
 }
 // Start only at actual collisions. Propagate displacement outwards
 // along the same normal. With opposite normals the surfaces already
 // separate. Bound travel for nearly parallel or cyclic seams.
 const offsets=new Map(),pending=[]
 function lift(k,d){
  d=min(search-reveal,d)
  if(d<=(offsets.get(k)||0)+.000001)return
  offsets.set(k,d)
  pending.push(k)
 }
 const spacing=k=>n[k*4+1]?.000221:reveal
 for(let links of pushes.values())for(let {front,gap} of links)if(!gap)lift(front,spacing(front))
 for(let k of pending){
  const links=pushes.get(k)
  if(!links)continue
  for(let {front,gap} of links){
   const same=n[4*k]===n[4*front]&&n[4*k+2]===n[4*front+2]
   if(same)lift(front,offsets.get(k)-gap+spacing(front))
  }
 }
 for(let [k,offset] of offsets){
  const d=offset/126
  const dx=n[k*4]*d,dy=n[k*4+1]*d,dz=n[k*4+2]*d
  for(let j=k*5;j<k*5+20;j+=5){v[j]+=dx;v[j+1]+=dy;v[j+2]+=dz}
 }
 return offsets.size
}
