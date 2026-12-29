// Every new interior connects to a public sidewalk. Check the whole
// room in both coordinate spaces, including narrow gaps beside chairs.
import assert from 'node:assert/strict'
import {d,w,g,walk} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch,Frame} from '../src/mesh.js'
import {roomAt,rooms} from '../src/rooms.js'
const walker=new Walker(w),{hypot,abs,round}=Math
const buffer=new Batch()
let lastId,cached
// A block may contain multiple rooms. Keep only the full-distance mesh
// for the last building, after checking all three versions of its doors.
export function visit(make,id,t,path){

 if(lastId!==id){lastId=id;cached=null}
 const {x,z,y,a,name,half,depth}=t
 const f=new Frame(null,x,z,a,y),r=rooms.findIndex(u=>u.name===name)
 assert(r>=0)
 let count=0
 const catchall=[],miss=[],mesh=buffer,hinges=new Set()
 const record=d.b.find(t=>t[0]===id)
 const local=(X,Z,M)=>
  [((X-x)*f.u+(Z-z)*f.v).toFixed(2),((X-x)*f.v-(Z-z)*f.u).toFixed(2),M]
 for(let l of (cached===make?[2]:[0,1,2])){
  hinges.clear()
  if(cached!==make){
   mesh.vi=mesh.ii=0
   make(mesh,record,l)
   if(l===2)cached=make
  }
  for(let i=0;i<mesh.vi;i++){
   const k=i*5,X=mesh.v[k],Y=mesh.v[k+1],Z=mesh.v[k+2],U=mesh.v[k+3],V=mesh.v[k+4],M=mesh.n[i*4+3]
   if(abs(U)>2048&&V>2048&&V<8192){
    if(t.contains(abs(U)-4096,V-4096))hinges.add([abs(U),V].join())
    continue
   }
   if(l!==2||Y<.423||Y>1.946||!t.contains(X,Z)||g.occupied(X,Z,.239)||g.inside(X,Z))continue
   miss.push(local(X,Z,M))
  }
  assert(hinges.size>=(t.hinges??2),'Missing moving door for '+name+' at LOD '+l)
 }
 const step=half*2*depth<65?.09:.125
 for(let u=-half+.067;u<half;u+=step)for(let d=.083;d<depth;d+=step){
  const {x:X,z:Z}=f.sub(u,-d)
  if(!t.contains(X,Z)||g.occupied(X,Z,.287)||g.inside(X,Z))continue
  count++
  const p={x:X,z:Z}
  assert.equal(roomAt(X,Z),r)
  assert.equal(g.floor(p),y)
  const exit=walker.planner.fromStore([X,Z],r)
  if(exit)for(let [a,b] of exit.slice(1)){
   g.move(p,a-p.x,b-p.z)
   if(hypot(a-p.x,b-p.z)>.036)break
  }
  if(roomAt(p.x,p.z)===r)catchall.push(local(X,Z,exit?'blocked':'absent'))
 }
 const picks=a=>a.filter((v,j)=>j%Math.max(1,round(a.length/10))===0)
 console.log(name,count,'starts,',catchall.length,'stuck',picks(catchall),miss.length,'unprotected',picks(miss))
 assert.equal(catchall.length,0)
 assert.equal(miss.length,0)
 assert(count>1000)
 for(let v of path)walk(v.map(([u,d])=>{
  const p=f.sub(u,-d)
  return [p.x,p.z]
 }))
}
