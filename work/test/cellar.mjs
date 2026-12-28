// Model-space checks for the fifth stool and the dispensing machines.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {M} from '../src/palette.js'
import {garnish,cellar,wrapPaper} from '../src/unionCellar.js'
import {stools,barIndex} from '../src/unionTables.js'
import {header} from '../src/unionEntry.js'

setPrinter(()=>[.25,.25,.75,.75])
function vertices(make,l){
 const b=new Batch(),f=new Frame(b)
 make(f,l)
 const points=[]
 for(let k=0;k<b.vi;k++){
  const [x,y,z,u,v]=b.v.subarray(k*5,k*5+5)
  assert([x,y,z,u,v].every(Number.isFinite))
  points.push([x,y,z,b.n[k*4+3]])
 }
 return points
}
for(let l of [1,2]){
 const bar=vertices(cellar,l),top=vertices(garnish,l)
 // Neither the stemware nor the handles can protrude into the staff lane.
 for(let [x,y,z]of bar)assert(z<-.728&&y>=0&&x>=-4.865&&x<4.865,[x,y,z])
 assert(bar.some(([x,y,z,m])=>x< -2&&y>1.274&&m===M.GLOW))
 assert(bar.some(([x,y,z,m])=>x>1.89&&y>1.12&&m===M.CHROME))
 for(let [x,y,z]of top){
  assert(y>=1.096&&z>-.148&&z<.341&&Math.abs(x)<4.6,[x,y,z])
  assert(Math.abs(stools[barIndex]-x)>.604,'Keep the fifth stool clear')
 }
 const head=vertices(header,l)
 const lit=head.filter(([x,y,z,m])=>m===M.LIT)
 assert(lit.length>0&&lit.every(([x,y,z])=>y>3.665&&y<3.811&&Math.abs(x)<.163))
 assert(head.every(([x,y])=>y>2.98))
}
// Each facet is parallel to the one below it. Sample edges as well as
// corners to catch a label slipping through the cylindrical bottle.
for(let i=0;i<12;i++){
 const radius=.032+.017*i/11,n=12
 const points=vertices(f=>wrapPaper(f,radius,.049,.097,i,n),2)
 assert.equal(points.length,n*2)
 for(let j=0;j<points.length;j+=4){
  const [x,y,z,m]=points[j],[u,,v]=points[j+1]
  assert.equal(m,M.SIGN)
  assert(Math.abs(Math.hypot(x,z)-radius-.0011)<1e-6)
  assert(Math.abs(Math.hypot((x+u)/2,(z+v)/2)-(radius+.0011)*Math.cos(Math.PI/n))<1e-6)
  if(j+4<points.length)assert.deepEqual(points[j+1],points[j+4])
 }
}
