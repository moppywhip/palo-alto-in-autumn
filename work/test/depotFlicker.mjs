// Sight lines from the west ramp and Alma court to the retaining walls,
// then down the three subway flights, turning stair and shelter steps.
import assert from 'node:assert/strict'
import {Batch,sub} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {depotPassage} from '../src/depotTunnel.js'
import {trackLine} from '../src/track.js'
import {pave} from '../src/pathPaving.js'
import {separatePanels} from '../src/panels.js'

const views=[
 [[-228.26,-.47969,-125.92],[-226.969,.222,-125.125],M.CONCRETE],
 [[-203.63,.704,-101.826],[-205.109,.226,-102.384],M.CONCRETE],
 [[-234.016,.31057,-105.125],[-234.0515,-1.65064,-107.44137],M.MATTE],
 [[-203.667,2.091,-121.512],[-203.7165,-.19393,-119.90982],M.MATTE],
 [[-203.66,.704,-105.656],[-203.7165,-1.4365,-107.06403],M.MATTE],
 [[-201.965,1.93689,-94.017],[-200.773,-.31706,-94.017],M.MATTE],
 [[-199.551,2.091,-53.734],[-197.3068,-.1429,-53.734],M.MATTE]
]
// Both sides of a triangle can be drawn. Collect distances to the first
// two finishes even when the platform and stair come from different cells.
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x]
const dot=([a,b,c],[x,y,z])=>a*x+b*y+c*z
function hit(o,d,a,b,c){
 const u=sub(b,a),v=sub(c,a),p=cross(d,v),det=dot(p,u)
 if(Math.abs(det)<1e-9)return
 const t=sub(o,a),r=dot(t,p)/det
 if(r<0||r>1)return
 const q=cross(t,u),s=dot(d,q)/det
 if(s>=0&&r+s<=1)return dot(v,q)/det
}
setPrinter(()=>[0,0,1,1])
for(const level of [0,1,2]){
 const rays=views.map(([o,target,mat])=>({o,d:sub(target,o),mat,hits:[]}))
 const cells=new Map()
 function insert(x,z,emit,q){
  if(x< -245||x> -190||z< -150||z> -45)return
  const key=Math.floor(x/45)*1000+Math.floor(z/45)
  if(!cells.has(key))cells.set(key,new Batch())
  emit(cells.get(key),q,level)
 }
 pave(insert)
 depotPassage({light:{add(){}}},insert)
 trackLine(insert,{})
 for(const mesh of cells.values()){
  separatePanels(mesh)
  const {i,ii,v,n}=mesh
  const point=k=>[v[k*5],v[k*5+1],v[k*5+2]]
  for(let j=0;j<ii;j+=3){
   const a=point(i[j]),b=point(i[j+1]),c=point(i[j+2])
   for(const {o,d,hits} of rays){
    const t=hit(o,d,a,b,c)
    if(t>0)hits.push({t,mat:n[i[j]*4+3]})
   }
  }
 }
 for(const {o,d,mat,hits} of rays){
  const [first,second]=hits.sort((a,b)=>a.t-b.t)
  const where=JSON.stringify({level,o,first,second})
  assert(first&&Math.abs(first.t-1)*Math.hypot(...d)<.007,where)
  assert.equal(first.mat,level?mat:M.CONCRETE,where)
  assert(!second||(second.t-first.t)*Math.hypot(...d)>.001,where)
 }
}
console.log(views.length,'depot sight lines clear at all three detail levels')
