import assert from 'node:assert/strict'
import {Batch,projectToSegment} from '../src/mesh.js'
import {building} from '../src/block.js'
import {M} from '../src/palette.js'
import {follow} from './siteSurvey.js'

// Use the same movement as a walking player, then check every few
// centimetres for a step, a narrowed path or a forced slide along a wall.
export function outAndBack(g,points,pad=.357,limit=.041){
 let contacts=0
 for(const path of [points,points.slice().reverse()]){
  contacts+=follow(g,path,pad,limit).length
  const [x,z]=path[0],p={x,z}
  for(const [X,Z]of path.slice(1)){
   g.move(p,X-p.x,Z-p.z)
   assert(Math.hypot(p.x-X,p.z-Z)<.002,'forced detour at '+[X,Z])
  }
 }
 return contacts
}

// Intersect the rendered boards at waist height. Check both sides of
// a paired gate outside the central joint, across all three mesh levels.
export function checkFences(g,byId,runs,material=M.VERTICAL_SIDING,height=1){
 for(const [id,x,z]of runs){
  assert(g.occupied(x,z,.013)&&!g.inside(x,z),'passable gate or misplaced wall at '+[id,x,z])
 }
 for(const id of new Set(runs.map(q=>q[0])))for(let l=0;l<3;l++){
  const b=new Batch()
  b.growth=[]
  b.surveyed=true
  building(b,byId.get(id),l)
  const points=runs.filter(([i])=>i===id).map(([,x,z])=>[x,z])
  for(let i=0;i<b.ii&&points.length;i+=3){
   const a=b.i[i]
   if(b.n[a*4+3]!==material)continue
   const abc=[a,b.i[i+1],b.i[i+2]]
   const span=[]
   for(const [j,k]of [[0,1],[1,2],[2,0]]){
    const u=5*abc[j],v=5*abc[k],y=b.v[u+1],Y=b.v[v+1]
    if((y>height)===(Y>height))continue
    const t=(height-y)/(Y-y)
    span.push([b.v[u]*(1-t)+b.v[v]*t,b.v[u+2]*(1-t)+b.v[v+2]*t])
   }
   if(span.length!==2)continue
   const [[x,z],[X,Z]]=span
   for(let p=points.length-1;p>=0;p--){
    const [u,v]=points[p]
    const [a,b]=projectToSegment(u,v,x,z,X,Z)
    if(Math.hypot(a-u,b-v)<.051)points.splice(p,1)
   }
  }
  assert(!points.length,'gap in the rendered fence at '+[id,l,...points])
 }
}
