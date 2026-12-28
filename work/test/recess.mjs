import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {house} from '../src/house.js'
import {entry,finishes} from '../src/houseform.js'
import {setPrinter} from '../src/atlas.js'
import {recess} from '../geo/recess.js'
import {websterHomes} from '../src/websterHomes.js'
import {lincolnHomes} from '../src/lincoln.js'
import {eastHomes} from '../src/eastHomes.js'
import {waverleyHouses} from '../src/waverley.js'
import {historic} from '../src/bryant.js'
import {bryantNorth} from '../src/bryantNorth.js'

setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),b=w.batch
let stoops=0,porches=0,lobbies=0,rays=0

// Cast level rays at the door. Check the actual triangles, since a
// wall covering the opening can leave an otherwise valid garden walk.
function surface(f,x,y){
 const point=i=>{
  const v=b.v,X=v[5*i]-f.x,Z=v[5*i+2]-f.z
  return [f.u*X+f.v*Z-x,v[5*i+1]-y,f.u*Z-f.v*X]
 }
 let z=-Infinity
 for(let i=0;i<b.ii;i+=3){
  const [a,c,e]=point(b.i[i]),[u,v,h]=point(b.i[i+1]),[p,q,r]=point(b.i[i+2])
  if(Math.max(e,h,r)<z||Math.min(e,h,r)>.36)continue
  const s=u*q-v*p,t=c*p-a*q,k=a*v-c*u
  if(Math.min(s,t,k)<0&&Math.max(s,t,k)>0)continue
  if(Math.abs(s+t+k)<1e-9)continue
  const depth=(s*e+t*h+k*r)/(s+t+k)
  if(depth<.366)z=Math.max(z,depth)
 }
 return z
}

for(const row of d.b){
 const id=row[0]
 if(!recess[id]||!row[11]?.[3]||row[11][6])continue
 if(websterHomes[id]||lincolnHomes[id]||eastHomes[id]||waverleyHouses.has(id)||historic[id]||bryantNorth[id]||id===57509)continue
 const a=entry(null,row,finishes(row))
 if(!a.stoop&&!a.recess)continue
 const {f,top,dx,width,px}=a
 assert(!a.cover&&a.door)
 if(a.stoop){
  assert(a.d<=.716&&a.d>=.269)
  stoops++
 }else{
  assert(Math.abs(px)+width*.5<=a.w*.5+.001)
  assert(a.ceiling-top>2.4)
  assert(width*.5-Math.abs(dx-px)>1.01)
  if(a.lobby)lobbies++
  else porches++
 }
 for(const level of [0,1,2]){
  b.vi=b.ii=0
  house(b,row,level)
  for(const u of [-.278,.105,.266]){
   const z=surface(f,dx+u,top+1.129)
   assert(Math.abs(z+(a.recess||0)-.196)<.162,JSON.stringify({id,u,level,z,target:a.recess}))
   rays++
  }
 }
}
assert(stoops>=180&&porches>=140&&lobbies>=5)
console.log({porches,lobbies,stoops,rays})
