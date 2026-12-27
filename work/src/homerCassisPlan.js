// 206–210 Homer. Share merchandise footprints with the walk mesh. The
// street door faces down the centre aisle, with a recessed swing pocket.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {swingPair} from './doors.js'
export const cashX=19.9615,cashZ=431.746,shopFloor=.151
export const interiorW=6.065,interiorD=15.832,hingeW=1.637,recess=.978
export const boutique=b=>new Frame(b,cashX,cashZ,pi,shopFloor)
export const inCassis=(x,z)=>Math.abs(x-cashX)<interiorW/2&&z>cashZ+recess&&z<cashZ+interiorD
export const fixturePlan=[
 ['plinth',-1.962,-.955,1.947,1.321],['plinth',1.962,-.955,1.947,1.321],
 ['knits',0,-4.125,1.096,2.241],['jeans',0,-8.21,1.024,2.069],
 ['wrap',-1.573,-12.489,2.906,.784],['sign',-1.536,-15.531,2.70,.605],
 ['seats',1.564,-13.774,1.533,.767],['curtain',1.541,-15.441,2.909,.825]
]
export const showcases=[
 [-1,3.73,3.824,'coats'],[-1,7.245,3.039,'bags'],[-1,10.376,2.918,'knit'],
 [1,3.24,2.828,'silk'],[1,6.495,3.552,'denim'],[1,9.466,2.23,'boots'],[1,11.718,2.1,'tees']
]
export const fixtureFrame=(f,s,z)=>f.sub(s*2.606,-z,s*pi/2)
export function cassisWalls(g){
 const f=boutique(null)
 swingPair(f.sub(0,-recess),0,g,hingeW)
 for(let s of [-1,1]){
  g.rect(f,s*1.938,-.109,2.329,.254,.028)
  g.rect(f,s*.905,-.592,.147,.934,.053)
 }
 for(let [,x,z,w,d]of fixturePlan)g.rect(f,x,z,w,d,.067)
 for(let [s,z,w]of showcases)g.rect(fixtureFrame(f,s,z),0,0,w,.836,.051)
}
