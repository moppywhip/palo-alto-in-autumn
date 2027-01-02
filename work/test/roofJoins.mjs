import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {surveyHomes} from '../src/homeSurvey.js'
import {lincolnPitches,lincolnOutlines} from '../geo/lincolnPitches.js'
import {Frame,T} from '../src/mesh.js'

const rows=JSON.parse(readFileSync('geo/world.json')).b
let facets=0,knots=0,edges=0
function check(id,survey){
 const row=rows.find(b=>b[0]===id)
 if(lincolnOutlines[id])row[4]=lincolnOutlines[id][0]
 const [cx,cz,v,planes,walls,drip]=survey
 const frame=new Frame(null,cx,cz,row[9][0])
 const vertex=i=>v.slice(3*i,3*i+3)
 const counts=new Map()
 function visit(loop){
  assert.equal(new Set(loop).size,loop.length)
  assert(loop.length>=3)
  for(let [i,a] of loop.entries()){
   const b=loop[(i+1)%loop.length],edge=id+' '+Math.min(a,b)+' '+Math.max(a,b)
   counts.set(edge,(counts.get(edge)||0)+1)
  }
 }
 const triangles=[]
 for(const [a,b,...loops] of planes){
  loops.forEach(visit)
  // Signed separation along the normal. A vertical dormer face can
  // have a very large height difference but very little depth error.
  const heights=loops.flat().map(vertex).map(([x,z,y])=>y-(a*x+b*z)/1000)
  const gap=(Math.max(...heights)-Math.min(...heights))/Math.hypot(1,a*.001,b*.001)
  assert(gap<5,'warped roof plane '+[id,a,b,gap])
  const rings=loops.map(loop=>loop.map(vertex).map(([x,z])=>new T.Vector2(x,z)))
  const vertices=loops.flat().map(vertex)
  const tris=T.ShapeUtils.triangulateShape(rings[0],rings.slice(1))
  assert(tris.length,'no triangles at '+id)
  for(const tri of tris)triangles.push(tri.map(i=>vertices[i]))
  facets++
 }
 visit(drip)
 for(const [key,n] of counts){
  assert.equal(n,2,'open seam '+key)
  edges++
 }
 // Sample each end, every change in slope and midway between them.
 // Measure the intersection with the same triangles the game draws.
 const P=row[4]
 for(let i=0;i<walls.length;i++){
  const j=(i+1)%walls.length,p=[0,...walls[i],100000,walls[j][0]]
  for(let k=0;k<p.length-2;k+=2)for(let mid of [0,.5]){
   const t=(p[k]*(1-mid)+p[k+2]*mid)/100000,h=p[k+1]*(1-mid)+p[k+3]*mid
   const X=P[i*2]*(1-t)+P[j*2]*t-cx,Z=P[i*2+1]*(1-t)+P[j*2+1]*t-cz
   const x=1000*(X*frame.u+Z*frame.v),z=1000*(Z*frame.u-X*frame.v)
   let separation=Infinity
   for(const [[a,b,c],[d,e,f],[g,k,r]] of triangles){
    const u=(d-x)*(k-z)-(e-z)*(g-x)
    const v=(g-x)*(b-z)-(k-z)*(a-x)
    const w=(a-x)*(e-z)-(b-z)*(d-x)
    if(Math.min(u,v,w)<-.001&&Math.max(u,v,w)>.001||Math.abs(u+v+w)<.01)continue
    separation=Math.min(separation,Math.abs(h-(u*c+v*f+w*r)/(u+v+w)))
   }
   assert(separation<82,JSON.stringify({id,i,t,h,separation}))
   knots++
  }
 }
}
for(const [key,roof] of Object.entries(lincolnPitches))check(+key,roof)
for(const id of [50644,67379,50950,50951]){
 const row=rows.find(b=>b[0]===id)
 const before=JSON.stringify(row)
 const survey=surveyHomes.get(id).fit(row)
 assert.equal(JSON.stringify(row),before)
 const rear=row[10][3].filter(plane=>survey[3].includes(plane))
 assert(rear.length)
 for(const face of rear)for(const i of face.slice(2).flat()){
  assert.deepEqual(row[10][2].slice(i*3,i*3+3),survey[2].slice(i*3,i*3+3))
 }
 check(id,survey)
}
console.log({facets,edges,knots})
