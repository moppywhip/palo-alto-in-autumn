import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'

// Intersect triangles in their strongest projection. Shared edges and
// small float roundoff along mitres are allowed. Painted faces, caps and
// walk surfaces that occupy the same plane over an area are a failure.
const signed=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
function commonArea(poly,clip){
 const dir=Math.sign(signed(...clip))
 for(let j=0;j<3;j++){
  const a=clip[j],b=clip[(j+1)%3],out=[]
  for(let i=0,k=poly.length-1;i<poly.length;k=i,i++){
   const p=poly[k],q=poly[i],x=signed(a,b,p)*dir,y=signed(a,b,q)*dir
   if((x>=0)!==(y>=0)){
    const t=x/(x-y)
    out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])
   }
   if(y>=0)out.push(q)
  }
  if(out.length<3)return 0
  poly=out
 }
 let area=0
 for(let i=1;i+1<poly.length;i++)area+=signed(poly[0],poly[i],poly[i+1])
 return Math.abs(area)*.5
}
function checkFaces(list,l){
 list.sort((a,b)=>a.x-b.x)
 for(let i=0;i<list.length;i++){
  const {id,n,verts,poly,X,y,Y}=list[i],a=verts[0]
  for(let j=i+1;j<list.length;j++){
   const t=list[j]
   if(t.x>=X)break
   if(t.y>=Y||t.Y<=y)continue
   if(Math.abs(t.n[0]*n[0]+t.n[1]*n[1]+t.n[2]*n[2])<.999985)continue
   const offPlane=p=>Math.abs((p[0]-a[0])*n[0]+(p[1]-a[1])*n[1]+(p[2]-a[2])*n[2])>.00021
   if(t.verts.some(offPlane))continue
   const area=commonArea(t.poly,poly)
   assert(area<=.00021,'Coplanar faces at '+[id,t.id,l,...a,area])
  }
 }
}
function surfaces(b,l,id,seen,groups){
 assert(b.vi>48&&b.ii%3===0)
 for(let i=0;i<5*b.vi;i++)assert(Number.isFinite(b.v[i]),'Invalid vertex on '+id)
 const point=k=>[b.v[k*5],b.v[k*5+1],b.v[k*5+2]]
 for(let i=0;i<b.ii;i+=3){
  const verts=[b.i[i],b.i[i+1],b.i[i+2]].map(point),[a,c,d]=verts
  const [x,y,z]=c.map((t,i)=>t-a[i]),[X,Y,Z]=d.map((t,i)=>t-a[i])
  const normal=[y*Z-z*Y,z*X-x*Z,x*Y-y*X],size=Math.hypot(...normal)
  assert(size>1e-9,'Flat triangle at '+[id,l,i])
  const key=[a.join(','),c.join(','),d.join(',')].sort().join('|')
  assert(!seen.has(key),'Repeated triangle at '+[id,l,i])
  seen.add(key)
  // Leaves, grass and cutout foliage can deliberately overlap.
  const m=b.n[b.i[i]*4+3]
  if((m>=25&&m<=35)||(m>=99&&m<=124)||size<.00042)continue
  const n=normal.map(t=>t/size),k=n.findIndex(t=>Math.abs(t)===Math.max(...n.map(Math.abs)))
  const u=(k+1)%3,v=(k+2)%3
  groups[k].push({id,n,verts,poly:verts.map(p=>[p[u],p[v]]),
   x:Math.min(a[u],c[u],d[u]),X:Math.max(a[u],c[u],d[u]),
   y:Math.min(a[v],c[v],d[v]),Y:Math.max(a[v],c[v],d[v])})
 }
}
// For street fixtures with several inserts and no building record.
export function checkBatchFaces(b,l,id){
 const groups=[[],[],[]]
 surfaces(b,l,id,new Set(),groups)
 for(const list of groups)checkFaces(list,l)
}

export function checkSiteFaces(sites,data,localSites,inspect){
 let triangles=0
 setPrinter(()=>[0,0,1,1])
 for(let l=0;l<3;l++){
  const seen=new Set(),groups=[[],[],[]]
  for(const site of sites){
   assert.equal(localSites[site.id],site)
   assert(data.localSites.includes(site.id))
   const b=new Batch(),r=data.b.find(r=>r[0]===site.id)
   site.draw(b,r,l)
   site.extra?.({lotCars:[],light:{add(){}},nav:{rect(){},post(){},wall(){},disc(){}}},(x,z,draw,object)=>draw(b,object,l))
   inspect?.(site.id,b,l)
   surfaces(b,l,site.id,seen,groups)
   triangles+=b.ii/3
  }
  for(const list of groups)checkFaces(list,l)
 }
 return triangles
}
