// A sidewalk can meet a second, independently streamed surface. Find
// coplanar patches big enough to flash in motion, including across cells.
import {World} from '../src/world.js'
import {readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import assert from 'node:assert/strict'

function overlap(p,q){
 // Clip a triangle by each half-plane of the CCW second triangle.
 for(let i=0;i<3;i++){
  const [x,z]=q[i],[X,Z]=q[(i+1)%3]
  const side=([a,b])=>(X-x)*(b-z)-(Z-z)*(a-x)
  const out=[]
  let a=p[p.length-1],u=side(a)
  for(const b of p){
   const v=side(b)
   if((v<0)!==(u<0)){
    const t=u/(u-v)
    out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])
   }
   if(v>=0)out.push(b)
   a=b;u=v
  }
  if(out.length<3)return 0
  p=out
 }
 let area=0,prev=p.at(-1)
 for(const v of p){area+=prev[0]*v[1]-prev[1]*v[0];prev=v}
 return Math.abs(area)*.5
}
const unit=[[0,0],[1,0],[0,1]]
assert.equal(overlap(unit,unit),.5)
assert.equal(overlap(unit,[[1,0],[1,1],[0,1]]),0)
assert.equal(overlap(unit,[[.5,0],[1.5,0],[.5,1]]),.125)
setPrinter(()=>[0,0,1,1])
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const bins=new Map(),conflicts=[]
const bin=x=>Math.floor(x/8)
let inspected=0,area=0
for(const cell of world.blocks.values()){
 const {n,c,v,i,ii}=world.emit(cell,2)
 for(let j=0;j<ii;j+=3){
  const a=i[j]*5,b=i[j+1]*5,d=i[j+2]*5,u=i[j]*4,y=v[a+1]
  if(n[u+1]<120||y<.031||y>.68||y!==v[b+1]||y!==v[d+1])continue
  const A=[v[a],v[a+2]],B=[v[b],v[b+2]],C=[v[d],v[d+2]]
  const twice=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0])
  if(Math.abs(twice)<.005)continue
  inspected++
  const x=Math.min(A[0],B[0],C[0]),X=Math.max(A[0],B[0],C[0])
  const z=Math.min(A[1],B[1],C[1]),Z=Math.max(A[1],B[1],C[1])
  const p=twice>0?[A,B,C]:[A,C,B],mat=n[u+3],col=(c[u]<<16)|(c[u+1]<<8)|c[u+2]
  const t={x,z,X,Z,y,mat,col,p}
  for(let r=bin(x);r<=bin(X);r++)for(let s=bin(z);s<=bin(Z);s++){
   const key=r*65536+s
   let list=bins.get(key)
   if(!list)bins.set(key,list=[])
   for(const h of list){
    if(Math.abs(h.y-y)>=.0002||h.mat===mat&&h.col===col)continue
    if(X<=h.x||x>=h.X||Z<=h.z||z>=h.Z)continue
    if(r!==bin(Math.max(x,h.x))||s!==bin(Math.max(z,h.z)))continue
    const a=overlap(p,h.p)
    if(a>.01){
     area+=a
     conflicts.push({area:a,x:Math.max(x,h.x),z:Math.max(z,h.z),y,mat,other:h.mat})
    }
   }
   list.push(t)
  }
 }
}
conflicts.sort((a,b)=>b.area-a.area)
console.log(inspected,'upward triangles,',area.toFixed(3),'m² of potential overlap, largest',conflicts[0])
// Includes hidden surfaces below railings, soil, posts and trim. Allow
// those small crossings but flag broad patches or a repeated new detail.
// 0.957 m² in the surveyed city. A duplicate five-step fan or one
// extra centre-line dash across a streamed seam must fail this check.
assert((conflicts[0]?.area??0)<.18&&area<1.1,JSON.stringify(conflicts.slice(0,8)))
