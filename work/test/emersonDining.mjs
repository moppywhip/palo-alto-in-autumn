// Every new restaurant connects to a public sidewalk. Check the whole
// room in both coordinate spaces, including narrow gaps beside chairs.
import assert from 'node:assert/strict'
import {d,w,g,walk,report} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch,Frame} from '../src/mesh.js'
import {roomAt,rooms} from '../src/rooms.js'
import {bucaPlan,pizzaPlan} from '../src/emersonForestPlan.js'
import {tavPlan} from '../src/tavernaPlan.js'
import {westShops} from '../src/westShops.js'

const walker=new Walker(w),{hypot,abs,round}=Math
function visit(id,t,path){
 const {x,z,y,a,name,half,depth}=t
 const f=new Frame(null,x,z,a,y),r=rooms.findIndex(u=>u.name===name)
 assert(r>=0)
 let count=0
 const catchall=[],miss=[],mesh=new Batch(),hinges=new Set()
 const record=d.b.find(t=>t[0]===id)
 const local=(X,Z,M)=>
  [((X-x)*f.u+(Z-z)*f.v).toFixed(2),((X-x)*f.v-(Z-z)*f.u).toFixed(2),M]
 for(let l of [0,1,2]){
  mesh.vi=mesh.ii=0
  hinges.clear()
  westShops[id](mesh,record,l)
  for(let i=0;i<mesh.vi;i++){
   const k=i*5,X=mesh.v[k],Y=mesh.v[k+1],Z=mesh.v[k+2],U=mesh.v[k+3],V=mesh.v[k+4],M=mesh.n[i*4+3]
   if(abs(U)>2048&&V>2048&&V<8192){hinges.add([abs(U),V].join());continue}
   if(l!==2||Y<.423||Y>1.946||!t.contains(X,Z)||g.occupied(X,Z,.239)||g.inside(X,Z))continue
   miss.push(local(X,Z,M))
  }
  assert(hinges.size>=2)
 }
 for(let u=-half+.067;u<half;u+=.125)for(let d=.083;d<depth;d+=.125){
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
visit(51675,tavPlan,[
 [[8.89,.129],[6.397,2.811],[5.814,3.077],[1.014,3.077],[-2.958,3.077],[-5.943,3.131],[-5.963,7.36],[-6.379,7.558],[-7.427,7.661],[-7.665,9.69]],
 [[4.576,3.109],[6.325,3.217],[6.325,9.849]]
])
visit(51680,bucaPlan,[
 [[-1.498,-1.519],[-1.498,1.814],[-2.621,3.154],[-2.621,14.829],[-1.615,15.172],[2.46,15.191],[3.144,14.881],[3.144,3.27],[1.541,2.749]]
])
visit(51680,pizzaPlan,[
 [[0,-1.417],[0,1.107],[-.653,2.042],[-.653,13.758],[-.214,14.657],[1.791,14.657],[1.791,3.328]]
])
report()
