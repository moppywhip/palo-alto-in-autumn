// User sightlines below the slats and above the dark plinth. A wall
// backing in another streamed cell must not tie with the outer finish.
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {separatePanels} from '../src/panels.js'
import {M} from '../src/palette.js'
import {Parcel} from '../src/stanfordMall/parcel.js'
import {gardenShell} from '../src/stanfordMall/gardenShell.js'
import {alo} from '../src/stanfordMall/alo.js'
import {roundFront,gs} from '../src/stanfordMall/gardenPlan.js'
import {along} from '../src/stanfordMall/axis.js'
import {bloomFacade} from '../src/stanfordMall/bloomExterior.js'
import {face} from '../src/stanfordMall/bloomPlan.js'
import {assertFinish,sightLines,traceFinishes} from './finishDepth.mjs'

setPrinter(()=>[0,0,1,1])
const views=[]
function sample(q,x,y,m,z=0){
 const target=q.p(x,y,z)
 for(const angle of [-.32,.27])views.push([q.p(x+angle,y,.73),target,m])
}
// Central fourteen window facets meet the structural floor at an angle.
for(let i=2;i<=15;i++){
 const q=along(gs(null),roundFront[i+1],roundFront[i])
 sample(q,.086,5.825,M.STUCCO)
 sample(q,-.137,5.909,M.STUCCO)
}
// All six stone returns, including the one over the service side.
for(const [side,end] of [[0,0],[0,1],[1,0],[1,1],[2,1],[3,0]]){
 const q=face(null,side)
 for(const [d,y] of [[.183,3.514],[.331,6.23],[.277,8.351],[.161,13.73]])
  sample(q,end?q.len-d:d,y,M.LIMESTONE,side===0&&end&&y<4.4?.0315:0)
}
const plan=new Parcel()
gardenShell(plan)
alo(plan)
bloomFacade(plan)
for(const level of [0,1,2]){
 const rays=sightLines(views)
 const cells=new Map()
 for(const [x,z,draw,data] of plan.blocks){
  const id=Math.floor(x/45)*1000+Math.floor(z/45)
  let batch=cells.get(id)
  if(!batch){
   batch=new Batch()
   batch.growth=[]
   cells.set(id,batch)
  }
  draw(batch,data,level)
 }
 for(const batch of cells.values()){
  separatePanels(batch)
  traceFinishes(batch,rays)
 }
 assertFinish(rays,level)
}
console.log(views.length,'Alo and Bloomingdale’s sight lines clear at all three detail levels')
