// Two approaches to one store. Verify both the visible passage through
// the corner and the two other thresholds on Hamilton.
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import {d,g,buildingCheck,checkLabels,walk,report} from './eastWalks.js'

buildingCheck(59270,16.89,17.04,[
 [7.719,149.76,176.584],[8.157,149.83,175.3],
 [11.223,150.188,155.647],[12.234,149.221,155.272],
 [13.551,149.217,154.33],[38.862,149.647,151.995],
 [44.23,149.577,151.998]
])
checkLabels(['SEPHORA','200','220','228','CHARLOTTE TILBURY'])
const rec=d.b.find(([id])=>id===59270)
for(let l=0;l<=2;l++){
 const b=new Batch()
 building(b,rec,l)
 let glass=0
 for(let i=0;i<b.vi;i++){
  const mat=b.n[i*4+3]
  assert(mat<50||mat>57,'shared storefront image')
  if(mat===78)glass++
 }
 if(l)assert(glass>=52,'structural glass')
}
for(let z of [150.513,151.029])walk([[48.419,z],[7.759,z],[7.759,177.331]])
walk([[8.157,177.11],[8.157,155.214],[12.239,155.214],[12.239,149.164]])
// The open doors now sweep part of this path. Take the diagonal
// between the corner post and the ends of the projecting door leaves.
walk([[13.355,149.167],[13.355,153.091],[10.798,155.648],[7.383,155.648]])
walk([[11.279,149.232],[11.279,155.257],[7.383,155.257]])
walk([[38.862,150.18],[38.862,152.018]])
walk([[44.23,150.388],[44.23,151.97]])
walk([[7.731,175.652],[45.36,175.652]])
for(let [x,z]of [[9.915,152.818],[12.241,156.62],[44.224,152.689],[39.98,152.64],[6.393,153.596],[6.46,157.539]])assert(g.occupied(x,z,.17)||g.inside(x,z),'missing contact '+[x,z])
report()
