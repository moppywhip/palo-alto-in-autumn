// Sight lines from the west ramp and Alma court to the retaining walls,
// then down the three subway flights, turning stair and shelter steps.
import {assertFinish,sightLines,traceFinishes} from './finishDepth.mjs'
import {Batch} from '../src/mesh.js'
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
setPrinter(()=>[0,0,1,1])
for(const level of [0,1,2]){
 const rays=sightLines(views.map(([o,t,m])=>[o,t,level?m:M.CONCRETE]))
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
  traceFinishes(mesh,rays)
 }
 assertFinish(rays,level)
}
console.log(views.length,'depot sight lines clear at all three detail levels')
