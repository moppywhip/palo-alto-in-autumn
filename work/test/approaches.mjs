// Check the emitted strips at their own local offsets. On angled plots
// the front door and the garage don't meet the street at the same depth.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {frontGarden,frontEdge} from '../src/frontgarden.js'
import {Batch,Frame,edge} from '../src/mesh.js'
import {finishes,entry} from '../src/houseform.js'
import {driveProfile,driveSlab} from '../src/driveways.js'
import {connection} from '../src/aprons.js'

const data=JSON.parse(readFileSync('geo/world.json'))
assert(data.approachFit)
const g=new World(data,null).nav,mesh=new Batch()
const homes=new Map(data.b.map(row=>[row[0],row]))
let traces=0,fronts=0,fitted=0,served=0
const faults=new Map()
function check(id,type,x,z){
 const skin=g.skin(x,z)
 if(skin===1||type==='edge'&&skin===2)faults.set(type+' '+id,[x,z,skin])
 traces++
}
function concrete(a,type,o){
 mesh.ii=mesh.vi=0
 frontGarden(a,o,2,null)
 const {v,i}=mesh
 for(let j=0;j<mesh.ii;j+=3){
  const A=5*i[j],B=5*i[j+1],C=5*i[j+2]
  for(const [k,l] of [[A,B],[B,C],[C,A]]){
   check(a.id,type,v[k],v[k+2])
   check(a.id,type,(v[k]+v[l])*.5,(v[k+2]+v[l+2])*.5)
  }
  check(a.id,type,(v[A]+v[B]+v[C])/3,(v[A+2]+v[B+2]+v[C+2])/3)
 }
}
for(const a of g.drives){
 const {id,drive,f,site}=a
 // Count the custom cuts as well. Their paving has a separate mesh.
 const joint=connection(drive)
 if(joint!==undefined)served++
 if(!site)continue
 const row=homes.get(id)
 const profile=driveProfile(drive,row[6],site[2][0])
 assert.equal(a.ds,profile.curb)
 if(drive[3]){
  fitted++
  assert(profile.parkingEnd<profile.curb,'Street parking at '+id)
  const slab=driveSlab(profile,drive[1],joint)
  if(slab)assert(slab.length<profile.curb+drive[1])
 }
 concrete({...a,f:new Frame(mesh,f.x,f.z,f.a),customWalk:true,site:site.slice(0,3)},'drive',finishes(row))
}
for(const row of data.b){
 if(row[1]!==0&&row[1]!==1)continue
 const id=row[0],site=row[11]
 if(site?.[3]){
  const o=finishes(row),a=entry(mesh,row,o)
  concrete({...a,drive:null,site:site.slice(0,4)},'walk',o)
 }
 if(!site?.[4])continue
 const e=edge(row[4],row[5]),f=new Frame(null,e.cx,e.cz,e.a)
 for(const [index,p] of site[4].entries()){
  if(!frontEdge(id,index,p)[0])continue
  const [,x,z,X,Z]=p,n=Math.ceil(Math.hypot(X-x,Z-z)/.179)
  for(let j=0;j<=n;j++){
   const [a,,b]=f.p(x+(X-x)*j/n,0,z+(Z-z)*j/n)
   check(id,'edge',a,b)
  }
  fronts++
 }
}
console.log({fronts,fitted,served,traces},[...faults.entries()].slice(0,12))
assert(fitted>1200&&served>1700&&fronts>14000)
assert.equal(faults.size,0,'Residential edges crossed a public path or street')
