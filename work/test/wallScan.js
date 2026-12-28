// Inspect the final packed vertex buffers, including the joins between
// adjacent render cells. Run from work with node test/wallScan.js [2|1|0].
// This is deliberately separate from the small panel fixtures. A near
// pass holds several million facade quads so it can compare across cells.
import {readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {M} from '../src/palette.js'
const {abs,floor,hypot,min,max}=Math
const material=Object.fromEntries(Object.entries(M).map(([name,id])=>[id,name]))
const gap=.00016
const area=.012
const levels=process.argv.length===2?[2,1,0]:process.argv.slice(2).map(Number)
setPrinter(()=>[0,0,1,1])
const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
w.batch.growth=[]

function height(p,x,top){
 const t=(x-p.j)/p.len
 return top?p.head+(p.rake-p.head)*t:p.foot+(p.sill-p.foot)*t
}
// Both head and foot can slope. Split at crossings, where the smaller
// head and the larger foot can change identity. Integrate only positive
// heights. This ignores adjacent sloping panels sharing an edge.
function overlap(p,q,x,X){
 const span=X-x
 let cuts=[x,X]
 for(let top of [false,true]){
  const h=height(p,x,top)-height(q,x,top)
  const H=height(p,X,top)-height(q,X,top)
  if(h*H<0)cuts.push(x+span*h/(h-H))
 }
 if(cuts.length>2)cuts.sort((a,b)=>a-b)
 const width=t=>min(height(p,t,true),height(q,t,true))-max(height(p,t,false),height(q,t,false))
 let total=0,left=width(x)
 for(let i=1;i<cuts.length;i++){
  const right=width(cuts[i]),dx=cuts[i]-cuts[i-1]
  if(left>=0&&right>=0)total+=(left+right)*dx/2
  else if(left*right<0)total+=max(left,right)**2*dx/(2*abs(right-left))
  left=right
 }
 return total*hypot(p.slope,1)
}
const label=r=>(material[r.m]||r.m)+'/'+r.c.toString(16).padStart(6,'0')

function scan(level){
 if(![0,1,2].includes(level))throw Error('Expected detail level 2, 1 or 0')
 let count=0
 const planes=new Map(),hits=[]
 for(let cell of w.blocks.values()){
  const list=cell.list,starts=[]
  cell.list=list.map(([fn,p])=>[(b,r,l)=>{
   starts.push([b.vi,fn.name==='building'?p[0]:fn.name])
   fn(b,r,l)
  },p])
  let b
  try{b=w.emit(cell,level)}finally{cell.list=list}
  const {n,v,i,c}=b
  // Catch out-of-scale parts before LOD fades turn them into phantom
  // walls. A face can cover the whole block without any vertices in it.
  const limit=cell.extra+512
  for(let a=0;a<b.vi*5;a+=5){
   if(abs(v[a]-cell.x)<=limit&&abs(v[a+2]-cell.z)<=limit&&abs(v[a+1])<=512)continue
   const owner=starts.findLast(([begin])=>begin<=a/5)?.[1]
   throw Error('Invalid world position for '+owner+' in '+cell.k+' at LOD '+level+': '+v.slice(a,a+3))
  }
  let at=0
  for(let z=0;z+5<b.ii;z+=3){
   const k=i[z],a=k*5,s=k*4
   if(i[z+1]!==k+1||i[z+2]!==k+2||i[z+3]!==k||i[z+4]!==k+2||i[z+5]!==k+3)continue
   z+=3
   // Reflective glass is composited separately. Keep the opaque parts
   // of moving doors so the test also sees them in the closed position.
   if(n[s+1]||n[s+3]===78)continue
   if(v[a]!==v[a+15]||v[a+2]!==v[a+17]||v[a+5]!==v[a+10]||v[a+7]!==v[a+12])continue
   const foot=v[a+1],sill=v[a+6],rake=v[a+11],head=v[a+16]
   if(foot>head||sill>rake)continue
   const y=min(foot,sill),Y=max(rake,head)
   if(Y<=y||Y<.21)continue
   const axis=abs(n[s])>abs(n[s+2])?0:2,T=2-axis,B=n[s+axis],D=n[s+T]
   const j=v[a+T],J=v[a+T+5],len=J-j
   if(!B||abs(len)<.01||hypot(len,v[a+axis+5]-v[a+axis])*(Y-y)<area)continue
   const slope=(v[a+axis+5]-v[a+axis])/len,t=v[a+axis]-j*slope,lo=min(j,J),hi=max(j,J)
   if(abs(slope+D/B)>.059)continue
   // Same outward direction only. Opposite faces are often an indoor
   // party wall between different tenants with no exterior exposure.
   const W=t+(D/B+slope)*lo,F=t+(D/B+slope)*hi
   const first=floor((min(W,F)-gap)*4),last=floor((max(W,F)+gap)*4)
   while(at+1<starts.length&&starts[at+1][0]<=k)at++
   const p={k,foot,sill,rake,head,j,len,t,lo,hi,y,Y,slope,first,
    c:c[s]*65536+c[s+1]*256+c[s+2],m:n[s+3],owner:starts[at][1],cell:cell.k}
   count++
   for(let h=first;h<=last;h++){
    const key=((B*300+D)*2+axis/2)*1e5+h
    let stack=planes.get(key)
    if(!stack){planes.set(key,[p]);continue}
    for(let q of stack){
     if(h!==max(first,q.first)||y>=q.Y||Y<=q.y||lo>=q.hi||hi<=q.lo)continue
     const x=max(lo,q.lo),X=min(hi,q.hi)
     const dist=max(abs(t-q.t+x*(slope-q.slope)),abs(t-q.t+X*(slope-q.slope)))
     if(dist>gap)continue
     const cover=overlap(p,q,x,X)
     if(cover<(p.c===q.c&&p.m===q.m?.047:area))continue
     const u=(x+X)*.5,d=t+u*slope
     hits.push({cover,q:q.owner,p:p.owner,a:label(q),b:label(p),x:axis?u:d,z:axis?d:u,mm:dist*1000,
      cross:p.cell!==q.cell})
    }
    stack.push(p)
   }
  }
 }
 console.log({level,count,overlaps:hits.length})
 if(hits.length){
  console.table(hits.sort((a,b)=>b.cover-a.cover).slice(0,24))
  process.exitCode=1
 }
}
for(let level of levels)scan(level)
